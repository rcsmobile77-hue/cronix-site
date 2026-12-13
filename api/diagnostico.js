// Diagnóstico de exposição (página /diagnostico).
// POST { dominio }                          -> vitrine: nota e status de cada item, sem detalhes
// POST { dominio, nome, email, telefone, empresa, lgpd, ... } -> relatório completo + PDF, e cria o lead no Pipedrive
// Variáveis na Vercel: PIPEDRIVE_API_TOKEN, PIPEDRIVE_OWNER_ID (opcional; sem ela, procura "Nádia Colombo" em /users),
// DIAG_KEY (chave da rotina de prospecção), RESEND_API_KEY + LEAD_TO (+ LEAD_FROM com domínio verificado para mandar o PDF ao visitante), quando o Resend existir.
import { diagnosticar, resumo, emailLivre } from './_lib/diagnostico.js';
import { gerarPdf } from './_lib/pdf.js';

const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).slice(0, 2000);
const s = (d, k, n = 200) => String(d[k] ?? '').trim().slice(0, n);
const ROT = { critico: 'CRÍTICO', atencao: 'ATENÇÃO', ok: 'OK', info: 'INFO' };

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const d = req.body || {};
  if (d.website) return res.status(200).json({ ok: true }); // robô preencheu o campo invisível
  // Uso interno (rotina de prospecção): header x-cronix-key = DIAG_KEY devolve o relatório completo, sem criar lead.
  const interno = !!process.env.DIAG_KEY && req.headers['x-cronix-key'] === process.env.DIAG_KEY;
  const completo = !interno && !!(d.nome || d.email);
  if (completo) {
    if (!d.nome || !d.email || !d.telefone || !d.empresa || !d.lgpd) return res.status(400).json({ ok: false, erro: 'Preencha os campos obrigatórios e marque a autorização da LGPD.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s(d, 'email'))) return res.status(400).json({ ok: false, erro: 'Digite um e-mail válido.' });
  }

  let r;
  try { r = await diagnosticar(d.dominio); } catch (e) {
    if (e.publico) return res.status(400).json({ ok: false, erro: e.message });
    console.error('Diagnóstico falhou', d.dominio, e);
    return res.status(500).json({ ok: false, erro: 'Não conseguimos concluir a análise agora. Tente de novo em instantes.' });
  }
  console.log('Diagnóstico', r.dominio, r.nota, r.letra, interno ? 'interno' : completo ? 'com lead' : 'vitrine');
  if (interno) return res.status(200).json({ ok: true, ...r, ...(d.pdf ? { pdf: (await gerarPdf(r, { empresa: s(d, 'empresa') })).toString('base64') } : {}) });
  if (!completo) return res.status(200).json({ ok: true, ...resumo(r) });

  const pdf = await gerarPdf(r, { empresa: s(d, 'empresa'), nome: s(d, 'nome') });
  const [pd, mail] = await Promise.allSettled([pipedrive(d, r, pdf), email(d, r, pdf)]);
  if (pd.status === 'rejected') console.error('Pipedrive falhou', pd.reason);
  if (mail.status === 'rejected') console.error('E-mail falhou', mail.reason);
  const st = (x) => (x.status === 'fulfilled' ? String(x.value) : 'erro');
  return res.status(200).json({ ok: true, ...r, pdf: pdf.toString('base64'), crm: st(pd), email: st(mail) });
}

/* ---------- Pipedrive ---------- */
let dono; // id do usuário dono dos leads (Nádia Colombo), guardado entre chamadas
const semAcento = (x) => String(x || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

async function pipedrive(d, r, pdf) {
  const t = process.env.PIPEDRIVE_API_TOKEN;
  if (!t) return 'sem token';
  const url = (path, q = {}) => `https://api.pipedrive.com/v1/${path}?${new URLSearchParams({ ...q, api_token: t })}`;
  const call = async (path, body, method = 'POST') => {
    const rr = await fetch(url(path), { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await rr.json().catch(() => ({}));
    if (!rr.ok || !j.success) throw new Error(`${path} ${rr.status} ${JSON.stringify(j).slice(0, 300)}`);
    return j.data;
  };
  const get = async (path, q) => { const j = await (await fetch(url(path, q))).json().catch(() => ({})); return j.success ? j.data : null; };

  if (dono === undefined) {
    dono = Number(process.env.PIPEDRIVE_OWNER_ID) || null;
    if (!dono) {
      const us = (await get('users')) || [];
      const u = us.find((x) => x.active_flag !== false && (semAcento(x.name).includes('nadia colombo') || semAcento(x.email).startsWith('nadia.colombo')));
      dono = u ? u.id : null;
      if (!u) console.warn('Pipedrive: usuária Nádia Colombo não encontrada; lead fica com o dono do token');
    }
  }
  const owner = dono ? { owner_id: dono } : {};

  const email = s(d, 'email').toLowerCase();
  const achouP = await get('persons/search', { term: email, fields: 'email', exact_match: 'true', limit: '1' });
  let person = achouP?.items?.[0]?.item;
  let orgId = person?.organization?.id;
  if (!orgId) {
    const achouO = await get('organizations/search', { term: s(d, 'empresa'), fields: 'name', exact_match: 'true', limit: '1' });
    orgId = achouO?.items?.[0]?.item?.id || (await call('organizations', { name: s(d, 'empresa'), ...owner })).id;
  }
  if (!person) person = await call('persons', {
    name: s(d, 'nome'), org_id: orgId, ...owner,
    email: [{ value: email, primary: true, label: 'work' }],
    phone: [{ value: s(d, 'telefone'), primary: true, label: 'work' }],
  });
  const lead = await call('leads', { title: `Diagnóstico: ${s(d, 'empresa', 80)} (nota ${r.letra}, ${r.nota}/100)`, person_id: person.id, organization_id: orgId, ...owner });

  const ordem = { critico: 0, atencao: 1, info: 2, ok: 3 };
  const achados = [...r.itens].sort((a, b) => ordem[a.status] - ordem[b.status]);
  const nota = [
    `<b>Origem:</b> diagnostico (${esc(s(d, 'origem', 300) || '/diagnostico')})`,
    `<b>Domínio analisado:</b> ${esc(r.dominio)} · <b>Nota:</b> ${r.letra} (${r.nota}/100) · ${r.contagem.critico} crítico(s), ${r.contagem.atencao} atenção, ${r.contagem.ok} ok`,
    `<b>Contato:</b> ${esc(s(d, 'nome'))}${d.cargo ? ', ' + esc(s(d, 'cargo')) : ''} · ${esc(email)}${emailLivre(email) ? ' (e-mail pessoal)' : ''} · ${esc(s(d, 'telefone'))}${d.colaboradores ? ' · ' + esc(s(d, 'colaboradores')) + ' colaboradores' : ''}`,
    '<br><b>Achados</b>',
    ...achados.map((i) => `<b>[${ROT[i.status]}] ${esc(i.titulo)}</b>: ${esc(i.detalhe)}${i.recomendacao ? ' <i>Correção: ' + esc(i.recomendacao) + '</i>' : ''}`),
    '<br><i>Abordagem sugerida: comece pelos itens críticos acima; o relatório em PDF está anexado ao lead.</i>',
  ].join('<br>');
  await call('notes', { lead_id: lead.id, content: nota });

  try {
    const fd = new FormData();
    fd.append('file', new Blob([pdf], { type: 'application/pdf' }), `diagnostico-${r.dominio}.pdf`);
    fd.append('lead_id', lead.id);
    const up = await fetch(url('files'), { method: 'POST', body: fd });
    if (!up.ok) console.error('Pipedrive anexo', up.status, (await up.text()).slice(0, 300));
  } catch (e) { console.error('Pipedrive anexo', e); }
  return lead.id;
}

/* ---------- e-mail (fica ativo quando o Resend for configurado) ---------- */
async function email(d, r, pdf) {
  const key = process.env.RESEND_API_KEY, to = process.env.LEAD_TO;
  if (!key || !to) return 'sem e-mail';
  const from = process.env.LEAD_FROM || 'Site Cronix <onboarding@resend.dev>';
  const enviar = async (body) => {
    const rr = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from, ...body }) });
    if (!rr.ok) throw new Error(`Resend ${rr.status} ${await rr.text()}`);
  };
  const anexo = [{ filename: `diagnostico-${r.dominio}.pdf`, content: pdf.toString('base64') }];
  await enviar({
    to: to.split(',').map((x) => x.trim()), reply_to: s(d, 'email'),
    subject: `Diagnóstico do site: ${s(d, 'empresa', 100)} (nota ${r.letra}, ${r.nota}/100)`,
    html: `<h2>Novo lead pelo diagnóstico de exposição</h2><p><b>${esc(s(d, 'nome'))}</b> · ${esc(s(d, 'email'))} · ${esc(s(d, 'telefone'))}<br>${esc(s(d, 'empresa'))} · domínio ${esc(r.dominio)} · nota ${r.letra} (${r.nota}/100)</p>`,
    attachments: anexo,
  });
  if (process.env.LEAD_FROM) await enviar({
    to: [s(d, 'email')],
    subject: `Seu diagnóstico de exposição: ${r.dominio}`,
    html: `<p>Olá, ${esc(s(d, 'nome').split(' ')[0])}!</p><p>Segue em anexo o relatório do diagnóstico de exposição de <b>${esc(r.dominio)}</b>, com nota <b>${r.letra} (${r.nota}/100)</b> e as recomendações de correção.</p><p>Se quiser revisar os resultados com um especialista, é só responder este e-mail.</p><p>Equipe Cronix Security</p>`,
    attachments: anexo,
  });
  return 'enviado';
}

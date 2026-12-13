// Recebe o formulário "Fale Conosco" e envia o lead por e-mail via Resend.
// Também cria Pessoa + Organização + Lead (com nota) no Pipedrive.
// Variáveis de ambiente na Vercel: RESEND_API_KEY, LEAD_TO (e-mail do comercial), LEAD_FROM (opcional), PIPEDRIVE_API_TOKEN.
const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).slice(0, 2000);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const d = req.body || {};
  if (d.website) return res.status(200).json({ ok: true }); // robô preencheu o campo invisível
  if (!d.nome || !d.email || !d.telefone || !d.empresa || !d.lgpd) return res.status(400).json({ ok: false, erro: 'campos obrigatórios' });

  const campos = ['nome', 'email', 'telefone', 'empresa', 'cargo', 'colaboradores', 'interesse', 'preferencia', 'mensagem', 'origem'];
  console.log('Novo lead', JSON.stringify(Object.fromEntries(campos.map((k) => [k, String(d[k] ?? '').slice(0, 2000)]))));

  const [pd, mail] = await Promise.allSettled([pipedrive(d, campos), email(d, campos)]);
  if (pd.status === 'rejected') console.error('Pipedrive falhou', pd.reason);
  if (mail.status === 'rejected') console.error('E-mail falhou', mail.reason);
  const st = (x) => (x.status === 'fulfilled' ? String(x.value) : 'erro: ' + String(x.reason?.message || x.reason).slice(0, 300));
  return res.status(200).json({ ok: true, crm: st(pd), email: st(mail) });
}

async function pipedrive(d, campos) {
  const t = process.env.PIPEDRIVE_API_TOKEN;
  if (!t) return 'sem token';
  const call = async (path, body) => {
    const r = await fetch(`https://api.pipedrive.com/v1/${path}?api_token=${encodeURIComponent(t)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.success) throw new Error(`${path} ${r.status} ${JSON.stringify(j).slice(0, 300)}`);
    return j.data;
  };
  const s = (k, n = 200) => String(d[k] ?? '').slice(0, n);
  const org = await call('organizations', { name: s('empresa') });
  const person = await call('persons', {
    name: s('nome'), org_id: org.id,
    email: [{ value: s('email'), primary: true, label: 'work' }],
    phone: [{ value: s('telefone'), primary: true, label: 'work' }],
  });
  const lead = await call('leads', { title: `Site: ${s('empresa', 100)}`, person_id: person.id, organization_id: org.id });
  await call('notes', { lead_id: lead.id, content: campos.map((k) => `<b>${k}:</b> ${esc(d[k])}`).join('<br>') });
  return lead.id;
}

async function email(d, campos) {
  const key = process.env.RESEND_API_KEY, to = process.env.LEAD_TO;
  if (!key || !to) return 'sem e-mail';

  const html = '<h2>Novo contato pelo site</h2><table>' + campos.map((k) => `<tr><td><b>${k}</b></td><td>${esc(d[k])}</td></tr>`).join('') + '</table>';
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.LEAD_FROM || 'Site Cronix <onboarding@resend.dev>',
      to: to.split(',').map((s) => s.trim()),
      reply_to: String(d.email).slice(0, 200),
      subject: `Lead do site: ${String(d.empresa).slice(0, 100)} (${String(d.nome).slice(0, 100)})`,
      html,
    }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status} ${await r.text()}`);
  return 'enviado';
}

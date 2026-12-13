// Recebe o formulário "Fale Conosco" e envia o lead por e-mail via Resend.
// Variáveis de ambiente na Vercel: RESEND_API_KEY, LEAD_TO (e-mail do comercial), LEAD_FROM (opcional).
const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).slice(0, 2000);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const d = req.body || {};
  if (!d.nome || !d.email || !d.telefone || !d.empresa || !d.lgpd) return res.status(400).json({ ok: false, erro: 'campos obrigatórios' });

  const campos = ['nome', 'email', 'telefone', 'empresa', 'cargo', 'colaboradores', 'interesse', 'preferencia', 'mensagem'];
  console.log('Novo lead', JSON.stringify(Object.fromEntries(campos.map((k) => [k, String(d[k] ?? '').slice(0, 2000)]))));

  const key = process.env.RESEND_API_KEY, to = process.env.LEAD_TO;
  if (!key || !to) return res.status(200).json({ ok: true, aviso: 'e-mail não configurado' });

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
  if (!r.ok) { console.error('Resend falhou', r.status, await r.text()); return res.status(502).json({ ok: false }); }
  return res.status(200).json({ ok: true });
}

// Diagnóstico de exposição: SÓ checagens passivas e públicas.
// Consulta DNS (SPF, DMARC, DKIM, MX, MTA-STS, CAA, DNSSEC), abre o site como um navegador
// (certificado e cabeçalhos HTTP) e consulta a lista pública de vazamentos do Have I Been Pwned.
// Nada de varredura de portas, força bruta ou teste invasivo.
import dns from 'node:dns';
import net from 'node:net';
import tls from 'node:tls';
import http from 'node:http';
import https from 'node:https';
import { domainToASCII } from 'node:url';

const R = new dns.promises.Resolver({ timeout: 3000, tries: 2 });
const UA = 'CronixDiagnostico/1.0 (+https://www.cronixsecurity.com.br/diagnostico)';

const LIVRES = new Set(['gmail.com', 'googlemail.com', 'hotmail.com', 'outlook.com', 'live.com', 'msn.com', 'yahoo.com', 'yahoo.com.br', 'icloud.com', 'me.com', 'uol.com.br', 'bol.com.br', 'terra.com.br', 'ig.com.br', 'globo.com', 'globomail.com', 'r7.com', 'proton.me', 'protonmail.com', 'aol.com', 'zoho.com', 'gmx.com', 'yandex.com', 'mail.com']);
export const emailLivre = (e) => LIVRES.has(String(e).split('@').pop().toLowerCase().trim());

/** Normaliza o que o visitante digitou ("https://www.Empresa.com.br/x", "eu@empresa.com.br") em "empresa.com.br". */
export function normalizarDominio(entrada) {
  let s = String(entrada || '').trim().toLowerCase();
  if (s.includes('@')) s = s.split('@').pop();
  s = s.replace(/^[a-z]+:\/\//, '').split(/[/?#]/)[0].replace(/:\d+$/, '').replace(/\.$/, '');
  s = s.replace(/^www\./, '');
  s = domainToASCII(s);
  if (!s || s.length > 253 || net.isIP(s)) return null;
  const labels = s.split('.');
  if (labels.length < 2 || !/^(xn--)?[a-z]{2,}[a-z0-9-]*$/.test(labels.at(-1))) return null;
  if (!labels.every((l) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(l))) return null;
  if (/(^|\.)(local|localhost|internal|lan|home|corp|test|example|invalid)$/.test(s)) return null;
  return s;
}

/* ---------- proteção contra SSRF: só conectamos em IPs públicos ---------- */
function ipPrivado(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 192 && b === 0) || (a === 198 && (b === 18 || b === 19));
  }
  const x = ip.toLowerCase();
  if (x.startsWith('::ffff:')) return ipPrivado(x.slice(7));
  return x === '::' || x === '::1' || /^f[cd]/.test(x) || /^fe[89ab]/.test(x) || x.startsWith('ff') || x.startsWith('64:ff9b') || x.startsWith('2001:db8');
}
async function ipPublico(host) {
  const ips = [...(await R.resolve4(host).catch(() => [])), ...(await R.resolve6(host).catch(() => []))];
  if (!ips.length) return null;
  if (ips.some(ipPrivado)) throw new Error('aponta para endereço interno');
  return ips.find((i) => net.isIPv4(i)) || ips[0];
}

const comTempo = (p, ms, msg = 'tempo esgotado') => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(msg)), ms))]);

/** GET simples, preso ao IP já validado, sem seguir redirecionamento. */
function pedir(url, ip, ms = 6000) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const lib = u.protocol === 'https:' ? https : http;
    const fam = net.isIPv6(ip) ? 6 : 4;
    const req = lib.request(u, {
      method: 'GET', timeout: ms, rejectUnauthorized: false, agent: false,
      headers: { 'User-Agent': UA, Accept: 'text/html,*/*' },
      lookup: (_h, o, cb) => (o && o.all ? cb(null, [{ address: ip, family: fam }]) : cb(null, ip, fam)),
    }, (res) => {
      const sock = res.socket;
      const out = { status: res.statusCode, headers: res.headers, autorizado: sock.authorized, erroCert: sock.authorizationError, protocolo: sock.getProtocol?.(), cert: sock.getPeerCertificate?.() };
      res.resume(); res.destroy();
      resolve(out);
    });
    req.on('timeout', () => req.destroy(new Error('tempo esgotado')));
    req.on('error', reject);
    req.end();
  });
}

/** Segue até 5 redirecionamentos, validando cada destino. */
async function navegar(url) {
  const cadeia = [];
  for (let i = 0; i < 6; i++) {
    const u = new URL(url);
    const ip = await ipPublico(u.hostname);
    if (!ip) throw new Error(`${u.hostname} não resolve`);
    const r = await pedir(url, ip);
    cadeia.push({ url, status: r.status });
    if (r.status >= 300 && r.status < 400 && r.headers.location) { url = new URL(r.headers.location, url).href; continue; }
    return { ...r, url, cadeia };
  }
  throw new Error('redirecionamentos demais');
}

const txt = async (n) => (await R.resolveTxt(n).catch(() => [])).map((p) => p.join(''));

/* ---------- checagens ---------- */
async function checarEmail(d) {
  const itens = [];
  const [mx, raiz, dmarcTxt, mtasts, tlsrpt] = await Promise.all([
    R.resolveMx(d).catch(() => []), txt(d), txt('_dmarc.' + d), txt('_mta-sts.' + d), txt('_smtp._tls.' + d),
  ]);
  const temMx = mx.length > 0;
  itens.push(temMx
    ? { id: 'mx', cat: 'E-mail', titulo: 'Servidores de e-mail (MX)', status: 'ok', peso: 0, pontos: 0, detalhe: `Recebe e-mail por ${mx.sort((a, b) => a.priority - b.priority).slice(0, 3).map((m) => m.exchange).join(', ')}.` }
    : { id: 'mx', cat: 'E-mail', titulo: 'Servidores de e-mail (MX)', status: 'info', peso: 0, pontos: 0, detalhe: 'O domínio não tem registro MX: não recebe e-mail. Mesmo assim, ele pode ser usado por golpistas para enviar e-mails falsos se SPF e DMARC não bloquearem.' });

  // SPF
  const spfs = raiz.filter((t) => /^v=spf1(\s|$)/i.test(t));
  let spf;
  if (!spfs.length) spf = { status: 'critico', pontos: 0, detalhe: 'Nenhum registro SPF publicado. Qualquer servidor no mundo pode enviar e-mail se passando pela sua empresa.', recomendacao: temMx ? 'Publique um TXT "v=spf1 include:<seu provedor> -all" listando só quem envia e-mail em nome do domínio.' : 'Como o domínio não envia e-mail, publique "v=spf1 -all".' };
  else if (spfs.length > 1) spf = { status: 'critico', pontos: 0, detalhe: `Há ${spfs.length} registros SPF. Pela norma isso invalida o SPF (permerror) e os provedores passam a ignorá-lo.`, recomendacao: 'Junte tudo em um único registro SPF.' };
  else {
    const s = spfs[0];
    const all = (s.match(/\s([~?+-]?)all\b/i) || [])[1];
    const consultas = (s.match(/\b(include:|a\b|a:|mx\b|mx:|ptr|exists:|redirect=)/gi) || []).length;
    if (all === '-') spf = { status: 'ok', pontos: 12, detalhe: 'SPF publicado com política estrita (-all).' };
    else if (all === '~') spf = { status: 'ok', pontos: 10, detalhe: 'SPF publicado com softfail (~all). Funciona bem junto com DMARC em quarentena ou rejeição.', recomendacao: 'Com o DMARC já em quarentena ou rejeição, considere passar para -all.' };
    else if (all === '?' || all === undefined) spf = { status: 'atencao', pontos: 4, detalhe: 'SPF publicado, mas neutro (?all ou sem "all"): não diz aos provedores para recusar remetentes falsos.', recomendacao: 'Termine o registro com -all ou ~all.' };
    else spf = { status: 'critico', pontos: 0, detalhe: 'O SPF termina com +all, o que autoriza qualquer servidor a enviar e-mail pelo domínio.', recomendacao: 'Troque +all por -all imediatamente.' };
    if (consultas > 10) { spf.status = 'atencao'; spf.pontos = Math.min(spf.pontos, 6); spf.detalhe += ` O registro faz ${consultas} consultas de DNS no primeiro nível, acima do limite de 10 da norma.`; spf.recomendacao = 'Reduza os includes (achatamento de SPF) para ficar abaixo de 10 consultas.'; }
    spf.evidencia = s;
  }
  itens.push({ id: 'spf', cat: 'E-mail', titulo: 'SPF (quem pode enviar e-mail pelo domínio)', peso: 12, ...spf });

  // DMARC
  const dm = dmarcTxt.find((t) => /^v=DMARC1/i.test(t));
  let dmarc;
  if (!dm) dmarc = { status: 'critico', pontos: 0, detalhe: 'Sem DMARC. Os provedores não sabem o que fazer com e-mails falsos em nome da empresa, e você não recebe relatório de quem está usando o domínio.', recomendacao: 'Publique em _dmarc um TXT "v=DMARC1; p=none; rua=mailto:<endereço>" para monitorar e evolua para p=quarantine e p=reject.' };
  else {
    const tag = (k) => ((dm.match(new RegExp(`(?:^|;)\\s*${k}\\s*=\\s*([^;]+)`, 'i')) || [])[1] || '').trim().toLowerCase();
    const p = tag('p'), pct = Number(tag('pct') || 100), rua = tag('rua');
    if (p === 'reject') dmarc = { status: 'ok', pontos: pct < 100 ? 13 : 15, detalhe: `DMARC em rejeição (p=reject${pct < 100 ? `, só ${pct}% dos e-mails` : ''}). E-mails falsos são recusados.` };
    else if (p === 'quarantine') dmarc = { status: 'ok', pontos: pct < 100 ? 10 : 12, detalhe: `DMARC em quarentena (p=quarantine${pct < 100 ? `, só ${pct}% dos e-mails` : ''}). E-mails falsos vão para o spam.`, recomendacao: 'Quando os relatórios estiverem limpos, avance para p=reject.' };
    else dmarc = { status: 'atencao', pontos: 5, detalhe: 'DMARC só em monitoramento (p=none): os e-mails falsos continuam sendo entregues.', recomendacao: 'Analise os relatórios e avance para p=quarantine e depois p=reject.' };
    if (!rua) { dmarc.detalhe += ' Sem endereço de relatórios (rua), ninguém vê as tentativas de falsificação.'; dmarc.recomendacao = (dmarc.recomendacao ? dmarc.recomendacao + ' ' : '') + 'Inclua rua=mailto:<endereço> para receber os relatórios.'; }
    dmarc.evidencia = dm;
  }
  itens.push({ id: 'dmarc', cat: 'E-mail', titulo: 'DMARC (política contra e-mail falso)', peso: 15, ...dmarc });

  // DKIM nos seletores mais comuns (Microsoft 365, Google, provedores de marketing)
  const SEL = ['selector1', 'selector2', 'google', 'default', 'dkim', 'k1', 'k2', 's1', 's2', 'mail', 'smtp', 'zoho', 'mandrill', 'mxvault', 'sendgrid', 'smtpapi', 'everlytic', 'cm', 'pm', 'protonmail', 'hs1', 'hs2', 'amazonses', 'locaweb', 'kinghost'];
  const achados = (await Promise.all(SEL.map(async (s) => {
    const n = `${s}._domainkey.${d}`;
    const t = await txt(n);
    if (t.some((x) => /v=DKIM1|k=rsa|p=/i.test(x))) return s;
    const c = await R.resolveCname(n).catch(() => []);
    return c.length ? s : null;
  }))).filter(Boolean);
  itens.push(achados.length
    ? { id: 'dkim', cat: 'E-mail', titulo: 'DKIM (assinatura dos e-mails)', status: 'ok', peso: 8, pontos: 8, detalhe: `Chave DKIM encontrada (seletor ${achados.join(', ')}). Os e-mails saem assinados.` }
    : { id: 'dkim', cat: 'E-mail', titulo: 'DKIM (assinatura dos e-mails)', status: 'atencao', peso: temMx ? 8 : 0, pontos: 0, detalhe: 'Não encontramos chave DKIM nos seletores mais usados. Pode existir com um seletor próprio; confirme no seu provedor de e-mail.', recomendacao: 'Ative a assinatura DKIM no Microsoft 365, Google Workspace ou no seu provedor e publique a chave no DNS.' });

  // MTA-STS e TLS-RPT
  const sts = mtasts.some((t) => /^v=STSv1/i.test(t)), rpt = tlsrpt.some((t) => /^v=TLSRPTv1/i.test(t));
  if (temMx) itens.push(sts
    ? { id: 'mtasts', cat: 'E-mail', titulo: 'MTA-STS (e-mail sempre criptografado)', status: 'ok', peso: 5, pontos: rpt ? 5 : 4, detalhe: `MTA-STS publicado${rpt ? ' e relatórios TLS-RPT ativos' : ', mas sem relatórios TLS-RPT'}.` }
    : { id: 'mtasts', cat: 'E-mail', titulo: 'MTA-STS (e-mail sempre criptografado)', status: 'atencao', peso: 5, pontos: 0, detalhe: 'Sem MTA-STS: um atacante no caminho pode forçar a entrega dos seus e-mails sem criptografia.', recomendacao: 'Publique a política MTA-STS (_mta-sts e mta-sts.<domínio>/.well-known/mta-sts.txt) e o TLS-RPT.' });
  return itens;
}

async function checarDns(d) {
  const [caa, ad] = await Promise.all([
    R.resolveCaa(d).catch(() => []),
    comTempo(fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(d)}&type=SOA&do=1`, { headers: { Accept: 'application/dns-json' } }).then((r) => r.json()), 4000).then((j) => (j.Status === 0 ? !!j.AD : null)).catch(() => null),
  ]);
  const itens = [];
  if (ad !== null) itens.push(ad
    ? { id: 'dnssec', cat: 'DNS', titulo: 'DNSSEC (DNS assinado)', status: 'ok', peso: 5, pontos: 5, detalhe: 'O domínio é assinado com DNSSEC: respostas falsas de DNS são detectadas.' }
    : { id: 'dnssec', cat: 'DNS', titulo: 'DNSSEC (DNS assinado)', status: 'atencao', peso: 5, pontos: 0, detalhe: 'O domínio não usa DNSSEC, o que facilita desviar visitantes ou e-mails com respostas de DNS falsas.', recomendacao: 'Ative o DNSSEC no seu provedor de DNS e publique o registro DS no Registro.br ou registrador.' });
  const emissores = caa.filter((c) => c.issue || c.issuewild).map((c) => c.issue || c.issuewild);
  itens.push(emissores.length
    ? { id: 'caa', cat: 'DNS', titulo: 'CAA (quem pode emitir certificado)', status: 'ok', peso: 5, pontos: 5, detalhe: `Só ${[...new Set(emissores)].join(', ')} podem emitir certificados para o domínio.` }
    : { id: 'caa', cat: 'DNS', titulo: 'CAA (quem pode emitir certificado)', status: 'atencao', peso: 5, pontos: 0, detalhe: 'Sem registro CAA: qualquer autoridade certificadora pode emitir um certificado para o seu domínio.', recomendacao: 'Publique CAA autorizando só a autoridade que você usa (ex.: 0 issue "letsencrypt.org").' });
  return itens;
}

async function checarWeb(d) {
  const itens = [];
  let site, alvo;
  for (const h of [d, 'www.' + d]) {
    try { site = await navegar(`https://${h}/`); alvo = h; break; } catch (e) { site = { erro: e.message }; }
  }
  if (!alvo) {
    itens.push({ id: 'https', cat: 'Site', titulo: 'Site com HTTPS', status: 'critico', peso: 12, pontos: 0, detalhe: `Não conseguimos abrir https://${d} nem https://www.${d} (${site.erro}).`, recomendacao: 'Se a empresa tem site, publique-o com HTTPS e um certificado válido.' });
    return itens;
  }
  const host = new URL(site.url).hostname;
  // certificado do endereço final
  const ip = await ipPublico(host).catch(() => null);
  let c = site, dias = null;
  if (ip) c = await comTempo(new Promise((res, rej) => {
    const s = tls.connect({ host: ip, port: 443, servername: host, rejectUnauthorized: false, ALPNProtocols: ['http/1.1'] }, () => {
      res({ autorizado: s.authorized, erroCert: s.authorizationError, protocolo: s.getProtocol(), cert: s.getPeerCertificate() }); s.end();
    });
    s.on('error', rej);
  }), 6000).catch(() => site);
  const cert = c.cert || {};
  if (cert.valid_to) dias = Math.floor((new Date(cert.valid_to) - Date.now()) / 864e5);
  const emissor = cert.issuer?.O || cert.issuer?.CN || '';
  let https1;
  if (!c.autorizado) https1 = { status: 'critico', pontos: 0, detalhe: `O certificado de ${host} não é válido (${c.erroCert || 'erro de verificação'}). Navegadores mostram alerta e o tráfego fica vulnerável a interceptação.`, recomendacao: 'Instale um certificado válido para o nome do site (Let\'s Encrypt é gratuito).' };
  else if (dias !== null && dias < 15) https1 = { status: 'critico', pontos: 4, detalhe: `Certificado válido, mas vence em ${dias} dias (${new Date(cert.valid_to).toLocaleDateString('pt-BR')}).`, recomendacao: 'Renove o certificado agora e ative a renovação automática.' };
  else if (dias !== null && dias < 30) https1 = { status: 'atencao', pontos: 9, detalhe: `Certificado válido, vence em ${dias} dias (${new Date(cert.valid_to).toLocaleDateString('pt-BR')}).`, recomendacao: 'Programe a renovação ou ative a renovação automática.' };
  else https1 = { status: 'ok', pontos: 12, detalhe: `Certificado válido${emissor ? ` emitido por ${emissor}` : ''}${dias !== null ? `, vence em ${dias} dias` : ''}.` };
  itens.push({ id: 'https', cat: 'Site', titulo: 'Certificado HTTPS', peso: 12, ...https1 });

  const prot = c.protocolo || site.protocolo || '';
  if (prot) itens.push(/TLSv1\.[23]/.test(prot)
    ? { id: 'tls', cat: 'Site', titulo: 'Versão do TLS', status: 'ok', peso: 3, pontos: 3, detalhe: `Conexão negociada em ${prot}.` }
    : { id: 'tls', cat: 'Site', titulo: 'Versão do TLS', status: 'critico', peso: 3, pontos: 0, detalhe: `O servidor negociou ${prot}, versão obsoleta e insegura.`, recomendacao: 'Desative TLS 1.0 e 1.1; use TLS 1.2 e 1.3.' });

  // HTTP -> HTTPS
  try {
    const ip80 = await ipPublico(alvo);
    const r = await pedir(`http://${alvo}/`, ip80, 5000);
    const loc = r.headers.location || '';
    itens.push(r.status >= 300 && r.status < 400 && /^https:/i.test(new URL(loc, `http://${alvo}/`).href)
      ? { id: 'redir', cat: 'Site', titulo: 'Redireciona HTTP para HTTPS', status: 'ok', peso: 5, pontos: 5, detalhe: 'Quem digita o endereço sem https é levado para a versão segura.' }
      : { id: 'redir', cat: 'Site', titulo: 'Redireciona HTTP para HTTPS', status: 'atencao', peso: 5, pontos: 0, detalhe: `O endereço http://${alvo} responde sem levar para HTTPS (código ${r.status}).`, recomendacao: 'Configure redirecionamento 301 de todo HTTP para HTTPS.' });
  } catch { itens.push({ id: 'redir', cat: 'Site', titulo: 'Redireciona HTTP para HTTPS', status: 'ok', peso: 5, pontos: 5, detalhe: 'A porta HTTP sem criptografia não responde: o site só é servido por HTTPS.' }); }

  const H = site.headers || {};
  const hsts = H['strict-transport-security'];
  const maxAge = Number((String(hsts || '').match(/max-age=(\d+)/i) || [])[1] || 0);
  itens.push(!hsts
    ? { id: 'hsts', cat: 'Site', titulo: 'HSTS (força HTTPS no navegador)', status: 'atencao', peso: 6, pontos: 0, detalhe: 'Sem HSTS: um atacante na mesma rede (Wi-Fi público, por exemplo) pode rebaixar a conexão para HTTP.', recomendacao: 'Envie o cabeçalho Strict-Transport-Security: max-age=31536000; includeSubDomains.' }
    : maxAge < 15552000
      ? { id: 'hsts', cat: 'Site', titulo: 'HSTS (força HTTPS no navegador)', status: 'atencao', peso: 6, pontos: 3, detalhe: `HSTS ativo, mas com validade curta (${Math.round(maxAge / 86400)} dias).`, recomendacao: 'Aumente o max-age para pelo menos 6 meses (15552000).', evidencia: hsts }
      : { id: 'hsts', cat: 'Site', titulo: 'HSTS (força HTTPS no navegador)', status: 'ok', peso: 6, pontos: 6, detalhe: `HSTS ativo por ${Math.round(maxAge / 86400)} dias.`, evidencia: hsts });
  const csp = H['content-security-policy'];
  itens.push(csp
    ? { id: 'csp', cat: 'Site', titulo: 'Content-Security-Policy', status: 'ok', peso: 5, pontos: 5, detalhe: 'Política de conteúdo (CSP) publicada, o que limita ataques de injeção de script (XSS).' }
    : { id: 'csp', cat: 'Site', titulo: 'Content-Security-Policy', status: 'atencao', peso: 5, pontos: 0, detalhe: 'Sem CSP: se alguém conseguir injetar um script no site, o navegador executa sem restrição.', recomendacao: 'Publique uma Content-Security-Policy, começando em modo Report-Only.' });
  const frame = H['x-frame-options'] || /frame-ancestors/i.test(csp || '');
  itens.push(frame
    ? { id: 'xfo', cat: 'Site', titulo: 'Proteção contra clickjacking', status: 'ok', peso: 3, pontos: 3, detalhe: 'O site não pode ser embutido em páginas de terceiros.' }
    : { id: 'xfo', cat: 'Site', titulo: 'Proteção contra clickjacking', status: 'atencao', peso: 3, pontos: 0, detalhe: 'O site pode ser embutido em outra página para enganar o usuário (clickjacking).', recomendacao: 'Envie X-Frame-Options: SAMEORIGIN ou frame-ancestors na CSP.' });
  const nos = /nosniff/i.test(H['x-content-type-options'] || '');
  itens.push({ id: 'xcto', cat: 'Site', titulo: 'X-Content-Type-Options', status: nos ? 'ok' : 'atencao', peso: 2, pontos: nos ? 2 : 0, detalhe: nos ? 'Cabeçalho nosniff presente.' : 'Sem nosniff: o navegador pode interpretar arquivos com o tipo errado.', ...(nos ? {} : { recomendacao: 'Envie X-Content-Type-Options: nosniff.' }) });
  const rp = H['referrer-policy'];
  itens.push({ id: 'refpol', cat: 'Site', titulo: 'Referrer-Policy', status: rp ? 'ok' : 'atencao', peso: 2, pontos: rp ? 2 : 0, detalhe: rp ? `Referrer-Policy: ${rp}.` : 'Sem Referrer-Policy: endereços internos podem vazar para sites de terceiros.', ...(rp ? {} : { recomendacao: 'Envie Referrer-Policy: strict-origin-when-cross-origin.' }) });
  const banner = [H.server, H['x-powered-by'], H['x-aspnet-version']].filter(Boolean).join(' · ');
  const versao = /\d+\.\d+/.test(banner);
  itens.push(versao
    ? { id: 'banner', cat: 'Site', titulo: 'Exposição de versão do servidor', status: 'atencao', peso: 2, pontos: 0, detalhe: `O servidor anuncia a tecnologia e a versão (${banner.slice(0, 120)}), o que ajuda o atacante a escolher a falha certa.`, recomendacao: 'Oculte versões nos cabeçalhos Server e X-Powered-By.' }
    : { id: 'banner', cat: 'Site', titulo: 'Exposição de versão do servidor', status: 'ok', peso: 2, pontos: 2, detalhe: 'O servidor não anuncia versões de software.' });
  return itens;
}

async function checarVazamentos(d) {
  try {
    const r = await comTempo(fetch(`https://haveibeenpwned.com/api/v3/breaches?domain=${encodeURIComponent(d)}`, { headers: { 'User-Agent': UA } }), 5000);
    if (!r.ok) throw new Error(String(r.status));
    const lista = await r.json();
    if (!lista.length) return [{ id: 'vazamentos', cat: 'Vazamentos', titulo: 'Vazamentos públicos do domínio', status: 'ok', peso: 5, pontos: 5, detalhe: 'O domínio não aparece na base pública de vazamentos do Have I Been Pwned.' }];
    const n = lista.reduce((s, b) => s + (b.PwnCount || 0), 0);
    return [{ id: 'vazamentos', cat: 'Vazamentos', titulo: 'Vazamentos públicos do domínio', status: 'critico', peso: 5, pontos: 0, detalhe: `O domínio aparece em ${lista.length} vazamento(s) público(s): ${lista.slice(0, 4).map((b) => `${b.Title} (${String(b.BreachDate).slice(0, 4)})`).join(', ')}, com ${n.toLocaleString('pt-BR')} contas expostas.`, recomendacao: 'Force a troca de senhas, ative MFA para todos e monitore o uso das credenciais vazadas.' }];
  } catch {
    return [{ id: 'vazamentos', cat: 'Vazamentos', titulo: 'Vazamentos públicos do domínio', status: 'info', peso: 0, pontos: 0, detalhe: 'A base pública de vazamentos não respondeu agora; este item ficou fora da nota.' }];
  }
}

export const LETRAS = [[90, 'A'], [75, 'B'], [60, 'C'], [40, 'D'], [0, 'F']];

export async function diagnosticar(entrada) {
  const dominio = normalizarDominio(entrada);
  if (!dominio) throw Object.assign(new Error('Digite um domínio válido, por exemplo suaempresa.com.br.'), { publico: true });
  if (LIVRES.has(dominio)) throw Object.assign(new Error('Esse é um provedor de e-mail gratuito. Digite o domínio da sua empresa.'), { publico: true });
  const existe = await Promise.all([R.resolveNs(dominio).catch(() => []), R.resolve4(dominio).catch(() => []), R.resolveMx(dominio).catch(() => [])]);
  if (!existe.some((x) => x.length)) throw Object.assign(new Error(`Não encontramos o domínio ${dominio} no DNS. Confira se está escrito certo.`), { publico: true });

  const partes = await Promise.all([checarEmail(dominio), checarWeb(dominio).catch((e) => [{ id: 'https', cat: 'Site', titulo: 'Site com HTTPS', status: 'info', peso: 0, pontos: 0, detalhe: `Não foi possível analisar o site (${e.message}).` }]), checarDns(dominio), checarVazamentos(dominio)]);
  const itens = partes.flat();
  const peso = itens.reduce((s, i) => s + i.peso, 0), pts = itens.reduce((s, i) => s + i.pontos, 0);
  const nota = peso ? Math.round((pts / peso) * 100) : 0;
  const letra = LETRAS.find(([m]) => nota >= m)[1];
  const contagem = { critico: 0, atencao: 0, ok: 0 };
  for (const i of itens) if (i.status in contagem) contagem[i.status]++;
  return { dominio, nota, letra, contagem, itens, data: new Date().toISOString() };
}

/** Versão de vitrine: mostra o que foi checado e o status, sem detalhes nem recomendações. */
export const resumo = (r) => ({ dominio: r.dominio, nota: r.nota, letra: r.letra, contagem: r.contagem, itens: r.itens.map(({ id, cat, titulo, status }) => ({ id, cat, titulo, status })) });

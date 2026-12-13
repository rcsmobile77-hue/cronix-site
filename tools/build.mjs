// Gera /solucoes, /blog e sitemap.xml a partir de tools/solucoes.mjs e tools/artigos.mjs.
// Uso: node tools/build.mjs   (rodar na raiz do repositório e commitar o resultado)
import { writeFileSync, mkdirSync } from 'node:fs';
import { SOL, CATS } from './solucoes.mjs';
import { ART as GUIAS } from './artigos.mjs';
import { RADAR } from './radar.mjs';

const SITE = 'https://www.cronixsecurity.com.br';
const PUB = '2026-12-13'; // data dos guias que não têm "data"
const HOJE = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); // dia em Brasília
// Radar diário (mais recentes primeiro) seguido dos guias permanentes.
const ART = [...RADAR, ...GUIAS].map((a) => ({ data: PUB, ...a })).sort((a, b) => (a.data < b.data ? 1 : a.data > b.data ? -1 : 0));
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const dataBR = (d) => { const [y, m, dd] = d.split('-'); return `${+dd} de ${MESES[m - 1]} de ${y}`; };
const V = { 'SentinelOne': 'sentinelone', 'TrendAI': 'trendmicro', 'Check Point': 'checkpoint', 'Palo Alto': 'paloalto', 'Zscaler': 'zscaler', 'Orca Security': 'orca', 'Cryptalic': 'cryptalic', 'Vicarius': 'vicarius', 'VU': 'vu', 'Proofpoint': 'proofpoint', 'Beephish': 'beephish' };
const VN = { 'Palo Alto': 'Palo Alto Networks', 'VU': 'VU Security' };
const strip = (s) => s.replace(/<[^>]+>/g, '');
const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/"/g, '&quot;');
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const ORG = { '@type': 'Organization', '@id': SITE + '/#org', name: 'Cronix Security', url: SITE + '/', logo: SITE + '/img/logo-v-color.png' };
const crumbLD = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });
const crumb = (items) => `<div class="crumb" role="navigation" aria-label="Você está em">${items.map(([n, u], i) => (i < items.length - 1 ? `<a href="${u}">${n}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${n}</span>`)).join('')}</div>`;

const head = ({ title, desc, path, type = 'website', extra = '' }) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Cronix Security">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/img/og-cronix.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/img/og-cronix.png">
<meta name="theme-color" content="#19002C">
<link rel="icon" href="/img/logo-v-color.png">
<link rel="preload" href="/fonts/avenir-black.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
${extra}
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>`;

const nav = (cur) => `<nav><div class="w">
<a class="logo" href="/"><img src="/img/logo-h-dark.png" alt="Cronix Cyber Security" width="194" height="34"></a>
<button class="mtog" type="button" aria-expanded="false" aria-label="Abrir menu">Menu</button>
<div class="menu"><a href="/solucoes"${cur === 'sol' ? ' aria-current="page"' : ''}>Soluções</a><a href="/solucoes/pentest">Pentest</a><a href="/solucoes/recuperacao-de-ransomware-cryptalic">Cryptalic</a><a href="/blog"${cur === 'blog' ? ' aria-current="page"' : ''}>Radar de Ameaças</a><a href="/#porque">Por que a Cronix</a><a href="#contato">Contato</a></div>
<a class="btn o" href="#contato">Fale Conosco</a>
</div></nav>`;

const footer = `<footer><div class="w">
<div><a href="/"><img class="flogo" src="/img/logo-v-color.png" alt="Cronix Cyber Security" width="560" height="364" loading="lazy"></a></div>
<div><h4>Soluções</h4>${SOL.slice(0, 6).map((s) => `<a href="/solucoes/${s.slug}">${s.t}</a>`).join('')}</div>
<div><h4>&nbsp;</h4>${SOL.slice(6).map((s) => `<a href="/solucoes/${s.slug}">${s.t}</a>`).join('')}</div>
<div><h4>Radar de Ameaças</h4>${ART.slice(0, 5).map((a) => `<a href="/blog/${a.slug}">${a.card}</a>`).join('')}<a href="/blog">Todos os artigos</a></div>
<div><h4>Escritórios</h4><p><b>Américas · EUA</b><br>66 W Flagler St, 9th Floor, Suite 900, Miami, FL 33130</p><p><b>Europa · Portugal</b><br>Avenida da Liberdade 706, 1 Esq., Braga</p></div>
<div class="bt"><span>© 2026 Cronix Security. Todos os direitos reservados.</span><span>Monitoramento e resposta 24×7 · Managed Security Services</span></div>
</div></footer>
<script src="/js/site.js" defer></script>
</body>
</html>
`;

const form = (interesse, titulo = 'Conte o seu desafio. Um especialista comercial responde em até 24h.') => `<section class="ct" id="contato"><div class="w"><div class="cols">
<div class="rv"><span class="tag">Fale Conosco</span><h2 style="margin-top:16px">${titulo}</h2>
<p class="lead">Preencha o formulário e o nosso time comercial entra em contato para entender o seu ambiente e montar uma proposta sob medida. Sem compromisso.</p>
<ul><li>Diagnóstico gratuito da sua maturidade em segurança</li><li>Proposta personalizada para o seu ambiente</li><li>Demonstração das soluções e do Cryptalic</li><li>Plano de ação com ganhos rápidos</li></ul></div>
<form id="f" class="rv" novalidate>
<h3 style="font-size:24px">Fale Conosco</h3>
<div class="two"><label>Nome completo*<input id="fn" required autocomplete="name"></label><label>E-mail corporativo*<input id="fe" type="email" required autocomplete="email"></label></div>
<div class="two"><label>Telefone ou WhatsApp*<input id="ft" type="tel" required autocomplete="tel" placeholder="(11) 90000-0000"></label><label>Empresa*<input id="fc" required autocomplete="organization"></label></div>
<div class="two"><label>Cargo<input id="fr" autocomplete="organization-title"></label><label>Nº de colaboradores<select id="fs"><option value="">Selecione</option><option>Até 50</option><option>51 a 200</option><option>201 a 1.000</option><option>1.001 a 5.000</option><option>Mais de 5.000</option></select></label></div>
<label>Soluções de interesse<select id="fi"><option value="">Selecione</option>${SOL.map((s) => `<option${s.t === interesse ? ' selected' : ''}>${s.t}</option>`).join('')}</select></label>
<label>Como prefere o contato?<select id="fp"><option>Ligação</option><option>WhatsApp</option><option>E-mail</option><option>Reunião online</option></select></label>
<label>Mensagem<textarea id="fm" placeholder="Conte um pouco sobre o seu ambiente ou necessidade"></textarea></label>
<label class="ck"><input type="checkbox" id="fl" required> Autorizo a Cronix Security a entrar em contato e tratar meus dados conforme a LGPD.*</label>
<input id="fw" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">
<p id="err" role="alert"></p>
<button class="btn o" type="submit">Quero ser contatado</button>
<div id="ok" role="status"></div>
</form>
</div></div></section>`;

const vlogo = (v) => (V[v] ? `<div><img src="/vend/${V[v]}.svg" alt="${VN[v] || v}" loading="lazy"><span>${VN[v] || v}</span></div>` : `<div><span class="own">Time Cronix</span><span>Especialistas certificados (OSCP, CEH, CISSP)</span></div>`);
const artBy = Object.fromEntries(ART.map((a) => [a.slug, a]));
const solBy = Object.fromEntries(SOL.map((s) => [s.slug, s]));
const artCard = (a) => `<a class="post" href="/blog/${a.slug}"><div class="cv ${a.cor}"><b>${a.card}</b></div><div class="bd"><small><b>${a.tema}</b> · ${a.data.split('-').reverse().join('/')} · ${a.min} min</small><strong>${a.t}</strong><span>${a.resumo}</span><em>Ler artigo →</em></div></a>`;
const solCard = (s) => `<a class="lk" href="/solucoes/${s.slug}"><small>${s.cat}</small><strong>${s.t}</strong><span>${strip(s.lead).split('. ')[0]}.</span><div class="vs">${s.vend.map((v) => `<i>${VN[v] || v}</i>`).join('')}</div><em>Ver solução →</em></a>`;

const out = (p, html) => { mkdirSync(p.split('/').slice(0, -1).join('/') || '.', { recursive: true }); writeFileSync(p, html); };

/* páginas de solução */
for (const s of SOL) {
  const path = `/solucoes/${s.slug}`;
  const items = [['Início', '/'], ['Soluções', '/solucoes'], [s.t, path]];
  const extra = [
    ld({ '@context': 'https://schema.org', '@type': 'Service', name: s.t, serviceType: s.t, description: s.desc, url: SITE + path, category: s.cat, provider: ORG, areaServed: ['BR', 'US', 'PT'], availableLanguage: 'pt-BR' }),
    ld(crumbLD(items)),
    ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }),
  ].join('\n');
  const html = head({ title: `${s.seo} | Cronix Security`, desc: s.desc, path, extra }) + nav('sol') + `
<main>
<header class="ph"><div class="w">
<div>
${crumb(items)}
<span class="tag">${s.cat}</span>
<h1>${s.h1}</h1>
<p class="lead">${s.lead}</p>
<div class="cta"><a class="btn o" href="#contato">Falar com um especialista</a><a class="btn g" href="#como-funciona">Como funciona</a></div>
</div>
<aside class="box"><h2>O que está incluído</h2><ul class="chk">${s.box.map((b) => `<li>${b}</li>`).join('')}</ul>
<div class="mini"><div><b>24/7</b><span>SOC ativo</span></div><div><b>&lt;15min</b><span>Resposta a críticos</span></div><div><b>200+</b><span>Clientes</span></div></div></aside>
</div></header>

<section class="alt"><div class="w">
<div class="rv"><span class="tag">O desafio</span><h2 style="margin-top:16px">Por que isso importa agora</h2></div>
<div class="pains rv">${s.dores.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>
</div></section>

<section><div class="w">
<div class="rv"><span class="tag">A solução Cronix</span><h2 style="margin-top:16px">${s.t}, do jeito Cronix</h2><p class="lead">${s.vend[0] === 'Time Cronix' ? 'Executado pelo time de especialistas da Cronix, com gerente de conta dedicado e acompanhamento até o fim.' : 'Tecnologia dos líderes de mercado operada por especialistas, com gerente de conta dedicado e relatório executivo todo mês.'}</p></div>
<div class="feat rv">${s.inclui.map(([a, b]) => `<div><b>${a}</b><p>${b}</p></div>`).join('')}</div>
</div></section>

<section class="dark" id="como-funciona"><div class="w">
<div class="rv"><span class="tag">Como funciona</span><h2 style="margin-top:16px">Do diagnóstico à operação</h2></div>
<ol class="steps rv">${s.passos.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>
<div class="rv" style="margin-top:56px"><h3>${s.vend[0] === 'Time Cronix' ? 'Quem executa' : 'Tecnologias que operamos nesta solução'}</h3><div class="vlogos">${s.vend.map(vlogo).join('')}</div></div>
</div></section>

<section><div class="w two-col">
<div class="rv"><span class="tag">Perguntas frequentes</span><h2 style="margin-top:16px">Dúvidas sobre ${s.t}</h2><p class="lead">Não encontrou a sua? <a href="#contato" style="color:#FFB26B">Fale com um especialista</a>.</p></div>
<div class="faq rv">${s.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>

<section class="alt"><div class="w">
<div class="rv"><span class="tag">Continue lendo</span><h2 style="margin-top:16px">Do Radar de Ameaças</h2></div>
<div class="posts rv">${s.rel.map((r) => artCard(artBy[r])).join('')}</div>
<div class="rv" style="margin-top:48px"><h3>Outras soluções de ${s.cat.toLowerCase()} e relacionadas</h3>
<div class="links">${SOL.filter((x) => x !== s && (x.cat === s.cat || s.rel.some((r) => artBy[r].sol.includes(x.slug)))).slice(0, 3).map(solCard).join('')}</div></div>
</div></section>
</main>
${form(s.t)}
` + footer;
  out(`solucoes/${s.slug}.html`, html);
}

/* hub de soluções */
{
  const path = '/solucoes';
  const items = [['Início', '/'], ['Soluções', path]];
  const desc = 'Soluções de cibersegurança gerenciada da Cronix Security: SOC 24/7 e MDR, pentest, segurança em nuvem, Zero Trust, identidade, recuperação de ransomware, e-mail e LGPD/ISO 27001.';
  const extra = [ld(crumbLD(items)), ld({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: SOL.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/solucoes/${s.slug}`, name: s.t })) })].join('\n');
  const html = head({ title: 'Soluções de cibersegurança gerenciada | Cronix Security', desc, path, extra }) + nav('sol') + `
<main>
<header class="ph"><div class="w" style="grid-template-columns:1fr">
<div>${crumb(items)}<span class="tag">Soluções por categoria</span><h1>Uma defesa inteira, <em>organizada por camada.</em></h1>
<p class="lead">Operamos as melhores tecnologias do mercado e escolhemos a certa para o seu ambiente. Escolha a solução para ver como funciona, o que está incluído e as perguntas mais comuns.</p>
<div class="cta"><a class="btn o" href="#contato">Diagnóstico gratuito</a><a class="btn g" href="/blog">Radar de Ameaças</a></div></div>
</div></header>
<section style="padding-top:0"><div class="w">
${Object.keys(CATS).map((c) => `<div class="cgroup rv"><h2>${c}</h2><p>${CATS[c]}</p><div class="links">${SOL.filter((s) => s.cat === c).map(solCard).join('')}</div></div>`).join('\n')}
</div></section>
</main>
${form('', 'Não sabe por onde começar? Fazemos um diagnóstico gratuito.')}
` + footer;
  out('solucoes/index.html', html);
}

/* artigos */
for (const a of ART) {
  const path = `/blog/${a.slug}`;
  const items = [['Início', '/'], ['Radar de Ameaças', '/blog'], [a.card, path]];
  const toc = [...a.body.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map((m) => `<a href="#${m[1]}">${strip(m[2])}</a>`).join('');
  const extra = [
    ld({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.t, description: a.desc, datePublished: a.data, dateModified: a.data, inLanguage: 'pt-BR', mainEntityOfPage: SITE + path, image: SITE + '/img/og-cronix.png', author: { '@type': 'Organization', name: 'Equipe Cronix Security', url: SITE + '/' }, publisher: ORG }),
    ld(crumbLD(items)),
    `<meta property="article:published_time" content="${a.data}">`,
  ].join('\n');
  const html = head({ title: `${a.t} | Cronix Security`, desc: a.desc, path, type: 'article', extra }) + nav('blog') + `
<main>
<header class="ph" style="padding-bottom:40px"><div class="w" style="grid-template-columns:minmax(0,860px)">
<div>${crumb(items)}<span class="tag">Radar de Ameaças · ${a.tema}</span>
<h1 style="font-size:clamp(34px,4.6vw,54px)">${a.t}</h1>
<p class="lead">${a.resumo}</p>
<div class="meta"><span>Por <b>Equipe Cronix Security</b></span><span>${dataBR(a.data)}</span><span>${a.min} min de leitura</span></div></div>
</div></header>
<section style="padding-top:24px"><div class="w art">
<article class="prose">${a.body}</article>
<aside class="side">
<div class="box"><h2>Fale com um especialista</h2><p>Diagnóstico gratuito da sua maturidade em segurança, sem compromisso.</p><a class="btn o" href="#contato">Quero o diagnóstico</a></div>
<div class="box toc"><h2 style="font-size:15px;color:var(--or)">Neste artigo</h2>${toc}</div>
</aside>
</div></section>
<section class="alt"><div class="w">
<div class="rv"><span class="tag">Soluções relacionadas</span><h2 style="margin-top:16px">Como a Cronix ajuda</h2></div>
<div class="links rv">${a.sol.map((x) => solCard(solBy[x])).join('')}</div>
<div class="rv" style="margin-top:56px"><h3>Mais do Radar de Ameaças</h3><div class="posts">${ART.filter((x) => x !== a).slice(0, 3).map(artCard).join('')}</div></div>
</div></section>
</main>
${form(solBy[a.sol[0]].t)}
` + footer;
  out(`blog/${a.slug}.html`, html);
}

/* índice do blog */
{
  const path = '/blog';
  const items = [['Início', '/'], ['Radar de Ameaças', path]];
  const desc = 'Radar de Ameaças, o blog da Cronix Security: guias práticos sobre ransomware, pentest, LGPD, ISO 27001, SOC, phishing, Zero Trust e segurança de IA.';
  const extra = [ld(crumbLD(items)), ld({ '@context': 'https://schema.org', '@type': 'Blog', name: 'Radar de Ameaças', url: SITE + path, inLanguage: 'pt-BR', publisher: ORG, blogPost: ART.map((a) => ({ '@type': 'BlogPosting', headline: a.t, url: `${SITE}/blog/${a.slug}`, datePublished: a.data })) })].join('\n');
  const html = head({ title: 'Radar de Ameaças: blog de cibersegurança | Cronix Security', desc, path, extra }) + nav('blog') + `
<main>
<header class="ph"><div class="w" style="grid-template-columns:1fr">
<div>${crumb(items)}<span class="tag">Blog da Cronix</span><h1>Radar de <em>Ameaças.</em></h1>
<p class="lead">Guias práticos, sem jargão desnecessário, escritos pelo time que opera o nosso SOC 24/7: como os ataques acontecem, o que a lei exige e como proteger a sua empresa.</p></div>
</div></header>
<section style="padding-top:0"><div class="w">
<div class="posts">${ART.map(artCard).join('')}</div>
</div></section>
</main>
${form('', 'Quer saber como está a segurança da sua empresa? Fazemos um diagnóstico gratuito.')}
` + footer;
  out('blog/index.html', html);
}

/* sitemap */
const urls = [['/', '1.0', 'weekly'], ['/solucoes', '0.9', 'monthly'], ...SOL.map((s) => [`/solucoes/${s.slug}`, '0.8', 'monthly']), ['/blog', '0.8', 'weekly'], ...ART.map((a) => [`/blog/${a.slug}`, '0.7', 'monthly', a.data])];
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, p, f, lm = HOJE]) => `  <url><loc>${SITE}${u === '/' ? '/' : u}</loc><lastmod>${lm}</lastmod><changefreq>${f}</changefreq><priority>${p}</priority></url>`).join('\n')}
</urlset>
`);
console.log(`ok: ${SOL.length} soluções, ${ART.length} artigos, ${urls.length} URLs no sitemap`);

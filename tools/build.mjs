// Gera /solucoes, /blog e sitemap.xml a partir de tools/solucoes.mjs e tools/artigos.mjs.
// Uso: node tools/build.mjs   (rodar na raiz do repositório e commitar o resultado)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { SOL, CATS } from './solucoes.mjs';
import { ART as GUIAS } from './artigos.mjs';
import { RADAR } from './radar.mjs';
import * as PAL from './paladins.mjs';

const SITE = 'https://www.cronixsecurity.com.br';
const PUB = '2026-12-13'; // data dos guias que não têm "data"
const HOJE = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); // dia em Brasília
// Radar diário (mais recentes primeiro) seguido dos guias permanentes.
const ART = [...RADAR, ...GUIAS].map((a) => ({ data: PUB, ...a })).sort((a, b) => (a.data < b.data ? 1 : a.data > b.data ? -1 : 0));
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const dataBR = (d) => { const [y, m, dd] = d.split('-'); return `${+dd} de ${MESES[m - 1]} de ${y}`; };
const V = { 'SentinelOne': 'sentinelone', 'TrendAI': 'trendmicro', 'Check Point': 'checkpoint', 'Palo Alto': 'paloalto', 'Zscaler': 'zscaler', 'Orca Security': 'orca', 'Cryptalic': 'cryptalic', 'Vicarius': 'vicarius', 'VU': 'vu', 'Proofpoint': 'proofpoint', 'Beephish': 'beephish', 'Netwrix': 'netwrix', 'Paladins': 'paladins' };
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
<div class="menu"><a href="/solucoes"${cur === 'sol' ? ' aria-current="page"' : ''}>Soluções</a><a href="/solucoes/pentest">Pentest</a><a href="/solucoes/${PAL.PAL_SLUG}" class="pnew">Paladins</a><a href="/solucoes/recuperacao-de-ransomware-cryptalic">Cryptalic</a><a href="/blog"${cur === 'blog' ? ' aria-current="page"' : ''}>Blog</a><a href="/diagnostico"${cur === 'diag' ? ' aria-current="page"' : ''} class="hl">Diagnóstico grátis</a><a href="/solucoes/resposta-a-incidentes"${cur === 'inc' ? ' aria-current="page"' : ''} class="inc">Sofri um incidente</a></div>
<a class="btn o" href="#contato">Fale Conosco</a>
</div></nav>`;

// Páginas em que os números do SOC (24/7, <15min) fazem sentido.
const COM_SOC = new Set(['soc-24x7-mdr', 'endpoint-xdr-gerenciado', 'firewall-nova-geracao', 'sase-zero-trust', 'seguranca-em-nuvem-cnapp', 'recuperacao-de-ransomware-cryptalic']);
const necs = (base) => `<div class="necs">${Object.entries(CATS).map(([c, x]) => `<a href="${base}#${x.id}"><strong>${c}</strong><span>${x.c}</span></a>`).join('')}</div>`;

const rodape = `<footer><div class="w">
${Object.entries(CATS).map(([c, x]) => `<div><h4><a href="/solucoes#${x.id}">${c}</a></h4>${SOL.filter((s) => s.cat === c).slice(0, 3).map((s) => `<a href="/solucoes/${s.slug}">${s.t}</a>`).join('')}<a href="/solucoes#${x.id}"><b>Ver todas</b></a></div>`).join('\n')}
<div class="l2"><a href="/"><img class="flogo" src="/img/logo-v-color.png" alt="Cronix Cyber Security" width="560" height="364" loading="lazy"></a></div>
<div class="l2"><h4>Conteúdo</h4><a href="/blog">Blog · Radar de Ameaças</a><a href="/diagnostico">Diagnóstico grátis</a><a href="/privacidade">Política de privacidade</a></div>
<div class="l2 dup"><h4>Artigos recentes</h4>${ART.slice(0, 3).map((a) => `<a href="/blog/${a.slug}">${a.card}</a>`).join('')}</div>
<div class="l2"><h4>Escritórios</h4><p><b>Américas · EUA</b><br>66 W Flagler St, 9th Floor, Suite 900, Miami, FL 33130</p><p><b>Europa · Portugal</b><br>Avenida da Liberdade 706, 1 Esq., Braga</p></div>
<div class="bt"><span>© 2026 Cronix Security. Todos os direitos reservados.</span><span>Monitoramento e resposta 24×7 · Managed Security Services</span></div>
</div></footer>`;
const footer = `${rodape}
<script src="/js/site.js" defer></script>
</body>
</html>
`;

const campos = (interesse, grupo) => `<form id="f" class="rv" novalidate>
<h3 style="font-size:24px">Fale Conosco</h3>
<label>Você é<select id="fq"><option>Empresa</option><option>Advogado ou escritório jurídico</option><option>Corretora ou seguradora</option><option>Pessoa física</option></select></label>
<div class="two"><label>Nome completo*<input id="fn" required autocomplete="name"></label><label>E-mail*<input id="fe" type="email" required autocomplete="email"></label></div>
<div class="two"><label>Telefone ou WhatsApp*<input id="ft" type="tel" required autocomplete="tel" placeholder="(11) 90000-0000"></label><label><span id="fcl">Empresa*</span><input id="fc" required autocomplete="organization"></label></div>
<div class="two" id="femp"><label>Cargo<input id="fr" autocomplete="organization-title"></label><label>Nº de colaboradores<select id="fs"><option value="">Selecione</option><option>Até 50</option><option>51 a 200</option><option>201 a 1.000</option><option>1.001 a 5.000</option><option>Mais de 5.000</option></select></label></div>
<label>O que você precisa resolver?<select id="fg"><option value="">Selecione</option>${Object.keys(CATS).map((c) => `<option${c === grupo ? ' selected' : ''}>${c}</option>`).join('')}<option>Ainda não sei</option></select></label>
<input type="hidden" id="fi" value="${esc(interesse)}">
<div class="two"><label>É urgente?<select id="fu"><option>Não, quero planejar</option><option>Sim, nos próximos dias</option><option>Sim, está acontecendo agora</option></select></label>
<label>Como prefere o contato?<select id="fp"><option>Ligação</option><option>WhatsApp</option><option>E-mail</option><option>Reunião online</option></select></label></div>
<label>Mensagem<textarea id="fm" placeholder="Conte um pouco sobre o seu caso ou ambiente"></textarea></label>
<p class="fav">Não envie provas, senhas nem dados sigilosos por aqui. Combinamos um canal seguro depois.</p>
<label class="ck"><input type="checkbox" id="fl" required> <span>Autorizo a Cronix Security a entrar em contato e tratar meus dados conforme a <a href="/privacidade">política de privacidade</a>.*</span></label>
<input id="fw" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">
<p id="err" role="alert"></p>
<button class="btn o" type="submit">Quero ser contatado</button>
<div id="ok" role="status"></div>
</form>`;

const form = (interesse, titulo = 'Conte o seu desafio. Um especialista comercial responde em até 24h.', grupo = '') => `<section class="ct" id="contato"><div class="w"><div class="cols">
<div class="rv"><span class="tag">Fale Conosco</span><h2 style="margin-top:16px">${titulo}</h2>
<p class="lead">Preencha o formulário e o nosso time comercial entra em contato para entender o seu ambiente e montar uma proposta sob medida. Sem compromisso.</p>
<ul><li>Diagnóstico gratuito da sua maturidade em segurança</li><li>Proposta personalizada para o seu ambiente</li><li>Demonstração das soluções, do Paladins e do Cryptalic</li><li>Plano de ação com ganhos rápidos</li></ul></div>
${campos(interesse, grupo)}
</div></div></section>`;

const vlogo = (v) => (v === 'Segura' ? '<div><span class="own">Segura</span><span>Acessos privilegiados (PAM)</span></div>' : V[v] ? `<div><img src="/vend/${V[v]}.svg" alt="${VN[v] || v}" loading="lazy"><span>${VN[v] || v}</span></div>` : `<div><span class="own">Time Cronix</span><span>Especialistas certificados (OSCP, CEH, CISSP)</span></div>`);
const artBy = Object.fromEntries(ART.map((a) => [a.slug, a]));
const solBy = Object.fromEntries(SOL.map((s) => [s.slug, s]));
const artCard = (a) => `<a class="post" href="/blog/${a.slug}"><div class="cv ${a.cor}"><b>${a.card}</b></div><div class="bd"><small><b>${a.tema}</b> · ${a.data.split('-').reverse().join('/')} · ${a.min} min</small><strong>${a.t}</strong><span>${a.resumo}</span><em>Ler artigo →</em></div></a>`;
const solCard = (s) => `<a class="lk" href="/solucoes/${s.slug}">${s.novo ? '<i class="nv">Novo</i>' : ''}<small>${s.cat}</small><strong>${s.t}</strong><span>${strip(s.lead).split('. ')[0]}.</span><div class="vs">${s.vend.map((v) => `<i>${VN[v] || v}</i>`).join('')}</div><em>Ver solução →</em></a>`;

const out = (p, html) => { mkdirSync(p.split('/').slice(0, -1).join('/') || '.', { recursive: true }); writeFileSync(p, html); };

/* páginas de solução */
for (const s of SOL) {
  const path = `/solucoes/${s.slug}`;
  const pal = s.slug === PAL.PAL_SLUG;
  const items = [['Início', '/'], ['Soluções', '/solucoes'], [s.t, path]];
  const extra = [
    ld({ '@context': 'https://schema.org', '@type': 'Service', name: s.t, serviceType: s.t, description: s.desc, url: SITE + path, category: s.cat, provider: ORG, areaServed: ['BR', 'US', 'PT'], availableLanguage: 'pt-BR' }),
    ld(crumbLD(items)),
    ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }),
  ].join('\n');
  const html = head({ title: `${s.seo} | Cronix Security`, desc: s.desc, path, extra }) + nav(s.slug === 'resposta-a-incidentes' ? 'inc' : 'sol') + `
<main>
<header class="ph"><div class="w">
<div>
${crumb(items)}
<span class="tag">${pal || s.novo ? 'Novo · ' : ''}${s.cat}</span>
<h1>${s.h1}</h1>
<p class="lead">${s.lead}</p>
<div class="cta"><a class="btn o" href="#contato">${s.cta1 || 'Falar com um especialista'}</a><a class="btn g" href="${s.cta2 ? s.cta2[0] : '#como-funciona'}">${s.cta2 ? s.cta2[1] : 'Como funciona'}</a></div>
</div>
${pal ? `<aside class="palside">${PAL.ciclo()}${PAL.mini}</aside>` : `<aside class="box"><h2>${s.entrada ? s.entrada.t : 'O que está incluído'}</h2><ul class="chk">${(s.entrada ? s.entrada.itens : s.box).map((b) => `<li>${b}</li>`).join('')}</ul>
${COM_SOC.has(s.slug) ? `<div class="mini"><div><b>24/7</b><span>SOC ativo</span></div><div><b>&lt;15min</b><span>Resposta a críticos</span></div><div><b>200+</b><span>Clientes</span></div></div>` : ''}</aside>`}
</div></header>

<section class="${s.servs ? '' : 'alt'}"><div class="w">
<div class="rv"><span class="tag">O desafio</span><h2 style="margin-top:16px">Por que isso importa agora</h2></div>
<div class="pains rv">${s.dores.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>
</div></section>
${pal ? PAL.resumo : ''}
${s.servs ? `<section class="alt" id="servicos"><div class="w">
<div class="rv"><span class="tag">Serviços</span><h2 style="margin-top:16px">${s.servsT}</h2></div>
<div class="duo rv">${s.servs.map(([n, h, q, li, como, id]) => `<div id="${id}"><small>${n}</small><h3>${h}</h3><p>${q}</p><ul class="chk">${li.map((x) => `<li>${x}</li>`).join('')}</ul><p class="como"><b>Como contratar:</b> ${como.charAt(0).toLowerCase() + como.slice(1)}</p></div>`).join('')}</div>
</div></section>` : ''}

<section><div class="w">
<div class="rv"><span class="tag">A solução Cronix</span><h2 style="margin-top:16px">${s.solT || `${s.t}, do jeito Cronix`}</h2><p class="lead">${s.solLead ? s.solLead : s.vend[0] === 'Time Cronix' ? 'Executado pelo time de especialistas da Cronix, com gerente de conta dedicado e acompanhamento até o fim.' : 'Tecnologia dos líderes de mercado operada por especialistas, com gerente de conta dedicado e relatório executivo todo mês.'}</p></div>
<div class="feat rv">${s.inclui.map(([a, b]) => `<div><b>${a}</b><p>${b}</p></div>`).join('')}</div>
${s.contratar ? `<p class="como solo"><b>Como contratar:</b> ${s.contratar.charAt(0).toLowerCase() + s.contratar.slice(1)}.</p>` : ''}
</div></section>
${pal ? PAL.grafo : ''}

<section class="dark" id="como-funciona"><div class="w">
<div class="rv"><span class="tag">Como funciona</span><h2 style="margin-top:16px">${s.passosT || 'Do diagnóstico à operação'}</h2></div>
<ol class="steps rv">${s.passos.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>
<div class="rv" style="margin-top:56px"><h3>${pal ? 'A plataforma' : s.vend[0] === 'Time Cronix' ? (s.vend.length > 1 ? 'Quem executa e com que tecnologia' : 'Quem executa') : 'Tecnologias que operamos nesta solução'}</h3><div class="vlogos">${s.vend.map(vlogo).join('')}</div></div>
</div></section>
${pal ? PAL.tecnico : ''}

<section><div class="w two-col">
<div class="rv"><span class="tag">Perguntas frequentes</span><h2 style="margin-top:16px">Dúvidas sobre ${s.t}</h2><p class="lead">Não encontrou a sua? <a href="#contato" style="color:#FFB26B">Fale com um especialista</a>.</p></div>
<div class="faq rv">${s.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>

<section class="alt"><div class="w">
<div class="rv"><span class="tag">Continue lendo</span><h2 style="margin-top:16px">Do Radar de Ameaças</h2></div>
<div class="posts rv">${s.rel.map((r) => artCard(artBy[r])).join('')}</div>
<div class="rv" style="margin-top:48px"><h3>Veja também</h3>
<div class="links">${SOL.filter((x) => x !== s && (x.cat === s.cat || s.rel.some((r) => artBy[r].sol.includes(x.slug)))).slice(0, 3).map(solCard).join('')}</div></div>
</div></section>
</main>
${form(s.t, s.novo && s.slug === 'resposta-a-incidentes' ? 'Conte o que está acontecendo.' : undefined, s.cat)}
` + footer;
  out(`solucoes/${s.slug}.html`, html);
}

/* hub de soluções */
{
  const ps = solBy[PAL.PAL_SLUG];
  const PAL_BANNER = `<a class="palban rv" href="/solucoes/${ps.slug}"><img src="/vend/paladins.svg" alt="" width="88" height="97"><div><span class="tag">Novo no portfólio · Segurança de código</span><strong>Paladins: correções de segurança chegam como pull request, validadas e prontas para revisar.</strong><span>Verificação contínua dos repositórios, correção automática, revisão de código por IA e pentest autorizado com grafo de ataque.</span></div><em>Conhecer o Paladins →</em></a>`;
  const path = '/solucoes';
  const items = [['Início', '/'], ['Soluções', path]];
  const desc = 'Soluções e serviços de cibersegurança da Cronix Security: SOC 24/7, resposta a incidentes, perícia digital, homologação de fornecedores, pentest, IAM/PAM, nuvem, LGPD e ISO 27001.';
  const extra = [ld(crumbLD(items)), ld({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: SOL.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/solucoes/${s.slug}`, name: s.t })) })].join('\n');
  const html = head({ title: 'Soluções de cibersegurança gerenciada | Cronix Security', desc, path, extra }) + nav('sol') + `
<main>
<header class="ph"><div class="w" style="grid-template-columns:1fr">
<div>${crumb(items)}<span class="tag">Soluções e serviços</span><h1>O que você precisa <em>resolver?</em></h1>
<p class="lead">Escolha a sua situação. Mostramos os serviços e as tecnologias que resolvem, como funcionam e como contratar.</p>
${necs('')}
<div class="cta"><a class="btn o" href="/diagnostico">Diagnóstico gratuito</a><a class="btn g" href="/blog">Radar de Ameaças</a></div></div>
</div></header>
<section style="padding-top:0"><div class="w">
${PAL_BANNER}
${Object.keys(CATS).map((c) => `<div class="cgroup rv" id="${CATS[c].id}"><h2>${c}</h2><p>${CATS[c].d}</p><div class="links">${SOL.filter((s) => s.cat === c).map(solCard).join('')}</div></div>`).join('\n')}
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
    ld({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.t, description: a.desc, datePublished: a.data, dateModified: a.mod || a.data, inLanguage: 'pt-BR', mainEntityOfPage: SITE + path, image: SITE + '/img/og-cronix.png', author: { '@type': 'Organization', name: 'Equipe Cronix Security', url: SITE + '/' }, publisher: ORG }),
    ld(crumbLD(items)),
    `<meta property="article:published_time" content="${a.data}">`,
    a.mod ? `<meta property="article:modified_time" content="${a.mod}">` : '',
  ].filter(Boolean).join('\n');
  const html = head({ title: `${a.t} | Cronix Security`, desc: a.desc, path, type: 'article', extra }) + nav('blog') + `
<main>
<header class="ph" style="padding-bottom:40px"><div class="w" style="grid-template-columns:minmax(0,860px)">
<div>${crumb(items)}<span class="tag">Radar de Ameaças · ${a.tema}</span>
<h1 style="font-size:clamp(34px,4.6vw,54px)">${a.t}</h1>
<p class="lead">${a.resumo}</p>
<div class="meta"><span>Por <b>Equipe Cronix Security</b></span><span>${dataBR(a.data)}</span>${a.mod ? `<span>Atualizado em ${dataBR(a.mod)}</span>` : ''}<span>${a.min} min de leitura</span></div></div>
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
${form(solBy[a.sol[0]].t, undefined, solBy[a.sol[0]].cat)}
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

/* diagnóstico de exposição */
{
  const path = '/diagnostico';
  const items = [['Início', '/'], ['Diagnóstico de exposição', path]];
  const desc = 'Diagnóstico de exposição gratuito: digite o domínio da sua empresa e veja em segundos a nota de SPF, DMARC, DKIM, certificado HTTPS, cabeçalhos de segurança, DNS e vazamentos públicos.';
  const faq = [
    ['O diagnóstico é seguro? Vocês invadem alguma coisa?', 'Não. Fazemos só checagens passivas e públicas: consultamos o DNS do domínio, abrimos o site como qualquer navegador faria para ler o certificado e os cabeçalhos, e consultamos a base pública de vazamentos do Have I Been Pwned. Não há varredura de portas, tentativa de login nem qualquer teste invasivo.'],
    ['Por que o e-mail pesa tanto na nota?', 'Porque é por ele que começa a maioria dos golpes contra empresas. Sem SPF, DKIM e DMARC bem configurados, qualquer pessoa consegue mandar um e-mail que parece vir da sua empresa para clientes, fornecedores e para o seu próprio financeiro.'],
    ['A nota substitui um pentest?', 'Não. O diagnóstico mostra o que está visível do lado de fora, em segundos. Um pentest é feito por especialistas, com autorização, e procura de verdade as falhas exploráveis nos seus sistemas, na rede e nas aplicações.'],
    ['O que vocês fazem com os meus dados?', 'Usamos o seu contato só para enviar o relatório e, se você quiser, conversar sobre os resultados, conforme a LGPD. Não vendemos nem compartilhamos dados com terceiros.'],
    ['Posso analisar o domínio de outra empresa?', 'A ferramenta foi feita para você avaliar a sua própria empresa. Todas as informações consultadas já são públicas, mas use o diagnóstico com responsabilidade.'],
  ];
  const extra = [
    ld(crumbLD(items)),
    ld({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Diagnóstico de exposição Cronix', url: SITE + path, applicationCategory: 'SecurityApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, provider: ORG, description: desc }),
    ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }),
  ].join('\n');
  const html = head({ title: 'Diagnóstico de exposição grátis: SPF, DMARC, SSL e mais | Cronix Security', desc, path, extra }) + nav('diag') + `
<main>
<header class="ph"><div class="w">
<div>
${crumb(items)}
<span class="tag">Grátis · resultado em segundos</span>
<h1>Veja o que um atacante <em>enxerga da sua empresa.</em></h1>
<p class="lead">Digite o domínio da sua empresa. Analisamos na hora se golpistas conseguem mandar e-mail com o seu nome, o certificado e os cabeçalhos de segurança do site, o DNS e os vazamentos públicos, e damos uma nota de A a F.</p>
<form id="dgf" class="dgf" novalidate>
<label for="dgd" class="sr">Domínio da sua empresa</label>
<input id="dgd" name="dominio" placeholder="suaempresa.com.br" autocomplete="url" inputmode="url" autocapitalize="none" spellcheck="false" required>
<button class="btn o" type="submit">Analisar agora</button>
<p id="dgerr" role="alert"></p>
</form>
<p class="dgnote">Só checagens passivas e públicas, as mesmas que qualquer navegador faz. Sem varredura de portas e sem testes invasivos.</p>
</div>
<aside class="box"><h2>O que verificamos</h2><ul class="chk">
<li>SPF, DKIM e DMARC: se golpistas conseguem enviar e-mail com o nome da sua empresa</li>
<li>MTA-STS: se o seu e-mail trafega sempre criptografado</li>
<li>Certificado HTTPS, validade e versão do TLS</li>
<li>Cabeçalhos de segurança do site: HSTS, CSP e proteção contra clickjacking</li>
<li>DNSSEC e CAA no DNS</li>
<li>Vazamentos públicos do domínio</li>
</ul></aside>
</div></header>

<section class="dgr" id="resultado" hidden aria-live="polite"><div class="w">
<div class="dgtop">
<div class="nota" id="dgnota"><b id="dgletra">-</b><span id="dgpts"></span></div>
<div><span class="tag">Resultado de <span id="dgdom"></span></span><h2 id="dgh"></h2><p class="lead" id="dgp"></p>
<div class="dgcnt"><span class="s-critico"><b id="dgc1">0</b> críticos</span><span class="s-atencao"><b id="dgc2">0</b> atenção</span><span class="s-ok"><b id="dgc3">0</b> em ordem</span></div></div>
</div>
<div class="dgcols">
<div id="dgitens" class="dgitens"></div>
<aside class="dgside">
<form id="dgl" class="dglock" novalidate>
<h3>Libere o relatório completo</h3>
<p>Veja o que foi encontrado em cada item, como corrigir passo a passo e baixe o relatório em PDF para levar ao seu time.</p>
<label>Nome completo*<input id="ln" required autocomplete="name"></label>
<label>E-mail corporativo*<input id="le" type="email" required autocomplete="email"></label>
<label>Telefone ou WhatsApp*<input id="lt" type="tel" required autocomplete="tel" placeholder="(11) 90000-0000"></label>
<label>Empresa*<input id="lc" required autocomplete="organization"></label>
<label>Cargo<input id="lr" autocomplete="organization-title"></label>
<label class="ck"><input type="checkbox" id="ll" required> Autorizo a Cronix Security a me enviar o relatório, entrar em contato e tratar meus dados conforme a LGPD.*</label>
<input id="lw" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">
<p id="lerr" role="alert"></p>
<button class="btn o" type="submit">Liberar relatório completo</button>
</form>
<div id="dgok" class="box dgok" hidden>
<h2>Relatório liberado</h2>
<p>Os detalhes e as correções estão ao lado. Guarde o PDF e compartilhe com o seu time de TI.</p>
<a class="btn o" id="dgpdf" download>Baixar relatório em PDF</a>
<a class="btn g" href="#contato">Revisar com um especialista</a>
</div>
</aside>
</div>
</div></section>

<section class="alt"><div class="w">
<div class="rv"><span class="tag">Como funciona</span><h2 style="margin-top:16px">Três passos, sem instalar nada</h2></div>
<ol class="steps rv"><li><b>Digite o domínio</b><span>O endereço do site ou do e-mail da sua empresa, como suaempresa.com.br.</span></li><li><b>Veja a nota na hora</b><span>Em poucos segundos mostramos a nota de A a F e quais itens estão críticos.</span></li><li><b>Receba o relatório</b><span>Com o detalhe de cada achado, como corrigir e um PDF para levar ao seu time.</span></li><li><b>Corrija com quem entende</b><span>Se quiser, um especialista da Cronix revisa o resultado com você, sem custo.</span></li></ol>
</div></section>

<section><div class="w two-col">
<div class="rv"><span class="tag">Perguntas frequentes</span><h2 style="margin-top:16px">Dúvidas sobre o diagnóstico</h2><p class="lead">Quer ir além do que é visível por fora? Conheça o nosso <a href="/solucoes/pentest" style="color:#FFB26B">pentest</a> e o <a href="/solucoes/soc-24x7-mdr" style="color:#FFB26B">SOC 24/7</a>.</p></div>
<div class="faq rv">${faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>
</main>
${form('', 'Prefere conversar direto com um especialista?')}
<script src="/js/diagnostico.js" defer></script>
` + footer;
  out('diagnostico.html', html);
}

/* política de privacidade */
{
  const path = '/privacidade';
  const items = [['Início', '/'], ['Política de privacidade', path]];
  const desc = 'Como a Cronix Security coleta, usa, compartilha e protege os dados pessoais recebidos pelo site, e como exercer os seus direitos previstos na LGPD.';
  const html = head({ title: 'Política de privacidade | Cronix Security', desc, path, extra: ld(crumbLD(items)) }) + nav('') + `
<main>
<header class="ph" style="padding-bottom:32px"><div class="w" style="grid-template-columns:minmax(0,860px)"><div>${crumb(items)}<h1 style="font-size:clamp(34px,4.6vw,54px)">Política de privacidade</h1>
<p class="lead">O que fazemos com os dados que você nos envia por este site, e como falar conosco sobre eles.</p><div class="meta"><span>Atualizada em ${dataBR('2026-12-29')}</span></div></div></div></header>
<section style="padding-top:16px"><div class="w"><article class="prose" style="max-width:760px">
<h2>Quem é o responsável</h2>
<p>O controlador dos dados é a CRONIX DIGITAL SOLUTIONS LTDA (Cronix Security), CNPJ 59.412.709/0001-47, com sede na Rua Hilda Del Nero Bisquolo, 102, Salas 1304, 1306 e 1310, Jardim Florida, Jundiaí, SP, CEP 13208-703. O canal para assuntos de privacidade é <a href="mailto:comercial@cronixsecurity.com.br">comercial@cronixsecurity.com.br</a>.</p>
<h2>Quais dados recebemos</h2>
<ul>
<li><strong>Formulário Fale Conosco:</strong> nome, e-mail, telefone, perfil, empresa, cargo, número de colaboradores, assunto, urgência, forma de contato e a mensagem que você escrever.</li>
<li><strong>Diagnóstico de exposição:</strong> o domínio consultado e, se você pedir o relatório completo, os seus dados de contato.</li>
<li><strong>Navegação:</strong> estatísticas de acesso às páginas, a página de origem e os registros técnicos da hospedagem.</li>
</ul>
<p>Não envie provas, senhas, documentos ou dados sensíveis pelo formulário. Quando o caso exigir esse material, combinamos um canal seguro.</p>
<h2>Para que usamos</h2>
<ul>
<li>Responder ao seu contato, entender a sua necessidade e enviar propostas, com base no seu consentimento e em procedimentos anteriores a um contrato.</li>
<li>Gerar e entregar o relatório do diagnóstico que você pediu.</li>
<li>Medir o uso do site e protegê-lo contra abuso, com base no nosso legítimo interesse.</li>
</ul>
<p>Não vendemos os seus dados.</p>
<h2>Com quem compartilhamos</h2>
<p>Usamos fornecedores que tratam dados em nosso nome: a Vercel, para hospedagem e estatísticas do site; o Pipedrive, para a gestão dos contatos comerciais; e a Resend, para o envio de e-mails. No diagnóstico, consultamos serviços públicos de DNS e a base do Have I Been Pwned a partir do domínio informado. Parte desses fornecedores pode tratar dados fora do Brasil. Também podemos compartilhar dados quando a lei ou uma ordem de autoridade exigir.</p>
<h2>Por quanto tempo guardamos</h2>
<p>Mantemos os dados enquanto forem necessários para o atendimento, a relação comercial e o cumprimento de obrigações legais. Depois disso, são eliminados ou anonimizados. Você pode pedir a eliminação antes, nos casos previstos em lei.</p>
<h2>Os seus direitos</h2>
<p>Você pode pedir a confirmação do tratamento, o acesso, a correção, a portabilidade, a anonimização ou a eliminação dos seus dados, saber com quem foram compartilhados, retirar o consentimento e se opor a um tratamento. Escreva para o canal acima. Podemos pedir informações para confirmar a sua identidade. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>
<h2>Segurança e mudanças</h2>
<p>Usamos conexão criptografada e restringimos o acesso aos dados a quem precisa deles para o atendimento. Se esta política mudar, publicamos a nova versão nesta página, com a data de atualização.</p>
</article></div></section>
</main>
` + footer;
  out('privacidade.html', html);
}

/* trechos compartilhados com a home: tudo entre <!--x--> e <!--/x--> no index.html é gerado aqui */
{
  const cards = SOL.map((s) => ({ c: s.cat, t: s.t, u: s.slug, ...(s.novo ? { n: 1, d: `${strip(s.lead).split('. ')[0]}.`, b: s.servs ? s.servs.flatMap((x) => x[3].slice(0, 2)) : s.inclui.slice(0, 4).map((x) => x[0]), v: s.vend } : {}) }));
  const partes = {
    necs: necs('/solucoes'),
    form: campos('', ''),
    rodape,
    cards: `<script>window.CX=${JSON.stringify({ g: Object.keys(CATS), s: cards }).replace(/</g, '\\u003c')}</script>`,
  };
  let h = readFileSync('index.html', 'utf8');
  for (const [k, v] of Object.entries(partes)) {
    const re = new RegExp(`<!--${k}-->[\\s\\S]*?<!--/${k}-->`);
    if (!re.test(h)) throw new Error(`index.html sem o marcador ${k}`);
    h = h.replace(re, () => `<!--${k}-->${v}<!--/${k}-->`);
  }
  writeFileSync('index.html', h);
}

/* sitemap */
const urls = [['/', '1.0', 'weekly'], ['/solucoes', '0.9', 'monthly'], ...SOL.map((s) => [`/solucoes/${s.slug}`, '0.8', 'monthly']), ['/diagnostico', '0.9', 'monthly'], ['/privacidade', '0.3', 'yearly'], ['/blog', '0.8', 'weekly'], ...ART.map((a) => [`/blog/${a.slug}`, '0.7', 'monthly', a.mod || a.data])];
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, p, f, lm = HOJE]) => `  <url><loc>${SITE}${u === '/' ? '/' : u}</loc><lastmod>${lm}</lastmod><changefreq>${f}</changefreq><priority>${p}</priority></url>`).join('\n')}
</urlset>
`);
console.log(`ok: ${SOL.length} soluções, ${ART.length} artigos, ${urls.length} URLs no sitemap`);

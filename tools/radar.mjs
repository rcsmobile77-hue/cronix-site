// Radar de Ameaças diário: um alerta por dia, sobre falhas e ataques recentes.
// Novos artigos entram NO TOPO da lista. Campos iguais aos de artigos.mjs, mais "data" (AAAA-MM-DD).
// O build ordena tudo por data; guias sem data usam a data de lançamento do blog.
export const RADAR = [
{
  slug: 'alerta-falhas-exploradas-firewalls-iis-fortimanager-dezembro-2026',
  data: '2026-12-13',
  t: 'Alerta: falhas em firewalls, IIS e FortiManager já estão sendo exploradas',
  card: 'Alerta da semana', cor: 'c-or', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A CISA incluiu no catálogo de falhas exploradas vulnerabilidades em PAN-OS, Microsoft IIS, FortiManager, TeamCity, Cisco Secure Email Gateway e F5 BIG-IP. Veja o que corrigir primeiro.',
  resumo: 'Dez falhas entraram no catálogo de vulnerabilidades exploradas da CISA nesta semana. A maioria atinge equipamentos expostos à internet.',
  sol: ['gestao-de-vulnerabilidades', 'firewall-nova-geracao', 'soc-24x7-mdr'],
  body: `
<p>Entre 9 e 11 de dezembro, a agência americana de cibersegurança (CISA) incluiu dez vulnerabilidades no seu catálogo de falhas exploradas em ataques reais, o KEV (<em>Known Exploited Vulnerabilities</em>). Entrar no KEV significa que existe evidência de exploração ativa, não apenas risco teórico. A maior parte das falhas desta semana está em equipamentos que ficam de frente para a internet: firewalls, gateways de e-mail, servidores web e consoles de gestão.</p>
<div class="call"><b>Resumo rápido</b>Se a sua empresa usa algum dos produtos abaixo, aplique as correções dos fabricantes com prioridade máxima, começando pelos equipamentos expostos à internet. Depois, verifique os logs dos últimos dias em busca de sinais de exploração anterior à correção.</div>

<h2 id="lista">As falhas desta semana</h2>
<div class="tbl"><table>
<tr><th>Produto</th><th>CVE</th><th>O que se sabe</th></tr>
<tr><td>Fortinet FortiManager e FortiAnalyzer (inclusive versões em nuvem)</td><td style="white-space:nowrap">CVE-2026-147577</td><td>CVSS 9,6. A Fortinet confirmou exploração contra FortiManager. Corrigida nas versões 8.0.3 e 7.6.9.</td></tr>
<tr><td>JetBrains TeamCity</td><td style="white-space:nowrap">CVE-2026-136858</td><td>CVSS 9,1. Um atacante sem autenticação pode assumir agentes de build. Corrigida nas versões 2026.3, 2026.2.3 e 2026.1.7.</td></tr>
<tr><td>Palo Alto Networks PAN-OS e Panorama</td><td style="white-space:nowrap">CVE-2026-0342</td><td>CVSS 8,3. O fabricante relata tentativas de exploração contra equipamentos sem correção.</td></tr>
<tr><td>Microsoft IIS (Windows e Windows Server)</td><td style="white-space:nowrap">CVE-2026-105519</td><td>CVSS 8,1. Permite contornar restrições de acesso sem credenciais. A Microsoft publicou atualização emergencial em 10 de dezembro.</td></tr>
<tr><td>Microsoft .NET Framework / ASP.NET</td><td style="white-space:nowrap">CVE-2026-142748</td><td>Injeção de código. Correção publicada em 8 de dezembro.</td></tr>
<tr><td>F5 BIG-IP APM</td><td style="white-space:nowrap">CVE-2026-145717</td><td>Injeção que leva à execução remota de código por requisições HTTP manipuladas.</td></tr>
<tr><td>F5 AI Guardrails</td><td style="white-space:nowrap">CVE-2026-144435</td><td>SSRF: permite alcançar serviços internos a partir de endpoints de IA expostos.</td></tr>
<tr><td>Cisco Secure Email Gateway</td><td style="white-space:nowrap">CVE-2026-131530</td><td>Injeção explorada por requisições manipuladas contra gateways expostos à internet.</td></tr>
<tr><td>Linux kernel (BPF)</td><td style="white-space:nowrap">CVE-2026-52910</td><td>Condição de corrida que permite escalar privilégios.</td></tr>
<tr><td>WhatsApp</td><td style="white-space:nowrap">CVE-2026-23871</td><td>Validação de entrada incorreta, explorada com mensagens manipuladas.</td></tr>
</table></div>

<h2 id="por-que">Por que os equipamentos de borda são o alvo preferido</h2>
<p>Firewalls, VPNs, gateways de e-mail e consoles de gestão ficam acessíveis pela internet, têm privilégios altos na rede e raramente rodam um agente de EDR. Para um grupo de ransomware ou de espionagem, comprometer um desses equipamentos é a forma mais rápida de entrar sem precisar enganar ninguém com phishing. Por isso, quando uma falha desse tipo vira pública, a exploração em massa costuma começar em poucos dias.</p>
<p>O caso do FortiManager pede atenção especial: consoles de gestão controlam dezenas ou centenas de firewalls. Quem domina o console pode alterar regras e criar acessos em todo o parque.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Inventário:</strong> confirme se a empresa usa algum dos produtos da tabela, incluindo equipamentos de filiais e de fornecedores que acessam a sua rede.</li>
<li><strong>Corrija pela exposição:</strong> primeiro o que está acessível pela internet, depois o restante. No IIS, instale a atualização emergencial e também a correção do ASP.NET.</li>
<li><strong>Reduza a superfície:</strong> interfaces de administração de firewall, FortiManager e Panorama não devem ficar abertas para a internet. Restrinja por VPN, rede de gestão ou lista de IPs.</li>
<li><strong>Procure sinais de exploração:</strong> revise logs de acesso administrativo, contas criadas recentemente, alterações de configuração e conexões de saída incomuns desde o início do mês.</li>
<li><strong>Troque credenciais</strong> de contas administrativas e de serviço dos equipamentos afetados, se houver qualquer suspeita.</li>
</ol>

<h2 id="processo">Corrigir no dia certo depende de processo</h2>
<p>Duas das falhas desta semana tinham prazo de correção para os órgãos federais americanos em apenas dois dias. Empresas que dependem de planilhas e de janelas de manutenção mensais dificilmente acompanham esse ritmo. Uma rotina de <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> que cruza o inventário com o catálogo KEV mostra, no mesmo dia, quais ativos estão expostos a falhas já exploradas. E um <a href="/solucoes/soc-24x7-mdr">SOC 24/7</a> acompanha os sinais de exploração enquanto a correção não chega.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: catálogo Known Exploited Vulnerabilities</a></li>
<li><a href="https://www.cisa.gov/news-events/alerts/2026/12/11/cisa-adds-one-known-exploited-vulnerability-catalog" rel="noopener" target="_blank">CISA: alerta de 11 de dezembro de 2026</a></li>
<li><a href="https://olhardigital.com.br/2026/12/10/seguranca/microsoft-lanca-atualizacao-emergencial-para-corrigir-falha-explorada-por-hackers" rel="noopener" target="_blank">Olhar Digital: atualização emergencial da Microsoft para o IIS</a></li>
</ul>
<div class="call"><b>Quer saber se a sua empresa está exposta?</b>A Cronix cruza o seu inventário com as falhas exploradas desta semana e indica o que corrigir primeiro. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
];

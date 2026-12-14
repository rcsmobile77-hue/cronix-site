// Radar de Ameaças diário: um alerta por dia, sobre falhas e ataques recentes.
// Novos artigos entram NO TOPO da lista. Campos iguais aos de artigos.mjs, mais "data" (AAAA-MM-DD).
// O build ordena tudo por data; guias sem data usam a data de lançamento do blog.
export const RADAR = [
{
  slug: 'nemesiis-iis-aspnet-corrigir-e-trocar-chaves',
  data: '2026-12-14',
  t: 'NemesIIS: por que corrigir o IIS não basta e as chaves do ASP.NET precisam ser trocadas',
  card: 'IIS sob ataque', cor: 'c-pu', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A falha NemesIIS (CVE-2026-142748) já comprometeu milhares de servidores IIS. Quem atualizou ainda precisa trocar as chaves do ASP.NET e procurar invasores.',
  resumo: 'Uma única requisição sem login executa código em servidores IIS com ASP.NET. A exploração começou um dia após a correção, e as chaves roubadas continuam válidas depois do patch.',
  sol: ['gestao-de-vulnerabilidades', 'soc-24x7-mdr', 'endpoint-xdr-gerenciado'],
  body: `
<p>Poucas falhas recentes se espalharam tão rápido quanto a NemesIIS (CVE-2026-142748). Ela atinge o ASP.NET no .NET Framework, a base de milhares de sistemas internos, portais de clientes e intranets que rodam em servidores Windows com IIS. A Microsoft publicou a correção em 8 de dezembro; no dia seguinte, os ataques já tinham começado. O ponto que muitas equipes ainda não perceberam: aplicar a atualização fecha a porta, mas não expulsa quem já entrou nem invalida as chaves que foram copiadas.</p>
<div class="call"><b>Resumo rápido</b>Se a sua empresa tem servidores IIS com ASP.NET acessíveis pela internet, instale as atualizações de dezembro do .NET Framework e a correção emergencial do IIS, reinicie o servidor, gere novas chaves do ASP.NET (machineKey) e verifique sinais de invasão. Servidores Windows Server 2012 e 2012 R2 não recebem correção e devem sair da internet.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>A NemesIIS tem nota CVSS 9,8. Segundo os pesquisadores que a descobriram, uma única requisição HTTP, sem autenticação, basta para executar código em uma instalação padrão do IIS com ASP.NET habilitado. O defeito fica no mecanismo que compila páginas ASP.NET em tempo de execução.</p>
<p>A linha do tempo foi curta:</p>
<ul>
<li><strong>8 de dezembro:</strong> a Microsoft publica a correção no Patch Tuesday, e uma prova de conceito aparece na mesma noite.</li>
<li><strong>9 de dezembro:</strong> começa a exploração em massa e a CISA inclui a falha no catálogo de vulnerabilidades exploradas (KEV).</li>
<li><strong>10 de dezembro:</strong> a Microsoft lança uma atualização emergencial para outra falha do IIS também explorada (CVE-2026-105519), que exige instalação separada.</li>
<li><strong>12 de dezembro:</strong> a Huntress relata pelo menos 3.395 servidores afetados em cerca de 3.066 organizações e casos de ransomware em servidores Windows Server 2012 R2.</li>
</ul>
<p>Depois de entrar, os atacantes instalam webshells (páginas ASPX maliciosas), criam contas de administrador ocultas e tarefas agendadas disfarçadas de atualização do Edge, mineram criptomoedas e procuram credenciais: strings de conexão com bancos de dados, chaves de nuvem e as chaves criptográficas do ASP.NET. Há relatos de afiliados do ransomware Mallox usando a falha, informação que por enquanto vem de uma única empresa de segurança.</p>

<h2 id="chaves">Por que as chaves roubadas são o maior risco</h2>
<p>O ASP.NET usa uma chave (machineKey) para assinar e proteger dados de sessão e o chamado ViewState. Com essa chave em mãos, um atacante consegue forjar requisições que o servidor aceita como legítimas e voltar a executar código, mesmo depois que a falha original foi corrigida. Por isso a orientação dos pesquisadores é clara: em qualquer servidor que ficou exposto sem correção, a chave deve ser considerada comprometida e trocada.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<div class="tbl"><table>
<tr><th>Item</th><th>CVE</th><th>Situação</th></tr>
<tr><td>ASP.NET no .NET Framework 3.5 e 4.6.2 a 4.8.1 (Windows 10, 11 e Server 2016 a 2025)</td><td style="white-space:nowrap">CVE-2026-142748</td><td>Explorada. Correção nas atualizações de 8 de dezembro.</td></tr>
<tr><td>Microsoft IIS com autenticação por formulário do ASP.NET</td><td style="white-space:nowrap">CVE-2026-105519</td><td>Explorada. Atualização emergencial de 10 de dezembro, separada da anterior.</td></tr>
<tr><td>Windows Server 2012 e 2012 R2</td><td style="white-space:nowrap">CVE-2026-142748</td><td>Sem correção. Casos de ransomware relatados.</td></tr>
</table></div>
<p>ASP.NET Core e .NET 5 ou superior não são afetados. Por outro lado, produtos que rodam sobre o ASP.NET clássico, como o Exchange Server, o RD Web e outros sistemas de terceiros, entram no escopo e se beneficiam da mesma atualização do .NET Framework.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Mapeie:</strong> liste todos os servidores IIS com ASP.NET, começando pelos acessíveis pela internet, incluindo portais, extranets e servidores de fornecedores hospedados na sua rede.</li>
<li><strong>Atualize e reinicie:</strong> instale a atualização de dezembro do .NET Framework e a atualização emergencial do IIS de 10 de dezembro. Reinicie o servidor; reiniciar só o IIS não é suficiente.</li>
<li><strong>Troque as chaves:</strong> gere novas machineKeys do ASP.NET nos servidores que ficaram expostos, inclusive em cópias restauradas de backup, e encerre as sessões ativas.</li>
<li><strong>Troque credenciais:</strong> senhas de bancos de dados e chaves de API guardadas no web.config, senhas dos pools de aplicação e das contas de serviço.</li>
<li><strong>Procure invasores:</strong> arquivos ASPX inesperados nas pastas do IIS, o processo w3wp.exe iniciando cmd, PowerShell ou whoami, contas administrativas novas, tarefas agendadas desconhecidas e acessos por RDP ou WinRM fora do padrão.</li>
<li><strong>Isole o que não tem correção:</strong> retire da internet os servidores Windows Server 2012 e 2012 R2 e planeje a migração. Enquanto isso, restrinja o acesso por VPN ou lista de IPs e use regras de WAF.</li>
</ol>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix identifica, no mesmo dia, quais servidores da sua empresa rodam versões afetadas e quais estão expostos à internet. Se houver suspeita de invasão, o <a href="/solucoes/soc-24x7-mdr">SOC 24/7</a> faz a investigação forense e a contenção, e o <a href="/solucoes/endpoint-xdr-gerenciado">XDR gerenciado</a> detecta comportamentos como o servidor web abrindo um terminal de comandos, que é o sinal mais claro desse tipo de ataque.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet" rel="noopener" target="_blank">Huntress: exploração da NemesIIS em servidores IIS com ASP.NET</a></li>
<li><a href="https://www.helpnetsecurity.com/2026/12/10/nemesiis-cve-2026-142748-exploitation/" rel="noopener" target="_blank">Help Net Security: atacantes roubam chaves que sobrevivem ao patch</a></li>
<li><a href="https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html" rel="noopener" target="_blank">The Hacker News: atualização emergencial do IIS (CVE-2026-105519)</a></li>
<li><a href="https://www.thezdi.com/blog/2026/12/8/the-december-2026-security-update-review" rel="noopener" target="_blank">Zero Day Initiative: revisão das atualizações de dezembro de 2026</a></li>
<li><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: catálogo Known Exploited Vulnerabilities</a></li>
</ul>
<div class="call"><b>Não sabe se os seus servidores foram atingidos?</b>A Cronix verifica a exposição dos seus servidores IIS e procura sinais de invasão. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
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

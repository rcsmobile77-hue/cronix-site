// Radar de Ameaças diário: um alerta por dia, sobre falhas e ataques recentes.
// Novos artigos entram NO TOPO da lista. Campos iguais aos de artigos.mjs, mais "data" (AAAA-MM-DD).
// O build ordena tudo por data; guias sem data usam a data de lançamento do blog.
export const RADAR = [
{
  slug: 'plaud-gravacoes-de-reunioes-acessadas-o-que-fazer',
  data: '2027-01-02',
  t: 'Plaud: invasor acessou gravações e resumos de reuniões; veja o que a sua empresa deve checar',
  card: 'Reuniões gravadas expostas', cor: 'c-li', tema: 'Incidente em fornecedor', min: 5,
  desc: 'A Plaud confirmou acesso indevido a gravações, transcrições e resumos de parte dos clientes. Veja como verificar contas, proteger reuniões e avaliar a LGPD.',
  resumo: 'A Plaud, dona de um gravador que transcreve e resume reuniões com IA, confirmou que arquivos de parte dos clientes foram acessados na nuvem. O aviso chega por e-mail, em etapas. Descubra quem usa a ferramenta na empresa, inclusive em contas pessoais, e o que foi gravado.',
  sol: ['seguranca-de-ia', 'grc-lgpd-iso-27001', 'identidade-e-antifraude'],
  body: `
<p>Uma reunião gravada pode reunir preços, salários, estratégia jurídica e dados de clientes em um único arquivo. Por isso, o incidente confirmado pela <strong>Plaud</strong>, fabricante de gravadores que transcrevem e resumem conversas com inteligência artificial, merece atenção mesmo de empresas que nunca compraram o produto: basta que alguém da equipe o use por conta própria. Em 31 de dezembro, a empresa informou que gravações, transcrições e resumos de parte dos clientes foram acessados sem autorização.</p>
<div class="call"><b>Resumo rápido</b>Pergunte hoje quem usa Plaud no trabalho, também em <strong>contas pessoais</strong>. Procure o aviso enviado por <strong>no-reply@plaud.ai</strong>, inclusive no spam, e ative a verificação em duas etapas. Não ter recebido o e-mail ainda não significa que a conta ficou de fora, porque os avisos saem em etapas.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>Segundo o comunicado oficial, a Plaud identificou em 15 de dezembro uma possível atividade não autorizada em uma parte limitada do seu armazenamento na nuvem da AWS. A empresa diz que encerrou o acesso, avisou as autoridades e contratou especialistas independentes, que confirmaram que o problema foi contido. Em 31 de dezembro, concluiu que arquivos de um grupo de clientes haviam sido afetados.</p>
<p>A Plaud afirma não ter, até agora, evidência de uso indevido dos dados. Também diz que os aparelhos continuam seguros e que o serviço pode ser usado normalmente.</p>
<p>Algumas perguntas importantes seguem sem resposta pública: quantos clientes foram atingidos, como o invasor entrou e por quanto tempo teve acesso. A empresa promete mostrar no aplicativo, em breve, quais arquivos de cada cliente foram afetados.</p>
<p>No Brasil, um jornalista do site Mundo Conectado relatou que a própria conta está entre as afetadas. Não encontramos números sobre usuários ou empresas brasileiras.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<div class="tbl"><table>
<tr><th>Situação</th><th>Como saber</th><th>O que fazer</th></tr>
<tr><td>Conta empresarial (Plaud Team)</td><td>A Plaud avisa o administrador ou o contato principal</td><td>Localizar o administrador e pedir a confirmação por escrito</td></tr>
<tr><td>Conta pessoal usada no trabalho</td><td>O e-mail vai para o funcionário, não para a empresa</td><td>Perguntar à equipe e registrar as respostas</td></tr>
<tr><td>Participante de reunião gravada por outra pessoa</td><td>O comunicado não trata desse caso</td><td>Perguntar a quem gravou, como fornecedores e consultores</td></tr>
</table></div>
<p>A segunda linha costuma ser o ponto cego. Ferramentas adotadas sem passar pela TI não aparecem no inventário, um problema que explicamos no guia sobre <a href="/blog/shadow-ai-riscos-da-ia-nao-autorizada">shadow AI</a>.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Descubra quem usa:</strong> envie uma mensagem curta à equipe, sem tom de punição. Comece por diretoria, comercial, jurídico e RH, e inclua prestadores que participam das reuniões.</li>
<li><strong>Procure o aviso oficial:</strong> confira a caixa de entrada e o spam. Para confirmar qualquer informação, digite <code>security.plaud.ai</code> no navegador em vez de clicar em links.</li>
<li><strong>Liste o que foi gravado:</strong> anote reuniões, datas, participantes e assuntos. Faça isso antes de apagar qualquer arquivo, porque a lista será necessária para avaliar o impacto.</li>
<li><strong>Trate o que foi falado como possivelmente exposto:</strong> se a conta foi afetada e alguém ditou senha, chave ou dado bancário em reunião, troque a credencial e avise os responsáveis.</li>
<li><strong>Proteja as contas:</strong> ative a verificação em duas etapas, disponível também no plano gratuito.</li>
<li><strong>Reduza o que fica na nuvem:</strong> em contas pessoais, é possível desligar a sincronização (Private Cloud Sync). Isso apaga as cópias da nuvem, então confirme antes se os arquivos necessários estão salvos. Em contas Team, ela não pode ser desligada.</li>
<li><strong>Prepare a equipe para golpes:</strong> quem conhece o conteúdo de uma reunião consegue escrever mensagens convincentes. Confirme pedidos de pagamento por outro canal. A Plaud diz que nunca solicita senha, código de verificação ou dados completos de pagamento.</li>
</ol>

<h2 id="lgpd">E a LGPD?</h2>
<p>A Plaud se descreve como operadora dos dados pessoais dos clientes. Nesse arranjo, a empresa que decidiu gravar a reunião tende a ser a controladora, e cabe a ela avaliar o incidente. Pela Resolução nº 15/2024 da ANPD, quando há risco ou dano relevante, o controlador deve comunicar a autoridade e os titulares em <strong>três dias úteis</strong>, contados de quando soube que o incidente afetou dados pessoais. Para agentes de pequeno porte, o prazo é em dobro.</p>
<p>Nem todo caso exige comunicação. Pesam na análise dados sensíveis, financeiros ou protegidos por sigilo profissional, entre outros critérios. Chame o encarregado e o jurídico assim que houver confirmação e documente a decisão: o registro do incidente deve ser guardado por pelo menos cinco anos, mesmo quando não há comunicação.</p>

<h2 id="regras-para-gravar">Regras simples para gravar reuniões com IA</h2>
<p>O cuidado vale para qualquer ferramenta do tipo, inclusive as que já vêm nos aplicativos de videoconferência:</p>
<ul>
<li>Defina quais ferramentas são aprovadas e exija conta da empresa.</li>
<li>Liste as reuniões que não devem ser gravadas, como as de demissão, saúde, processos judiciais e aquisições.</li>
<li>Avise os participantes antes de gravar e ofereça uma alternativa.</li>
<li>Estabeleça um prazo para apagar o áudio depois que a ata for conferida.</li>
<li>Verifique no contrato em quanto tempo o fornecedor precisa avisar sobre incidentes.</li>
</ul>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>Em <a href="/solucoes/seguranca-de-ia">segurança de IA</a>, a Cronix ajuda a descobrir quais ferramentas a equipe usa e a definir o que pode ser enviado a elas. O trabalho de <a href="/solucoes/grc-lgpd-iso-27001">GRC, LGPD e ISO 27001</a> organiza a avaliação de fornecedores e a resposta a incidentes com dados pessoais. Em <a href="/solucoes/identidade-e-antifraude">identidade e antifraude</a>, reforçamos a proteção das contas. Se já houver sinal de uso indevido, conte com a <a href="/solucoes/resposta-a-incidentes">resposta a incidentes</a>.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://security.plaud.ai/notice" rel="noopener" target="_blank">Plaud: comunicado oficial sobre o incidente (31/12/2026)</a></li>
<li><a href="https://support.plaud.ai/hc/en-us/articles/63429909571993-Private-Cloud-Sync" rel="noopener" target="_blank">Plaud: como funciona o Private Cloud Sync</a></li>
<li><a href="https://9to5mac.com/2027/01/01/plaud-discloses-data-breach-says-recordings-transcriptions-and-ai-summaries-were-accessed/" rel="noopener" target="_blank">9to5Mac: e-mail enviado aos clientes (01/01/2027)</a></li>
<li><a href="https://thenextweb.com/news/plaud-breach-recordings-transcripts-ai-summaries-accessed" rel="noopener" target="_blank">The Next Web: o que a empresa ainda não esclareceu (01/01/2027)</a></li>
<li><a href="https://www.mundoconectado.com.br/seguranca/plaud-ataque-hacker-vazamento-gravacoes-conversas-privadas/" rel="noopener" target="_blank">Mundo Conectado: relato de usuário brasileiro afetado (01/01/2027)</a></li>
<li><a href="https://www.centreforcybersecurity.com/blog/plaud-incident-ai-note-takers-at-work" rel="noopener" target="_blank">Centre for Cybersecurity: verificações para empresas</a></li>
<li><a href="https://www.normasbrasil.com.br/norma/?id=458235" rel="noopener" target="_blank">Resolução CD/ANPD nº 15/2024: comunicação de incidentes</a></li>
</ul>
<div class="call"><b>Sabe quais ferramentas de IA estão ouvindo as suas reuniões?</b>A Cronix ajuda a mapear o uso e a criar regras que a equipe consegue seguir. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'halopsa-halo2shell-cve-2026-160777-fornecedor-de-ti',
  data: '2027-01-01',
  t: 'HaloPSA: falha explorada em sistema de chamados pede uma pergunta ao seu fornecedor de TI',
  card: 'HaloPSA e fornecedores', cor: 'c-pu', tema: 'Alerta de vulnerabilidade', min: 4,
  desc: 'A CVE-2026-160777 no HaloPSA, usado por prestadores de TI, é explorada sem login. Veja as versões corrigidas, o que checar e o que perguntar ao fornecedor.',
  resumo: 'O HaloPSA organiza chamados e contratos de empresas que prestam suporte de TI. Uma falha que dispensa login já é usada contra servidores próprios sem correção. Mesmo quem não usa o sistema deve perguntar ao seu prestador se ele usa, se corrigiu e se procurou sinais de invasão.',
  sol: ['gestao-de-vulnerabilidades', 'soc-24x7-mdr', 'identidade-e-antifraude'],
  body: `
<p>O sistema de chamados do seu fornecedor de TI pode guardar mais do que pedidos de suporte: contatos, informações do ambiente e chaves de integração com outras ferramentas. Por isso, uma falha no <strong>HaloPSA</strong>, plataforma usada por prestadores de serviços e equipes de TI, interessa também a quem nunca ouviu falar dele. Na quinta-feira, 31 de dezembro, a agência americana de cibersegurança (CISA) incluiu a <strong>CVE-2026-160777</strong> no catálogo de vulnerabilidades exploradas em ataques reais.</p>
<div class="call"><b>Resumo rápido</b>Quem mantém o HaloPSA em servidor próprio deve tirá-lo do ar, guardar os registros e instalar a versão <strong>2.250.115 (estável) ou 2.264.9 (beta)</strong>. Depois, precisa procurar sinais de invasão, porque a atualização não remove quem já entrou. Se o suporte de TI da sua empresa é terceirizado, pergunte hoje ao prestador se ele usa o sistema.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>Em 27 de dezembro, um pesquisador publicou a falha com um código de ataque pronto, apelidado de Halo2Shell, antes que houvesse correção. A fabricante, Halo Service Solutions, tirou do ar os ambientes que hospeda para os clientes, aplicou a correção e os religou no dia 28.</p>
<p>Na mesma data começaram os ataques. A empresa de segurança Huntress registrou 223 requisições de exploração, vindas de três endereços, contra uma organização. O ataque foi contido, e ela não encontrou indício de programas executados nem de conexões remotas abertas. A Halo também confirmou exploração em servidores próprios que ainda não tinham sido corrigidos.</p>
<p>O problema está na função que recebe chamados. O sistema pode tratar um pedido anônimo como se fosse uma importação confiável do Slack. Com isso, alguém sem usuário nem senha consegue executar comandos no banco de dados, criar um acesso de administrador e redefinir senhas. O código publicado vai além e pode chegar ao controle completo do servidor Windows.</p>
<p>Não encontramos, nas fontes consultadas, menção a vítimas no Brasil.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<div class="tbl"><table>
<tr><th>Situação</th><th>Risco</th><th>O que fazer</th></tr>
<tr><td>HaloPSA em servidor próprio, versão estável anterior à 2.250.115</td><td>Vulnerável à <span style="white-space:nowrap">CVE-2026-160777</span></td><td>Tirar do ar, atualizar e investigar</td></tr>
<tr><td>HaloPSA em servidor próprio, versão beta anterior à 2.264.9</td><td>Vulnerável à <span style="white-space:nowrap">CVE-2026-160777</span></td><td>Tirar do ar, atualizar e investigar</td></tr>
<tr><td>HaloPSA hospedado pela Halo</td><td>Já corrigido; a fabricante diz não ter achado evidência de invasão</td><td>Revisar acessos e integrações</td></tr>
<tr><td>Outro produto Halo em servidor próprio</td><td>Não confirmado; os registros da falha citam só o HaloPSA</td><td>Comparar a versão e consultar a Halo</td></tr>
<tr><td>Suporte de TI terceirizado</td><td>Depende do que o prestador usa</td><td>Fazer as perguntas abaixo</td></tr>
</table></div>
<p>Servidores de teste e de treinamento também contam, principalmente se tiverem cópia dos dados reais.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<p>Se a sua empresa administra um HaloPSA, siga esta ordem:</p>
<ol>
<li><strong>Tire o servidor do ar:</strong> mantenha-o inacessível pela internet até concluir a correção.</li>
<li><strong>Guarde as evidências antes de atualizar:</strong> copie os logs do IIS e as pastas SentItems e faça backup do banco. A atualização pode sobrescrever esses rastros.</li>
<li><strong>Instale a versão corrigida:</strong> 2.250.115 na linha estável ou 2.264.9 na beta. Confira o número depois.</li>
<li><strong>Procure sinais de invasão:</strong> nos logs, busque <code>/Attachments/SentItems/</code> nos endereços acessados e <code>Halo2Shell</code> na identificação do navegador. No sistema, procure aplicações de API que ninguém reconhece e senhas de administrador redefinidas. A página da Halo traz a lista completa.</li>
<li><strong>Não se apoie só no resultado limpo:</strong> esses nomes são fáceis de trocar, e a ferramenta pode apagar parte dos próprios rastros.</li>
<li><strong>Se achar algo, isole o servidor:</strong> preserve os registros, fale com o suporte da Halo e troque as senhas e chaves guardadas no sistema, a partir de um computador limpo.</li>
<li><strong>Reduza a exposição:</strong> exija login no portal, na base de conhecimento e nas aprovações, ative MFA para os atendentes e remova integrações sem uso.</li>
</ol>

<h2 id="perguntas-ao-fornecedor">O que perguntar ao seu fornecedor de TI</h2>
<p>Um e-mail curto resolve. Peça resposta por escrito:</p>
<ul>
<li>Vocês usam o HaloPSA? Em servidor próprio ou hospedado pela fabricante?</li>
<li>Se for próprio, em que dia e hora a correção foi instalada? O sistema ficou acessível pela internet antes disso?</li>
<li>Os sinais de invasão foram verificados? Qual foi o resultado?</li>
<li>Que dados, senhas ou chaves da nossa empresa estão guardados ali?</li>
</ul>
<p>Se o prestador confirmar uma invasão, troque as credenciais que ele tem do seu ambiente e revise os acessos remotos dele. Havendo dados pessoais envolvidos, chame o encarregado e o jurídico para avaliar as obrigações da LGPD. O caso lembra o <a href="/blog/ivanti-itsm-credenciais-roubadas-microsoft-365-storm-3429">incidente do Ivanti ITSM</a>, em que chaves guardadas no fornecedor foram usadas contra os clientes.</p>

<h2 id="sonicwall">Atualização sobre o SonicWall SMA 1000</h2>
<p>Em 20 de dezembro, <a href="/blog/fortiweb-cve-2026-142383-contas-admin-sobrevivem-correcao">citamos aqui</a> a CVE-2026-152654, que afeta esse equipamento de acesso remoto. No dia 28, a CISA a incluiu na lista de exploradas. Se você usa os modelos 6210, 7210 ou 8200v na linha 12.4, instale a 12.4.3-04052 ou superior e revise contas, chaves SSH e configurações.</p>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix localiza sistemas expostos e acompanha a correção até o fim. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> investiga comportamentos fora do padrão, inclusive nos acessos de terceiros. Em <a href="/solucoes/identidade-e-antifraude">identidade e antifraude</a>, ajudamos a limitar o que cada fornecedor alcança. Se já houver sinal de invasão, conte com a <a href="/solucoes/resposta-a-incidentes">resposta a incidentes</a>.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://www.usehalo.com/checking-for-a-halo2shell-exploit" rel="noopener" target="_blank">Halo: como verificar sinais do Halo2Shell e versões corrigidas</a></li>
<li><a href="https://www.cisa.gov/news-events/alerts/2026/12/31/cisa-adds-one-known-exploited-vulnerability-catalog" rel="noopener" target="_blank">CISA: inclusão da CVE-2026-160777 no catálogo de exploradas (31/12/2026)</a></li>
<li><a href="https://www.huntress.com/blog/halo2shell-halopsa" rel="noopener" target="_blank">Huntress: análise dos ataques e cronologia</a></li>
<li><a href="https://www.vulncheck.com/advisories/halopsa-2.250.115-and-beta-2.264.9-unauthenticated-authentication-bypass-via-slack-import-in-api-tickets" rel="noopener" target="_blank">VulnCheck: registro técnico da falha</a></li>
<li><a href="https://digital.nhs.uk/cyber-alerts/2026/cc-4931" rel="noopener" target="_blank">NHS England Digital: alerta CC-4931 (29/12/2026)</a></li>
<li><a href="https://www.securityweek.com/halopsa-zero-day-halo2shell-exploited-one-day-after-disclosure/" rel="noopener" target="_blank">SecurityWeek: exploração um dia após a divulgação (29/12/2026)</a></li>
<li><a href="https://www.sonicwall.com/support/notices/product-notice-sma-1000-series-12-4-3-firmware-affected-by-vulnerability/kA1VN000002vTyb0AE" rel="noopener" target="_blank">SonicWall: aviso sobre o SMA 1000 (17/12/2026)</a></li>
</ul>
<div class="call"><b>Sabe o que os seus fornecedores de TI conseguem acessar?</b>A Cronix ajuda a mapear acessos de terceiros e sistemas expostos. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'vcenter-cve-2026-149566-explorada-atualizar-de-novo',
  data: '2026-12-31',
  t: 'vCenter: nova falha explorada exige atualizar de novo, mesmo para quem corrigiu em novembro',
  card: 'vCenter: atualize de novo', cor: 'c-or', tema: 'Alerta de vulnerabilidade', min: 4,
  desc: 'A CVE-2026-149566 entrou na lista de falhas exploradas da CISA. O vCenter 8.0 U3m não basta: veja as versões corrigidas e o que revisar nos acessos.',
  resumo: 'A CISA confirmou a exploração de mais uma falha no VMware vCenter. As versões que corrigiram os problemas de novembro continuam vulneráveis a esta. A correção saiu em 17 de dezembro, e não há medida paliativa.',
  sol: ['gestao-de-vulnerabilidades', 'soc-24x7-mdr', 'identidade-e-antifraude'],
  body: `
<p>Quem atualizou o VMware vCenter nas últimas semanas pode ter que atualizar outra vez. Na quarta-feira, 30 de dezembro, a agência americana de cibersegurança (CISA) incluiu a <strong>CVE-2026-149566</strong> no catálogo de vulnerabilidades exploradas em ataques reais. O vCenter é o painel que administra os servidores virtuais da empresa, e as versões recomendadas para as falhas de novembro, <a href="/blog/vmware-vcenter-cve-2026-123903-explorada-atualizar">que tratamos aqui em 16 de dezembro</a>, não corrigem este novo problema.</p>
<div class="call"><b>Resumo rápido</b>Atualize o vCenter para <strong>8.0 U3n, 9.0.2.0400 ou 9.1.2.0100</strong>. Se o seu está na 8.0 U3m, na 9.0.2.0300 ou na 9.1.2, ele ainda está vulnerável. O ataque exige uma conta de administrador do vCenter, então revise também quem tem esse acesso.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>A falha está na função que o vCenter usa para enviar e-mails, como avisos de alarme. Segundo a Broadcom, dona da VMware, alguém com acesso à rede e direitos de administrador no vCenter consegue injetar comandos por ali. Na prática, a pessoa deixa de estar limitada ao painel e passa a executar comandos no sistema do próprio servidor.</p>
<p>A correção saiu em 17 de dezembro, no boletim VMSA-2026-0012. No dia seguinte, a Broadcom acrescentou a versão corrigida para o ramo 9.0. A inclusão no catálogo da CISA indica que há evidência de exploração. Segundo a imprensa especializada, as agências federais americanas têm até 2 de janeiro para corrigir. Até agora, não foram divulgados os autores, as vítimas nem sinais técnicos para identificar o ataque.</p>

<h2 id="por-que-nota-menor">Por que a nota 7,2 não deve tranquilizar</h2>
<p>A nota é menor que a das falhas anteriores do vCenter, de 9,8, porque o invasor já precisa ser administrador. Só que essa condição pode ser atendida de várias formas: uma senha roubada, uma conta esquecida ou outra falha que dispense o login. As CVE-2026-123890 e CVE-2026-123903, corrigidas em novembro, permitiam justamente contornar a autenticação e também foram exploradas.</p>
<p>Não há confirmação de que os ataques atuais combinem essas falhas. Mesmo assim, a sequência importa para quem demorou a instalar as correções de novembro: um acesso obtido naquele período pode continuar ativo.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<div class="tbl"><table>
<tr><th>Produto</th><th>Ainda vulnerável</th><th>Versão corrigida</th></tr>
<tr><td>vCenter 8.0</td><td>8.0 U3m e anteriores</td><td style="white-space:nowrap">8.0 U3n</td></tr>
<tr><td>vCenter 9.0.x</td><td>9.0.2.0300 e anteriores</td><td style="white-space:nowrap">9.0.2.0400</td></tr>
<tr><td>vCenter 9.1.x</td><td>9.1.2 e anteriores</td><td style="white-space:nowrap">9.1.2.0100</td></tr>
<tr><td>VMware Cloud Foundation 5.x</td><td>Inclusive a 5.2.5, que traz o vCenter 8.0 U3m</td><td>Correção avulsa do vCenter para a 8.0 U3n</td></tr>
<tr><td>Telco Cloud Platform e Telco Cloud Infrastructure</td><td>Conforme a versão</td><td>Seguir o artigo KB467817 da Broadcom</td></tr>
</table></div>
<p>O vCenter 7.0 não aparece na tabela do boletim e saiu do suporte geral em outubro de 2025. O mais prudente é tratá-lo como vulnerável, isolar o acesso e planejar a migração.</p>
<p>A mesma atualização corrige outras duas falhas do vCenter: a CVE-2026-149565, no backup por compartilhamento de rede (SMB), e a CVE-2026-149567, que permite a alguém sem login fazer o servidor enviar requisições a certos serviços internos. As fontes consultadas não apontam exploração dessas duas.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Confira a versão exata:</strong> não basta saber que é "8.0 U3". Na 8.0 U3n, o número de build é 26005925. Inclua ambientes de teste, filiais e recuperação de desastres.</li>
<li><strong>Faça backup e atualize:</strong> não há medida paliativa indicada pela Broadcom. Com equipe reduzida no feriado, defina antes quem executa e quem responde se algo falhar.</li>
<li><strong>Teste o backup depois:</strong> na 8.0 U3n, backups por SMB falham se o caminho da pasta tiver ponto e vírgula. Se for o seu caso, troque o caminho.</li>
<li><strong>Restrinja o acesso:</strong> o vCenter não deve ficar aberto à internet nem à rede dos usuários. Libere as interfaces de administração só para máquinas dedicadas a isso.</li>
<li><strong>Revise os administradores:</strong> remova contas sem dono, troque senhas compartilhadas e exija autenticação em dois fatores.</li>
<li><strong>Procure atividade estranha:</strong> administradores novos, mudanças nas configurações de e-mail do vCenter e comandos iniciados pelos serviços dele. Se encontrar algo, preserve os logs antes de mexer no servidor.</li>
<li><strong>Verifique os servidores ESXi:</strong> o boletim também corrige uma falha de nota 9,3 no ESX. Para o ESXi 8.0, a versão corrigida é a 8.0 U3m. Não existe uma U3n para ele.</li>
</ol>

<h2 id="outras-inclusoes">Também entraram na lista</h2>
<p>No mesmo dia, a CISA incluiu falhas do <strong>Trellix HX</strong>, usado para proteger e investigar computadores, e do <strong>PaperCut NG e MF</strong>. No Trellix, a recomendação é confirmar se o console recebeu a correção automática e, se houver um HX-DMZ, seguir as instruções próprias dele. Sobre o PaperCut, veja o <a href="/blog/papercut-ng-mf-explorado-correcao-28-dezembro">nosso artigo com as versões corrigidas</a>.</p>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix localiza cada vCenter e ESXi, compara as versões e acompanha a correção até o fim. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> investiga acessos administrativos fora do padrão, inclusive em feriados. E o trabalho de <a href="/solucoes/identidade-e-antifraude">identidade e antifraude</a> ajuda a reduzir o número de contas com poder de administrador.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39937" rel="noopener" target="_blank">Broadcom: boletim VMSA-2026-0012.1 (17/12/2026, atualizado em 18/12)</a></li>
<li><a href="https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/8-0/release-notes/vcenter-server-update-and-patch-release-notes/vsphere-vcenter-server-80u3n-release-notes.html" rel="noopener" target="_blank">Broadcom: notas da versão do vCenter 8.0 U3n</a></li>
<li><a href="https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: inclusão de oito vulnerabilidades no catálogo de exploradas (30/12/2026)</a></li>
<li><a href="https://www.secure.com/news/vcenter-sendmail-vulnerability" rel="noopener" target="_blank">Secure.com: por que a atualização 8.0 U3m não resolve (31/12/2026)</a></li>
<li><a href="https://pasqualepillitteri.it/en/news/50491/vmware-vcenter-cve-2026-149566-exploited-patch" rel="noopener" target="_blank">Pasquale Pillitteri: versões vulneráveis e situação do vCenter 7.0 (30/12/2026)</a></li>
<li><a href="https://blog.julienhokini.com/en/vmsa-2026-0012-vcenter-8-0-u3n-esxi-fix/" rel="noopener" target="_blank">Julien Hokini: builds corrigidos do vCenter e do ESXi</a></li>
<li><a href="https://www.trellix.com/trust/security-update-for-trellix-hx-appliances/" rel="noopener" target="_blank">Trellix: atualização de segurança dos appliances HX</a></li>
</ul>
<div class="call"><b>Seu vCenter está na versão certa?</b>A Cronix verifica a sua virtualização e mostra o que corrigir primeiro. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'citrix-endpoint-management-invasao-nuvem-trocar-credenciais',
  data: '2026-12-30',
  t: 'Citrix Endpoint Management: invasão na nuvem expõe credenciais e pede troca de senhas e chaves',
  card: 'Citrix: troque as chaves', cor: 'c-pu', tema: 'Incidente em fornecedor', min: 5,
  desc: 'Um invasor copiou dados de clientes da nuvem do Citrix Endpoint Management. Veja quais senhas, chaves e certificados trocar e o que muda no XenMobile Server.',
  resumo: 'A Citrix confirmou que um invasor copiou dados de clientes do serviço em nuvem que gerencia celulares e outros dispositivos corporativos. A orientação vale para todos os clientes da nuvem: trocar senhas, chaves e certificados guardados ali. Quem usa o XenMobile Server próprio precisa instalar uma correção.',
  sol: ['identidade-e-antifraude', 'soc-24x7-mdr', 'gestao-de-vulnerabilidades'],
  body: `
<p>A Citrix confirmou na segunda-feira, 28 de dezembro, que um invasor entrou no ambiente em nuvem do <strong>Citrix Endpoint Management</strong> (CEM) e copiou dados de clientes. O CEM é a plataforma que muitas empresas usam para administrar celulares, tablets e computadores de funcionários. Por isso, ele costuma guardar senhas de diretório, chaves e certificados que abrem portas em outros sistemas. A Citrix já refez o ambiente, mas uma parte importante do trabalho cabe a cada cliente.</p>
<div class="call"><b>Resumo rápido</b>Se a sua empresa usa o CEM em nuvem, troque as senhas, chaves e certificados configurados nele, <strong>mesmo sem ter recebido aviso</strong>. Comece pela conta de serviço que consulta o Active Directory. Se usa o XenMobile Server instalado em servidor próprio, o caso é outro: instale a correção, porque já há ataques a servidores desprotegidos.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>Segundo a Citrix, a invasão ocorreu em 24 de dezembro. O atacante explorou a CVE-2026-90436, uma falha no Apache Axis 1.4, componente antigo que fazia parte do serviço. A partir de um servidor, chegou a credenciais internas, bancos de dados de clientes e cópias de segurança.</p>
<p>A falha não era desconhecida. Ela foi divulgada em 6 de novembro e entrou no dia 18 do mesmo mês na lista de vulnerabilidades exploradas da agência americana CISA, com nota 9,8. Permite executar código sem login. Como o Axis 1.x não recebe mais suporte, o projeto não prevê uma versão corrigida.</p>
<p>A Citrix diz ter cortado o acesso do invasor, reconstruído o serviço em servidores novos e trocado as credenciais que ela mesma administra. Informa também que não encontrou indícios de acesso a outros produtos. A empresa <strong>não divulgou quantos clientes foram afetados</strong> nem atribuiu o ataque a um grupo conhecido.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<div class="tbl"><table>
<tr><th>O que a empresa usa</th><th>Situação</th><th>O que fazer</th></tr>
<tr><td>CEM em nuvem</td><td>Dados de parte dos clientes foram copiados. A falha já foi corrigida pela Citrix</td><td>Trocar todas as credenciais configuradas no serviço</td></tr>
<tr><td>XenMobile Server 10.15</td><td>Fora do roubo de dados, mas há ataques a servidores sem proteção</td><td>Instalar o Rolling Patch 15 Hotfix ou versão 10.15 posterior</td></tr>
<tr><td>XenMobile Server 10.16</td><td>Mesma situação</td><td>Instalar o Rolling Patch 10 Hotfix ou versão 10.16 posterior</td></tr>
</table></div>
<p>Um cuidado com o XenMobile: confira se o <strong>Hotfix</strong> está instalado, e não apenas o Rolling Patch 15 ou 10. É o Hotfix que aparece no boletim como versão corrigida.</p>
<p>Na nuvem, os dados expostos variam por cliente. Podem incluir nomes, e-mails, números de celular, detalhes dos aparelhos (até histórico de localização), configurações de diretório e de gateway, além de credenciais, tokens, certificados e chaves. A Citrix considera expostos inclusive os valores que estavam criptografados.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<p>Para clientes do CEM em nuvem:</p>
<ol>
<li><strong>Troque primeiro as credenciais de diretório:</strong> a senha da conta de serviço usada na consulta ao Active Directory (LDAP) e as credenciais do Microsoft Entra ID configuradas no CEM. Se a mesma senha existe em outro sistema, troque lá também.</li>
<li><strong>Reduza o poder dessa conta:</strong> uma conta de consulta não deveria ser administradora do domínio. Aproveite para rever as permissões.</li>
<li><strong>Renove tokens e chaves de API:</strong> inclua os tokens da Apple para compra de aplicativos (VPP) e registro de aparelhos (DEP).</li>
<li><strong>Renove os certificados, com atenção ao da Apple:</strong> o certificado de notificações (APNs) deve ser renovado com o mesmo ID Apple e o mesmo nome de organização. Com outro ID, será preciso registrar os aparelhos de novo.</li>
<li><strong>Troque senhas distribuídas aos aparelhos:</strong> Wi-Fi e VPN são os casos mais comuns. Planeje a mudança para não desconectar equipes em campo.</li>
<li><strong>Procure atividade estranha desde 24 de dezembro:</strong> aparelhos ou contas que ninguém reconhece, mudanças de configuração e logins da conta de serviço a partir de endereços incomuns.</li>
<li><strong>Avise os funcionários:</strong> nomes, e-mails e celulares podem ser usados em golpes. Oriente a desconfiar de mensagens que peçam senha ou novo registro do aparelho.</li>
<li><strong>Envolva o encarregado de dados e o jurídico:</strong> se o incidente puder causar risco ou dano relevante aos titulares, a LGPD exige comunicação à ANPD e às pessoas afetadas. O prazo geral é de três dias úteis a partir de quando a empresa sabe que dados pessoais foram atingidos.</li>
</ol>
<p>Para quem mantém o XenMobile Server, a ordem é instalar o Hotfix, limitar o acesso à interface de administração e revisar os logs em busca de requisições SOAP inesperadas. As assinaturas atualizadas do firewall de aplicação do NetScaler ajudam a bloquear ataques, mas não substituem a correção.</p>

<h2 id="licao">A lição para quem não usa Citrix</h2>
<p>O mesmo componente antigo já foi explorado em ataques ao Atlassian Confluence Data Center e ao N-able N-central. Vale perguntar aos seus fornecedores se algum produto ainda usa o <strong>Apache Axis 1.x</strong> e procurar por ele em sistemas próprios feitos em Java.</p>
<p>Também vale fazer uma lista simples: quais serviços em nuvem guardam uma senha ou chave da sua empresa, quem é o responsável por ela e quanto tempo levaria para trocá-la. Em um incidente como este, a resposta depende dessa lista.</p>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>Em <a href="/solucoes/identidade-e-antifraude">identidade e antifraude</a>, a Cronix apoia a revisão de contas de serviço e privilégios. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> investiga acessos fora do padrão, inclusive o uso de credenciais expostas. E a <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> ajuda a localizar servidores desatualizados e a priorizar falhas que já estão sendo exploradas.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/" rel="noopener" target="_blank">Citrix: aviso do incidente no Citrix Endpoint Management (28/12/2026)</a></li>
<li><a href="https://support.citrix.com/external/article/CTX697472" rel="noopener" target="_blank">Citrix: boletim CTX697472, correção do XenMobile Server (28/12/2026)</a></li>
<li><a href="https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html" rel="noopener" target="_blank">The Hacker News: dados copiados, credenciais a trocar e histórico da falha (29/12/2026)</a></li>
<li><a href="https://www.securityweek.com/citrix-cloud-service-hacked-via-known-apache-vulnerability/" rel="noopener" target="_blank">SecurityWeek: invasão por falha conhecida em componente Apache (29/12/2026)</a></li>
<li><a href="https://cyberscoop.com/citrix-endpoint-management-cloud-breach-cve-2026-90436-apache-axis/" rel="noopener" target="_blank">CyberScoop: Citrix confirma invasão e cópia de dados (29/12/2026)</a></li>
<li><a href="https://labs.beazley.security/advisories/BSL-A1278" rel="noopener" target="_blank">Beazley Security: recomendações e sinais a verificar</a></li>
<li><a href="https://www.normasbrasil.com.br/norma/?id=458235" rel="noopener" target="_blank">Resolução CD/ANPD nº 15/2024: comunicação de incidentes de segurança</a></li>
</ul>
<div class="call"><b>Quais fornecedores guardam senhas da sua empresa?</b>A Cronix ajuda a mapear a exposição e a definir o que corrigir primeiro. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'glpi-genericobject-cve-2026-52728-explorada-atualizar',
  data: '2026-12-29',
  t: 'GLPI: duas falhas já exploradas entram na lista da CISA, e a primeira correção não basta',
  card: 'GLPI explorado', cor: 'c-or', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A CISA confirmou ataques a duas falhas do GLPI, uma no plugin GenericObject e outra de 2020. Veja quais versões instalar e o que verificar no servidor.',
  resumo: 'O GLPI, usado por muitas equipes de TI para chamados e inventário, teve duas falhas incluídas hoje na lista de vulnerabilidades exploradas da CISA. Uma está no plugin GenericObject e a outra foi corrigida em 2020. Quem parou na versão 2.14.15 do plugin ainda precisa atualizar.',
  sol: ['gestao-de-vulnerabilidades', 'soc-24x7-mdr', 'pentest'],
  body: `
<p>O GLPI, sistema de código aberto para chamados e inventário de TI, entrou no radar dos atacantes. Nesta terça-feira, 29 de dezembro, a agência americana de cibersegurança (CISA) incluiu <strong>duas falhas do GLPI</strong> no catálogo de vulnerabilidades com exploração confirmada. Uma está no plugin GenericObject. A outra fica no próprio GLPI e tem correção desde 2020. Há um detalhe importante: a versão do plugin que corrigiu a falha citada pela CISA ainda contém outros dois problemas graves, resolvidos só na seguinte.</p>
<div class="call"><b>Resumo rápido</b>Se a sua empresa hospeda o próprio GLPI, verifique hoje a versão do sistema e a do plugin GenericObject. No GLPI 10, o plugin deve estar na versão <strong>2.14.16</strong>, não na 2.14.15. GLPI anterior ao 9.5.2 precisa ser atualizado com urgência. Enquanto isso, tire o sistema da internet aberta e procure sinais de invasão.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>A primeira falha é a CVE-2026-52728, com nota 8,9 na escala CVSS. O GenericObject permite criar tipos de ativos personalizados no inventário. Ao gerar arquivos de tradução, o plugin gravava o nome do tipo sem tratá-lo corretamente, o que permitia inserir código e executá-lo no servidor.</p>
<p>Sozinha, ela exige um usuário com permissão para alterar tipos de objeto. Mas a CISA informa que os ataques a combinam com uma segunda falha, de autorização, para <strong>executar código sem login</strong>. A agência não diz qual é essa segunda falha.</p>
<p>A outra é a CVE-2020-15175, com nota 7,4. Uma requisição preparada apaga o arquivo <code>.htaccess</code> que protege a pasta <code>files</code> do GLPI. Com isso, registros e sessões de usuários podem ficar legíveis para qualquer pessoa, e o invasor pode aproveitar a sessão de um administrador.</p>
<p>Os órgãos federais dos EUA têm até 1º de janeiro para agir. A regra não vale para empresas brasileiras, mas o prazo curto ajuda a definir a prioridade. Não há, até agora, informação pública sobre os autores, as vítimas ou uso em ransomware.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<div class="tbl"><table>
<tr><th>Falha</th><th>Onde está</th><th>Versões afetadas</th><th>O que instalar</th></tr>
<tr><td style="white-space:nowrap">CVE-2026-52728</td><td>Plugin GenericObject no GLPI 10</td><td>2.12.0 a 2.14.14</td><td>2.14.16 (a falha foi corrigida na 2.14.15)</td></tr>
<tr><td style="white-space:nowrap">Sem CVE conhecida</td><td>Plugin GenericObject no GLPI 10</td><td>2.14.15; por precaução, considere também as anteriores</td><td>2.14.16</td></tr>
<tr><td style="white-space:nowrap">CVE-2020-15175</td><td>GLPI</td><td>0.70 até antes da 9.5.2</td><td>Uma versão com suporte</td></tr>
</table></div>
<p>A linha do meio merece atenção. Em 16 de novembro, o projeto publicou dois avisos sobre a versão 2.14.15: uma execução de código com nota 9,2 e uma injeção de SQL com nota 8,3, <strong>ambas sem necessidade de login</strong>. Nenhuma fonte oficial confirma que sejam a segunda falha usada nos ataques, mas já são motivo suficiente para não parar na 2.14.15.</p>
<p>Outro ponto é o fim do suporte. O GLPI 10 deixou de receber correções com a chegada do GLPI 12. A versão 2.14.16 do plugin resolve o problema imediato, mas não substitui a migração.</p>
<p>Quem usa a nuvem oficial GLPI Network Cloud recebeu as correções de junho pelo próprio fornecedor. Vale confirmar com ele se a 2.14.16 também foi aplicada.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Encontre todas as instalações:</strong> inclua servidores de teste, versões antigas mantidas só para consulta e ambientes operados por parceiros.</li>
<li><strong>Confira as duas versões:</strong> a do GLPI e a do GenericObject, na tela de plugins. Atualizar o sistema não garante que o plugin foi atualizado.</li>
<li><strong>Preserve as evidências:</strong> antes de mexer, copie os logs do servidor web, a pasta <code>files</code> e o banco de dados.</li>
<li><strong>Atualize o plugin para a 2.14.16:</strong> se não for possível hoje, desative-o com <code>php bin/console plugin:deactivate genericobject</code>. Os tipos personalizados ficam indisponíveis até a reativação.</li>
<li><strong>Restrinja o acesso:</strong> se o GLPI não precisa ficar aberto à internet, deixe-o disponível apenas pela rede interna ou por VPN.</li>
<li><strong>Procure sinais de invasão:</strong> verifique se <code>files/.htaccess</code> ainda existe, busque chamadas a <code>pluginimage.send.php</code> nos logs e examine arquivos PHP recentes ou estranhos em <code>files/_plugins/genericobject</code>. O plugin gera arquivos legítimos ali, então compare antes de apagar. Não encontrar nada não prova que o servidor está limpo.</li>
<li><strong>Se houver suspeita, troque as credenciais:</strong> isole o servidor, encerre as sessões e troque as senhas do banco, do LDAP ou Active Directory e do e-mail, além dos tokens de API.</li>
<li><strong>Planeje a migração:</strong> as versões mais recentes que encontramos são a 11.0.14 e a 12.0.3, de 2 de dezembro, que corrigem outras cinco falhas de nota alta. No GLPI 11, os ativos personalizados são nativos, e o GenericObject serve apenas para migrar os dados.</li>
</ol>
<p>Por que tanta atenção a um sistema de chamados? Porque ele costuma reunir o inventário da empresa, nomes de usuários, anexos e, às vezes, senhas escritas em chamados. Também pode guardar credenciais de integração com outros sistemas. Para um invasor, é um mapa pronto do ambiente.</p>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix localiza sistemas esquecidos ou fora de suporte e prioriza o que já está sendo explorado. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> monitora comportamentos suspeitos em servidores e apoia a investigação. Com o <a href="/solucoes/pentest">pentest</a>, avaliamos até onde um invasor chegaria a partir de um sistema interno como o GLPI.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://www.cisa.gov/news-events/alerts/2026/12/29/cisa-adds-four-known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: quatro falhas incluídas no catálogo de exploradas (29/12/2026)</a></li>
<li><a href="https://github.com/pluginsGLPI/genericobject/security/advisories/GHSA-6r3j-74pf-v7q5" rel="noopener" target="_blank">GenericObject: aviso da CVE-2026-52728</a></li>
<li><a href="https://github.com/pluginsGLPI/genericobject/security/advisories/GHSA-5wjf-f35v-r98r" rel="noopener" target="_blank">GenericObject: execução de código sem login, corrigida na 2.14.16</a></li>
<li><a href="https://github.com/pluginsGLPI/genericobject/security/advisories/GHSA-q5rg-ghpp-92cp" rel="noopener" target="_blank">GenericObject: injeção de SQL sem login, corrigida na 2.14.16</a></li>
<li><a href="https://github.com/glpi-project/glpi/security/advisories/GHSA-rm52-jx9h-rwcp" rel="noopener" target="_blank">GLPI: aviso da CVE-2020-15175</a></li>
<li><a href="https://www.glpi-project.org/en/security-advisory-glpi-plugins-update/" rel="noopener" target="_blank">GLPI: atualização de segurança dos plugins e situação da nuvem</a></li>
<li><a href="https://www.glpi-project.org/en/glpi-v12-03-v11-0-14/" rel="noopener" target="_blank">GLPI: versões 12.0.3 e 11.0.14 (02/12/2026)</a></li>
<li><a href="https://www.glpi-project.org/en/glpi-10-end-of-support-is-coming-soon/" rel="noopener" target="_blank">GLPI: fim do suporte ao GLPI 10</a></li>
<li><a href="https://www.it-connect.tech/glpi-cisa-flags-two-exploited-flaws-including-one-patched-in-2020/" rel="noopener" target="_blank">IT-Connect: análise das duas falhas e verificações (29/12/2026)</a></li>
</ul>
<div class="call"><b>Sabe qual versão do GLPI e dos plugins está no ar?</b>A Cronix ajuda a verificar versões, exposição e sinais de invasão. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'blackboard-fora-do-ar-incidente-seguranca-plano-fornecedor',
  data: '2026-12-27',
  t: 'Blackboard: incidente de segurança deixa plataforma de ensino fora do ar no mundo todo',
  card: 'Blackboard fora do ar', cor: 'c-pu', tema: 'Incidente em fornecedor', min: 5,
  desc: 'A Blackboard desligou sua plataforma de ensino após um incidente de segurança, com reflexos no Brasil. Veja o que clientes e outras empresas devem fazer.',
  resumo: 'A Blackboard tirou do ar, no mundo todo, a plataforma usada por universidades e escolas, e acredita que uma parte isolada dos clientes foi afetada. A volta não deve ocorrer antes da noite deste domingo. Veja o que fazer se a sua instituição é cliente e como se preparar para a parada de um fornecedor em nuvem.',
  sol: ['grc-lgpd-iso-27001', 'identidade-e-antifraude', 'seguranca-de-email-e-conscientizacao'],
  body: `
<p>A Blackboard, fornecedora de uma das plataformas de ensino on-line mais usadas por universidades, desligou o serviço no mundo todo no sábado, 26 de dezembro, por causa de um <strong>incidente de segurança</strong>. Endereços de instituições brasileiras também ficaram indisponíveis. Pela última estimativa que consultamos, a volta não deve ocorrer <strong>antes das 18h24 deste domingo, dia 27, no horário de Brasília</strong>, e esse é um prazo mínimo, não uma promessa. O caso interessa também a quem não é da área de educação: ele mostra o que acontece quando um sistema em nuvem essencial para de uma hora para outra.</p>
<div class="call"><b>Resumo rápido</b>Se a sua instituição usa o Blackboard, acompanhe a página de status oficial, avise alunos e equipes por um canal próprio e alerte sobre mensagens falsas de troca de senha. Levante agora quais dados e integrações estão ligados à plataforma. Se a sua empresa não usa, aproveite para testar uma pergunta: o que faríamos se o nosso principal sistema em nuvem parasse hoje, sem data para voltar?</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>O primeiro aviso saiu às 6h47 de sábado, no horário de Brasília. A empresa informou que investigava um incidente de segurança no Blackboard LMS, nome da plataforma, e que a retirada do ar era uma precaução.</p>
<p>Às 18h24, veio a informação mais importante até agora. A Blackboard disse que está identificando os clientes afetados e que acredita se tratar de uma <strong>parte isolada</strong> da sua base. Se concluir que informações de um cliente foram atingidas, promete procurá-lo diretamente. No mesmo aviso, estimou pelo menos mais 24 horas de indisponibilidade.</p>
<p>Pouco depois, a página de status passou a listar várias regiões. A empresa esclareceu que isso era uma correção do registro, e não uma nova queda.</p>
<p>Ainda não se sabe a causa, quem está por trás nem se houve cópia de dados. A empresa <strong>não confirmou vazamento nem mencionou ransomware</strong>. Vale desconfiar de quem afirmar o contrário sem indicar a fonte.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<p>A Blackboard diz atender mais de 980 instituições em mais de 70 países. No Brasil, veículos de imprensa relataram que os endereços do Senac São Paulo e da Cruzeiro do Sul Virtual respondiam com erro de serviço indisponível no sábado. Isso indica apenas que a plataforma estava fora do ar para elas. <strong>Não significa que seus dados tenham sido acessados.</strong></p>
<div class="tbl"><table>
<tr><th>Situação</th><th>O que se sabe</th><th>Prioridade</th></tr>
<tr><td>Instituição que usa o Blackboard em nuvem</td><td>Serviço fora do ar; pode ou não estar entre os clientes afetados</td><td>Agir hoje</td></tr>
<tr><td>Empresa que treina equipes por uma instituição cliente</td><td>Aulas, notas e materiais podem estar inacessíveis</td><td>Confirmar prazos com a instituição</td></tr>
<tr><td>Aluno ou professor</td><td>Alvo provável de golpes que usam o nome da plataforma</td><td>Ignorar links de troca de senha</td></tr>
<tr><td>Empresa sem relação com a plataforma</td><td>Não é afetada por este caso, mas depende de outros serviços em nuvem</td><td>Revisar o plano de contingência</td></tr>
</table></div>

<h2 id="o-que-fazer">O que fazer agora</h2>
<p>Se a sua instituição é cliente:</p>
<ol>
<li><strong>Siga a fonte oficial:</strong> acompanhe a página de status e confirme se o contato de segurança cadastrado na Blackboard está atualizado e é lido no recesso. É por ele que um aviso direto pode chegar.</li>
<li><strong>Comunique por um canal próprio:</strong> publique no site e no e-mail institucional o que está parado, como ficam os prazos e quando sairá a próxima informação.</li>
<li><strong>Alerte sobre golpes:</strong> a universidade belga KU Leuven já avisou que nem ela nem a Blackboard pedirão troca de senha ou dados pessoais por link. Faça o mesmo com o seu público.</li>
<li><strong>Mapeie dados e integrações:</strong> liste quais dados pessoais estão na plataforma e quais sistemas conversam com ela, como login único, sistema acadêmico e videoconferência.</li>
<li><strong>Prepare a troca das chaves:</strong> identifique senhas de serviço, chaves de API e certificados usados nessas integrações. Por precaução, avalie suspendê-los ou trocá-los antes de religar a conexão.</li>
<li><strong>Guarde os registros:</strong> preserve os logs de login e das integrações nos seus sistemas, sobretudo os das últimas semanas, e procure acessos fora do padrão.</li>
<li><strong>Envolva o encarregado e o jurídico:</strong> pela regra da ANPD, quando o incidente pode causar risco ou dano relevante, a instituição que responde pelos dados tem três dias úteis para comunicar a autoridade e os titulares. O prazo conta de quando ela sabe que dados pessoais foram afetados e é dobrado para agentes de pequeno porte.</li>
</ol>
<p>Para as demais empresas, o exercício é parecido. Escolha os três serviços em nuvem que mais fariam falta e responda, para cada um:</p>
<ul>
<li>por quanto tempo conseguimos trabalhar sem ele, e de que forma;</li>
<li>temos uma cópia recente dos nossos dados fora do fornecedor;</li>
<li>quem recebe os avisos de segurança dele, inclusive em feriados;</li>
<li>o contrato define prazo para nos avisar de um incidente;</li>
<li>sabemos cortar rapidamente as integrações com os nossos sistemas.</li>
</ul>
<p>Se alguma resposta for “não sei”, comece por ela. Uma página com contatos, alternativas de trabalho e responsáveis já ajuda muito mais do que um plano extenso que ninguém leu.</p>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>Em <a href="/solucoes/grc-lgpd-iso-27001">GRC, LGPD e ISO 27001</a>, a Cronix ajuda a avaliar fornecedores, revisar responsabilidades e montar planos de resposta e continuidade. Com <a href="/solucoes/identidade-e-antifraude">identidade e antifraude</a>, apoiamos o controle de quem e de quais sistemas acessam o seu ambiente. Já <a href="/solucoes/seguranca-de-email-e-conscientizacao">e-mail e conscientização</a> reduz o risco dos golpes que costumam aparecer depois de um incidente conhecido.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://status.blackboard.com/incidents/c35ypdd8l8zq" rel="noopener" target="_blank">Blackboard: página de status do incidente (consultada na madrugada de 27/12/2026)</a></li>
<li><a href="https://casrai.org/news/blackboard-impacted-customers-subset-offline-27-december-2026" rel="noopener" target="_blank">CASRAI: clientes afetados, previsão e alerta da KU Leuven (26/12/2026)</a></li>
<li><a href="https://hol.org/blog/blackboard-lms-offline-security-incident" rel="noopener" target="_blank">HOL: alcance da parada e número de instituições (26/12/2026)</a></li>
<li><a href="https://guiadeti.com.br/noticias/blackboard-fora-do-ar-incidente-seguranca/" rel="noopener" target="_blank">Guia de TI: horários de Brasília e situação no Brasil</a></li>
<li><a href="https://tvsimbrasil.com.br/brasil/tecnologia/noticia/2026/12/27/blackboard-fora-do-ar-afeta-universidades-brasil" rel="noopener" target="_blank">TV Sim Brasil: reflexos em universidades brasileiras (27/12/2026)</a></li>
<li><a href="https://www.normasbrasil.com.br/norma/?id=458235" rel="noopener" target="_blank">Resolução CD/ANPD nº 15/2024: comunicação de incidentes de segurança</a></li>
</ul>
<div class="call"><b>Sua empresa saberia o que fazer se um fornecedor parasse hoje?</b>A Cronix ajuda a mapear dependências, acessos de terceiros e prioridades de resposta. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'papercut-ng-mf-explorado-correcao-28-dezembro',
  data: '2026-12-26',
  mod: '2026-12-29', // atualizado com o boletim de 29/12
  t: 'PaperCut: correção para falhas exploradas em servidores de impressão já está disponível',
  card: 'PaperCut sob ataque', cor: 'c-li', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'PaperCut NG e MF receberam a correção para falhas usadas em ataques. Veja qual versão instalar, o que conferir antes e como procurar sinais de invasão.',
  resumo: 'O PaperCut NG e MF, usado para controlar impressões, tem falhas exploradas em servidores acessíveis pela internet. As versões corrigidas, 26.0.8 e 25.0.15, saíram em 28 de dezembro. A orientação é atualizar o quanto antes e procurar sinais de invasão, mesmo depois da atualização.',
  sol: ['gestao-de-vulnerabilidades', 'soc-24x7-mdr', 'firewall-nova-geracao'],
  body: `
<p><em>Atualizado em 29 de dezembro de 2026: a correção foi publicada. Este artigo saiu no dia 26, antes do lançamento, e foi revisto com base no boletim do fabricante.</em></p>
<p>O servidor que controla as impressões raramente entra na lista de sistemas críticos, mas agora ele merece atenção. A PaperCut avisou em 24 de dezembro que criminosos estavam explorando falhas ainda sem correção no <strong>PaperCut NG e no PaperCut MF</strong>, programas de gestão de impressão usados por empresas, escolas e universidades. As versões corrigidas, <strong>26.0.8 e 25.0.15</strong>, saíram em 28 de dezembro, às 20h no horário de Brasília.</p>
<div class="call"><b>Resumo rápido</b>Se a sua empresa usa PaperCut NG ou MF, instale a 26.0.8 ou, se for continuar na versão 25, a 25.0.15. Quem usa a 24 ou anterior precisa migrar para a 26.0.8. Se o acesso pela internet já foi bloqueado, mantenha o bloqueio até atualizar, conferir a versão e procurar sinais de invasão.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>Segundo o fabricante, houve um número pequeno de ataques direcionados contra servidores expostos à internet. Eles combinaram até quatro falhas, em várias etapas, para executar código no servidor, e teriam sido desenvolvidos com apoio de inteligência artificial. A PaperCut recebeu relatos de grupos de inteligência em segurança e da Anthropic, e acredita que a data foi escolhida por causa das equipes reduzidas nas festas.</p>
<p>O boletim lista sete falhas. As duas mais graves têm nota 9,2: a <strong>CVE-2026-160619</strong>, que afeta o MF e pode permitir a execução de código sem login em certas condições, e a <strong>CVE-2026-160620</strong>, em que alguém registra um usuário com nome parecido com o de um administrador para ganhar os mesmos direitos. As demais são CVE-2026-160616, CVE-2026-160617, CVE-2026-160618, CVE-2026-160621 e CVE-2026-150054. A PaperCut diz que não confirmou o uso de todas elas em ataques.</p>
<p>O histórico recomenda cautela. Em agosto, outras duas falhas do produto, a CVE-2026-81578 e a CVE-2026-82078, entraram no catálogo de vulnerabilidades exploradas da agência americana CISA. A empresa GreyNoise contou depois ao menos 440 instalações comprometidas em 48 países. Não há confirmação de que as duas campanhas tenham relação.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<div class="tbl"><table>
<tr><th>Produto ou versão</th><th>Situação</th><th>O que fazer</th></tr>
<tr><td style="white-space:nowrap">NG e MF 26</td><td>Vulnerável até a 26.0.7</td><td>Instalar a 26.0.8, mesmo que tenha seguido o boletim de 10 de dezembro</td></tr>
<tr><td style="white-space:nowrap">NG e MF 25</td><td>Vulnerável até a 25.0.14</td><td>Instalar a 25.0.15 ou migrar para a 26.0.8 (em Linux e macOS, prefira a 26.0.8)</td></tr>
<tr><td style="white-space:nowrap">NG e MF 24 ou anterior</td><td>Não receberá correção</td><td>Conferir os requisitos e migrar para a 26.0.8</td></tr>
<tr><td>Hive, Pocket, Mobility Print e Print Deploy</td><td>Não afetados, segundo o fabricante</td><td>Confirmar se não há um servidor NG ou MF junto</td></tr>
</table></div>
<p>Servidores usados só na rede interna correm risco menor, mas não estão livres: um computador já invadido pode alcançá-los. Eles também precisam da atualização. Se a impressão é terceirizada, <strong>pergunte ao fornecedor</strong> qual sistema ele usa e se há acesso remoto aberto. O PaperCut pode estar instalado sem que a sua equipe saiba.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Localize os servidores:</strong> inclua filiais, máquinas antigas e ambientes mantidos por parceiros. Anote a versão de cada um.</li>
<li><strong>Mantenha o acesso pela internet bloqueado:</strong> inclua regras de firewall, redirecionamento de portas, balanceadores e proxies reversos. Comece a atualização pelos servidores que estão ou já estiveram expostos.</li>
<li><strong>Procure sinais de invasão:</strong> administradores desconhecidos, contas criadas e apagadas, mudanças de configuração, ações de digitalização estranhas, arquivos inesperados na pasta <code>server/lib-ext</code>, <code>server.log</code> ausente ou cortado, reinícios sem explicação e conexões de saída para endereços desconhecidos, entre eles o 89.124.117.240. Faça isso em todas as instalações, inclusive nas internas e nas já atualizadas.</li>
<li><strong>Guarde registros e backups:</strong> copie os logs para outro local e confirme que existe um backup recente, fora do próprio servidor.</li>
<li><strong>Leia a lista de verificação da versão:</strong> algumas funções mudam. Estações de liberação de impressão em computadores separados, por exemplo, param de conectar se os ajustes do boletim de 10 de dezembro não tiverem sido feitos.</li>
<li><strong>Atualize tudo junto:</strong> instale a nova versão no servidor principal e nos Site Servers ao mesmo tempo, e também nos servidores de impressão secundários. Baixe o pacote somente pelo canal oficial e confira o número da versão na página About.</li>
<li><strong>Se não der para atualizar agora:</strong> mantenha a internet bloqueada, limite o acesso interno a pessoas e equipamentos confiáveis e deixe alguém acompanhando os alertas. É uma medida temporária.</li>
</ol>
<p>Se encontrar algum desses sinais, <strong>não basta atualizar</strong>, porque a correção não remove acessos já criados. A orientação é acionar a resposta a incidentes, preservar as evidências, refazer o servidor do zero e restaurar um backup anterior à atividade suspeita. Troque também a senha da conta que o PaperCut usa para consultar o diretório da empresa.</p>
<p>O bloqueio pode interromper funções usadas de fora do escritório. Avise os usuários e só reabra o que for necessário depois de atualizar e revisar o servidor. Vale aproveitar para decidir se ele precisa mesmo ficar visível na internet.</p>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix encontra sistemas esquecidos ou expostos e acompanha a correção até o fim. Com o <a href="/solucoes/firewall-nova-geracao">firewall de nova geração</a>, ajudamos a fechar acessos desnecessários e a separar o servidor de impressão do restante da rede. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> monitora sinais de invasão e apoia a resposta, inclusive em feriados.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/" rel="noopener" target="_blank">PaperCut: boletim de segurança com as versões corrigidas e as sete falhas (29/12/2026, horário da Austrália)</a></li>
<li><a href="https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/" rel="noopener" target="_blank">PaperCut: aviso antecipado da atualização (detalhes consultados por meio das reportagens abaixo; dia 29 no horário da Austrália)</a></li>
<li><a href="https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/" rel="noopener" target="_blank">BleepingComputer: ataques a servidores PaperCut NG e MF (24/12/2026)</a></li>
<li><a href="https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html" rel="noopener" target="_blank">The Hacker News: sinais de invasão e campanha anterior (24/12/2026)</a></li>
<li><a href="https://fieldeffect.com/blog/active-exploitation-of-zero-day-vulnerabilities-in-ngmf-servers" rel="noopener" target="_blank">Field Effect: versões afetadas e recomendações (24/12/2026)</a></li>
<li><a href="https://securityboulevard.com/2026/12/frequently-asked-questions-about-papercut-ng-mf-zero-day-vulnerabilities/" rel="noopener" target="_blank">Security Boulevard: perguntas frequentes e falhas anteriores no catálogo da CISA</a></li>
<li><a href="https://sempreupdate.com.br/papercut-ng-mf-ataque-correcao-28-dezembro/" rel="noopener" target="_blank">SempreUpdate: horário da correção no Brasil e portas do produto (25/12/2026)</a></li>
</ul>
<div class="call"><b>Tem algum servidor exposto que ninguém está acompanhando?</b>A Cronix ajuda a localizar sistemas visíveis na internet e a definir o que corrigir primeiro. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'ivanti-itsm-credenciais-roubadas-microsoft-365-storm-3429',
  data: '2026-12-25',
  t: 'Ivanti ITSM: credenciais roubadas do fornecedor abrem caixas de e-mail no Microsoft 365 dos clientes',
  card: 'Ivanti e Microsoft 365', cor: 'c-pu', tema: 'Incidente em fornecedor', min: 5,
  desc: 'Credenciais guardadas no Ivanti ITSM em nuvem foram usadas para entrar no Microsoft 365 de clientes, sem MFA. Veja o que trocar e o que revisar.',
  resumo: 'Atacantes acessaram um banco com as credenciais que clientes compartilhavam com o Ivanti ITSM em nuvem e as usaram para entrar no Microsoft 365, sem senha de usuário nem MFA. A plataforma está suspensa. Trocar a credencial da integração é só o começo: é preciso procurar acessos deixados em outros aplicativos.',
  sol: ['identidade-e-antifraude', 'soc-24x7-mdr', 'seguranca-em-nuvem-cnapp'],
  body: `
<p>Quando um fornecedor é invadido, as chaves que a sua empresa entregou a ele vão junto. É o que mostra o incidente no Ivanti ITSM, plataforma de gestão de serviços de TI usada para chamados e ativos. Atacantes acessaram um banco de dados com credenciais de integração dos clientes e as usaram para entrar em ambientes Microsoft 365. A Ivanti suspendeu a versão em nuvem e, <strong>até a tarde de quinta-feira, 24 de dezembro, a página de status ainda mostrava o serviço suspenso</strong>.</p>
<div class="call"><b>Resumo rápido</b>Se a sua empresa usa o Ivanti ITSM em nuvem, considere comprometida toda credencial compartilhada com ele, como orienta o fabricante. Troque primeiro as de e-mail e identidade, sem esperar a plataforma voltar. Depois, procure no Microsoft Entra ID segredos e certificados criados desde 17 de dezembro, inclusive em aplicativos sem relação com a Ivanti.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>A Ivanti registrou a primeira atividade suspeita em 17 de dezembro. A Microsoft, que chama o grupo de Storm-3429, viu o primeiro acesso bem-sucedido a um cliente no dia 18 e uma onda maior entre os dias 19 e 20. A suspensão da nuvem foi anunciada na madrugada do dia 21, no horário de Brasília.</p>
<p>Os invasores não precisaram da senha de nenhum funcionário. Eles usaram o segredo do aplicativo, uma espécie de senha que permite a um sistema conversar com outro. Nesse tipo de acesso não há usuário e, portanto, <strong>não há pedido de MFA</strong>. Segundo a Microsoft, depois de entrar eles:</p>
<ul>
<li>levantaram usuários, grupos, funções e aplicativos do ambiente;</li>
<li>pesquisaram nas caixas postais termos ligados a senhas, VPN e chaves de acesso, e abriram mensagens selecionadas;</li>
<li>criaram segredos e certificados em outros aplicativos, para manter o acesso;</li>
<li>em parte dos ambientes, obtiveram chaves de contas de armazenamento do Azure.</li>
</ul>
<p>A Ivanti diz que centenas de clientes relataram tentativas de uso das credenciais, mas que o uso efetivo ocorreu em um número limitado de ambientes. A empresa não acredita em falha inédita, e a forma de entrada não foi divulgada. A Microsoft avalia, com confiança moderada, que o grupo automatizou o ataque com ferramentas de IA. Não encontramos, nas fontes consultadas, menção a vítimas no Brasil.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<div class="tbl"><table>
<tr><th>Situação</th><th>Risco</th><th>Prioridade</th></tr>
<tr><td>Usa o Ivanti ITSM em nuvem</td><td>Credenciais compartilhadas devem ser tratadas como comprometidas</td><td>Agir hoje</td></tr>
<tr><td>Deixou de usar, mas manteve a integração</td><td>Um segredo antigo pode continuar válido no seu ambiente</td><td>Verificar hoje</td></tr>
<tr><td>Usa o ITSM em servidor próprio</td><td>O incidente relatado é na nuvem; a Ivanti recomenda desativar o recurso Anonymous User</td><td>Ajustar e conferir atualizações</td></tr>
<tr><td>Não usa Ivanti</td><td>Outros fornecedores podem ter chaves parecidas do seu Microsoft 365</td><td>Revisar as integrações</td></tr>
</table></div>
<p>Vale perguntar também ao parceiro que cuida do seu suporte de TI: ele pode usar a plataforma em seu nome. A lista de credenciais do fabricante vai além do e-mail e inclui Active Directory, login único, SAP, Salesforce, Jira e GitHub.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Bloqueie o acesso da integração:</strong> no Entra ID, desative a entrada do aplicativo ligado ao ITSM. Não o apague, para não perder evidências. Acessos já abertos podem durar de 60 a 90 minutos, ou mais, conforme a configuração.</li>
<li><strong>Guarde os registros:</strong> exporte os logs de entrada e de auditoria. No plano gratuito do Entra ID, os de entrada ficam só 7 dias; nos planos P1 e P2, 30 dias. Não atrase o bloqueio por causa disso.</li>
<li><strong>Troque as credenciais na origem:</strong> comece por e-mail e identidade, siga para os demais sistemas e confirme que a antiga deixou de funcionar.</li>
<li><strong>Procure acessos deixados para trás:</strong> revise todos os aplicativos em busca de segredos, certificados, permissões e proprietários incluídos desde 17 de dezembro. A Microsoft observou segredos com validade até dezembro de 2028.</li>
<li><strong>Revise entradas de aplicativos:</strong> elas aparecem em uma lista separada da dos usuários, a de entidades de serviço. Compare os endereços com os indicadores da Microsoft, mas lembre que o grupo troca de IP.</li>
<li><strong>Verifique as caixas postais:</strong> procure regras, encaminhamentos e delegações desconhecidos. Troque também senhas e chaves que estavam em mensagens acessadas.</li>
<li><strong>Trate como hostil o tráfego vindo do ITSM em nuvem:</strong> a Ivanti orienta bloqueá-lo enquanto o serviço estiver suspenso.</li>
</ol>
<p>Depois da urgência, reduza o alcance das integrações. Um sistema de chamados raramente precisa ler todas as caixas postais: limite-o às que ele usa, encurte a validade dos segredos e remova aplicativos sem dono. Se houver sinal de acesso a dados pessoais, envolva o encarregado e o jurídico para avaliar as obrigações da LGPD.</p>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>Em <a href="/solucoes/identidade-e-antifraude">identidade e antifraude</a>, a Cronix ajuda a mapear quem e o que tem acesso ao ambiente, inclusive aplicativos de terceiros. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> monitora entradas fora do padrão e apoia a investigação, também em feriados. Para quem usa Azure, a <a href="/solucoes/seguranca-em-nuvem-cnapp">segurança em nuvem</a> aponta permissões excessivas e chaves expostas.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/" rel="noopener" target="_blank">Microsoft: análise da campanha Storm-3429, com indicadores e consultas (22/12/2026)</a></li>
<li><a href="https://status.ivanticloud.com/incidents/7s1snlgcr914" rel="noopener" target="_blank">Ivanti: página de status do incidente</a></li>
<li><a href="https://hub.ivanti.com/s/article/Ivanti-IT-Service-Management-Security-Incident?language=en_US" rel="noopener" target="_blank">Ivanti: comunicado aos clientes (pode exigir login; consultado por meio das reportagens abaixo)</a></li>
<li><a href="https://helpnetsecurity.com/2026/12/23/ivanti-cloud-itsm-ai-attack-stolen-credentials" rel="noopener" target="_blank">Help Net Security: cronologia e orientações da Ivanti (23/12/2026)</a></li>
<li><a href="https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/" rel="noopener" target="_blank">CyberScoop: alcance do incidente e declarações da Ivanti</a></li>
<li><a href="https://thehackernews.com/2026/12/microsoft-links-ivanti-credential-abuse.html" rel="noopener" target="_blank">The Hacker News: tipos de credencial afetados</a></li>
</ul>
<div class="call"><b>Sabe quais fornecedores têm acesso ao seu Microsoft 365?</b>A Cronix ajuda a mapear integrações, permissões e sinais de invasão. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'exchange-cve-2026-145693-explorada-sem-correcao',
  data: '2026-12-24',
  t: 'Exchange Server: falha no webmail é explorada e ainda não tem correção; confira a mitigação',
  card: 'Exchange sem correção', cor: 'c-or', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A CVE-2026-145693 no Exchange Server é explorada por e-mail e ainda não tem correção. Veja como confirmar a mitigação e o que revisar antes do feriado.',
  resumo: 'Um e-mail malicioso aberto no Outlook na web pode dar ao atacante acesso à caixa postal do usuário. A Microsoft confirma a exploração, mas ainda não lançou a correção definitiva. A proteção depende de uma mitigação que parte das empresas pode ter removido em julho.',
  sol: ['gestao-de-vulnerabilidades', 'soc-24x7-mdr', 'seguranca-de-email-e-conscientizacao'],
  body: `
<p>Empresas que mantêm o próprio servidor de e-mail entram no feriado com uma pendência. A CVE-2026-145693, falha crítica no Exchange Server divulgada pela Microsoft em 6 de dezembro, já é explorada em ataques e <strong>ainda não tem correção definitiva</strong>, segundo as fontes consultadas até esta quinta-feira, 24 de dezembro. As atualizações de dezembro do Exchange não resolvem o problema. O que protege o servidor hoje é uma mitigação de emergência, e vale confirmar que ela está mesmo ativa.</p>
<div class="call"><b>Resumo rápido</b>Se a sua empresa usa Exchange Server instalado em servidor próprio ou de parceiro, confirme hoje que a mitigação M2 está aplicada em todos os servidores e não está bloqueada. Quem a removeu em julho, seguindo a orientação dada para outra falha, precisa aplicá-la de novo. Exchange 2016 e 2019 não receberão correção. O Exchange Online não é afetado.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>A falha está no Outlook na web, conhecido como OWA, o webmail do Exchange. O atacante envia um e-mail preparado e, quando o usuário o abre no OWA, em certas condições de interação, um código roda no navegador dentro da sessão dele. Com isso, o invasor pode ler e enviar mensagens em nome da vítima. Ele não precisa de conta no servidor. A nota é 9,3 na escala CVSS.</p>
<p>A Microsoft informa que detectou exploração. Em 7 de dezembro, a agência americana de cibersegurança (CISA) incluiu a falha no catálogo de vulnerabilidades exploradas, com prazo até 10 de dezembro para os órgãos federais dos EUA. As fontes consultadas não identificam os responsáveis nem as vítimas.</p>
<p>A mitigação é a mesma criada em maio para outra falha do OWA, a CVE-2026-42897. Ela usa uma regra no IIS para limitar os scripts que o navegador pode executar. Aqui está o ponto de atenção: segundo a análise da Kai Security, depois da atualização de julho a Microsoft orientou os administradores a remover essa regra. Quem fez isso pode ter ficado sem proteção contra a falha nova.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<div class="tbl"><table>
<tr><th>Ambiente</th><th>Situação</th><th>O que fazer</th></tr>
<tr><td style="white-space:nowrap">Exchange Server SE</td><td>Afetado em qualquer nível de atualização</td><td>Confirmar a mitigação e instalar a correção quando for lançada</td></tr>
<tr><td style="white-space:nowrap">Exchange 2016 e 2019</td><td>Fora de suporte; a Microsoft os considera permanentemente vulneráveis</td><td>Restringir o acesso ao OWA e planejar a migração</td></tr>
<tr><td style="white-space:nowrap">Exchange Online</td><td>Não afetado</td><td>Verificar se restou algum servidor local de um ambiente híbrido</td></tr>
</table></div>
<p>A mitigação automática chega pelo serviço Exchange Emergency Mitigation (EM), ativado por padrão. Mas ela não alcança servidores com versão anterior à atualização de junho de 2026, com o serviço desativado ou sem a conexão de saída necessária. Além disso, <strong>não protege quem abre o OWA no Internet Explorer ou no modo IE do Edge</strong>, ainda usado por causa de sistemas antigos.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Liste os servidores:</strong> inclua os de contingência, os híbridos e os mantidos por parceiros, com a versão de cada um.</li>
<li><strong>Confirme a mitigação:</strong> no Exchange Management Shell, rode <code>Get-ExchangeServer | Format-List Name, AdminDisplayVersion, MitigationsEnabled, MitigationsApplied, MitigationsBlocked</code>. A M2 deve aparecer como aplicada, não como bloqueada. Confira também com o Exchange Health Checker, da Microsoft.</li>
<li><strong>Aplique manualmente, se faltar:</strong> onde o serviço EM não puder ser usado, a Microsoft indica a ferramenta EOMT, com o comando <code>.\\EOMT.ps1 -CVE "CVE-2026-145693"</code>, em um shell com privilégio de administrador.</li>
<li><strong>Bloqueie o OWA no modo IE:</strong> oriente os usuários a abrir o webmail em um navegador atual. A recomendação de bloqueio é do CERT-EU.</li>
<li><strong>Reduza a exposição:</strong> se o webmail não precisa ficar aberto à internet, limite o acesso à VPN. Isso é ainda mais importante para Exchange 2016 e 2019, mas não substitui a migração.</li>
<li><strong>Preserve os registros antes de limpar:</strong> copie os logs de rastreamento de mensagens, que por padrão ficam guardados por 30 dias ou menos, e os logs do IIS. Não abra mensagens suspeitas no OWA.</li>
<li><strong>Revise as caixas postais:</strong> procure regras de encaminhamento desconhecidas e mensagens enviadas que o usuário não reconhece, começando por diretoria, financeiro e TI.</li>
</ol>
<p>Avise o suporte sobre os efeitos colaterais conhecidos: a impressão do calendário no OWA pode parar, imagens no corpo do e-mail podem não aparecer e calendários publicados podem dar erro 500. São incômodos esperados, não motivo para retirar a proteção. Instale também as atualizações de dezembro, que corrigem outras falhas, e mantenha a mitigação até a Microsoft publicar a correção desta.</p>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix localiza servidores expostos ou fora de suporte e acompanha tanto a mitigação quanto a correção definitiva. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> monitora sinais de abuso e apoia a investigação, inclusive em feriados. Em <a href="/solucoes/seguranca-de-email-e-conscientizacao">e-mail e conscientização</a>, ajudamos a barrar mensagens maliciosas e a preparar os usuários para reconhecer e relatar o que é suspeito.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588" rel="noopener" target="_blank">Microsoft Exchange Team: orientações sobre a CVE-2026-145693</a></li>
<li><a href="https://techcommunity.microsoft.com/blog/exchange/released-december-2026-exchange-server-security-updates/4579442" rel="noopener" target="_blank">Microsoft Exchange Team: atualizações de segurança de dezembro de 2026</a></li>
<li><a href="https://cert.europa.eu/publications/security-advisories/2026-023/pdf" rel="noopener" target="_blank">CERT-EU: aviso de segurança 2026-023 (07/12/2026)</a></li>
<li><a href="https://www.bleepingcomputer.com/news/security/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks/" rel="noopener" target="_blank">BleepingComputer: Microsoft alerta para falha do Exchange explorada em ataques</a></li>
<li><a href="https://www.kai.security/resources/exchange-owa-zero-day" rel="noopener" target="_blank">Kai Security: limites da mitigação e remoção em julho</a></li>
<li><a href="https://www.sherlockforensics.com/blog/cve-2026-145693-exchange-owa-email-script-forensics.html" rel="noopener" target="_blank">Sherlock Forensics: quais registros preservar (20/12/2026)</a></li>
</ul>
<div class="call"><b>Sabe se a mitigação está ativa no seu Exchange?</b>A Cronix ajuda a verificar versões, exposição e sinais de invasão. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'servicenow-cve-2026-138442-explorada-antes-da-correcao',
  data: '2026-12-23',
  t: 'ServiceNow: falha explorada antes da correção permite executar código sem login',
  card: 'ServiceNow explorado', cor: 'c-or', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A CVE-2026-138442 no ServiceNow foi explorada antes da correção e entrou na lista da CISA. Veja quem precisa agir, as versões corrigidas e o que revisar.',
  resumo: 'Uma falha crítica no ServiceNow AI Platform permite executar código sem login e foi explorada de forma limitada antes da correção. As instâncias hospedadas já foram atualizadas pelo fabricante; as mantidas pela própria empresa ou por parceiros dependem de ação imediata.',
  sol: ['gestao-de-vulnerabilidades', 'soc-24x7-mdr', 'identidade-e-antifraude'],
  body: `
<p>O ServiceNow concentra chamados de TI, inventário de equipamentos, fluxos de aprovação e integrações com outros sistemas da empresa. Em 17 de dezembro, o fabricante divulgou a CVE-2026-138442, uma falha crítica que permite <strong>executar código na instância sem usuário nem senha</strong>, e informou ter detectado exploração limitada antes da correção. Ontem, 22 de dezembro, a agência americana de cibersegurança (CISA) incluiu a falha no seu catálogo de vulnerabilidades exploradas e deu aos órgãos federais dos EUA prazo até 25 de dezembro para corrigir.</p>
<div class="call"><b>Resumo rápido</b>Se a sua instância é hospedada pelo ServiceNow, o fabricante informa que a correção já foi aplicada: confirme a versão e verifique se a empresa recebeu algum aviso direto. Se é mantida internamente ou por um parceiro, atualize agora, inclusive os ambientes de teste. Não há paliativo oficial. Nos dois casos, revise a atividade anterior à correção.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>A plataforma executa scripts dentro de uma área isolada, chamada de <em>sandbox</em>, que limita o que cada script pode fazer. A CVE-2026-138442 permite escapar desse isolamento pela rede, sem login e sem que ninguém clique em nada. A nota é 9,3 na escala CVSS 4.0 e 10 na escala 3.1.</p>
<p>As primeiras informações do fabricante eram contraditórias. O aviso inicial dizia não haver evidência de exploração maliciosa, enquanto o registro da CVE relatava exploração limitada. Segundo o site ForeThreat, o aviso foi revisado em 18 de dezembro e passou a confirmar a exploração. Os clientes afetados foram avisados diretamente.</p>
<p>Ainda não se sabe quando os ataques começaram, quantas empresas foram atingidas ou quem está por trás. O ServiceNow não publicou indicadores de comprometimento nem detalhou o componente vulnerável, e as análises consultadas não apontam código de exploração público.</p>
<p>O mesmo pacote corrige outras duas falhas que dispensam login, sem exploração relatada: a CVE-2026-129922 (nota 8,7), que pode executar script no navegador de outro usuário, e a CVE-2026-133518 (nota 6,9), que pode permitir criar, alterar ou apagar dados da instância.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<p>O risco imediato está nas instâncias mantidas pela própria empresa ou por parceiros e que ainda não receberam a atualização. Compare a versão completa, incluindo o <em>patch</em> e a semana (o código que começa com W), com a lista abaixo.</p>
<div class="tbl"><table>
<tr><th>Família</th><th>Versões com as três correções</th></tr>
<tr><td style="white-space:nowrap">Zurich</td><td>Patch 12, 12a, 12b, 12m e 13, todos a partir da W46</td></tr>
<tr><td style="white-space:nowrap">Australia</td><td>Patch 5a, 5b, 6, 6m, 7, 7m e 8, todos a partir da W46; Patch 5c; Patch 9</td></tr>
<tr><td style="white-space:nowrap">Brazil</td><td>Patch 2 a partir da W46; Patch 2m; Patch 3</td></tr>
</table></div>
<p>"Brazil" e "Australia" são nomes de versões do produto, sem relação com o país onde a empresa está. Para a família Yokohama, o registro da CVE cita o Patch 13 Hot Fix 5a, mas o aviso principal não traz uma versão com as três correções. Nesse caso, ou se a sua versão não estiver na lista, confirme com o suporte do ServiceNow. A lista já foi ampliada depois da publicação, por isso consulte o aviso KB3241765 antes de planejar a mudança.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Descubra quem mantém cada instância:</strong> liste produção, homologação, teste e cópias antigas, e registre se cada uma é hospedada pelo fabricante, por parceiro ou pela sua equipe.</li>
<li><strong>Procure o aviso do fabricante:</strong> verifique a caixa de entrada dos administradores e dos contatos cadastrados no suporte. Se a empresa foi notificada, trate o caso como incidente.</li>
<li><strong>Preserve os registros:</strong> guarde os logs e o histórico de auditoria anteriores à correção antes que sejam apagados pela rotina de retenção.</li>
<li><strong>Atualize:</strong> aplique uma versão corrigida em todos os ambientes, não só no de produção.</li>
<li><strong>Restrinja o acesso se houver demora:</strong> limite a instância a endereços autorizados ou à VPN. Isso reduz a exposição, mas não substitui a atualização.</li>
<li><strong>Revise a atividade:</strong> procure scripts e tarefas agendadas novos ou alterados, contas administrativas e permissões inesperadas, exportações incomuns de dados e conexões de saída fora do padrão. São pontos de partida para a investigação, não indicadores oficiais, e um resultado limpo não descarta invasão.</li>
<li><strong>Troque credenciais se houver suspeita:</strong> inclua contas de integração, segredos OAuth e as credenciais do MID Server, o componente que liga o ServiceNow à rede interna.</li>
</ol>
<p>Com as equipes reduzidas no fim do ano, defina hoje quem acompanha a atualização e quem responde a um alerta durante o feriado.</p>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix identifica sistemas expostos e desatualizados e acompanha a correção até o fim. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> monitora comportamentos suspeitos e apoia a investigação, inclusive em feriados. Em <a href="/solucoes/identidade-e-antifraude">identidade e antifraude</a>, ajudamos a controlar acessos privilegiados e a reduzir o alcance de uma conta comprometida.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://support.servicenow.com/kb?id=kb_article_view&amp;sysparm_article=KB3241765" rel="noopener" target="_blank">ServiceNow: aviso de segurança KB3241765 (dezembro de 2026)</a></li>
<li><a href="https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: inclusão de duas vulnerabilidades no catálogo KEV (22/12/2026)</a></li>
<li><a href="https://cyber.gc.ca/en/alerts-advisories/servicenow-security-advisory-av26-1285" rel="noopener" target="_blank">Centro Canadense de Cibersegurança: aviso AV26-1285</a></li>
<li><a href="https://www.securityweek.com/cisa-calls-for-urgent-patching-of-servicenow-flaw-exploited-as-zero-day/" rel="noopener" target="_blank">SecurityWeek: CISA pede correção urgente da falha no ServiceNow</a></li>
<li><a href="https://forethreat.com/news/servicenow-ai-platform-cve-2026-138442-unauthenticated-sandbox-escape-rce/" rel="noopener" target="_blank">ForeThreat: linha do tempo e versões corrigidas</a></li>
<li><a href="https://labs.cloudsecurityalliance.org/research/csa-research-note-servicenow-cve-2026-138442-sandbox-escape/" rel="noopener" target="_blank">Cloud Security Alliance: análise e recomendações de revisão</a></li>
</ul>
<div class="call"><b>Sabe quem cuida das atualizações do ServiceNow na sua empresa?</b>A Cronix ajuda a verificar versões, exposição e sinais de invasão. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'keycloak-cve-2026-127227-admin-sem-senha-nem-mfa',
  data: '2026-12-22',
  t: 'Keycloak: falha permite entrar como administrador sem senha nem MFA, e há ataques sob investigação',
  card: 'Keycloak crítico', cor: 'c-pu', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A CVE-2026-127227 no Keycloak permite assumir contas, até de administrador, sem senha nem MFA. Veja quem é afetado, as versões corrigidas e o que revisar.',
  resumo: 'Uma falha nota 9,6 no Keycloak permite que alguém com uma conta comum em um provedor externo entre como outro usuário, inclusive administrador. Já existe código público, e equipes de resposta a incidentes investigam ataques com suspeita de uso da falha.',
  sol: ['identidade-e-antifraude', 'gestao-de-vulnerabilidades', 'soc-24x7-mdr'],
  body: `
<p>O Keycloak é um servidor de identidade de código aberto que centraliza o login de portais, aplicativos e sistemas internos. Muitas vezes ele chega à empresa por meio de um fornecedor de software ou da equipe de desenvolvimento, sem que a área de segurança o acompanhe de perto. Em 15 de dezembro, o projeto e a Red Hat corrigiram a CVE-2026-127227, uma falha nota 9,6 que permite <strong>entrar como outro usuário, inclusive administrador, sem saber a senha e sem passar pelo MFA</strong>. No dia 20, o site BleepingComputer informou que equipes de resposta a incidentes investigam ataques em que a falha pode ter sido a porta de entrada.</p>
<div class="call"><b>Resumo rápido</b>Se o seu Keycloak aceita login por provedor externo (Google, GitHub, Microsoft Entra ID ou outro), atualize para a versão 26.8.3 ou para a versão corrigida do seu produto Red Hat. Não há paliativo oficial. Depois de atualizar, encerre as sessões de administradores e revise acessos, contas vinculadas e mudanças de configuração.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>O problema está no <em>identity brokering</em>, o recurso que permite entrar no Keycloak com a conta de outro provedor. Quando esse login termina, o Keycloak registra que a etapa foi concluída, mas não registra qual usuário a concluiu. Um atacante que tenha uma conta válida no provedor externo pode fazer o próprio login e, em seguida, trocar o usuário ativo da sessão pelo da vítima. A vítima não precisa clicar em nada.</p>
<p>O impacto vai além de uma conta. Como o Keycloak é o ponto central de autenticação, quem assume um usuário alcança os sistemas ligados a ele. Quem assume um administrador do <em>realm</em> (o domínio de usuários do Keycloak) pode criar contas, mudar permissões e alterar as regras de login.</p>
<p>Um código de prova de conceito está público desde 16 de dezembro. Um guia de exploração, também público, observa que as diferenças de configuração entre ambientes dificultam ataques automatizados confiáveis. Em 17 de dezembro, o CERT-EU, equipe de resposta a incidentes das instituições da União Europeia, recomendou atualizar o quanto antes.</p>
<p><strong>A exploração ainda não está confirmada.</strong> A informação sobre ataques vem do BleepingComputer, e as limitações dos registros do Keycloak dificultam a comprovação. A página da Red Hat sobre a falha não menciona exploração e, nas consultas publicadas até 21 de dezembro, ela não constava do catálogo de vulnerabilidades exploradas da agência americana CISA. Com código público e impacto desse tamanho, não vale a pena esperar a confirmação para corrigir.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<p>Estão expostos os ambientes com pelo menos um provedor de identidade externo configurado. O risco é maior quando qualquer pessoa consegue uma conta aceita, como em portais com login social ou cadastro aberto.</p>
<div class="tbl"><table>
<tr><th>Produto</th><th>Versão afetada</th><th>Versão corrigida</th></tr>
<tr><td>Keycloak (comunidade)</td><td>26.8.2; a faixa completa de versões anteriores não foi definida</td><td>26.8.3</td></tr>
<tr><td>Red Hat build of Keycloak 26.6</td><td>Anteriores a 26.6.10</td><td>26.6.10</td></tr>
<tr><td>Red Hat build of Keycloak 26.4</td><td>Anteriores a 26.4.19</td><td>26.4.19</td></tr>
<tr><td>Red Hat Single Sign-On 7.6</td><td>Anteriores a 7.6.15</td><td>7.6.15</td></tr>
</table></div>
<p>Quem usa uma versão mais antiga da comunidade deve se considerar potencialmente afetado. A versão 26.8.3 traz dezenas de outras correções de segurança, entre elas a da CVE-2026-114461, que também permite assumir contas, neste caso pelo login com WebAuthn.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Descubra onde há Keycloak:</strong> pergunte às equipes de desenvolvimento e aos fornecedores, porque ele pode estar embutido em portais e produtos de terceiros. Anote a versão e os provedores externos de cada <em>realm</em>.</li>
<li><strong>Preserve os registros:</strong> antes de mexer no ambiente, copie os eventos de login e de administração para fora do servidor.</li>
<li><strong>Atualize:</strong> faça backup, leia o guia de migração e aplique a versão corrigida. Teste autenticadores personalizados, que podem exigir ajustes.</li>
<li><strong>Reduza a exposição:</strong> remova provedores externos sem uso e restrinja o acesso ao console administrativo. Isso diminui o risco, mas não substitui a atualização.</li>
<li><strong>Encerre as sessões privilegiadas:</strong> force um novo login dos administradores depois de atualizar.</li>
<li><strong>Procure sinais de abuso:</strong> busque um login por provedor externo em uma conta, seguido em pouco tempo de sessão ou token de outra. Revise também novos administradores, vínculos de conta inesperados e mudanças em provedores e clientes. A ausência de registros não prova que não houve ataque.</li>
<li><strong>Se houver indício de invasão:</strong> revogue sessões e tokens, redefina as credenciais administrativas, troque os segredos de clientes e provedores e investigue os sistemas conectados.</li>
</ol>
<p>Aproveite para atualizar também os iPhones da empresa. O iOS 27.3.1 corrige a CVE-2026-145459, falha no processamento de backups que, segundo a Apple, pode ter sido usada em um ataque extremamente sofisticado contra pessoas específicas. Há correções também para iPad, Mac e versões anteriores do iOS. Priorize os aparelhos da diretoria e de quem lida com informações sensíveis.</p>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>Em <a href="/solucoes/identidade-e-antifraude">identidade e antifraude</a>, a Cronix ajuda a fortalecer a autenticação e a controlar os acessos privilegiados. A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> localiza sistemas desatualizados e acompanha a correção até o fim. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> monitora comportamentos suspeitos, como acessos administrativos fora do padrão, e apoia a resposta quando há sinal de invasão.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://access.redhat.com/security/cve/cve-2026-127227" rel="noopener" target="_blank">Red Hat: CVE-2026-127227</a></li>
<li><a href="https://www.keycloak.org/2026/12/keycloak-2683-released" rel="noopener" target="_blank">Keycloak: lançamento da versão 26.8.3 (15/12/2026)</a></li>
<li><a href="https://cert.europa.eu/publications/security-advisories/2026-029" rel="noopener" target="_blank">CERT-EU: aviso de segurança 2026-029 (17/12/2026)</a></li>
<li><a href="https://www.bleepingcomputer.com/news/security/critical-keycloak-flaw-reportedly-exploited-to-hijack-accounts/" rel="noopener" target="_blank">BleepingComputer: falha crítica no Keycloak estaria sendo explorada para sequestrar contas</a></li>
<li><a href="https://blog.ostorlab.co/keycloak-broker-account-takeover-cve-2026-127227.html" rel="noopener" target="_blank">Ostorlab: análise da CVE-2026-127227, versões e detecção</a></li>
<li><a href="https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html" rel="noopener" target="_blank">The Hacker News: Apple corrige falha do iPhone com suspeita de exploração (22/12/2026)</a></li>
</ul>
<div class="call"><b>Sabe quais sistemas da sua empresa dependem do Keycloak?</b>A Cronix ajuda a mapear versões, provedores externos e acessos administrativos. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'barracuda-esg-cve-2026-151754-explorada-sem-login',
  data: '2026-12-21',
  t: 'Barracuda Email Security Gateway: falha explorada dá acesso root sem login e apaga rastros',
  card: 'Barracuda ESG', cor: 'c-or', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A CVE-2026-151754 no Barracuda ESG permite executar comandos como root sem login e já foi explorada. Veja versões, correção e como checar invasão.',
  resumo: 'Uma falha nota 9,2 no gateway de e-mail da Barracuda permite executar comandos sem autenticação. A fabricante confirmou ataques a um número limitado de aparelhos, com acesso root, arquivos persistentes e apagamento de registros. Corrigir não remove o que o invasor deixou.',
  sol: ['seguranca-de-email-e-conscientizacao', 'gestao-de-vulnerabilidades', 'soc-24x7-mdr'],
  body: `
<p>O Barracuda Email Security Gateway (ESG) é um equipamento que filtra o e-mail da empresa antes de ele chegar às caixas de entrada. Por estar entre a internet e o servidor de correio, ele é um alvo valioso. Em 16 de dezembro, a Barracuda publicou a correção da CVE-2026-151754, uma falha nota 9,2 que permite <strong>executar comandos no aparelho sem login</strong>. A fabricante confirmou que a falha já foi explorada contra um número limitado de equipamentos, e a agência americana CISA a incluiu no catálogo de vulnerabilidades exploradas em 17 de dezembro.</p>
<div class="call"><b>Resumo rápido</b>Confirme que o patch BNSF-40690 foi aplicado em todos os ESG (versões 9.2 a 9.4). Se o aparelho está na versão 9.1 ou anterior, não haverá patch: é preciso atualizar o firmware para 9.4.0.033. Restrinja o acesso à interface web e verifique sinais de invasão, porque a correção não desfaz o que um atacante já fez.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>Segundo a análise da Cloud Security Alliance (CSA), o ataque tem duas etapas. Primeiro, o atacante faz com que dados preparados de uma mensagem sejam gravados no registro de e-mails do aparelho. Depois, uma página da interface web que não exige autenticação lê esse registro e acaba executando os comandos embutidos nele.</p>
<p>Nas invasões investigadas pela Barracuda, os atacantes obtiveram acesso root, instalaram arquivos maliciosos para manter o acesso e <strong>apagaram entradas dos registros</strong>. Isso significa que os logs do próprio aparelho podem não mostrar o ataque. Em 18 de dezembro, a fabricante atualizou o aviso com endereços IP associados à atividade e informou que está contatando os clientes cujos aparelhos mostram sinais de comprometimento.</p>
<p>Ainda não se sabe quando a exploração começou, quantas empresas foram atingidas nem se mensagens ou credenciais foram acessadas. A Barracuda não divulgou esses dados. Vale lembrar que, em 2023, outra falha no mesmo produto (CVE-2023-2868) foi usada em uma campanha de espionagem prolongada, o que mostra que esse tipo de equipamento interessa a grupos persistentes.</p>
<p>Atenção: esta falha é diferente das CVE-2026-116606 e CVE-2026-111560, corrigidas pela Barracuda em novembro. Quem aplicou só aquelas correções continua vulnerável.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<p>A empresa Censys encontrou cerca de 3.400 aparelhos ESG acessíveis pela internet, a maioria nos Estados Unidos. A exploração exige acesso à interface web do equipamento, então quem expõe essa interface à internet ou a redes internas amplas corre mais risco.</p>
<div class="tbl"><table>
<tr><th>Versão do firmware</th><th>Situação</th><th>O que fazer</th></tr>
<tr><td>9.2.x, 9.3.x e 9.4.x</td><td>Afetadas</td><td>Aplicar o patch BNSF-40690</td></tr>
<tr><td>9.1.x e anteriores</td><td>Afetadas, sem patch</td><td>Atualizar o firmware para 9.4.0.033</td></tr>
</table></div>
<p>A Barracuda distribuiu o patch automaticamente, mas pede que cada cliente confirme a instalação e aplique manualmente quando necessário. Aparelhos muito desatualizados podem precisar de mais de uma atualização. A CSA lembra que a versão 9.4 exige treinar de novo a base bayesiana antiespam e deixa de validar DKIM assinado com rsa-sha1, então vale avisar a equipe de e-mail antes.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Faça o inventário:</strong> liste todos os ESG da empresa, inclusive os virtuais e os administrados por um parceiro, com a versão do firmware.</li>
<li><strong>Preserve as evidências:</strong> antes de mexer, guarde um backup da configuração e copie os registros disponíveis para fora do aparelho.</li>
<li><strong>Corrija:</strong> confirme o patch BNSF-40690 ou atualize para 9.4.0.033. Deixe a atualização automática ligada.</li>
<li><strong>Feche a interface web:</strong> permita o acesso administrativo apenas a partir de redes de gestão confiáveis.</li>
<li><strong>Procure sinais de invasão:</strong> lacunas sem explicação nos logs, arquivos e tarefas agendadas inesperados, mudanças nas regras de roteamento e retransmissão de e-mail e conexões com os IPs divulgados pela Barracuda. Compare os registros do aparelho com as cópias enviadas antes ao SIEM ou ao servidor syslog.</li>
<li><strong>Se houver indício de comprometimento:</strong> trate o aparelho como invadido mesmo depois da correção. Fale com o suporte da Barracuda, considere reinstalar a partir de firmware confiável e troque senhas, certificados, chaves de API e credenciais de integração com o diretório (AD/LDAP) usadas pelo equipamento.</li>
<li><strong>Melhore a visibilidade:</strong> envie os logs continuamente para um coletor externo e crie alertas para quedas bruscas de volume ou interrupções no envio.</li>
</ol>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>Em <a href="/solucoes/seguranca-de-email-e-conscientizacao">segurança de e-mail e conscientização</a>, a Cronix revisa a proteção do correio e a configuração dos gateways. A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> encontra equipamentos desatualizados ou expostos e acompanha a correção. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> recebe os registros fora do aparelho, o que dificulta apagar rastros, e apoia a investigação quando há sinal de invasão.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://trust.barracuda.com/security/cve-2026-151754" rel="noopener" target="_blank">Barracuda: aviso sobre a CVE-2026-151754 (16/12/2026, atualizado em 18/12)</a></li>
<li><a href="https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: três vulnerabilidades exploradas adicionadas ao catálogo (17/12/2026)</a></li>
<li><a href="https://censys.com/advisory/cve-2026-151754/" rel="noopener" target="_blank">Censys: aviso e exposição na internet da CVE-2026-151754</a></li>
<li><a href="https://labs.cloudsecurityalliance.org/research/csa-research-note-barracuda-esg-cve-2026-151754-log-injectio/" rel="noopener" target="_blank">Cloud Security Alliance: nota de pesquisa sobre a CVE-2026-151754</a></li>
</ul>
<div class="call"><b>Seu gateway de e-mail está exposto ou desatualizado?</b>A Cronix ajuda a verificar versões, exposição e sinais de invasão. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'fortiweb-cve-2026-142383-contas-admin-sobrevivem-correcao',
  data: '2026-12-20',
  t: 'FortiWeb: falha explorada cria contas de administrador que continuam lá depois da correção',
  card: 'FortiWeb explorado', cor: 'c-or', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A CVE-2026-142383 no FortiWeb já é explorada para criar administradores ocultos que a atualização não remove. Veja versões corrigidas e o que revisar.',
  resumo: 'Atacantes exploram a CVE-2026-142383, falha nota 9,8 no FortiWeb, para criar contas de administrador, roubar a configuração e chegar a sistemas internos. Atualizar é obrigatório, mas não remove as contas criadas antes da correção.',
  sol: ['gestao-de-vulnerabilidades', 'soc-24x7-mdr', 'firewall-nova-geracao'],
  body: `
<p>O FortiWeb é o firewall de aplicações web (WAF) da Fortinet, usado por muitas empresas para proteger portais, lojas virtuais e sistemas internos publicados na internet. Por ficar entre a internet e as aplicações, ele guarda informações valiosas: senhas de integração, chaves privadas dos certificados e o mapa dos servidores internos. Em 9 de dezembro, a Fortinet corrigiu a CVE-2026-142383, uma falha nota 9,8 na interface de gerenciamento do produto. Poucos dias depois, ela já estava sendo explorada, e o detalhe que exige atenção é este: <strong>a atualização não remove as contas de administrador que o atacante tenha criado antes dela</strong>.</p>
<div class="call"><b>Resumo rápido</b>Se a sua empresa usa FortiWeb, atualize para 8.0.6, 7.6.10, 7.4.14 ou 7.2.13, conforme o ramo. Depois, confira a lista de administradores e apague qualquer conta que ninguém reconheça. Tire a interface de gerenciamento da internet. Se encontrar sinais de invasão, considere que a configuração foi copiada: troque as senhas guardadas no equipamento e reemita os certificados.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>A CVE-2026-142383 é uma falha de <em>path traversal</em> na interface web de gerenciamento do FortiWeb. Com requisições HTTP montadas de um jeito específico, o atacante chega direto a um componente administrativo interno sem passar pela autenticação e age como administrador. Não é preciso senha nem que alguém clique em nada; basta alcançar a interface pela rede. A Fortinet publicou a correção no aviso FG-IR-26-280 em 9 de dezembro e, em 14 de dezembro, ampliou a lista de versões afetadas do ramo 7.4. Não há paliativo oficial além de atualizar e restringir o acesso.</p>
<p>Segundo a empresa de segurança Lava, um código de prova de conceito ficou público por volta de 13 de dezembro. Em 15 de dezembro, um equipamento-isca (<em>honeypot</em>) montado pela Lava recebeu a primeira tentativa de exploração menos de duas horas depois de entrar no ar. Entre 15 e 16 de dezembro, oito origens diferentes atacaram o equipamento, e cinco delas criaram contas de administrador. Em 16 de dezembro, a agência americana de cibersegurança (CISA) incluiu a falha no seu catálogo de vulnerabilidades exploradas.</p>
<p>O relato da Lava mostra o que acontece depois da invasão. Em cerca de duas horas e meia, um dos invasores entrou com uma conta plantada, exibiu a configuração completa e baixou o backup de configuração, que continha hashes de senhas de administradores, senhas de contas de diretório e de backup e as chaves privadas TLS. Em seguida, alterou o WAF para expor páginas de login de servidores internos, entrou em uma aplicação interna com senhas recuperadas e fez mais de 120 tentativas de senha contra o console administrativo de outro servidor. Ou seja, o WAF virou porta de entrada para a rede.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<div class="tbl"><table>
<tr><th>Ramo</th><th>Versões afetadas</th><th>Versão corrigida</th></tr>
<tr><td style="white-space:nowrap">FortiWeb 8.0</td><td>8.0.2 a 8.0.5</td><td>8.0.6 ou superior</td></tr>
<tr><td style="white-space:nowrap">FortiWeb 7.6</td><td>7.6.5 a 7.6.9</td><td>7.6.10 ou superior</td></tr>
<tr><td style="white-space:nowrap">FortiWeb 7.4</td><td>7.4.10 a 7.4.13</td><td>7.4.14 ou superior</td></tr>
<tr><td style="white-space:nowrap">FortiWeb 7.2</td><td>7.2.12</td><td>7.2.13 ou superior</td></tr>
</table></div>
<p>O risco é maior para quem deixou a interface de gerenciamento acessível pela internet, situação comum quando o equipamento é administrado por um parceiro externo. Vale lembrar que as contas criadas pelos atacantes continuam funcionando mesmo depois da atualização. Os pesquisadores registraram nomes como <code>wafadmin</code>, <code>sys_admin</code>, <code>test_admin</code>, <code>atlas_poc_c7e7f496</code>, <code>e74392a7</code> e <code>2254f1f9</code>, mas outros nomes podem ter sido usados.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Atualize:</strong> aplique a versão corrigida do seu ramo, conforme a tabela, em todos os equipamentos, inclusive os de contingência e os mantidos por parceiros.</li>
<li><strong>Revise os administradores:</strong> liste as contas de administrador e investigue toda conta desconhecida, principalmente as criadas a partir de 9 de dezembro sem registro de mudança. Apague as que não forem legítimas.</li>
<li><strong>Feche o gerenciamento:</strong> tire a interface administrativa da internet, configure <em>trusted hosts</em> para todos os administradores e ative MFA onde houver suporte.</li>
<li><strong>Procure sinais de uso:</strong> revise logins administrativos, mudanças de configuração e downloads de backup desde 9 de dezembro, e busque nos logs do FortiWeb, do firewall e do proxy os endereços IP publicados pela Lava.</li>
<li><strong>Se houver indício de invasão, troque tudo o que estava no equipamento:</strong> senhas de administradores, de diretório (AD/LDAP), RADIUS, SNMP e backup, além de reemitir os certificados cujas chaves privadas estavam no FortiWeb. Confira também os logs das aplicações internas em busca de logins com essas credenciais.</li>
<li><strong>Preserve evidências:</strong> antes de reconstruir um equipamento comprometido, guarde a configuração atual e os logs fora dele.</li>
</ol>
<p>Outro equipamento de borda pede atenção nesta semana. Em 17 de dezembro, a SonicWall corrigiu a CVE-2026-152654 (nota 9,8), uma falha que permite contornar a autenticação na API do console de gerenciamento dos appliances de acesso remoto SMA 1000 (modelos 6210, 7210 e 8200v). A versão corrigida é a 12.4.3-04052 ou superior. A SonicWall diz ter conhecimento de tentativas suspeitas de exploração, mas afirma que ainda não há confirmação de sistemas de clientes afetados. Quem usa o produto deve atualizar e, até lá, restringir o acesso à interface de gerenciamento e bloquear o SSH de entrada.</p>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix encontra interfaces de gerenciamento expostas na internet, como a do FortiWeb, e acompanha a correção em todos os equipamentos até o fim. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> monitora logins administrativos, criação de contas e mudanças de configuração nos equipamentos de borda, e investiga o uso de credenciais roubadas na rede interna. Com o <a href="/solucoes/firewall-nova-geracao">firewall de nova geração</a>, a Cronix ajuda a restringir quem alcança as interfaces administrativas e a segmentar o acesso do WAF aos servidores internos.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://www.fortiguard.com/psirt/FG-IR-26-280" rel="noopener" target="_blank">Fortinet PSIRT: aviso FG-IR-26-280 (CVE-2026-142383)</a></li>
<li><a href="https://lava.security/blog/fortiweb-cve-2026-142383-exploited-in-the-wild" rel="noopener" target="_blank">Lava: FortiWeb CVE-2026-142383 explorada dias após a divulgação (16/12/2026)</a></li>
<li><a href="https://fieldeffect.com/blog/fortinet-vulnerability-enables-admin-access" rel="noopener" target="_blank">Field Effect: falha explorada no FortiWeb permite acesso persistente de administrador (17/12/2026)</a></li>
<li><a href="https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: inclusão de 22 vulnerabilidades exploradas no catálogo KEV (16/12/2026)</a></li>
<li><a href="https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024" rel="noopener" target="_blank">SonicWall PSIRT: aviso SNWLID-2026-0024 (CVE-2026-152654)</a></li>
<li><a href="https://www.bleepingcomputer.com/news/security/sonicwall-warns-of-critical-sma1000-flaw-targeted-in-attacks/" rel="noopener" target="_blank">BleepingComputer: SonicWall alerta para falha crítica no SMA1000 visada em ataques</a></li>
</ul>
<div class="call"><b>A sua empresa usa FortiWeb ou outro equipamento de borda com gerenciamento exposto?</b>A Cronix verifica versões, contas administrativas e sinais de invasão. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'mitel-micollab-mivoice-oito-falhas-exploradas-atualizar',
  data: '2026-12-19',
  t: 'Mitel MiCollab e MiVoice: oito falhas já exploradas ganham correção e entram na lista da CISA',
  card: 'Mitel explorado', cor: 'c-pu', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'Oito falhas no Mitel MiCollab e no MiVoice Business SVI já são exploradas e entraram no catálogo da CISA. Veja versões corrigidas e o que fazer.',
  resumo: 'A Mitel confirmou a exploração de oito falhas no MiCollab e no MiVoice Business SVI, incluindo injeção de comandos na conferência AWV. A correção já está disponível e a CISA incluiu as falhas no catálogo de exploradas em 18 de dezembro.',
  sol: ['gestao-de-vulnerabilidades', 'soc-24x7-mdr', 'firewall-nova-geracao'],
  body: `
<p>O Mitel MiCollab é a plataforma de comunicação unificada usada por muitas empresas para conferências de áudio e vídeo, mensagens e acesso de funcionários remotos ao ramal corporativo. Como precisa ser alcançado de fora da empresa, ele costuma ficar exposto na internet. Em 17 de dezembro, a Mitel atualizou o aviso de segurança MISA-2026-0015 confirmando que oito falhas no MiCollab e no MiVoice Business Solution Virtual Instance (MiVB SVI) estão sendo exploradas em ataques reais. No dia seguinte, a agência americana de cibersegurança (CISA) incluiu as oito no seu catálogo de vulnerabilidades exploradas.</p>
<div class="call"><b>Resumo rápido</b>Se a sua empresa usa MiCollab 10.3 (10.3.0.18) ou anterior, atualize para o 10.3 HF1 (10.3.0.105) ou superior. No MiVB SVI, a versão corrigida é a R2.1.0.9-6 ou superior. Enquanto não atualizar, tire da internet o componente de conferência AWV e aplique o endurecimento indicado pela Mitel. Como a exploração começou antes da correção, procure também sinais de invasão.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>A Mitel publicou a primeira versão do aviso MISA-2026-0015 em 2 de dezembro, já informando exploração ativa, mas ainda sem versão corrigida: a orientação era aplicar scripts de endurecimento que limitam o acesso aos serviços afetados e podem interromper funcionalidades. A revisão 3.0, de 17 de dezembro, lista 15 CVEs, seis delas críticas, e as versões que corrigem o problema. Das 15, a Mitel confirma exploração em oito.</p>
<p>A maioria das falhas exploradas está no AWV (Audio, Web and Video Conferencing), o módulo de conferências do MiCollab. Segundo os registros publicados, há injeção de comandos no sistema operacional, injeção de SQL, credenciais fixas no código e envio de arquivos sem restrição. A mais grave, a CVE-2026-146868, permite enviar arquivos sem restrição e tem nota 9,9. A CVE-2026-146888 permite executar comandos sem login, mas exige que o atacante conheça o identificador de uma conferência ativa. Nem a Mitel nem a CISA informaram quem está por trás dos ataques ou quantas empresas foram atingidas.</p>
<p>Este é o segundo aviso de exploração do MiCollab em poucas semanas. Em novembro, a Mitel publicou o MISA-2026-0012, com outras cinco falhas exploradas em uma intrusão descrita pela Accenture e pela Field Effect. As fontes não confirmam que as falhas de dezembro tenham sido usadas no mesmo caso, mas quem corrigiu em novembro continua vulnerável às novas.</p>
<p>No mesmo lote de 18 de dezembro, a CISA incluiu duas falhas no plugin Acronis Backup para cPanel e WHM, que permitem elevar privilégios no servidor Linux. A correção está no build 1.9.3.1039 ou superior. Os avisos da Acronis não mencionam exploração; a inclusão no catálogo é da CISA.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<div class="tbl"><table>
<tr><th>Produto</th><th>Versões afetadas</th><th>Versão corrigida</th></tr>
<tr><td style="white-space:nowrap">MiCollab</td><td>10.3 (10.3.0.18) e anteriores</td><td>10.3 HF1 (10.3.0.105) ou superior</td></tr>
<tr><td style="white-space:nowrap">MiVoice Business SVI</td><td>R2.1.0.9-5 e anteriores</td><td>R2.1.0.9-6 ou superior</td></tr>
<tr><td style="white-space:nowrap">Acronis Backup para cPanel e WHM</td><td>Builds anteriores a 1.9.3.1039</td><td>1.9.3.1039 ou superior</td></tr>
</table></div>
<p>As oito falhas exploradas no Mitel são:</p>
<div class="tbl"><table>
<tr><th>CVE</th><th>Tipo</th></tr>
<tr><td style="white-space:nowrap">CVE-2026-146868</td><td>Envio de arquivos sem restrição (nota 9,9)</td></tr>
<tr><td style="white-space:nowrap">CVE-2026-146888</td><td>Injeção de comandos sem login no AWV, com ID de conferência ativa</td></tr>
<tr><td style="white-space:nowrap">CVE-2026-155112</td><td>Injeção de comandos autenticada no AWV</td></tr>
<tr><td style="white-space:nowrap">CVE-2026-155111</td><td>Execução de código por configuração insegura do servidor web do AWV</td></tr>
<tr><td style="white-space:nowrap">CVE-2026-146857</td><td>Injeção de SQL no AWV</td></tr>
<tr><td style="white-space:nowrap">CVE-2026-146859</td><td>Injeção de comandos no AWV</td></tr>
<tr><td style="white-space:nowrap">CVE-2026-146879</td><td>Credenciais fixas no código do AWV</td></tr>
<tr><td style="white-space:nowrap">CVE-2026-155117</td><td>Elevação de privilégio local no NuPoint Unified Messaging</td></tr>
</table></div>
<p>Produtos fora de suporte não aparecem no aviso, o que não significa que estejam protegidos. Muitas instalações de telefonia são mantidas por integradores e revendas, e a área de TI nem sempre sabe a versão exata em uso.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Faça o inventário:</strong> liste todos os servidores MiCollab e MiVB SVI, inclusive os de filiais e os mantidos por parceiros, e anote o build de cada um.</li>
<li><strong>Atualize:</strong> aplique o MiCollab 10.3 HF1 (10.3.0.105) ou superior e o MiVB SVI R2.1.0.9-6 ou superior. Se você estava na versão do aviso de novembro, confirme que a atualização de dezembro também foi aplicada.</li>
<li><strong>Reduza a exposição até atualizar:</strong> bloqueie o acesso da internet ao componente AWV (portas 80 e 443) e aplique o endurecimento do artigo KB000129466 da Mitel, sabendo que ele afeta funcionalidades.</li>
<li><strong>Preserve evidências antes de reconstruir:</strong> em servidores expostos que ficaram sem correção, guarde logs e imagens antes de reinstalar, e envie os logs do servidor web, do proxy e do firewall para fora do equipamento.</li>
<li><strong>Procure sinais de invasão:</strong> revise acessos incomuns ao AWV desde 2 de dezembro, arquivos novos no servidor e conexões de saída inesperadas.</li>
<li><strong>Troque senhas:</strong> se os usuários do MiCollab podem ter usado a mesma senha do domínio, redefina as senhas do domínio.</li>
<li><strong>Confira o plugin da Acronis:</strong> se a empresa usa cPanel ou WHM com o Acronis Backup, atualize para o build 1.9.3.1039 ou superior.</li>
</ol>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix encontra os sistemas que a sua empresa expõe na internet, incluindo telefonia e colaboração que costumam ficar fora do radar, e acompanha a correção até o fim. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7 e MDR</a> monitora esses servidores e investiga sinais de exploração, como comandos estranhos e conexões de saída fora do padrão. E com <a href="/solucoes/firewall-nova-geracao">firewall de nova geração</a> é possível restringir quem alcança serviços como o AWV enquanto a atualização não sai.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0015" rel="noopener" target="_blank">Mitel: aviso de segurança MISA-2026-0015 (revisão 3.0, 17/12/2026)</a></li>
<li><a href="https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: inclusão de 10 vulnerabilidades exploradas no catálogo KEV (18/12/2026)</a></li>
<li><a href="https://intel.threadlinqs.com/threat/TL-2026-8815" rel="noopener" target="_blank">Threadlinqs: detalhes das 10 falhas incluídas pela CISA (Mitel e Acronis)</a></li>
<li><a href="https://cryptobriefing.com/mitel-confirms-micollab-mivoice-exploitation/" rel="noopener" target="_blank">Crypto Briefing: Mitel confirma exploração de oito falhas</a></li>
<li><a href="https://www.kbytechnologies.com/news-security/mitel-micollab-mivb-svi-misa-2026-0015-exploited-no-fix-yet-apply-hardening" rel="noopener" target="_blank">KBY Technologies: linha do tempo do aviso e recomendações</a></li>
</ul>
<div class="call"><b>A sua empresa usa MiCollab ou outra plataforma de comunicação exposta na internet?</b>A Cronix verifica versões, serviços expostos e sinais de invasão. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'drupal-jsonapi-cve-2026-154269-explorada-atualizar',
  data: '2026-12-18',
  t: 'Drupal: falha no JSON:API expõe dados restritos sem login e já é explorada',
  card: 'Drupal exposto', cor: 'c-li', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A CVE-2026-154269 no módulo JSON:API do Drupal permite ler dados restritos sem login e já é explorada. Veja versões corrigidas e o que fazer.',
  resumo: 'O Drupal corrigiu em 16 de dezembro uma falha crítica no módulo JSON:API que deixa visitantes sem login lerem dados restritos do site. A equipe de segurança confirmou exploração em ataques reais.',
  sol: ['gestao-de-vulnerabilidades', 'pentest', 'grc-lgpd-iso-27001'],
  body: `
<p>O Drupal é o gerenciador de conteúdo por trás de muitos portais institucionais, áreas de clientes, intranets e sites de universidades, órgãos públicos e empresas brasileiras de médio porte. Em 16 de dezembro, a equipe de segurança do projeto publicou o alerta SA-CORE-2026-020, sobre a CVE-2026-154269: uma falha no módulo JSON:API, que faz parte do núcleo do Drupal, permite que qualquer visitante, sem usuário nem senha, leia dados que deveriam estar restritos. Segundo o próprio alerta, a falha já está sendo explorada em ataques reais.</p>
<div class="call"><b>Resumo rápido</b>Se o seu site em Drupal tem o módulo JSON:API instalado, atualize o núcleo hoje para 12.0.1, 11.5.1, 11.4.15 ou 10.6.24, conforme o ramo. Se não puder atualizar agora, desinstale o JSON:API temporariamente. Como a exploração começou antes de muitos sites corrigirem, vale também revisar os logs de acesso à API.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>O JSON:API é o módulo que transforma o conteúdo do Drupal em uma API, muito usado por sites com front-end separado (os chamados sites "desacoplados"), aplicativos móveis e integrações com outros sistemas. De acordo com o alerta do Drupal, repercutido pelo The Hacker News e pelo The DropTimes, o módulo não verificava corretamente o acesso a dados e valores restritos. Na prática, alguém sem login podia consultar a API e receber informações que só usuários autorizados deveriam ver.</p>
<p>O Drupal classificou a falha como crítica (17 de 25 na escala própria do projeto) e do tipo vazamento de informação. Pelas fontes consultadas, ela não permite alterar dados nem executar código no servidor. O projeto não informou quais dados foram expostos nos ataques, quantos sites foram atingidos nem quando a exploração começou, e o alerta não traz indicadores de comprometimento. A descoberta foi creditada ao Anthropic OSS Scanner, ao lado de outros pesquisadores.</p>
<p>Segundo o The Hacker News, esta é a quarta falha do núcleo do Drupal com exploração confirmada em 2026. Publicações especializadas também informam que a agência americana de cibersegurança (CISA) incluiu a CVE-2026-154269 no seu catálogo de vulnerabilidades exploradas em 17 de dezembro, junto com falhas no Barracuda Email Security Gateway e no PingAM.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<p>Só são afetados os sites com o módulo JSON:API instalado. Quem não usa o módulo está fora do alerta, mas vale conferir, porque ele pode ter sido ativado por um fornecedor ou por um tema e esquecido.</p>
<div class="tbl"><table>
<tr><th>Ramo do Drupal</th><th>Versão corrigida</th><th>Observação</th></tr>
<tr><td style="white-space:nowrap">12.0.x</td><td>12.0.1</td><td>Suporte de segurança até dezembro de 2030.</td></tr>
<tr><td style="white-space:nowrap">11.5.x</td><td>11.5.1</td><td>Suporte do Drupal 11 até dezembro de 2028.</td></tr>
<tr><td style="white-space:nowrap">11.4.x</td><td>11.4.15</td><td>Versões 11.3 e anteriores não recebem correção: atualize para 11.4.15 ou superior.</td></tr>
<tr><td style="white-space:nowrap">10.x</td><td>10.6.24</td><td>Correção excepcional: o Drupal 10 chegou ao fim da vida em 11 de dezembro e não terá novas correções.</td></tr>
<tr><td style="white-space:nowrap">8 e 9</td><td>Sem correção</td><td>Fora de suporte. Exige migração.</td></tr>
</table></div>
<p>O ponto que mais preocupa no Brasil é o Drupal 10. Segundo o The Hacker News, mais de 128 mil sites rodavam o ramo 10.6 na primeira semana de dezembro (não se sabe quantos com o JSON:API ativo). A versão 10.6.24 resolve a falha, mas pode causar erros HTTP 500 ou lentidão em consultas muito aninhadas à API, e o próprio Drupal recomenda migrar para o 11.4.15 ou superior.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Liste os sites em Drupal:</strong> inclua portais, intranets, sites de campanha e ambientes de homologação expostos na internet, inclusive os mantidos por agências e fornecedores.</li>
<li><strong>Verifique se o JSON:API está ativo:</strong> no painel, em Extensões, ou com o comando <code>drush pm:list --status=enabled | grep jsonapi</code>.</li>
<li><strong>Atualize o núcleo:</strong> aplique a versão corrigida do seu ramo. No Drupal 10, aplique a 10.6.24 agora e planeje a migração para o 11.4 ou o 12, já que não haverá novas correções.</li>
<li><strong>Se não puder atualizar hoje:</strong> desinstale o JSON:API temporariamente, depois de confirmar que nenhum aplicativo ou front-end depende dele. O Drupal Steward bloqueia só parte dos ataques e não substitui a atualização.</li>
<li><strong>Confira o modo de depuração:</strong> garanta que <code>jsonapi.debug</code> não esteja como <code>true</code> em produção.</li>
<li><strong>Atualize módulos relacionados:</strong> no mesmo dia saíram correções para JSON:API Resources (8.x-1.10, que depende do núcleo corrigido), Key Auth, GraphQL e outros. Quem usa Key Auth ou REST Log deve avaliar a troca de chaves e a limpeza de logs com tokens.</li>
<li><strong>Revise os acessos à API:</strong> procure nos logs do servidor web volumes incomuns de requisições a caminhos <code>/jsonapi/</code> vindas de endereços desconhecidos. Se houver dados pessoais envolvidos, envolva o encarregado de dados (DPO) para avaliar a necessidade de comunicação prevista na LGPD.</li>
</ol>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix mapeia os sites e sistemas que a sua empresa expõe na internet, identifica versões vulneráveis como essas do Drupal e acompanha a correção até o fim. O <a href="/solucoes/pentest">pentest</a> testa APIs e portais do ponto de vista de um atacante, para encontrar dados acessíveis sem login antes que outra pessoa encontre. E a equipe de <a href="/solucoes/grc-lgpd-iso-27001">GRC e LGPD</a> apoia a avaliação de impacto e a tomada de decisão caso exista suspeita de vazamento de dados pessoais.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://www.drupal.org/sa-core-2026-020" rel="noopener" target="_blank">Drupal: alerta SA-CORE-2026-020 (CVE-2026-154269)</a></li>
<li><a href="https://thehackernews.com/2026/12/drupal-warns-of-actively-exploited.html" rel="noopener" target="_blank">The Hacker News: Drupal alerta para falha explorada no JSON:API</a></li>
<li><a href="https://www.thedroptimes.com/129300/drupal-jsonapi-security-emergency-drupal-10-patch" rel="noopener" target="_blank">The DropTimes: versões corrigidas e alertas de módulos relacionados</a></li>
<li><a href="https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: inclusão de três vulnerabilidades exploradas no catálogo KEV (17/12/2026)</a></li>
<li><a href="https://mallory.ai/stories/01a2856a-2a59-7f6e-af31-09f41fbdfd79" rel="noopener" target="_blank">Mallory: Drupal, Barracuda ESG e PingAM no catálogo da CISA</a></li>
</ul>
<div class="call"><b>O site ou o portal da sua empresa roda em Drupal?</b>A Cronix verifica versão, módulos expostos e sinais de acesso indevido à API. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'cisco-asa-ftd-vpn-cve-2026-131524-explorada',
  data: '2026-12-17',
  t: 'Cisco ASA e Firepower: falha nota 10 na VPN já é explorada e não tem paliativo',
  card: 'VPN Cisco explorada', cor: 'c-or', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A CVE-2026-131524 permite executar código como root em firewalls Cisco ASA e FTD com VPN ativa, sem login. Veja como saber se você é afetado.',
  resumo: 'A Cisco revelou em 16 de dezembro uma falha nota 10 no servidor web da VPN dos firewalls ASA e FTD, explorada desde pelo menos novembro. A CISA a incluiu no catálogo de falhas exploradas no mesmo dia.',
  sol: ['firewall-nova-geracao', 'gestao-de-vulnerabilidades', 'soc-24x7-mdr'],
  body: `
<p>O firewall Cisco ASA (e o seu sucessor, o Secure Firewall Threat Defense, ou FTD) ainda é o portão de entrada da VPN de muitas empresas brasileiras de médio porte: é por ele que o pessoal de casa, os vendedores e os prestadores acessam o ERP e os arquivos. Em 16 de dezembro, a Cisco publicou um alerta sobre a CVE-2026-131524, uma falha de nota máxima (10) no servidor web da VPN desses equipamentos, e confirmou que ela já vinha sendo explorada. No mesmo dia, a agência americana de cibersegurança (CISA) incluiu a falha no seu catálogo de vulnerabilidades exploradas em ataques reais.</p>
<div class="call"><b>Resumo rápido</b>Se o seu ASA ou FTD tem VPN SSL ou VPN de acesso remoto IKEv2 ativa, trate o equipamento como prioridade: atualize para a versão indicada pelo Cisco Software Checker, porque não existe medida paliativa. Como a exploração começou antes da divulgação, atualizar não basta: verifique também se o firewall já foi comprometido.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>A falha é um estouro de memória (<em>heap-based buffer overflow</em>) no servidor web que atende a VPN. Segundo o alerta da Cisco, repercutido pela Sophos e pela Censys, um atacante remoto, sem usuário nem senha, pode enviar requisições HTTP manipuladas e executar código com privilégio de root no firewall, ou simplesmente derrubá-lo. Em outras palavras, quem explorar a falha passa a controlar o equipamento que deveria proteger a rede.</p>
<p>A linha do tempo chama a atenção. De acordo com a Censys, a primeira correção chegou nas versões de reforço de segurança (<em>hardening</em>) que a Cisco lançou em 16 de setembro de 2026, ainda sem divulgar o problema. Em novembro, a equipe de resposta da Cisco soube que a falha estava sendo explorada, e só em 16 de dezembro o alerta e o número da CVE foram publicados. A CISA deu às agências federais americanas até 19 de dezembro para corrigir. Até agora, a Cisco não informou quem são os atacantes, quantas são as vítimas nem o que foi feito depois da invasão.</p>
<p>Também em 16 de dezembro, a Cisco publicou um segundo alerta sobre a VPN SSL, com quatro falhas de severidade alta. Segundo as fontes consultadas, elas exigem atualizações próprias, e por isso a Censys recomenda usar como referência as versões indicadas nesse alerta mais recente, que trazem a cobertura mais completa.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<p>São afetados os firewalls com Cisco Secure Firewall ASA Software ou Secure Firewall Threat Defense (FTD) Software em versão vulnerável <strong>e</strong> com uma destas configurações ativas: VPN SSL habilitada em alguma interface ou VPN de acesso remoto IKEv2 com <em>client services</em>. O console de gestão Secure Firewall Management Center (FMC) não é afetado.</p>
<div class="tbl"><table>
<tr><th>CVE</th><th>Severidade</th><th>O que é</th></tr>
<tr><td style="white-space:nowrap">CVE-2026-131524</td><td>Crítica (10)</td><td>Execução de código como root pela VPN, sem login. Explorada em ataques reais.</td></tr>
<tr><td style="white-space:nowrap">CVE-2026-131525, -131526, -131527 e -131529</td><td>Alta</td><td>Falhas na VPN SSL divulgadas no mesmo dia; exigem atualização própria.</td></tr>
</table></div>
<p>A exposição é grande. A Censys encontrou cerca de 132 mil equipamentos ASA ou FTD acessíveis pela internet em 16 de dezembro, cerca de dois terços deles com o servidor web da VPN visível. Não foi possível saber, pela varredura externa, quantos já estão corrigidos. Por isso, a recomendação é conferir cada equipamento internamente.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Liste os equipamentos:</strong> identifique todos os ASA e FTD da empresa, inclusive os de filiais e os de contingência, e anote a versão de cada um.</li>
<li><strong>Confira a configuração da VPN:</strong> no ASA, procure no <code>show running-config</code> a linha <code>enable</code> dentro da seção <code>webvpn</code> ou uma linha <code>crypto ikev2 enable ... client-services</code>. Se uma delas existir e a versão for vulnerável, o equipamento está exposto.</li>
<li><strong>Atualize com prioridade:</strong> use o Cisco Software Checker para encontrar a versão corrigida do seu ramo, considerando também o alerta de VPN SSL de 16 de dezembro. Algumas linhas antigas podem não ter correção, o que pede migração.</li>
<li><strong>Procure sinais de invasão:</strong> a Censys recomenda tratar como possivelmente comprometido todo equipamento que rodou versão vulnerável com a VPN ativa. Revise logs de VPN e de administração, reinicializações inesperadas, contas e configurações alteradas, e compare a configuração atual com um backup confiável.</li>
<li><strong>Troque credenciais:</strong> se houver qualquer suspeita, troque as senhas de administração do firewall, as chaves e certificados da VPN e as credenciais de contas usadas na autenticação (como as do Active Directory ou do RADIUS).</li>
<li><strong>Acompanhe o restante da lista:</strong> no mesmo dia, a CISA incluiu outras 21 falhas no catálogo, entre elas duas no Veeam Service Provider Console (CVE-2026-58072 e CVE-2026-58073) e uma no FortiWeb (CVE-2026-142383). Quem usa esses produtos deve atualizá-los também.</li>
</ol>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A equipe de <a href="/solucoes/firewall-nova-geracao">firewall de nova geração</a> da Cronix revisa a configuração e a versão dos seus firewalls, planeja a atualização com o mínimo de parada e ajuda na migração quando o equipamento chegou ao fim da vida útil. A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> mapeia o que a sua empresa expõe para a internet e acompanha a correção até o fim. E o <a href="/solucoes/soc-24x7-mdr">SOC 24/7</a> analisa os logs da VPN e do firewall em busca de acessos fora do padrão, para agir antes que uma invasão vire um incidente maior.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV" rel="noopener" target="_blank">Cisco: alerta cisco-sa-asaftd-vpn-rce-r4rHZ4QV</a></li>
<li><a href="https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: inclusão de 22 vulnerabilidades exploradas no catálogo KEV (16/12/2026)</a></li>
<li><a href="https://censys.com/advisory/cve-2026-131524/" rel="noopener" target="_blank">Censys: análise da CVE-2026-131524 e exposição na internet</a></li>
<li><a href="https://www.sophos.com/en-us/vulnerability-advisories/cve-2026-131524" rel="noopener" target="_blank">Sophos: CVE-2026-131524 em exploração ativa</a></li>
<li><a href="https://cybersecuritynews.com/cisa-warns-exploiting-22-security-flaws/" rel="noopener" target="_blank">Cyber Security News: as 22 falhas incluídas pela CISA</a></li>
</ul>
<div class="call"><b>A VPN da sua empresa passa por um Cisco ASA ou FTD?</b>A Cronix verifica versão, configuração e sinais de invasão no seu firewall. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'vmware-vcenter-cve-2026-123903-explorada-atualizar',
  data: '2026-12-16',
  t: 'VMware vCenter: falha que dispensa login entrou na lista de exploradas e pede atualização imediata',
  card: 'vCenter explorado', cor: 'c-pu', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A CVE-2026-123903, nota 9,8 no vCenter, foi incluída pela CISA no catálogo de falhas exploradas. Veja as versões corrigidas e o que revisar depois.',
  resumo: 'Uma falha no serviço de diretório do vCenter permite contornar a autenticação pela rede. A correção existe desde 24 de novembro e, em 15 de dezembro, a CISA confirmou exploração ativa.',
  sol: ['gestao-de-vulnerabilidades', 'soc-24x7-mdr', 'recuperacao-de-ransomware-cryptalic'],
  body: `
<p>Em muitas empresas brasileiras de médio porte, o vCenter é o painel de onde se liga, desliga, copia e apaga cada servidor virtual: ERP, banco de dados, arquivos, controlador de domínio. Quem controla o vCenter controla praticamente toda a operação. Em 15 de dezembro, a agência americana de cibersegurança (CISA) incluiu a CVE-2026-123903, uma falha de nota 9,8 no vCenter, no seu catálogo de vulnerabilidades exploradas em ataques reais. A correção já existe desde 24 de novembro, mas quem deixou a atualização para a próxima janela de manutenção precisa antecipá-la.</p>
<div class="call"><b>Resumo rápido</b>Atualize o vCenter para 9.1.2, 9.0.2.0300 ou 8.0 U3m (no VMware Cloud Foundation 5.x, para 5.2.5). Quem está na versão 9.x e aplicou só a correção da falha anterior, de novembro, ainda está vulnerável. Restrinja o acesso às interfaces de gestão a máquinas de administração e, depois de atualizar, procure contas de administrador criadas sem autorização.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>A Broadcom, dona da VMware, publicou o boletim VMSA-2026-0011 em 24 de novembro. A falha principal está no VMware Directory Service (vmdir), o componente que guarda as identidades do login único (SSO) do vCenter. Segundo a Rapid7, um atacante sem usuário nem senha, que consiga alcançar esse serviço pela rede, consegue contornar a autenticação e executar operações privilegiadas, o que pode incluir criar contas de administrador e, a partir delas, assumir o controle da infraestrutura virtual.</p>
<p>No dia seguinte ao boletim, a Rapid7 informou que havia uma prova de conceito pública e que tinha validado que ela de fato contorna a autenticação. Na época, não havia registro de ataques. Isso mudou em 15 de dezembro, quando a CISA adicionou a falha ao catálogo KEV e deu às agências federais americanas até 18 de dezembro para corrigir. Entrar no KEV significa que há evidência de exploração ativa. As fontes consultadas não identificam os atacantes, as vítimas nem se a falha já foi usada em ataques de ransomware.</p>
<p>Este é o segundo problema crítico no mesmo componente em poucas semanas. A CVE-2026-123890, corrigida em 19 de novembro no boletim VMSA-2026-0009, foi explorada antes de existir correção, em uma campanha atribuída por pesquisadores a um grupo de espionagem com suspeita de ligação com a China. As duas falhas são diferentes, e corrigir uma não corrige a outra em todos os casos.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<p>São afetados os ambientes com vCenter 7.0, 8.0 e 9.x sem as versões abaixo, além de VMware Cloud Foundation e das plataformas Telco Cloud. A Broadcom não oferece medida paliativa: a única solução é atualizar.</p>
<div class="tbl"><table>
<tr><th>Produto e versão</th><th>Versão corrigida</th></tr>
<tr><td>vCenter ou VCF 9.1.x</td><td style="white-space:nowrap">9.1.2</td></tr>
<tr><td>vCenter ou VCF 9.0.x</td><td style="white-space:nowrap">9.0.2.0300</td></tr>
<tr><td>vCenter 8.0</td><td style="white-space:nowrap">8.0 U3m</td></tr>
<tr><td>VMware Cloud Foundation 5.x</td><td style="white-space:nowrap">5.2.5</td></tr>
<tr><td>vCenter 7.0</td><td>Sem correção pública; clientes com suporte estendido devem acionar a Broadcom</td></tr>
<tr><td>Telco Cloud Platform e Telco Cloud Infrastructure</td><td>Conforme o artigo KB463501 da Broadcom</td></tr>
</table></div>
<p>Dois detalhes merecem atenção. Quem atualizou o vCenter 8.0 para a 8.0 U3m por causa da falha de novembro já está protegido, segundo a Rapid7. Já no ramo 9.x, as versões aplicadas para a falha anterior (9.1.1.0200 e 9.0.2.0200) não corrigem a CVE-2026-123903. E o vCenter 7.0, que ainda roda em muitas empresas, não tem correção pública: é hora de planejar a migração e isolar esses servidores.</p>
<p>No mesmo dia, a CISA também incluiu no catálogo a CVE-2026-142119, falha de nota 9,8 no ONLYOFFICE Workspace 12.8 e anteriores em Linux, corrigida na versão 12.9.0. Quem usa essa suíte de escritório em servidor próprio deve atualizá-la também.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Confira a versão de cada vCenter:</strong> compare com a tabela acima, inclusive em ambientes de teste, de recuperação de desastres e de filiais, que costumam ficar para trás.</li>
<li><strong>Atualize fora da janela normal:</strong> as correções deste boletim não podem ser aplicadas pelo recurso de Quick Patch, então reserve uma parada curta e faça backup do vCenter antes.</li>
<li><strong>Feche o acesso de gestão:</strong> o vCenter nunca deve ficar exposto à internet. Limite as portas de administração (como 443, 5480, 22 e a 2012, usada pelo vmdir) a uma rede ou máquina de administração. Isso reduz o risco, mas não substitui a atualização.</li>
<li><strong>Procure sinais de invasão:</strong> depois de atualizar, revise as contas e os grupos do domínio vsphere.local em busca de administradores desconhecidos, verifique se o SSH do appliance foi ativado sem motivo e procure chaves novas no acesso do usuário root. A atualização não desfaz alterações que um invasor já tenha feito.</li>
<li><strong>Se encontrar algo:</strong> isole o ambiente, preserve os logs do vCenter e do SSO, troque as senhas do vCenter e dos hosts ESXi e acione a resposta a incidentes.</li>
<li><strong>Proteja os backups:</strong> confirme que as cópias das máquinas virtuais ficam fora do alcance de quem administra o vCenter, com credenciais separadas e cópia imutável.</li>
</ol>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix identifica cada vCenter e host ESXi do seu ambiente, aponta quais estão em versões vulneráveis e acompanha a correção até o fim. O <a href="/solucoes/soc-24x7-mdr">SOC 24/7</a> monitora a criação de contas privilegiadas, logins fora do padrão e mudanças de configuração na virtualização, e age rápido se algo suspeito acontecer. E, como a virtualização é o alvo preferido de quem quer parar uma empresa inteira, a <a href="/solucoes/recuperacao-de-ransomware-cryptalic">recuperação de ransomware</a> garante um caminho de volta mesmo no pior cenário.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: inclusão de duas vulnerabilidades exploradas no catálogo KEV (15/12/2026)</a></li>
<li><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" rel="noopener" target="_blank">CISA: catálogo de vulnerabilidades exploradas (KEV)</a></li>
<li><a href="https://www.rapid7.com/blog/post/etr-cve-2026-123903-critical-vmware-directory-service-authentication-bypass-affects-vcenter/" rel="noopener" target="_blank">Rapid7: CVE-2026-123903, contorno de autenticação crítico no vCenter</a></li>
<li><a href="https://socradar.io/blog/cve-2026-123903-vcenter-auth-bypass/" rel="noopener" target="_blank">SOCRadar: falha no vCenter e relação com a CVE-2026-123890</a></li>
<li><a href="https://securityaffairs.com/205662/hacking/u-s-cisa-adds-onlyoffice-workspace-and-vmware-vcenter-server-flaws-to-its-known-exploited-vulnerabilities-catalog.html" rel="noopener" target="_blank">Security Affairs: CISA inclui falhas do ONLYOFFICE e do vCenter no KEV</a></li>
<li><a href="https://cyberpress.org/vmware-vcenter-flaw/" rel="noopener" target="_blank">Cyberpress: CISA alerta para exploração da falha no vCenter</a></li>
</ul>
<div class="call"><b>Sabe em que versão está o seu vCenter?</b>A Cronix verifica a sua virtualização e aponta o que precisa ser corrigido primeiro. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
{
  slug: 'teamviewer-falha-critica-cve-2026-125690-atualizar',
  data: '2026-12-15',
  t: 'TeamViewer: falha nota 10 exige atualizar todas as instalações, inclusive as esquecidas',
  card: 'TeamViewer crítico', cor: 'c-li', tema: 'Alerta de vulnerabilidade', min: 5,
  desc: 'A CVE-2026-125690, nota 10 no TeamViewer, permite executar código sem login nem clique. Veja quais versões instalar e como achar cópias fora do inventário.',
  resumo: 'Uma cadeia de falhas no TeamViewer pode permitir execução remota de código sem senha e sem interação do usuário. A correção saiu em 7 de dezembro e precisa chegar a cada computador, celular e cópia portátil.',
  sol: ['gestao-de-vulnerabilidades', 'endpoint-xdr-gerenciado', 'sase-zero-trust'],
  body: `
<p>O TeamViewer está em praticamente toda empresa brasileira: no notebook do técnico de TI, no servidor que o fornecedor de ERP acessa, no computador do financeiro que recebeu suporte uma vez e nunca desinstalou o programa. Em 7 de dezembro, a fabricante publicou a correção de uma cadeia de vulnerabilidades com nota máxima, 10,0, que pode permitir a execução de código pela rede sem senha e sem nenhum clique do usuário. Até 14 de dezembro não havia confirmação de ataques, mas pesquisadores já reproduziram a falha, e ferramentas de acesso remoto são um alvo preferido de grupos de ransomware.</p>
<div class="call"><b>Resumo rápido</b>Atualize todas as instalações do TeamViewer Remote, Tensor e ONE para a versão corrigida da sua plataforma (15.84.7 no Windows, macOS e Linux). Procure cópias portáteis e QuickSupport fora do inventário, revise a lista de parceiros conectados e, onde não for possível atualizar agora, pare o serviço do TeamViewer.</div>

<h2 id="o-que-aconteceu">O que aconteceu</h2>
<p>Um pesquisador independente relatou a cadeia de falhas pelo programa de recompensas do TeamViewer em 4 de dezembro. Três dias depois, a empresa publicou o boletim TV-2026-1017 e as atualizações para todas as plataformas. A vulnerabilidade recebeu o identificador CVE-2026-125690 e nota CVSS 10,0, com vetor de ataque pela rede, baixa complexidade, sem necessidade de privilégios e sem interação do usuário.</p>
<p>O TeamViewer não divulgou detalhes técnicos e diz que só vai publicá-los quando os clientes tiverem tido tempo de atualizar. A empresa watchTowr afirmou ter reproduzido a falha de forma independente e que o impacto é real, embora existam algumas condições prévias para um ataque direcionado. Segundo a fabricante, não há indícios de exploração até agora, e a falha não constava do catálogo de vulnerabilidades exploradas da CISA nas fontes consultadas.</p>
<p>Como medida temporária, o TeamViewer passou a bloquear, nos seus servidores, conexões de parceiros novos com dispositivos desatualizados: eles só aceitam quem já se conectou antes. A própria fabricante avisa que isso não substitui a atualização. Na prática, contas de fornecedores de suporte, prestadores de TI terceirizada e equipes de help desk que já acessaram aquele computador continuam podendo se conectar, e são justamente as contas mais visadas.</p>

<h2 id="quem-e-afetado">Quem é afetado</h2>
<p>São afetados os clientes TeamViewer Remote, Tensor e ONE em Windows, macOS, Linux, Android e iOS, incluindo versões antigas e o SDK para Android. TeamViewer DEX, Frontline e Engage não são afetados. As versões corrigidas, segundo o boletim, são:</p>
<div class="tbl"><table>
<tr><th>Produto ou plataforma</th><th>Versão corrigida</th></tr>
<tr><td>Full Client, Host, QuickSupport e Portable (Windows, macOS e Linux); Windows ARM</td><td style="white-space:nowrap">15.84.7</td></tr>
<tr><td>Android: QuickSupport e Host</td><td style="white-space:nowrap">15.84.325 e 15.84.326</td></tr>
<tr><td>iOS: QuickSupport</td><td style="white-space:nowrap">15.84.419</td></tr>
<tr><td>Versão legada 15.64 (Windows 7 e 8)</td><td style="white-space:nowrap">15.64.12</td></tr>
<tr><td>Versão legada 14.7 (Windows, Linux e macOS)</td><td style="white-space:nowrap">14.7.48883</td></tr>
<tr><td>Versão legada 13.2 (Windows)</td><td style="white-space:nowrap">13.2.36233</td></tr>
</table></div>
<p>Nas versões 13.2 e 14.7, o cliente completo só é corrigido pela atualização feita dentro do próprio programa. As versões para Assist AR e para o SDK Android estão listadas no boletim oficial.</p>

<h2 id="o-que-fazer">O que fazer agora</h2>
<ol>
<li><strong>Faça o inventário de verdade:</strong> além do que a TI instalou, procure executáveis portáteis e QuickSupport baixados por usuários, o TeamViewer embutido em aplicativos de fornecedores e computadores que fazem conexões com os domínios do TeamViewer. O programa usa a porta 5938, mas recorre às portas 443 e 80 quando ela está bloqueada.</li>
<li><strong>Atualize e confira:</strong> instale a versão corrigida em cada plataforma e confirme a versão instalada. Configure a atualização automática nos dispositivos gerenciados.</li>
<li><strong>Pare o que não pode ser atualizado:</strong> se um equipamento não puder receber a correção agora, a orientação da fabricante é interromper os aplicativos e serviços do TeamViewer até a atualização.</li>
<li><strong>Remova o que não tem uso:</strong> onde o TeamViewer não é necessário, desinstale. A watchTowr sugere bloquear a resolução DNS dos domínios do TeamViewer e o tráfego na porta 5938 nessas máquinas.</li>
<li><strong>Revise quem pode se conectar:</strong> limpe a lista de parceiros e o histórico de conexões dos computadores críticos, exija autenticação em dois fatores nas contas e confirme com fornecedores e prestadores de suporte que eles também atualizaram.</li>
<li><strong>Monitore:</strong> alerte quando o TeamViewer abrir prompt de comando ou PowerShell, quando surgirem instalações novas e quando houver sessões fora do horário de manutenção.</li>
</ol>

<h2 id="como-a-cronix-ajuda">Como a Cronix ajuda</h2>
<p>A <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> da Cronix localiza todas as instalações do TeamViewer e de outras ferramentas de acesso remoto no seu ambiente, inclusive as que ficaram fora do inventário, e acompanha a correção até a última máquina. O <a href="/solucoes/endpoint-xdr-gerenciado">XDR gerenciado</a> detecta quando uma ferramenta de suporte remoto começa a executar comandos fora do padrão, e o <a href="/solucoes/sase-zero-trust">SASE e Zero Trust</a> permite que fornecedores acessem só o que precisam, com autenticação forte, sem deixar programas de acesso remoto abertos em cada computador.</p>

<h2 id="fontes">Fontes</h2>
<ul>
<li><a href="https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/" rel="noopener" target="_blank">TeamViewer: boletim de segurança TV-2026-1017</a></li>
<li><a href="https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html" rel="noopener" target="_blank">The Hacker News: TeamViewer alerta para falha crítica com nota 10</a></li>
<li><a href="https://www.helpnetsecurity.com/2026/12/08/teamviewer-fixes-critical-vulnerability-chain-update-quickly-cve-2026-125690/" rel="noopener" target="_blank">Help Net Security: TeamViewer corrige cadeia de vulnerabilidades crítica</a></li>
<li><a href="https://labs.cloudsecurityalliance.org/research/csa-research-note-teamviewer-cve-2026-125690-20261214-csa-st/" rel="noopener" target="_blank">Cloud Security Alliance: nota de pesquisa sobre a CVE-2026-125690</a></li>
<li><a href="https://www.cisa.gov/sites/default/files/2023-06/Guide%20to%20Securing%20Remote%20Access%20Software_clean%20Final_508c.pdf" rel="noopener" target="_blank">CISA: guia para proteger software de acesso remoto</a></li>
</ul>
<div class="call"><b>Sabe quantas ferramentas de acesso remoto existem na sua rede?</b>A Cronix faz o levantamento e aponta o que precisa ser corrigido ou removido. <a href="#contato">Peça o diagnóstico gratuito</a>.</div>
`},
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

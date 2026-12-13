// Artigos do blog "Radar de Ameaças". body em HTML; h2 com id viram o sumário.
export const ART = [
{
  slug: 'ransomware-o-que-fazer-nas-primeiras-horas',
  t: 'Ataque de ransomware: o que fazer nas primeiras horas',
  card: 'Ransomware', cor: 'c-or', tema: 'Ransomware', min: 7,
  desc: 'Guia prático de resposta a ransomware: como isolar o ataque, preservar evidências, avaliar backups, comunicar a ANPD e por que pagar o resgate não é garantia.',
  resumo: 'Isolar, preservar, avaliar e comunicar: o roteiro das primeiras horas de um ataque de ransomware, e o que evitar.',
  sol: ['recuperacao-de-ransomware-cryptalic', 'soc-24x7-mdr', 'endpoint-xdr-gerenciado'],
  body: `
<p>A tela pede um resgate, os arquivos ganharam uma extensão estranha e os sistemas param um a um. Num ataque de ransomware, as decisões tomadas nas primeiras horas definem quanto tempo a empresa vai ficar parada e quanto vai perder. Este guia resume o que fazer, e o que não fazer, desde o primeiro sinal.</p>
<div class="call"><b>Resumo rápido</b>Isole as máquinas afetadas da rede sem desligá-las, acione o time de resposta a incidentes, proteja os backups, preserve evidências, avalie o impacto em dados pessoais e não negocie com os criminosos sem orientação especializada.</div>

<h2 id="isolar">1. Isole o ataque, mas não desligue tudo</h2>
<p>O primeiro objetivo é impedir que a criptografia se espalhe. Desconecte da rede as máquinas afetadas, tirando o cabo, desativando o Wi-Fi ou usando o isolamento do EDR. Se possível, bloqueie o tráfego entre segmentos da rede e suspenda acessos remotos, como VPN e RDP.</p>
<p>Evite desligar os equipamentos sem orientação: a memória das máquinas pode conter chaves, processos e indícios que ajudam na investigação e, às vezes, na recuperação. Isolar da rede costuma ser melhor que desligar.</p>

<h2 id="acionar">2. Acione o plano e as pessoas certas</h2>
<p>Siga o plano de resposta a incidentes, se houver. Reúna rapidamente TI, segurança, jurídico, comunicação e a diretoria, e defina um responsável pelas decisões. Use um canal de comunicação fora do ambiente comprometido: se o e-mail corporativo ou o chat também foram atingidos, o atacante pode estar lendo as conversas.</p>
<p>Se a empresa conta com um SOC ou um serviço de MDR, ele deve ser acionado imediatamente. Especialistas em resposta a incidentes sabem onde procurar a porta de entrada e como conter o atacante sem destruir evidências.</p>

<h2 id="backups">3. Proteja e avalie os backups</h2>
<p>Grupos de ransomware procuram os backups antes de cifrar o ambiente, justamente para forçar o pagamento. Desconecte cópias que ainda estejam íntegras, troque as credenciais dos sistemas de backup e verifique se as cópias mais recentes não foram alteradas. Antes de restaurar, confirme que a ameaça foi removida: restaurar num ambiente ainda comprometido é cifrar tudo de novo.</p>

<h2 id="evidencias">4. Preserve evidências</h2>
<ul>
<li>Guarde a nota de resgate, capturas de tela e os arquivos cifrados de exemplo.</li>
<li>Preserve logs de firewall, VPN, Active Directory, EDR e servidores, antes que sejam sobrescritos.</li>
<li>Registre uma linha do tempo com horários e ações tomadas.</li>
</ul>
<p>Essas evidências servem para a investigação técnica, para a seguradora, para o registro de ocorrência e para a comunicação aos órgãos competentes.</p>

<h2 id="comunicar">5. Avalie o impacto em dados pessoais e comunique</h2>
<p>Se o incidente puder acarretar risco ou dano relevante aos titulares de dados pessoais, a LGPD (art. 48) exige comunicar a Autoridade Nacional de Proteção de Dados (ANPD) e os titulares. O Regulamento de Comunicação de Incidente de Segurança (Resolução CD/ANPD nº 15/2024) estabelece o prazo de <strong>três dias úteis</strong> a partir do conhecimento do incidente, com possibilidade de complementar as informações depois.</p>
<p>Também vale registrar boletim de ocorrência, preferencialmente numa delegacia especializada em crimes cibernéticos, e avisar a seguradora, se houver apólice de risco cibernético. Clientes e parceiros afetados devem receber informações claras e verdadeiras.</p>

<h2 id="resgate">6. E o resgate?</h2>
<p>Pagar não garante a devolução dos dados, não impede que as informações roubadas sejam publicadas e financia novos ataques. Muitos grupos praticam a dupla extorsão: cifram e também ameaçam vazar os dados. Qualquer contato com os criminosos deve ser avaliado com especialistas e com o jurídico.</p>
<p>Hoje já existem alternativas ao pagamento. Plataformas de <a href="/solucoes/recuperacao-de-ransomware-cryptalic">recuperação sem a chave</a>, como o Cryptalic, reconstroem os dados críticos sem depender da chave do atacante.</p>

<h2 id="depois">7. Depois da crise: não deixe acontecer de novo</h2>
<ul>
<li>Descubra e feche a porta de entrada: credencial vazada, VPN sem MFA, vulnerabilidade sem correção ou phishing.</li>
<li>Troque senhas, sobretudo de contas privilegiadas e de serviço.</li>
<li>Adote EDR em todas as máquinas e monitoramento 24×7, já que muitos ataques acontecem à noite e nos fins de semana.</li>
<li>Teste a restauração dos backups e mantenha cópias isoladas (offline ou imutáveis).</li>
<li>Faça um <a href="/solucoes/pentest">pentest</a> para descobrir outras brechas antes do próximo atacante.</li>
</ul>
<blockquote>A melhor resposta a ransomware começa antes do ataque: detecção 24×7, backups protegidos, um plano testado e uma forma de recuperar os dados sem pagar.</blockquote>
`},
{
  slug: 'o-que-e-pentest',
  t: 'Pentest: o que é, tipos de teste e como contratar',
  card: 'Pentest', cor: 'c-pu', tema: 'Segurança ofensiva', min: 7,
  desc: 'Entenda o que é pentest (teste de intrusão), as diferenças entre black box, gray box e white box, os tipos de teste e o que deve vir num bom relatório.',
  resumo: 'O que é teste de intrusão, quais são os tipos, como funciona cada etapa e o que exigir no relatório final.',
  sol: ['pentest', 'gestao-de-vulnerabilidades'],
  body: `
<p>Pentest, ou teste de intrusão, é uma simulação autorizada de ataque. Especialistas usam as mesmas técnicas de um criminoso para encontrar e explorar falhas em sistemas, redes e aplicações, e entregam um relatório com o que encontraram, o impacto e como corrigir. A diferença para um ataque real está na autorização, no escopo combinado e no cuidado para não causar dano.</p>

<h2 id="por-que">Por que fazer um pentest</h2>
<ul>
<li><strong>Descobrir o que um atacante conseguiria</strong>, não só a lista teórica de vulnerabilidades.</li>
<li><strong>Atender a exigências</strong> de clientes, auditorias e normas como ISO 27001 e PCI DSS, que pedem testes técnicos periódicos.</li>
<li><strong>Validar investimentos</strong>: confirmar se firewall, EDR e controles de acesso funcionam como esperado.</li>
<li><strong>Priorizar correções</strong> pelo impacto real no negócio.</li>
</ul>

<h2 id="scanner">Pentest não é scanner de vulnerabilidades</h2>
<p>Um scanner automático compara versões e configurações com bancos de falhas conhecidas. É útil e deve rodar continuamente, mas não entende a lógica do negócio, não encadeia falhas pequenas para chegar a um ativo crítico e gera muitos falsos positivos. No pentest, uma pessoa analisa, explora e prova cada falha. Os dois se complementam: a <a href="/solucoes/gestao-de-vulnerabilidades">gestão de vulnerabilidades</a> cuida do volume, o pentest da profundidade.</p>

<h2 id="box">Black box, gray box e white box</h2>
<div class="tbl"><table>
<tr><th>Modalidade</th><th>O que o testador recebe</th><th>Quando usar</th></tr>
<tr><td>Black box</td><td>Nenhuma informação além do alvo</td><td>Simular um atacante externo sem conhecimento prévio</td></tr>
<tr><td>Gray box</td><td>Credenciais de usuário comum e alguma documentação</td><td>Equilíbrio entre realismo e cobertura; o mais comum em aplicações</td></tr>
<tr><td>White box</td><td>Acesso a arquitetura, documentação e código</td><td>Máxima cobertura em sistemas críticos</td></tr>
</table></div>

<h2 id="tipos">Tipos de pentest</h2>
<ul>
<li><strong>Externo:</strong> perímetro e serviços expostos na internet.</li>
<li><strong>Interno:</strong> o que um invasor ou um funcionário mal-intencionado alcança dentro da rede, incluindo o Active Directory.</li>
<li><strong>Web e API:</strong> falhas do OWASP Top 10, autorização e lógica de negócio.</li>
<li><strong>Mobile:</strong> aplicativos Android e iOS e as APIs que eles usam.</li>
<li><strong>Cloud:</strong> permissões e configurações em AWS, Azure, GCP e Kubernetes.</li>
<li><strong>Wi-Fi:</strong> redes sem fio corporativas e de convidados.</li>
<li><strong>Engenharia social:</strong> phishing, ligações (vishing) e tentativas de acesso físico.</li>
<li><strong>IA e LLM:</strong> prompt injection, vazamento de dados e abuso de agentes em chatbots e copilotos.</li>
</ul>
<p>Já o <strong>Red Team</strong> é uma campanha mais longa e furtiva, com objetivos definidos, que testa também a capacidade de detecção e resposta do time de defesa.</p>

<h2 id="etapas">Como funciona, etapa por etapa</h2>
<ol>
<li><strong>Escopo e regras:</strong> alvos, janelas, limites e contatos de emergência.</li>
<li><strong>Reconhecimento:</strong> mapeamento da superfície de ataque.</li>
<li><strong>Exploração:</strong> tentativa controlada de explorar as falhas.</li>
<li><strong>Pós-exploração:</strong> até onde o atacante chegaria a partir dali.</li>
<li><strong>Relatório:</strong> visão executiva e técnica, com evidências.</li>
<li><strong>Reteste:</strong> validação das correções.</li>
</ol>
<p>Boas metodologias de referência incluem OWASP WSTG e MASVS, PTES, NIST SP 800-115 e MITRE ATT&amp;CK.</p>

<h2 id="contratar">O que exigir ao contratar</h2>
<ul>
<li>Testes manuais conduzidos por profissionais certificados, como OSCP e CEH.</li>
<li>Escopo claro e por escrito, com autorização formal.</li>
<li>Relatório com resumo executivo, prova de exploração, impacto e recomendação de correção priorizada.</li>
<li>Reteste incluído para validar o que foi corrigido.</li>
<li>Confidencialidade e cuidado com os dados acessados durante o teste.</li>
</ul>
<p>A recomendação é fazer pentest ao menos uma vez por ano e sempre depois de mudanças relevantes, como um novo sistema ou uma migração para a nuvem.</p>
`},
{
  slug: 'lgpd-seguranca-da-informacao',
  t: 'LGPD e segurança da informação: o que a lei exige da sua empresa',
  card: 'LGPD', cor: 'c-li', tema: 'Compliance', min: 6,
  desc: 'O que a LGPD exige em segurança da informação: medidas técnicas e administrativas (art. 46), comunicação de incidentes à ANPD em 3 dias úteis e sanções.',
  resumo: 'Artigo 46, comunicação de incidentes em três dias úteis, sanções e um checklist prático para começar.',
  sol: ['grc-lgpd-iso-27001', 'soc-24x7-mdr'],
  body: `
<p>A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) costuma ser lembrada pelos termos de consentimento e pelas políticas de privacidade. Mas uma parte essencial da lei trata de segurança: proteger os dados pessoais contra acessos indevidos, vazamentos e perdas. Veja o que a LGPD exige nessa área e como transformar a obrigação em prática.</p>

<h2 id="art46">O dever de segurança (art. 46)</h2>
<p>O artigo 46 determina que os agentes de tratamento adotem <strong>medidas de segurança, técnicas e administrativas</strong>, aptas a proteger os dados pessoais de acessos não autorizados e de situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou difusão. A lei também prevê que essas medidas sejam observadas desde a concepção do produto ou serviço (privacy by design).</p>
<p>Na prática, isso significa ter controles proporcionais ao risco e à sensibilidade dos dados, e conseguir demonstrar que eles existem e funcionam.</p>

<h2 id="incidentes">Comunicação de incidentes (art. 48)</h2>
<p>Quando um incidente de segurança puder acarretar risco ou dano relevante aos titulares, o controlador deve comunicar a ANPD e os titulares afetados. O Regulamento de Comunicação de Incidente de Segurança (Resolução CD/ANPD nº 15/2024) definiu o prazo de <strong>três dias úteis</strong>, contados do conhecimento do incidente, e o conteúdo mínimo da comunicação, como a natureza dos dados afetados, os titulares envolvidos, as medidas adotadas e os riscos.</p>
<p>O regulamento também exige manter um <strong>registro dos incidentes</strong>, inclusive dos que não foram comunicados, por pelo menos cinco anos. Sem monitoramento, a empresa nem descobre o incidente a tempo de cumprir o prazo.</p>

<h2 id="sancoes">Sanções</h2>
<p>As sanções administrativas da LGPD (art. 52) vão de advertência à multa simples de até 2% do faturamento da empresa no Brasil no último exercício, limitada a R$ 50 milhões por infração, além de publicização da infração, bloqueio e eliminação dos dados e suspensão do tratamento. Ao aplicar as sanções, a ANPD considera, entre outros critérios, a adoção de medidas de segurança e de boas práticas. Ou seja: investir em segurança também reduz a exposição a penalidades.</p>

<h2 id="medidas">Medidas técnicas e administrativas na prática</h2>
<div class="tbl"><table>
<tr><th>Administrativas</th><th>Técnicas</th></tr>
<tr><td>Mapeamento dos dados pessoais e das bases legais</td><td>Controle de acesso e MFA</td></tr>
<tr><td>Política de segurança e de privacidade</td><td>Criptografia em repouso e em trânsito</td></tr>
<tr><td>Encarregado (DPO) nomeado</td><td>EDR e monitoramento 24×7</td></tr>
<tr><td>Treinamento e conscientização</td><td>Gestão de vulnerabilidades e patches</td></tr>
<tr><td>Plano de resposta a incidentes</td><td>Backups protegidos e testados</td></tr>
<tr><td>Contratos com operadores e fornecedores</td><td>Registro de logs e trilhas de auditoria</td></tr>
</table></div>

<h2 id="checklist">Checklist para começar</h2>
<ol>
<li>Mapeie onde estão os dados pessoais, quem acessa e por quê.</li>
<li>Nomeie o encarregado e defina um canal para os titulares.</li>
<li>Revise acessos e ative MFA nos sistemas que tratam dados pessoais.</li>
<li>Tenha um plano de resposta a incidentes com papéis e modelos de comunicação.</li>
<li>Monitore o ambiente para detectar incidentes rapidamente.</li>
<li>Treine as pessoas: boa parte dos incidentes começa com phishing.</li>
<li>Documente tudo: na LGPD, o que não está registrado é difícil de demonstrar.</li>
</ol>
<div class="call"><b>LGPD e ISO 27001 andam juntas</b>A ISO 27001 oferece uma estrutura reconhecida para gerir a segurança da informação e gera boa parte das evidências que a LGPD pede. Veja o nosso <a href="/blog/iso-27001-2022-passo-a-passo">passo a passo da ISO 27001</a>.</div>
<p><small>Este conteúdo é informativo e não substitui orientação jurídica.</small></p>
`},
{
  slug: 'o-que-e-soc-mdr',
  t: 'SOC 24/7 e MDR: o que são e quando terceirizar',
  card: 'SOC 24/7', cor: 'c-dk', tema: 'Detecção e resposta', min: 6,
  desc: 'O que é um SOC (centro de operações de segurança), o que é MDR, o que avaliar ao contratar e quando faz sentido terceirizar o monitoramento 24/7.',
  resumo: 'Como funciona um centro de operações de segurança, o que muda com o MDR e quando vale terceirizar.',
  sol: ['soc-24x7-mdr', 'endpoint-xdr-gerenciado'],
  body: `
<p>Firewalls, antivírus e sistemas na nuvem geram alertas o tempo todo. A pergunta é: quem está olhando para eles às três da manhã de um domingo? É para isso que existe o SOC, e é por isso que tantas empresas optam por um serviço de MDR em vez de montar uma estrutura própria.</p>

<h2 id="soc">O que é um SOC</h2>
<p>O SOC (Security Operations Center, ou centro de operações de segurança) reúne pessoas, processos e tecnologia para monitorar o ambiente, detectar ameaças e responder a incidentes de forma contínua. Os componentes mais comuns são:</p>
<ul>
<li><strong>SIEM:</strong> centraliza e correlaciona logs de várias fontes.</li>
<li><strong>EDR e XDR:</strong> detectam e respondem a ataques nos endpoints e em outras camadas.</li>
<li><strong>SOAR e automação:</strong> executam playbooks de resposta.</li>
<li><strong>Threat intelligence:</strong> informação sobre campanhas e indicadores de ataque.</li>
<li><strong>Analistas:</strong> as pessoas que investigam, decidem e agem.</li>
</ul>

<h2 id="mdr">E o que é MDR</h2>
<p>MDR (Managed Detection and Response) é o serviço gerenciado de detecção e resposta. Enquanto um monitoramento tradicional apenas avisa que algo aconteceu, o MDR investiga, contém a ameaça (isolando uma máquina ou bloqueando uma conta, por exemplo) e orienta a correção. Na prática, é um SOC terceirizado com capacidade de agir.</p>

<h2 id="interno">SOC interno ou terceirizado?</h2>
<div class="tbl"><table>
<tr><th></th><th>SOC interno</th><th>SOC terceirizado (MDR)</th></tr>
<tr><td>Equipe</td><td>Vários analistas para cobrir turnos 24×7, férias e rotatividade</td><td>Time do provedor, já formado</td></tr>
<tr><td>Tecnologia</td><td>Compra, integração e manutenção próprias</td><td>Incluída ou integrada ao que já existe</td></tr>
<tr><td>Tempo para operar</td><td>Meses</td><td>Semanas</td></tr>
<tr><td>Visão de ameaças</td><td>Restrita ao próprio ambiente</td><td>Aprendizado com vários clientes e setores</td></tr>
<tr><td>Controle</td><td>Total</td><td>Compartilhado, definido em contrato e playbooks</td></tr>
</table></div>
<p>Para a maioria das empresas de pequeno e médio porte, e para muitas grandes, terceirizar é o caminho mais rápido para ter cobertura real 24×7. Também existe o modelo híbrido, em que o time interno cuida do horário comercial e de decisões de negócio e o provedor garante a cobertura contínua.</p>

<h2 id="avaliar">O que avaliar ao contratar</h2>
<ul>
<li><strong>Cobertura de verdade 24×7</strong>, com analistas, não apenas alertas automáticos.</li>
<li><strong>Tempo de resposta</strong> definido para incidentes críticos.</li>
<li><strong>Capacidade de conter</strong> a ameaça, e não só notificar.</li>
<li><strong>Threat hunting</strong> proativo, além dos alertas.</li>
<li><strong>Integração</strong> com as ferramentas que você já tem.</li>
<li><strong>Relatórios</strong> claros para a diretoria e métricas de evolução.</li>
<li><strong>Apoio em compliance</strong>, como evidências para LGPD e ISO 27001.</li>
</ul>
<div class="call"><b>Como a Cronix trabalha</b>O SOC da Cronix opera 24 horas por dia, com tempo médio de resposta a incidentes críticos inferior a 15 minutos, threat hunting proativo e relatório executivo mensal. <a href="/solucoes/soc-24x7-mdr">Conheça o SOC 24/7 e MDR</a>.</div>
`},
{
  slug: 'phishing-e-golpe-do-falso-fornecedor',
  t: 'Phishing e golpe do falso fornecedor (BEC): como identificar e se proteger',
  card: 'Phishing e BEC', cor: 'c-or', tema: 'Fator humano', min: 6,
  desc: 'Como identificar phishing e a fraude do falso fornecedor (BEC), sinais de alerta, o que fazer se clicar e as medidas técnicas e de treinamento que funcionam.',
  resumo: 'Sinais de alerta, o que fazer se alguém clicar e as camadas de proteção que reduzem o risco.',
  sol: ['seguranca-de-email-e-conscientizacao', 'identidade-e-antifraude'],
  body: `
<p>O phishing continua sendo uma das formas mais comuns de começar um ataque: um e-mail, SMS ou mensagem que leva a pessoa a clicar, digitar a senha ou abrir um arquivo. Com a IA generativa, as mensagens ficaram mais convincentes, sem erros de português e personalizadas. E uma variação silenciosa causa prejuízos enormes: a fraude do falso fornecedor, ou BEC.</p>

<h2 id="tipos">Os tipos mais comuns</h2>
<ul>
<li><strong>Phishing em massa:</strong> falsos avisos de banco, entrega, cobrança ou compartilhamento de arquivo.</li>
<li><strong>Spear phishing:</strong> mensagem direcionada a uma pessoa, com dados reais da empresa.</li>
<li><strong>BEC (Business Email Compromise):</strong> o criminoso se passa por executivo ou fornecedor e pede uma transferência urgente ou a troca de dados bancários.</li>
<li><strong>Smishing e vishing:</strong> o mesmo golpe por SMS, WhatsApp ou ligação, às vezes com voz clonada.</li>
<li><strong>Roubo de MFA:</strong> páginas falsas que capturam senha e código, ou excesso de notificações até a vítima aprovar.</li>
</ul>

<h2 id="bec">Por que o BEC é tão perigoso</h2>
<p>No BEC muitas vezes não há link nem anexo malicioso, só texto. O e-mail pode vir de uma conta real de fornecedor que foi invadida, dentro de uma conversa verdadeira. O pedido costuma ser simples: “mudamos de banco, pague a próxima fatura nesta conta”. Filtros tradicionais têm dificuldade de pegar, e o dinheiro some rápido.</p>

<h2 id="sinais">Sinais de alerta</h2>
<ol>
<li>Urgência ou sigilo fora do comum (“preciso disso hoje, não comente com ninguém”).</li>
<li>Pedido de troca de dados bancários, de pagamento fora do fluxo ou de compra de cartões-presente.</li>
<li>Remetente com domínio parecido, mas diferente (letras trocadas, domínio extra).</li>
<li>Link que, ao passar o mouse, aponta para um endereço estranho.</li>
<li>Pedido de senha, código de MFA ou aprovação de acesso que você não iniciou.</li>
<li>Anexos inesperados, especialmente compactados ou que pedem para habilitar macros.</li>
</ol>

<h2 id="clicou">Cliquei. E agora?</h2>
<ul>
<li>Não tenha vergonha: avise imediatamente a TI ou a segurança. Minutos fazem diferença.</li>
<li>Se digitou a senha, troque-a e encerre as sessões ativas.</li>
<li>Se abriu um anexo, desconecte o computador da rede e aguarde orientação.</li>
<li>Se fez um pagamento, acione o banco na hora para tentar o bloqueio.</li>
</ul>

<h2 id="proteger">Como a empresa se protege</h2>
<p><strong>Tecnologia:</strong> proteção avançada de e-mail com análise de links e anexos, detecção de impersonação, autenticação de domínio (SPF, DKIM e DMARC), MFA resistente a phishing e remoção de mensagens maliciosas já entregues.</p>
<p><strong>Processo:</strong> qualquer troca de dados bancários deve ser confirmada por telefone, num número já cadastrado e não no que veio no e-mail. Pagamentos acima de um valor exigem dupla aprovação.</p>
<p><strong>Pessoas:</strong> simulações de phishing realistas e treinamentos curtos e frequentes funcionam melhor que uma palestra anual. O objetivo é criar o hábito de desconfiar e de reportar.</p>
<div class="call"><b>Resultado que se mede</b>Com campanhas simuladas e treinamento contínuo, é possível acompanhar a taxa de clique cair mês a mês. <a href="/solucoes/seguranca-de-email-e-conscientizacao">Veja como a Cronix protege o e-mail e treina as pessoas</a>.</div>
`},
{
  slug: 'iso-27001-2022-passo-a-passo',
  t: 'ISO 27001:2022: o passo a passo até a certificação',
  card: 'ISO 27001', cor: 'c-pu', tema: 'Compliance', min: 7,
  desc: 'Passo a passo da ISO/IEC 27001:2022: escopo, análise de riscos, Declaração de Aplicabilidade, os 93 controles do Anexo A e as auditorias de certificação.',
  resumo: 'Do escopo à auditoria: como implantar o SGSI, o que mudou na versão 2022 e quanto da LGPD ela cobre.',
  sol: ['grc-lgpd-iso-27001', 'pentest'],
  body: `
<p>A ISO/IEC 27001 é a norma internacional mais reconhecida para gestão da segurança da informação. Ela não diz qual ferramenta comprar: define como construir um Sistema de Gestão de Segurança da Informação (SGSI) que identifica riscos, aplica controles proporcionais e melhora continuamente. A certificação virou exigência comum em contratos com grandes empresas, órgãos públicos e clientes internacionais.</p>

<h2 id="2022">O que mudou na versão 2022</h2>
<p>A revisão de 2022 reorganizou o Anexo A. Os antigos 114 controles em 14 domínios viraram <strong>93 controles em quatro temas</strong>: organizacionais (37), pessoas (8), físicos (14) e tecnológicos (34). Entraram controles novos, como inteligência de ameaças, segurança para uso de serviços em nuvem, prontidão de TIC para continuidade de negócios, monitoramento de atividades, filtragem web, codificação segura, prevenção de vazamento de dados, mascaramento e exclusão de informações. O período de transição da versão 2013 terminou em outubro de 2025, então certificações válidas hoje seguem a versão 2022.</p>

<h2 id="passos">Passo a passo</h2>
<h3>1. Apoio da direção e escopo</h3>
<p>Defina quais áreas, processos, locais e sistemas fazem parte do SGSI. Um escopo bem escolhido torna o projeto viável sem perder valor comercial. A direção precisa aprovar a política de segurança e os recursos.</p>
<h3>2. Contexto e partes interessadas</h3>
<p>Liste requisitos legais (como a LGPD), contratuais e expectativas de clientes, reguladores e parceiros.</p>
<h3>3. Análise e tratamento de riscos</h3>
<p>Identifique ativos, ameaças e vulnerabilidades, avalie probabilidade e impacto e decida como tratar cada risco: mitigar, transferir, evitar ou aceitar. É o coração da norma.</p>
<h3>4. Declaração de Aplicabilidade (SoA)</h3>
<p>Documento que lista os 93 controles do Anexo A, indica quais se aplicam, por quê, e o status de implantação.</p>
<h3>5. Implantação dos controles</h3>
<p>Políticas, procedimentos e controles técnicos: gestão de acessos, backups, monitoramento, gestão de vulnerabilidades, resposta a incidentes, treinamento, gestão de fornecedores e outros.</p>
<h3>6. Operação, medição e auditoria interna</h3>
<p>O SGSI precisa rodar e gerar registros. Indicadores, auditoria interna e análise crítica pela direção mostram que o sistema funciona.</p>
<h3>7. Auditoria de certificação</h3>
<p>Feita por um organismo certificador acreditado, em duas fases: a <strong>fase 1</strong> avalia a documentação e a prontidão; a <strong>fase 2</strong> verifica na prática se os controles operam. O certificado vale três anos, com auditorias de manutenção anuais.</p>

<h2 id="erros">Erros comuns</h2>
<ul>
<li>Copiar políticas genéricas que não refletem a operação real.</li>
<li>Escopo grande demais logo na primeira certificação.</li>
<li>Tratar a ISO como projeto de TI, sem envolver negócio, RH e jurídico.</li>
<li>Implantar controles e não gerar evidências de que funcionam.</li>
</ul>

<h2 id="lgpd">ISO 27001 e LGPD</h2>
<p>A ISO 27001 não garante conformidade com a LGPD, que também trata de bases legais, direitos dos titulares e governança de privacidade. Mas ela cobre grande parte do dever de segurança do artigo 46 e cria a disciplina de registro e melhoria contínua que a ANPD valoriza. Para privacidade, a ISO/IEC 27701 estende o SGSI.</p>
<div class="call"><b>Precisa de testes técnicos?</b>A norma pede gestão de vulnerabilidades técnicas e testes de segurança. Um <a href="/solucoes/pentest">pentest com reteste</a> gera evidência sólida para a auditoria.</div>
`},
{
  slug: 'zero-trust-e-sase',
  t: 'Zero Trust e SASE: como trocar a VPN por acesso seguro de verdade',
  card: 'Zero Trust', cor: 'c-dk', tema: 'Rede e acesso', min: 6,
  desc: 'O que é Zero Trust, como funcionam ZTNA, SSE e SASE e um roteiro prático para substituir a VPN tradicional por acesso seguro baseado em identidade.',
  resumo: 'Os princípios do Zero Trust, a diferença entre ZTNA, SSE e SASE e um roteiro para aposentar a VPN.',
  sol: ['sase-zero-trust', 'firewall-nova-geracao', 'identidade-e-antifraude'],
  body: `
<p>Durante anos, a segurança corporativa foi pensada como um castelo: muralha forte por fora, confiança por dentro. Quem passava pela VPN estava “dentro” e podia enxergar boa parte da rede. Com trabalho remoto, aplicações em nuvem e ataques que começam com uma senha roubada, esse modelo ficou para trás. O Zero Trust parte de outra premissa: <strong>nunca confiar, sempre verificar</strong>.</p>

<h2 id="principios">Os princípios do Zero Trust</h2>
<ul>
<li><strong>Verificação explícita:</strong> cada acesso é avaliado pela identidade, pelo estado do dispositivo, pela localização e pelo comportamento.</li>
<li><strong>Menor privilégio:</strong> o usuário alcança só a aplicação de que precisa, não a rede inteira.</li>
<li><strong>Assumir a violação:</strong> projetar o ambiente como se o atacante já estivesse dentro, com segmentação e monitoramento contínuo.</li>
</ul>
<p>O NIST descreve esse modelo na publicação SP 800-207, referência comum para arquiteturas Zero Trust.</p>

<h2 id="vpn">O problema da VPN tradicional</h2>
<p>Concentradores de VPN ficam expostos na internet e estão entre os alvos favoritos de grupos de ransomware, que exploram vulnerabilidades ou usam credenciais vazadas. Depois do login, o usuário costuma ganhar acesso amplo à rede, o que facilita a movimentação lateral. Além disso, todo o tráfego passa por um ponto central, com impacto em desempenho.</p>

<h2 id="siglas">ZTNA, SSE e SASE sem confusão</h2>
<div class="tbl"><table>
<tr><th>Sigla</th><th>O que é</th></tr>
<tr><td>ZTNA</td><td>Zero Trust Network Access: acesso a aplicações internas por usuário e por aplicação, sem expor a rede. É o substituto direto da VPN.</td></tr>
<tr><td>SWG</td><td>Secure Web Gateway: filtra e inspeciona a navegação.</td></tr>
<tr><td>CASB</td><td>Visibilidade e controle do uso de aplicações SaaS.</td></tr>
<tr><td>SSE</td><td>Security Service Edge: ZTNA, SWG, CASB e DLP entregues pela nuvem.</td></tr>
<tr><td>SASE</td><td>Secure Access Service Edge: SSE mais a parte de rede (como SD-WAN) para conectar filiais.</td></tr>
</table></div>

<h2 id="roteiro">Roteiro para sair da VPN</h2>
<ol>
<li><strong>Fortaleça a identidade:</strong> MFA para todos e, de preferência, resistente a phishing.</li>
<li><strong>Mapeie aplicações e usuários:</strong> quem acessa o quê, de onde e com qual dispositivo.</li>
<li><strong>Comece por um piloto:</strong> um grupo de usuários e as aplicações mais usadas.</li>
<li><strong>Defina políticas por aplicação</strong> e pelo estado do dispositivo.</li>
<li><strong>Expanda gradualmente</strong> e desligue a VPN quando todo o acesso estiver coberto.</li>
<li><strong>Monitore:</strong> os logs de acesso alimentam o SOC para detectar abusos.</li>
</ol>

<h2 id="ia">Bônus: controle da IA generativa</h2>
<p>As plataformas de SSE também permitem decidir quais ferramentas de IA podem ser usadas e impedir o envio de dados sensíveis a elas. Veja mais em <a href="/blog/shadow-ai-riscos-da-ia-nao-autorizada">shadow AI: os riscos da IA não autorizada</a>.</p>
<div class="call"><b>Zero Trust é jornada, não produto</b>Começar pela identidade e pelas aplicações mais críticas já reduz muito o risco. <a href="/solucoes/sase-zero-trust">Veja como a Cronix implanta SASE e Zero Trust</a>.</div>
`},
{
  slug: 'shadow-ai-riscos-da-ia-nao-autorizada',
  t: 'Shadow AI: os riscos da IA não autorizada na sua empresa',
  card: 'Shadow AI', cor: 'c-li', tema: 'Segurança de IA', min: 6,
  desc: 'O que é shadow AI, os riscos de vazamento de dados, prompt injection e agentes com acesso demais, e como criar uma política de uso de IA generativa segura.',
  resumo: 'Por que a IA não autorizada é um risco, os novos tipos de ataque e como liberar a IA com segurança.',
  sol: ['seguranca-de-ia', 'sase-zero-trust'],
  body: `
<p>Seus colaboradores já usam inteligência artificial, com ou sem autorização. Resumem contratos, revisam código, escrevem propostas e analisam planilhas em ferramentas de IA generativa. O ganho de produtividade é real. O problema é quando isso acontece fora do radar da empresa: é o chamado <strong>shadow AI</strong>.</p>

<h2 id="riscos">Os principais riscos</h2>
<h3>Vazamento de dados</h3>
<p>Ao colar um contrato, uma base de clientes ou um trecho de código-fonte numa ferramenta externa, a informação sai do controle da empresa. Dependendo do serviço e do plano, os dados podem ser armazenados ou usados para treinar modelos. Se forem dados pessoais, há também implicações na LGPD.</p>
<h3>Agentes com acesso demais</h3>
<p>Agentes de IA conectados a e-mail, arquivos, CRM e outros sistemas agem em nome do usuário. Com permissões amplas e pouca supervisão, um erro ou uma manipulação pode enviar dados para fora ou executar ações indevidas.</p>
<h3>Prompt injection</h3>
<p>Instruções escondidas em um e-mail, documento ou página web podem levar o modelo a ignorar as regras e fazer algo que o usuário não pediu, como revelar informações ou acionar uma ferramenta. É um dos riscos centrais do OWASP Top 10 para aplicações com LLM.</p>
<h3>Extensões e integrações</h3>
<p>Extensões de navegador, plugins e conectores de IA (incluindo servidores MCP) podem ter acesso amplo e origem pouco confiável.</p>

<h2 id="bloquear">Por que simplesmente bloquear não resolve</h2>
<p>Proibir toda ferramenta de IA costuma empurrar o uso para celulares e computadores pessoais, onde a empresa não tem nenhuma visibilidade. Além disso, a empresa perde a vantagem competitiva. O caminho mais seguro é <strong>liberar com governança</strong>.</p>

<h2 id="politica">Como criar uma política de IA que funciona</h2>
<ol>
<li><strong>Descubra o que já se usa:</strong> inventário de ferramentas, agentes e extensões.</li>
<li><strong>Classifique por risco</strong> e aprove ferramentas corporativas com contrato e configuração adequados.</li>
<li><strong>Defina regras de dados:</strong> o que nunca pode ir para a IA (dados pessoais sensíveis, segredos, código crítico) e o que pode.</li>
<li><strong>Aplique controles técnicos:</strong> bloqueio de ferramentas não aprovadas e inspeção ou mascaramento de dados sensíveis.</li>
<li><strong>Limite permissões de agentes</strong> ao mínimo necessário, com registro das ações.</li>
<li><strong>Teste as aplicações próprias</strong> com AI red teaming antes de colocá-las em produção.</li>
<li><strong>Treine as pessoas</strong> e revise a política periodicamente.</li>
</ol>
<p>Normas como a ISO/IEC 42001, de sistemas de gestão de IA, ajudam a estruturar a governança.</p>
<div class="call"><b>IA com segurança, não IA proibida</b>A Cronix descobre a IA em uso, aplica as políticas nas plataformas de segurança e testa os seus agentes. <a href="/solucoes/seguranca-de-ia">Conheça a solução de segurança de IA</a>.</div>
`},
];

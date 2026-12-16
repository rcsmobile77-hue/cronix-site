// Seções exclusivas da página do Paladins (destaque). Conteúdo tirado do material oficial do Paladins.
export const PAL_SLUG = 'paladins-seguranca-de-codigo';

// Ciclo de correção em volta do emblema. Também usado na home (copiado no index.html).
export const ciclo = (img = '/vend/paladins.svg') => `<div class="ciclo" aria-label="Ciclo do Paladins: verificar, corrigir, validar, pull request e merge">
<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40"/></svg>
<div class="orb" aria-hidden="true"><i></i></div>
<img class="emb" src="${img}" alt="">
<div class="nd" style="--x:50%;--y:10%"><b>Verificar</b><span>scanners</span></div>
<div class="nd" style="--x:88%;--y:37.6%"><b>Corrigir</b><span>receitas e IA</span></div>
<div class="nd" style="--x:73.5%;--y:82.4%"><b>Validar</b><span>nova varredura</span></div>
<div class="nd" style="--x:26.5%;--y:82.4%"><b>Pull request</b><span>para revisão</span></div>
<div class="nd hu" style="--x:12%;--y:37.6%"><b>Merge</b><span>você decide</span></div>
</div>`;

export const mini = `<div class="mini"><div><b>3</b><span>Provedores Git</span></div><div><b>0–100</b><span>Nota de risco por repositório</span></div><div><b>1</b><span>Pull request por repositório</span></div></div>`;

export const resumo = `<section><div class="w">
<div class="rv"><span class="tag">Resumo executivo</span><h2 style="margin-top:16px">De uma lista de alertas para correções prontas para revisar</h2>
<p class="lead">Ferramentas de varredura costumam terminar em uma lista de problemas, e alguém ainda precisa corrigir cada um. O Paladins transforma essa lista em mudanças prontas para revisar.</p></div>
<div class="feat rv">
<div><b>Para quem</b><p>Desenvolvedores e equipes que mantêm repositórios no GitHub, GitLab ou Bitbucket e querem mantê-los seguros sem varrer e corrigir tudo à mão.</p></div>
<div><b>O que entrega</b><p>Um pull request por repositório, sempre atualizado, com as correções verificadas e o que ficou pendente.</p></div>
<div><b>Onde roda</b><p>Na sua própria infraestrutura. O provedor de IA, quando usado, é você quem escolhe.</p></div>
<div><b>O que muda</b><p>A equipe deixa de administrar uma lista de alertas e passa a revisar correções prontas.</p></div>
<div><b>Além do código</b><p>O Paladins testa a aplicação no ar. O pentest autorizado explora o sistema como um invasor faria e registra cada caminho em um grafo de ataque.</p></div>
<div><b>A decisão final é humana</b><p>O Paladins nunca faz merge, e a abertura de pull requests só começa quando um administrador a ativa.</p></div>
</div>
</div></section>`;

// Grafo de ataque ilustrativo (dados fictícios, como no material do Paladins).
const no = (st, t, hl = '') => `<span class="gn ${st}${hl ? ' hl' : ''}"><i></i>${t}</span>`;
const G = [
  [no('ok', 'Mapear a aplicação'), [no('ok', 'Páginas, formulários e APIs'), no('ok', 'Rotas reveladas pelo código')], [no('fa', 'API interna sem divulgação')]],
  [no('ok', 'Acesso entre contas', 1), [no('ok', 'API de faturas com duas contas', 1)], [no('fl', 'Conta B lê fatura da conta A', 1)], 1],
  [no('an', 'Injeção de SQL'), [no('ok', 'Parâmetros da busca'), no('ab', 'Filtros do relatório')], [no('fa', 'Busca consulta o banco')]],
  [no('ok', 'Cross-site scripting'), [no('ok', 'Campo de comentários')], [no('fl', 'Comentário executa script')]],
  [no('ok', 'Redirecionamento'), [no('ab', 'Retorno após o login')], []],
];
export const grafo = `<section class="dark" id="grafo"><div class="w">
<div class="rv"><span class="tag">Pentest com grafo de ataque</span><h2 style="margin-top:16px">Veja o raciocínio do ataque, não só o alerta</h2>
<p class="lead">O Paladins testa sua aplicação web como um invasor faria e mostra o raciocínio: o que tentou, por onde foi e o que encontrou.</p></div>
<div class="grafo rv">
<div class="gh"><span>Objetivos</span><span>Caminhos testados</span><span>Descobertas</span></div>
${G.map(([o, cs, ds, hl]) => `<div class="gr${hl ? ' hl' : ''}"><div>${o}</div><div>${cs.join('')}</div><div>${ds.join('')}</div></div>`).join('\n')}
<div class="gl">${no('ok', 'Concluído')}${no('an', 'Em andamento')}${no('ab', 'Em aberto')}${no('bl', 'Bloqueado')}${no('fa', 'Fato')}${no('fl', 'Falha')}</div>
<p class="gx">Exemplo ilustrativo, com dados fictícios.</p>
</div>
<div class="gcols rv">
<div class="gcard"><h3>Conta B lê fatura da conta A</h3><dl>
<div><dt>Severidade</dt><dd><span class="sev">Alta</span></dd></div><div><dt>Situação</dt><dd>Reproduzida</dd></div><div><dt>Objetivo</dt><dd>Acesso entre contas</dd></div><div><dt>Caminho</dt><dd>API de faturas</dd></div><div><dt>Próximo passo</dt><dd>Corrigir e retestar</dd></div>
</dl></div>
<div><h3>Como ler o grafo</h3><p class="lead" style="font-size:17px">Cada objetivo se abre em caminhos de teste, e cada caminho leva a um fato ou a uma falha. No exemplo, o trajeto em destaque vai do objetivo até a falha detalhada ao lado. Assim a equipe entende como um invasor chegaria lá, em vez de receber só um alerta.</p>
<p class="lead" style="font-size:17px;margin-top:12px">O grafo cresce ao vivo durante o teste, e o que foi aprendido em um caminho orienta os próximos.</p></div>
</div>
<div class="feat rv">
<div><b>Ampla cobertura</b><p>Injeções, cross-site scripting, falhas de autorização entre contas, SSRF, acesso indevido a arquivos e configurações inseguras.</p></div>
<div><b>Com ou sem login</b><p>Usa contas de teste para avaliar também as áreas restritas e o que um usuário consegue ver de outro.</p></div>
<div><b>Ligado ao código</b><p>Aproveita o que o repositório revela sobre a aplicação para decidir onde procurar.</p></div>
<div><b>Evidência, não suspeita</b><p>Falhas são reproduzidas e guardam a prova. O que não pôde ser confirmado aparece separado.</p></div>
<div><b>Sob controle</b><p>Só em alvos autorizados, com escopo fechado, limites de ritmo e tempo e parada imediata.</p></div>
<div><b>Pronto para prestar contas</b><p>Relatório para impressão, registro completo do teste e reteste depois da correção.</p></div>
</div>
</div></section>`;

export const tecnico = `<section class="alt"><div class="w">
<div class="rv"><span class="tag">Detalhes técnicos</span><h2 style="margin-top:16px">Na sua infraestrutura, com execução isolada</h2></div>
<div class="tec rv">
<div class="tr"><b>Conexões</b><div><small>Provedor Git</small>GitHub, GitLab, Bitbucket</div><div><small>Provedor de IA</small>Opcional, com a sua chave</div><div><small>Aplicação alvo</small>Somente no pentest autorizado</div></div>
<div class="tr"><b>Plataforma</b><div><small>Interface web</small>Português, inglês e espanhol</div><div><small>Processamento</small>Escala conforme o volume</div><div><small>Banco de dados</small>PostgreSQL</div></div>
<div class="tr"><b>Execução isolada</b><div><small>Verificação</small>Sem acesso à rede</div><div><small>Correção</small>Rede restrita</div><div><small>Pentest</small>Alcança só o escopo autorizado</div></div>
</div>
<div class="tec2 rv">
<div><h3>Segurança da plataforma</h3><ul class="chk">
<li><span><b>Isolamento.</b> Todo código analisado roda em ambientes descartáveis e sem privilégios.</span></li>
<li><span><b>Segredos protegidos.</b> Credenciais cifradas no banco e fora dos ambientes de execução.</span></li>
<li><span><b>Acesso forte.</b> Segundo fator obrigatório, com passkey ou aplicativo autenticador.</span></li>
<li><span><b>Sem cópias.</b> O código é baixado para cada tarefa e apagado ao final.</span></li>
</ul></div>
<div><h3>Implantação e integrações</h3><dl class="kv">
<div><dt>Ambiente</dt><dd>Docker Compose em um servidor ou Kubernetes em cluster, na nuvem ou local.</dd></div>
<div><dt>IA</dt><dd>OpenAI, Anthropic, DeepSeek, OpenRouter ou modelo próprio compatível. É opcional.</dd></div>
<div><dt>Linguagens</dt><dd>Correção automática para JavaScript, Python, Go, PHP e Rust, entre outras.</dd></div>
</dl></div>
</div>
</div></section>`;

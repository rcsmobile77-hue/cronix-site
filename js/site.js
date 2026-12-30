/* Páginas internas: menu mobile, animação de entrada e formulário Fale Conosco */
(() => {
  const nav = document.querySelector('nav');
  const tg = document.querySelector('.mtog');
  if (tg) tg.addEventListener('click', () => { const o = nav.classList.toggle('open'); tg.setAttribute('aria-expanded', o); });
  document.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  const fm = document.getElementById('f');
  if (!fm) return;
  // Só empresa precisa informar o nome da empresa; os outros perfis não veem cargo nem nº de colaboradores.
  const pf = document.getElementById('fq'), emp = document.getElementById('fc');
  const perfil = () => {
    const e = pf.value === 'Empresa';
    emp.required = e;
    document.getElementById('fcl').textContent = e ? 'Empresa*' : 'Empresa ou escritório (opcional)';
    document.getElementById('femp').hidden = !e;
  };
  pf.addEventListener('change', perfil);
  perfil();
  const q = new URLSearchParams(location.search);
  const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].filter((k) => q.get(k)).map((k) => `${k}=${q.get(k)}`).join('&');
  fm.addEventListener('submit', (e) => {
    e.preventDefault();
    const er = document.getElementById('err'), ok = document.getElementById('ok');
    const bad = [...fm.querySelectorAll('[required]')].find((x) => (x.type === 'checkbox' ? !x.checked : !x.value.trim() || !x.checkValidity()));
    if (bad) { er.textContent = bad.type === 'checkbox' ? 'Para enviarmos o contato, marque a autorização da LGPD.' : 'Preencha os campos obrigatórios (*) com dados válidos.'; bad.focus(); return; }
    er.textContent = '';
    const b = fm.querySelector('button'); b.disabled = true;
    const g = (i) => document.getElementById(i).value.trim();
    const d = { nome: g('fn'), email: g('fe'), telefone: g('ft'), empresa: g('fc'), cargo: pf.value === 'Empresa' ? g('fr') : '', colaboradores: pf.value === 'Empresa' ? g('fs') : '', interesse: g('fi'), preferencia: g('fp'), perfil: g('fq'), necessidade: g('fg'), urgencia: g('fu'), mensagem: g('fm'), origem: location.pathname + (utm ? ' (' + utm + ')' : ''), website: document.getElementById('fw').value, lgpd: true };
    fetch('/api/contato', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then((r) => {
        if (!r.ok) throw 0;
        if (window.va) window.va('event', { name: 'Lead', interesse: d.interesse || d.necessidade || '-', pagina: location.pathname });
        ok.textContent = `Obrigado, ${d.nome.split(' ')[0]}! ${d.urgencia.includes('agora') ? 'Seu pedido foi registrado como urgente.' : 'Seu contato foi registrado e o time comercial da Cronix vai falar com você em até 24h úteis.'}`;
        ok.style.display = 'block';
      })
      .catch(() => { er.textContent = 'Não conseguimos enviar agora. Tente novamente em instantes.'; b.disabled = false; });
  });
})();

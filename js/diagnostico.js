/* Diagnóstico de exposição: consulta /api/diagnostico, mostra a vitrine e libera o relatório completo com o formulário. */
(() => {
  const $ = (id) => document.getElementById(id);
  const fm = $('dgf'), inp = $('dgd'), err = $('dgerr'), sec = $('resultado');
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ROT = { critico: 'Crítico', atencao: 'Atenção', ok: 'OK', info: 'Info' };
  const COR = { A: '#1E9E5A', B: '#5DAA2E', C: '#D99A00', D: '#E06A00', F: '#D7263D' };
  const TIT = {
    A: ['Excelente: o básico está muito bem feito.', 'A sua exposição externa está sob controle. O próximo passo é testar o que existe por trás dela.'],
    B: ['Boa base, com alguns ajustes a fazer.', 'Poucos itens separam a sua empresa da nota máxima. Veja quais são e como corrigir.'],
    C: ['Exposição moderada: há brechas que golpistas exploram.', 'Alguns itens deixam a porta aberta para golpes por e-mail ou ataques ao site.'],
    D: ['Exposição alta: a sua empresa é um alvo fácil.', 'Há falhas que um atacante encontra em minutos. Comece pelos itens mais graves.'],
    F: ['Exposição crítica: corrija estes pontos o quanto antes.', 'A sua empresa está vulnerável a falsificação de e-mail e a ataques que não exigem nenhuma habilidade.'],
  };
  const ORD = { critico: 0, atencao: 1, ok: 2, info: 3 };
  const CATS = ['E-mail', 'Site', 'DNS', 'Vazamentos'];
  let atual = null; // vitrine atual
  const q = new URLSearchParams(location.search);
  const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].filter((k) => q.get(k)).map((k) => `${k}=${q.get(k)}`).join('&');

  const post = (body) => fetch('/api/diagnostico', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .then(async (r) => { const j = await r.json().catch(() => ({})); if (!r.ok || !j.ok) throw new Error(j.erro || (r.status === 429 ? 'Muitas análises seguidas. Aguarde um minuto e tente de novo.' : 'Não conseguimos concluir a análise agora. Tente de novo em instantes.')); return j; });

  function itens(r, completo) {
    $('dgitens').innerHTML = CATS.map((c) => {
      const l = r.itens.filter((i) => i.cat === c && (completo || i.status !== 'info' || i.id === 'mx')).sort((a, b) => ORD[a.status] - ORD[b.status]);
      if (!l.length) return '';
      return `<h3>${c === 'Site' ? 'Site e certificado' : c === 'E-mail' ? 'E-mail e proteção contra golpes' : c}</h3>` + l.map((i) => `<div class="dgi s-${i.status}"><header><strong>${esc(i.titulo)}</strong><em>${ROT[i.status]}</em></header>${completo
        ? `<p>${esc(i.detalhe)}</p>${i.recomendacao ? `<p class="fix"><b>Como corrigir:</b> ${esc(i.recomendacao)}</p>` : ''}${i.evidencia ? `<p class="ev">${esc(i.evidencia)}</p>` : ''}`
        : (i.status === 'critico' || i.status === 'atencao' ? '<span class="lk2" aria-hidden="true"></span><span class="lk2" aria-hidden="true"></span>' : '')}</div>`).join('');
    }).join('');
  }

  function mostrar(r) {
    atual = r;
    sec.hidden = false;
    $('dgnota').style.setProperty('--c', COR[r.letra]);
    $('dgletra').textContent = r.letra;
    $('dgpts').textContent = `${r.nota}/100`;
    $('dgdom').textContent = r.dominio;
    $('dgh').textContent = TIT[r.letra][0];
    $('dgp').textContent = TIT[r.letra][1] + ' Libere o relatório completo para ver o detalhe e a correção de cada item.';
    $('dgc1').textContent = r.contagem.critico; $('dgc2').textContent = r.contagem.atencao; $('dgc3').textContent = r.contagem.ok;
    $('dgl').hidden = false; $('dgok').hidden = true;
    itens(r, false);
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function analisar(dom) {
    err.textContent = '';
    if (!dom.trim()) { err.textContent = 'Digite o domínio da sua empresa, por exemplo suaempresa.com.br.'; inp.focus(); return; }
    fm.classList.add('busy');
    const b = fm.querySelector('button'); const t = b.textContent; b.textContent = 'Analisando...';
    post({ dominio: dom, website: '' })
      .then((r) => { mostrar(r); if (window.va) window.va('event', { name: 'Diagnostico', letra: r.letra }); })
      .catch((e) => { err.textContent = e.message; })
      .finally(() => { fm.classList.remove('busy'); b.textContent = t; });
  }

  fm.addEventListener('submit', (e) => { e.preventDefault(); analisar(inp.value); });
  if (q.get('d')) { inp.value = q.get('d'); analisar(inp.value); }

  const lf = $('dgl');
  lf.addEventListener('submit', (e) => {
    e.preventDefault();
    const er = $('lerr');
    const bad = [...lf.querySelectorAll('[required]')].find((x) => (x.type === 'checkbox' ? !x.checked : !x.value.trim() || !x.checkValidity()));
    if (bad) { er.textContent = bad.type === 'checkbox' ? 'Para liberar o relatório, marque a autorização da LGPD.' : 'Preencha os campos obrigatórios (*) com dados válidos.'; bad.focus(); return; }
    er.textContent = '';
    const b = lf.querySelector('button'); b.disabled = true; b.textContent = 'Gerando o relatório...';
    const g = (i) => $(i).value.trim();
    const d = { dominio: atual.dominio, nome: g('ln'), email: g('le'), telefone: g('lt'), empresa: g('lc'), cargo: g('lr'), lgpd: true, website: $('lw').value, origem: location.pathname + (utm ? ' (' + utm + ')' : '') };
    post(d)
      .then((r) => {
        if (window.va) window.va('event', { name: 'Lead', interesse: 'Diagnóstico de exposição', pagina: location.pathname });
        if (r.letra) { atual = r; itens(r, true); $('dgletra').textContent = r.letra; $('dgpts').textContent = `${r.nota}/100`; $('dgnota').style.setProperty('--c', COR[r.letra]); $('dgp').textContent = TIT[r.letra][1]; }
        if (r.pdf) {
          const bin = atob(r.pdf), u8 = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
          const a = $('dgpdf'); a.href = URL.createObjectURL(new Blob([u8], { type: 'application/pdf' })); a.download = `diagnostico-${atual.dominio}.pdf`;
        } else $('dgpdf').hidden = true;
        lf.hidden = true; $('dgok').hidden = false;
        const fi = document.getElementById('fi'); if (fi) fi.value = 'Pentest e Red Team';
        ['fn', 'fe', 'ft', 'fc', 'fr'].forEach((id, i) => { const el = document.getElementById(id); if (el && !el.value) el.value = [d.nome, d.email, d.telefone, d.empresa, d.cargo][i]; });
      })
      .catch((e2) => { er.textContent = e2.message; b.disabled = false; b.textContent = 'Liberar relatório completo'; });
  });
})();

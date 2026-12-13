// Relatório em PDF do diagnóstico, com a marca Cronix (Avenir LT Std, roxo #19002C / laranja #FF731E).
import PDFDocument from 'pdfkit';
import { readFileSync } from 'node:fs';

const A = (f) => readFileSync(new URL(`../_assets/${f}`, import.meta.url));
const FONTES = { book: A('avenir-book.otf'), heavy: A('avenir-heavy.otf'), black: A('avenir-black.otf') };
const LOGO = A('logo-h-dark.png');

const C = { dark: '#19002C', roxo: '#6400AF', lilas: '#C199DF', laranja: '#FF731E', texto: '#1E1428', mut: '#5E5470', linha: '#E6E0EE', fundo: '#F7F4FA' };
const ST = { critico: ['Crítico', '#D7263D'], atencao: ['Atenção', '#E08A00'], ok: ['OK', '#1E9E5A'], info: ['Info', '#6B7280'] };
const COR_LETRA = { A: '#1E9E5A', B: '#5DAA2E', C: '#E0A800', D: '#E06A00', F: '#D7263D' };
const CATS = [['E-mail', 'Proteção do e-mail contra falsificação (phishing com o seu nome)'], ['Site', 'Site e certificado'], ['DNS', 'DNS'], ['Vazamentos', 'Vazamentos públicos']];

export function gerarPdf(r, { empresa = '', nome = '' } = {}) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margins: { top: 60, bottom: 70, left: 50, right: 50 }, bufferPages: true, info: { Title: `Diagnóstico de exposição: ${r.dominio}`, Author: 'Cronix Security', Subject: 'Diagnóstico de exposição externa' } });
    const partes = [];
    doc.on('data', (b) => partes.push(b));
    doc.on('end', () => resolve(Buffer.concat(partes)));
    doc.on('error', reject);
    for (const [k, v] of Object.entries(FONTES)) doc.registerFont(k, v);
    const W = doc.page.width, L = 50, LW = W - 100;
    const data = new Date(r.data).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo' });

    // capa / cabeçalho
    doc.rect(0, 0, W, 210).fill(C.dark);
    doc.circle(W - 40, 30, 120).fillOpacity(0.35).fill(C.roxo).fillOpacity(1);
    doc.image(LOGO, L, 38, { width: 170 });
    doc.font('heavy').fontSize(10).fillColor(C.laranja).text('DIAGNÓSTICO DE EXPOSIÇÃO EXTERNA', L, 98, { characterSpacing: 1 });
    doc.font('black').fontSize(26).fillColor('#FFFFFF').text(r.dominio, L, 116, { width: LW - 140 });
    doc.font('book').fontSize(10.5).fillColor(C.lilas).text([empresa, nome && `preparado para ${nome}`, data].filter(Boolean).join('  ·  '), L, 156, { width: LW - 140 });

    // nota
    const cx = W - 50 - 55, cy = 115;
    doc.circle(cx, cy, 52).fill('#FFFFFF');
    doc.circle(cx, cy, 46).fill(COR_LETRA[r.letra]);
    doc.font('black').fontSize(46).fillColor('#FFFFFF').text(r.letra, cx - 46, cy - 30, { width: 92, align: 'center' });
    doc.font('heavy').fontSize(10).fillColor('#FFFFFF').text(`${r.nota}/100`, cx - 46, cy + 58, { width: 92, align: 'center' });

    // resumo
    let y = 236;
    const caixas = [['critico', r.contagem.critico, 'itens críticos'], ['atencao', r.contagem.atencao, 'pontos de atenção'], ['ok', r.contagem.ok, 'itens em ordem']];
    const bw = (LW - 20) / 3;
    caixas.forEach(([s, n, t], i) => {
      const x = L + i * (bw + 10);
      doc.roundedRect(x, y, bw, 62, 10).fill(C.fundo);
      doc.rect(x, y + 12, 4, 38).fill(ST[s][1]);
      doc.font('black').fontSize(24).fillColor(ST[s][1]).text(String(n), x + 18, y + 10);
      doc.font('book').fontSize(10).fillColor(C.mut).text(t, x + 18, y + 40);
    });
    y += 84;
    doc.font('black').fontSize(15).fillColor(C.texto).text('O que este relatório mostra', L, y);
    doc.font('book').fontSize(10.5).fillColor(C.mut).text('Verificamos o que qualquer pessoa na internet consegue ver sobre o seu domínio: a proteção do e-mail contra falsificação (SPF, DMARC, DKIM e MTA-STS), o certificado e os cabeçalhos de segurança do site, a configuração de DNS e a presença em vazamentos públicos. São só checagens passivas, as mesmas que um atacante faz antes de escolher o alvo. Não fizemos varredura de portas nem testes invasivos.', L, y + 22, { width: LW, lineGap: 2 });
    y = doc.y + 18;

    const garantir = (h) => { if (y + h > doc.page.height - 80) { doc.addPage(); y = 60; } };
    const altura = (it) => {
      const tw = LW - 74;
      doc.font('heavy').fontSize(11);
      let h = doc.heightOfString(it.titulo, { width: tw });
      doc.font('book').fontSize(9.8);
      h += doc.heightOfString(it.detalhe, { width: tw, lineGap: 1.5 }) + 4;
      if (it.recomendacao) h += doc.heightOfString('Como corrigir: ' + it.recomendacao, { width: tw, lineGap: 1.5 }) + 4;
      return h;
    };
    const ordem = { critico: 0, atencao: 1, ok: 2, info: 3 };
    for (const [cat, rotulo] of CATS) {
      const lista = r.itens.filter((i) => i.cat === cat).sort((a, b) => ordem[a.status] - ordem[b.status]);
      if (!lista.length) continue;
      garantir(40 + altura(lista[0]));
      doc.font('black').fontSize(14).fillColor(C.roxo).text(rotulo, L, y);
      y = doc.y + 4;
      doc.moveTo(L, y).lineTo(L + LW, y).lineWidth(1).strokeColor(C.linha).stroke();
      y += 10;
      for (const it of lista) {
        const tx = L + 74, tw = LW - 74;
        garantir(altura(it) + 14);
        const [rot, cor] = ST[it.status];
        doc.roundedRect(L, y + 1, 62, 17, 8.5).fill(cor);
        doc.font('heavy').fontSize(8.5).fillColor('#FFFFFF').text(rot.toUpperCase(), L, y + 5.5, { width: 62, align: 'center', characterSpacing: 0.5 });
        doc.font('heavy').fontSize(11).fillColor(C.texto).text(it.titulo, tx, y, { width: tw });
        doc.font('book').fontSize(9.8).fillColor(C.mut).text(it.detalhe, tx, doc.y + 3, { width: tw, lineGap: 1.5 });
        if (it.recomendacao) doc.font('heavy').fillColor(C.laranja).text('Como corrigir: ', tx, doc.y + 4, { width: tw, continued: true, lineGap: 1.5 }).font('book').fillColor(C.texto).text(it.recomendacao);
        y = doc.y + 14;
      }
      y += 8;
    }

    // próximos passos
    garantir(170);
    doc.roundedRect(L, y, LW, 150, 14).fill(C.dark);
    doc.font('heavy').fontSize(10).fillColor(C.laranja).text('PRÓXIMOS PASSOS', L + 24, y + 22, { characterSpacing: 1 });
    doc.font('black').fontSize(17).fillColor('#FFFFFF').text('Este é o lado de fora. Um atacante não para aqui.', L + 24, y + 40, { width: LW - 48 });
    doc.font('book').fontSize(10.5).fillColor(C.lilas).text('Corrigir os itens acima fecha as portas mais óbvias. Para saber o que existe por trás delas, a Cronix faz pentest com especialistas certificados, monitora o seu ambiente 24 horas com SOC e MDR e ajuda a manter LGPD e ISO 27001 em dia. Fale com a gente para revisar este relatório sem custo.', L + 24, doc.y + 8, { width: LW - 48, lineGap: 2 });
    doc.font('heavy').fontSize(11).fillColor('#FFFFFF').text('cronixsecurity.com.br  ·  comercial@cronixsecurity.com.br', L + 24, doc.y + 10, { link: 'https://www.cronixsecurity.com.br/#contato' });

    // rodapé
    const n = doc.bufferedPageRange().count;
    for (let i = 0; i < n; i++) {
      doc.switchToPage(i);
      doc.page.margins.bottom = 0;
      const fy = doc.page.height - 44;
      doc.moveTo(L, fy - 8).lineTo(L + LW, fy - 8).lineWidth(0.5).strokeColor(C.linha).stroke();
      doc.font('book').fontSize(8).fillColor(C.mut).text(`Cronix Security · Diagnóstico gerado automaticamente em ${data} com checagens passivas e públicas. Retrato do momento da análise.`, L, fy, { width: LW - 60, lineBreak: false, height: 12 });
      doc.text(`${i + 1} de ${n}`, L + LW - 60, fy, { width: 60, align: 'right', lineBreak: false, height: 12 });
    }
    doc.end();
  });
}

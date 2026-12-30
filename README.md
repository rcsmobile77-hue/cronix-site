# cronixsecurity.com.br

Site estático (index.html + fonts/img/vend) hospedado na Vercel. Cada push na branch `main` publica automaticamente.

- `api/contato.js`: recebe o formulário Fale Conosco e envia o lead por e-mail (Resend). Também cria o lead no Pipedrive. Configure `RESEND_API_KEY`, `LEAD_TO` e `PIPEDRIVE_API_TOKEN` nas variáveis de ambiente do projeto na Vercel.
- `api/diagnostico.js` (página `/diagnostico`): diagnóstico de exposição com checagens **só passivas e públicas** (DNS: SPF, DMARC, DKIM, MX, MTA-STS, CAA, DNSSEC; site: certificado, TLS, redirecionamento HTTPS e cabeçalhos; vazamentos: API pública do Have I Been Pwned). Sem dados de contato devolve só a nota e o status de cada item; com o formulário preenchido devolve o relatório completo + PDF (`api/_lib/pdf.js`, pdfkit) e cria o lead no Pipedrive com a nota, os achados e o PDF anexado, com dona Nádia Colombo (procurada em `/users`, ou `PIPEDRIVE_OWNER_ID`). Header `x-cronix-key` igual a `DIAG_KEY` devolve o relatório completo sem criar lead (uso da rotina de prospecção).
- Fonte Avenir LT Std: confirmar licença de uso web antes de manter em produção.

## Páginas geradas
Rode `node tools/build.mjs` depois de editar qualquer arquivo em `tools/` e faça commit do resultado. Ele gera `/solucoes`, `/blog`, `/diagnostico`, `/privacidade` e o `sitemap.xml`.
- `tools/solucoes.mjs`: os 5 grupos do catálogo (`CATS`) e as soluções de tecnologia. `tools/servicos.mjs`: as páginas de serviços (resposta a incidentes, perícia e fraudes, homologação, IAM/PAM/IGA).
- `index.html` é editado à mão, menos os trechos entre `<!--necs-->`, `<!--form-->`, `<!--rodape-->` e `<!--cards-->`, que o build reescreve. Não edite esses trechos direto.
- Formulário: leads marcados como urgentes entram no Pipedrive com `[URGENTE]` no título. Sem Pipedrive nem e-mail, a API devolve erro em vez de fingir que recebeu.

## SEO
- Paladins (destaque): conteúdo em `tools/solucoes.mjs` e seções exclusivas (ciclo, grafo de ataque, detalhes técnicos) em `tools/paladins.mjs`, tiradas do material oficial. O ciclo também está copiado na seção `#paladins` do `index.html`.
- `sitemap.xml`: gerado pelo build. O Search Console lê esse arquivo.
- `robots.txt` bloqueia só `/api/`.
- Cada página deve ter `<title>`, `<meta name="description">`, `<link rel="canonical">` e as tags `og:`/`twitter:` (modelo no `index.html`). Imagem padrão de compartilhamento: `img/og-cronix.png` (1200x630).

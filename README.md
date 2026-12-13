# cronixsecurity.com.br

Site estático (index.html + fonts/img/vend) hospedado na Vercel. Cada push na branch `main` publica automaticamente.

- `api/contato.js`: recebe o formulário Fale Conosco e envia o lead por e-mail (Resend). Também cria o lead no Pipedrive. Configure `RESEND_API_KEY`, `LEAD_TO` e `PIPEDRIVE_API_TOKEN` nas variáveis de ambiente do projeto na Vercel.
- Fonte Avenir LT Std: confirmar licença de uso web antes de manter em produção.

## SEO
- `sitemap.xml`: **ao criar uma página nova, adicione um `<url>` aqui** (mesmo formato da home, com `lastmod`). O Search Console lê esse arquivo.
- `robots.txt` bloqueia só `/api/`.
- Cada página deve ter `<title>`, `<meta name="description">`, `<link rel="canonical">` e as tags `og:`/`twitter:` (modelo no `index.html`). Imagem padrão de compartilhamento: `img/og-cronix.png` (1200x630).

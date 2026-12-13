# cronixsecurity.com.br

Site estático (index.html + fonts/img/vend) hospedado na Vercel. Cada push na branch `main` publica automaticamente.

- `api/contato.js`: recebe o formulário Fale Conosco e envia o lead por e-mail (Resend). Configure `RESEND_API_KEY` e `LEAD_TO` nas variáveis de ambiente do projeto na Vercel.
- Fonte Avenir LT Std: confirmar licença de uso web antes de manter em produção.

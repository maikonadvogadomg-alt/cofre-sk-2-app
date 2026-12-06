# 🔐 Cofre SK — teste do login com e-mail e senha (05/12-B — tela firme, sem zoom e sem chiclete)

Versão de TESTE para ver se o banco sincronizado funciona antes de pôr nos apps.

- `index.html` + `estilo.css` + `app.js` — as telas
- `conta.js` — o motor (login Neon Auth, tabelas pelo Data API, chaves trancadas com a sua senha). Vai ser o mesmo nos outros apps.
- `config.js` — os 2 endereços do seu banco (depois de configurar, baixe o pronto e troque este)
- `tabelas.sql` — as tabelas: sk_chaves, sk_config, sk_projetos, sk_memoria, sk_notas (cada pessoa só vê as suas)
- `passo-a-passo.html` — como ligar no Neon, em português

Precisa abrir num endereço https (GitHub Pages, por exemplo) — direto do arquivo no celular o Neon recusa.
Sem servidor, sem Node, sem .env: nada de senha do banco dentro do app.

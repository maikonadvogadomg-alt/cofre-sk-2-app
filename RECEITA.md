# 🧬 Receita para recriar: Cofre SK

_Gerada sem IA, lendo 35 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** Cofre SK
- **Partes de código:** 8 (3 tela, 3 logica, 0 servidor, 1 dados, 1 estilo)
- **Tem servidor (rotas /api):** não — dá para ser só HTML
- **Peças de fora (bibliotecas):** nenhuma

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-tabelas.js      ← dados (era tabelas.sql)
js/15-config.js       ← Cofre SK — onde fica o seu banco (Neon). Depois de configurar, este ar (era config.js)
js/20-conta.js        ← SK CONTA — conta.js (05/12) · o "motor" do login e do banco (Neon) - E (era conta.js)
js/25-hub.js          ← cofre-sk (2) — cofre-sk (2) (era hub.html)
js/30-inicio.js       ← Cofre SK — 🔐 Cofre SK (era index.html)
js/35-passo-a-passo.js← Passo a passo do Neon — 📖 Ligar o Cofre SK ao Neon (era passo-a-passo.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `tabelas.sql` | `js/10-tabelas.js` | dados | — | — |
| 2 | `app.js` | css/app.css | logica | Cofre SK — app.js (05/12): as telas. 1) Configurar UMA vez  2) Entrar  3) Cofre + teste de | — |
| 3 | `config.js` | `js/15-config.js` | logica | Cofre SK — onde fica o seu banco (Neon). Depois de configurar, este arquivo vai PRONTO jun | — |
| 4 | `conta.js` | `js/20-conta.js` | logica | SK CONTA — conta.js (05/12) · o "motor" do login e do banco (Neon) - Entrar / criar conta  | — |
| 5 | `hub.html` | `js/25-hub.js` | tela | cofre-sk (2) — cofre-sk (2) | hub.webmanifest, favicon.ico, icon.svg, apple-touch-icon.png |
| 6 | `estilo.css` | css/app.css | estilo | — | — |
| 7 | `index.html` | `js/30-inicio.js` | tela | Cofre SK — 🔐 Cofre SK | estilo.css, manifest.json, favicon.ico, icon.svg |
| 8 | `passo-a-passo.html` | `js/35-passo-a-passo.js` | tela | Passo a passo do Neon — 📖 Ligar o Cofre SK ao Neon | estilo.css |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "Cofre SK" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-tabelas.js` (era `tabelas.sql`, 52 linhas)

```text
Crie js/10-tabelas.js. Ele é uma parte de dados do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-config.js` (era `config.js`, 7 linhas)

```text
Crie js/15-config.js. Ele faz: Cofre SK — onde fica o seu banco (Neon). Depois de configurar, este arquivo vai PRONTO junto do app: você nunca mais digita isto — só o e-mail e a senha. (Estes dois endereços não são senha: sozinhos não abrem nada.).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-conta.js` (era `conta.js`, 118 linhas)

```text
Crie js/20-conta.js. Ele faz: SK CONTA — conta.js (05/12) · o "motor" do login e do banco (Neon) - Entrar / criar conta com e-mail e senha (Neon Auth). - Falar com as tabelas pelo Data API (cada pessoa só vê as linhas dela). - Trancar as chaves com a SUA senha (AES-GCM): nem quem abrir o banco consegue ler.
No app original ele tinha estas funções/partes: ler, gravar, semBarra, cfg, configurado, salvarCfg, erroLegivel, pedir, auth, guardarSessao, pegarJwt, jwt, criarConta, entrar, sair, usuario, api, fazer.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-hub.js` (era `hub.html`, 82 linhas)

```text
Crie js/25-hub.js. Ele faz: cofre-sk (2) — cofre-sk (2).
No app original ele tinha estas funções/partes: rec, esc, card, show.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-inicio.js` (era `index.html`, 29 linhas)

```text
Crie js/30-inicio.js. Ele faz: Cofre SK — 🔐 Cofre SK.
Ele usa o que já foi criado em: js/15-config.js, js/20-conta.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-passo-a-passo.js` (era `passo-a-passo.html`, 27 linhas)

```text
Crie js/35-passo-a-passo.js. Ele faz: Passo a passo do Neon — 📖 Ligar o Cofre SK ao Neon.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-tabelas.js, js/15-config.js, js/20-conta.js, js/25-hub.js, js/30-inicio.js, js/35-passo-a-passo.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.

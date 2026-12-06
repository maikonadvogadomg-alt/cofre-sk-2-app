/* Cofre SK — app.js (05/12): as telas. 1) Configurar UMA vez  2) Entrar  3) Cofre + teste de sincronização */
{
  const $ = (i) => document.getElementById(i);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const C = window.SKConta;
  const status = (t, tipo) => { $('status').innerHTML = (tipo === 'erro' ? '<span class="ruim">⚠ ' : tipo === 'ok' ? '<span class="bom">✅ ' : '<span>') + esc(t) + '</span>'; };
  const so = (id) => ['t-config', 't-login', 't-cofre'].forEach((x) => { $(x).hidden = x !== id; });
  const NOMES = ['Claude (Anthropic)', 'Gemini', 'Groq', 'OpenRouter', 'OpenAI', 'Monica', 'Perplexity', 'DeepSeek', 'Token do GitHub'];

  // ── 1) configurar uma vez ──
  function telaConfig() {
    so('t-config'); const c = C.cfg();
    $('t-config').innerHTML = '<div class="cx"><h2 style="margin-top:0">⚙️ Ligar ao seu banco (uma vez só)</h2>' +
      '<p class="mut">Cole os 2 endereços que o Neon mostra (<a href="passo-a-passo.html">📖 veja o passo a passo</a>). Depois baixe o <b>config.js pronto</b> e ponha junto do app: aí ninguém mais digita isto — nem você.</p>' +
      '<label for="c-auth">Endereço do Auth (termina em <code>/auth</code>)</label><input id="c-auth" autocomplete="off" value="' + esc(c.auth) + '" placeholder="https://ep-….neonauth….neon.tech/neondb/auth">' +
      '<label for="c-dados">Endereço do Data API (termina em <code>/rest/v1</code>)</label><input id="c-dados" autocomplete="off" value="' + esc(c.dados) + '" placeholder="https://ep-….apirest….neon.tech/neondb/rest/v1">' +
      '<div class="linha"><button class="bt f" id="c-salvar">💾 Guardar e testar</button><button class="bt" id="c-baixar">⬇ Baixar config.js pronto</button><button class="bt" id="c-sql">📋 Copiar o SQL das tabelas</button></div>' +
      '<p class="mut" id="c-res"></p></div>';
    $('c-salvar').onclick = async () => {
      const a = $('c-auth').value.trim(), d = $('c-dados').value.trim();
      if (!/^https:\/\/.+\/auth\/?$/.test(a) || !/^https:\/\/.+\/rest\/v1\/?$/.test(d)) { $('c-res').innerHTML = '<span class="ruim">⚠ Confira: o 1º termina em /auth e o 2º em /rest/v1.</span>'; return; }
      C.salvarCfg(a, d); $('c-res').textContent = '⏳ Testando…';
      try { const r = await fetch(a.replace(/\/+$/, '') + '/get-session', { credentials: 'include' }); $('c-res').innerHTML = r.ok || r.status === 401 ? '<span class="bom">✅ O Auth respondeu. Agora crie a sua conta.</span>' : '<span class="ruim">⚠ O Auth respondeu ' + r.status + '. Confira o endereço e os "Trusted domains".</span>'; if (r.ok || r.status === 401) setTimeout(inicio, 900); }
      catch (e) { $('c-res').innerHTML = '<span class="ruim">⚠ Não consegui falar com o Auth. Confira o endereço e, no Neon → Auth → Settings, ponha <b>' + esc(location.origin) + '</b> em "Trusted domains".</span>'; }
    };
    $('c-baixar').onclick = () => {
      const c2 = C.cfg(); if (!c2.auth) return status('Guarde os endereços primeiro.', 'erro');
      const t = "/* Cofre SK — onde fica o seu banco (Neon). Pronto: só o e-mail e a senha na tela. */\nwindow.SK_CONTA_CFG = {\n  auth: '" + c2.auth + "',\n  dados: '" + c2.dados + "',\n};\n";
      const u = URL.createObjectURL(new Blob([t], { type: 'text/javascript' })), el = document.createElement('a'); el.href = u; el.download = 'config.js'; document.body.appendChild(el); el.click(); el.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
      status('config.js baixado: troque o config.js do app por este (no GitHub ou no zip).', 'ok');
    };
    $('c-sql').onclick = async () => { try { const t = await (await fetch('tabelas.sql')).text(); await navigator.clipboard.writeText(t); status('SQL copiado. Cole no "SQL Editor" do Neon e toque em Run.', 'ok'); } catch (e) { status('Abra o arquivo tabelas.sql e copie o texto dele.', 'erro'); } };
  }

  // ── 2) entrar ──
  function telaLogin() {
    so('t-login'); $('sair').hidden = true; $('quem').textContent = '';
    $('t-login').innerHTML = '<div class="cx"><h2 style="margin-top:0">Entrar</h2>' +
      '<label for="l-email">E-mail</label><input id="l-email" type="email" autocomplete="username" inputmode="email">' +
      '<label for="l-senha">Senha</label><input id="l-senha" type="password" autocomplete="current-password">' +
      '<div class="linha"><button class="bt f" id="l-entrar">🔑 Entrar</button><button class="bt" id="l-criar">✨ Criar conta (1ª vez)</button></div>' +
      '<p class="mut">A senha também <b>tranca as suas chaves</b>. Se um dia esquecer a senha, as chaves trancadas não abrem — aí é só colocar de novo.</p>' +
      (C.cfg().embutido ? '' : '<p class="mut"><button class="bt pq" id="l-cfg">⚙️ Trocar o banco</button></p>') + '</div>';
    const vai = async (criar) => {
      const e = $('l-email').value.trim(), s = $('l-senha').value;
      if (!/\S+@\S+\.\S+/.test(e) || s.length < 8) return status('Escreva o e-mail e uma senha com pelo menos 8 letras/números.', 'erro');
      status(criar ? 'Criando a conta…' : 'Entrando…');
      try { await (criar ? C.criarConta(e, s) : C.entrar(e, s)); status(criar ? 'Conta criada!' : 'Entrou!', 'ok'); telaCofre(); }
      catch (er) { status(er.message, 'erro'); }
    };
    $('l-entrar').onclick = () => vai(false); $('l-criar').onclick = () => vai(true);
    $('l-senha').onkeydown = (e) => { if (e.key === 'Enter') vai(false); };
    if ($('l-cfg')) $('l-cfg').onclick = telaConfig;
  }

  // ── 3) o cofre ──
  async function telaCofre() {
    so('t-cofre'); const u = C.usuario() || {}; $('quem').textContent = u.email || ''; $('sair').hidden = false;
    $('t-cofre').innerHTML = '<h2>🔑 Minhas chaves</h2><p class="mut">Trancadas com a sua senha. Entre com o mesmo e-mail no outro aparelho e elas estão lá.</p><div class="cx" id="k-lista">⏳</div>' +
      '<div class="cx"><label for="k-nome">Nome</label><input id="k-nome" list="k-sug" placeholder="ex.: Claude (Anthropic)"><datalist id="k-sug">' + NOMES.map((n) => '<option value="' + esc(n) + '">').join('') + '</datalist>' +
      '<label for="k-valor">A chave</label><input id="k-valor" type="password" autocomplete="off" placeholder="cole aqui (não cole em chat!)"><div class="linha"><button class="bt f" id="k-guardar">💾 Guardar no cofre</button></div></div>' +
      '<h2>📝 Teste de sincronização</h2><p class="mut">Escreva aqui no celular e toque em 🔄 no computador (ou o contrário). Se aparecer lá, está funcionando.</p>' +
      '<div class="cx"><div class="linha" style="margin-top:0"><input id="n-texto" placeholder="escreva qualquer coisa" style="flex:1"><button class="bt f" id="n-add">＋</button><button class="bt" id="atualizar">🔄</button></div><div id="n-lista" style="margin-top:8px">⏳</div></div>';
    $('k-guardar').onclick = async () => {
      const n = $('k-nome').value.trim(), v = $('k-valor').value.trim(); if (!n || !v) return status('Escreva o nome e cole a chave.', 'erro');
      status('Trancando e guardando…'); try { await C.guardarChave(n, v); $('k-valor').value = ''; status('🔑 ' + n + ' guardada no cofre.', 'ok'); carregar(); } catch (e) { status(e.message, 'erro'); }
    };
    $('n-add').onclick = async () => { const t = $('n-texto').value.trim(); if (!t) return; try { await C.inserir('sk_notas', { texto: t }); $('n-texto').value = ''; carregar(); } catch (e) { status(e.message, 'erro'); } };
    $('atualizar').onclick = carregar;
    carregar();
  }
  let chavesVis = [];
  async function carregar() {
    try {
      const [ks, ns] = await Promise.all([C.chaves(), C.listar('sk_notas', 'select=id,texto,criado&order=criado.desc&limit=30')]);
      chavesVis = ks;
      $('k-lista').innerHTML = ks.length ? ks.map((k, i) => '<div class="item"><span><b>' + esc(k.nome) + '</b><br><small>' + (k.valor == null ? '🔒 trancada com outra senha' : '••••••' + esc(k.valor.slice(-4))) + ' · ' + new Date(k.atualizado).toLocaleString('pt-BR') + '</small></span>' + (k.valor != null ? '<button class="bt pq" data-cp="' + i + '">📋</button>' : '') + '<button class="bt pq" data-ap="' + k.id + '">🗑</button></div>').join('') : '<p class="mut">Nenhuma chave ainda.</p>';
      $('n-lista').innerHTML = ns.length ? ns.map((n) => '<div class="item"><span>' + esc(n.texto) + '<br><small>' + new Date(n.criado).toLocaleString('pt-BR') + '</small></span><button class="bt pq" data-nap="' + n.id + '">🗑</button></div>').join('') : '<p class="mut">Nada ainda.</p>';
      status('Sincronizado às ' + new Date().toLocaleTimeString('pt-BR'), 'ok');
    } catch (e) { status(e.message, 'erro'); if (/Entre de novo|Não está logado/.test(e.message)) telaLogin(); }
  }
  document.addEventListener('click', async (e) => {
    const cp = e.target.closest('[data-cp]'), ap = e.target.closest('[data-ap]'), nap = e.target.closest('[data-nap]');
    if (cp) { try { await navigator.clipboard.writeText(chavesVis[+cp.dataset.cp].valor); status('📋 Copiada.', 'ok'); } catch (er) { status('Não consegui copiar.', 'erro'); } }
    if (ap) { if (!confirm('Apagar esta chave do cofre?')) return; try { await C.apagar('sk_chaves', ap.dataset.ap); carregar(); } catch (er) { status(er.message, 'erro'); } }
    if (nap) { try { await C.apagar('sk_notas', nap.dataset.nap); carregar(); } catch (er) { status(er.message, 'erro'); } }
  });
  $('sair').onclick = async () => { await C.sair(); status('Saiu.'); telaLogin(); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('t-cofre').hidden) carregar(); });

  function inicio() { if (!C.configurado()) return telaConfig(); if (C.logado()) return telaCofre(); telaLogin(); }
  inicio();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}

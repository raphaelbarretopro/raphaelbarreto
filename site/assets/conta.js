/* Conta com Google, pelo Supabase Auth. Expõe window.CONTA. Avisa mudanças com o evento rb:conta.
   O Google confirma quem é a pessoa; o Supabase confere o recibo do Google e devolve a sessão.
   O site nunca vê a senha. A proteção dos dados está em supabase/questoes.sql, não aqui. */
(() => {
  "use strict";
  const { $, $$, esc, toast, track } = window.RB, CFG = window.SOCIAL || {}, CHAVE = "rb_sessao", BASE = (CFG.supabaseUrl || "").replace(/\/$/, "");
  const ligado = !!(CFG.googleClientId && BASE && CFG.chavePublica);
  const ler = () => { try { return JSON.parse(localStorage.getItem(CHAVE)); } catch (e) { return null; } };
  let sessao = ler();
  const gravar = (s) => {
    sessao = s;
    try { s ? localStorage.setItem(CHAVE, JSON.stringify(s)) : localStorage.removeItem(CHAVE); } catch (e) {}
  };
  const mudou = () => { pintar(); dispatchEvent(new Event("rb:conta")); };

  async function auth(caminho, corpo, token) {
    const r = await fetch(`${BASE}/auth/v1/${caminho}`, { method: "POST", headers: { apikey: CFG.chavePublica, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(corpo || {}) });
    const t = await r.text(), d = t ? JSON.parse(t) : null;
    if (!r.ok) { const e = new Error((d && (d.msg || d.error_description || d.message)) || "erro"); e.status = r.status; throw e; }
    return d;
  }
  const montar = (d) => ({ token: d.access_token, renova: d.refresh_token, ate: Date.now() + d.expires_in * 1000,
    nome: (d.user.user_metadata || {}).full_name || (d.user.user_metadata || {}).name || "", email: d.user.email || "", id: d.user.id });

  // A sessão dura 1 hora e é renovada sozinha. A trava evita que duas abas renovem ao mesmo tempo.
  const trava = (f) => navigator.locks ? navigator.locks.request("rb_sessao", f) : f();
  async function token() {
    if (!sessao) return null;
    if (sessao.ate - Date.now() > 60000) return sessao.token;
    return trava(async () => {
      sessao = ler();
      if (!sessao) return null;
      if (sessao.ate - Date.now() > 60000) return sessao.token;
      try { gravar(montar(await auth("token?grant_type=refresh_token", { refresh_token: sessao.renova }))); return sessao.token; }
      catch (e) { if (e.status >= 400 && e.status < 500 && e.status !== 429) { gravar(null); setTimeout(mudou); return null; } throw e; }
    });
  }
  async function rpc(fn, corpo) {
    const t = await token();
    const r = await fetch(`${BASE}/rest/v1/rpc/${fn}`, { method: "POST", headers: { apikey: CFG.chavePublica, "Content-Type": "application/json", ...(t ? { Authorization: `Bearer ${t}` } : {}) }, body: JSON.stringify(corpo || {}) });
    const x = await r.text();
    if (!r.ok) throw new Error(x);
    return x.trim() ? JSON.parse(x) : null;
  }

  // ---------- botão do Google ----------
  const hex = (b) => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  let google;
  const carregarGoogle = () => google = google || new Promise((ok, erro) => {
    const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true; s.onload = ok;
    s.onerror = () => { google = null; erro(new Error("google")); }; document.head.append(s);
  });
  // O Google aceita uma configuração só por página, e pode haver dois botões (na faixa e na janela)
  let pronto;
  const avisa = (m) => $$("[data-ct-msg]").forEach(x => x.textContent = m);
  const iniciar = () => pronto = pronto || (async () => {
    const nonce = hex(crypto.getRandomValues(new Uint8Array(16))), selo = hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(nonce)));
    window.google.accounts.id.initialize({ client_id: CFG.googleClientId, nonce: selo, ux_mode: "popup", callback: async (r) => {
      avisa("Entrando…");
      try { gravar(montar(await auth("token?grant_type=id_token", { provider: "google", id_token: r.credential, nonce }))); track("login", { method: "google" }); mudou(); toast && toast("Pronto! Seu progresso agora fica na sua conta."); }
      catch (e) { avisa("Não consegui concluir a entrada. Tente de novo."); }
    } });
  })();
  async function botao(alvo) {
    // O Google recusa login dentro do navegador do Instagram, TikTok e Facebook
    if (/Instagram|FBAN|FBAV|musical_ly|BytedanceWebview|TikTok/i.test(navigator.userAgent)) {
      alvo.innerHTML = '<p class="ct-aviso">Para entrar com o Google, abra esta página no Chrome ou no Safari: toque no menu do aplicativo e escolha “Abrir no navegador”.</p><button type="button" class="btn btn-ghost" data-copiar>Copiar endereço</button>'; return;
    }
    try {
      await carregarGoogle(); await iniciar();
      alvo.innerHTML = ""; window.google.accounts.id.renderButton(alvo, { theme: "filled_blue", size: "large", text: "signin_with", shape: "pill", locale: "pt-BR" });
    } catch (e) { alvo.innerHTML = '<p class="ct-aviso">Não consegui carregar o botão do Google. Confira se algum bloqueador está ativo e recarregue a página.</p>'; }
  }
  async function sair() {
    const t = sessao && sessao.token; gravar(null); mudou();
    if (t) try { await auth("logout?scope=local", {}, t); } catch (e) {}
  }

  // ---------- faixa em /questoes/ ----------
  function pintar() {
    // Botão no topo, em todas as páginas de concurso
    const topo = $(".topbar .btn-glow"); let t = $(".topbar .ct-entrar");
    if (t) t.remove();
    if (topo && ligado && (sessao || location.pathname !== "/minha-conta/")) topo.insertAdjacentHTML("beforebegin", sessao ? `<a class="btn btn-sm btn-ghost ct-entrar" href="/minha-conta/">${esc((sessao.nome || sessao.email).split(" ")[0].slice(0, 14))}</a>` : '<button type="button" class="btn btn-sm btn-ghost ct-entrar" data-entrar>Entrar</button>');
    const f = $("#ctFaixa"); if (!f) return;
    if (!ligado) { f.hidden = true; return; }
    f.hidden = false;
    if (sessao) f.innerHTML = `<p>Olá, <b>${esc((sessao.nome || sessao.email).split(" ")[0])}</b>. Seu histórico está sendo guardado na sua conta.</p><div class="ct-acoes"><a class="btn btn-ghost" href="/minha-conta/">Meu desempenho</a><button type="button" class="bq-limpar" data-sair>Sair</button></div>`;
    else { f.innerHTML = '<p>Entre com o Google para guardar seu histórico e continuar em qualquer aparelho. <span data-ct-msg role="status"></span></p><div class="ct-google"></div>'; botao($(".ct-google", f)); }
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-sair]")) sair();
    if (e.target.closest("[data-entrar]") && !window.AVISOS) location.href = "/minha-conta/";   // páginas sem a janela de login
    if (e.target.closest("[data-copiar]")) navigator.clipboard.writeText(location.href).then(() => toast("Endereço copiado."), () => toast(location.href));
  });
  addEventListener("storage", (e) => { if (e.key === CHAVE) { const antes = sessao && sessao.id; sessao = ler(); if ((sessao && sessao.id) !== antes) mudou(); } });
  window.CONTA = { ligado, rpc, botao, preparar: () => { if (ligado && !sessao) carregarGoogle().then(iniciar).catch(() => {}); }, sair, esquecer: () => { gravar(null); mudou(); }, usuario: () => sessao && { nome: sessao.nome, email: sessao.email } };
  pintar();
})();

/* Janelas do site, sempre uma por vez e com o fundo escurecido: entrar com o Google e convite do Instagram com contatos.
   Expõe window.AVISOS. Nenhuma delas tranca o conteúdo: toda janela pode ser fechada (a Meta proíbe exigir "seguir" para liberar algo).
   Quando aparecem: login, depois da primeira resposta ou do primeiro uso do painel, uma vez por dia; convite, na 5ª resposta e depois a cada 15,
   e ao concluir um tópico. Abrir a página nunca dispara janela: o Google rebaixa páginas que cobrem o conteúdo na chegada. */
(() => {
  "use strict";
  const { $, esc, track } = window.RB, C = window.CONTA, IG = "https://www.instagram.com/raphaelbarretopro/", CONV = "rb_convite", LOGIN = "rb_login_visto";
  const hoje = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  const ler = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  let aberta = null;
  function janela(rotulo, html, aoFechar) {
    if (aberta) return null;
    const d = aberta = document.createElement("dialog"), volta = document.activeElement;
    d.className = "av"; d.setAttribute("aria-label", rotulo); d.innerHTML = `<button type="button" class="av-x" data-fechar aria-label="Fechar">✕</button>${html}`;
    document.body.append(d); d.showModal();
    const rolagem = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
    d.addEventListener("click", (e) => { if (e.target.closest("[data-fechar]")) d.close(); });
    d.addEventListener("close", () => { document.documentElement.style.overflow = rolagem; d.remove(); aberta = null; if (volta && volta.isConnected) volta.focus({ preventScroll: true }); if (aoFechar) aoFechar(); });
    return d;
  }

  // ---------- entrar com o Google ----------
  function entrar(manual, aoFechar) {
    if (!C.ligado || C.usuario() || (!manual && ler(LOGIN) === hoje())) return false;
    const d = janela("Entrar com o Google", `<h2>Não perca o seu progresso</h2><p>Entre com a sua conta do Google. É grátis e leva poucos segundos.</p>
      <ul><li>Acertos, erros e revisões ficam guardados na sua conta.</li><li>Seu painel e seu cronograma abrem em qualquer aparelho.</li></ul>
      <div class="ct-google"></div><p data-ct-msg role="status"></p><button type="button" class="av-nao" data-fechar>Continuar sem entrar</button>
      <p style="font-size:13.5px;margin:12px 0 0">O Google informa só o seu nome e e-mail. Veja a <a href="/privacidade/" target="_blank">política de privacidade</a>.</p>`, aoFechar);
    if (!d) return false;
    gravar(LOGIN, hoje()); track("janela_login", { origem: manual ? "botao" : "automatica" }); C.botao($(".ct-google", d));
    return true;
  }
  addEventListener("rb:conta", () => { if (aberta && C.usuario() && $(".ct-google", aberta)) aberta.close(); });
  document.addEventListener("click", (e) => { if (e.target.closest("[data-entrar]")) entrar(true); });

  // ---------- convite do Instagram e contatos ----------
  let conv = Object.assign({ n: 0, visto: 0, nao: 0 }, ler(CONV));
  const guarda = () => gravar(CONV, conv), espera = () => !conv.visto ? 5 : conv.nao >= 3 ? 45 : 15;
  const ACEITE = "Aceito receber avisos de concursos e novidades de Raphael Barreto pelos contatos que preenchi. Posso sair quando quiser.";
  function convite(aoFechar) {
    if (conv.fim) return false;
    const u = C.usuario();
    const d = janela("Siga no Instagram e receba os avisos", `<h2>Este banco é gratuito. E dá trabalho!</h2>
      <p>${conv.volta ? `Não encontrei <b>@${esc(conv.ig || "")}</b> entre os seguidores. Pode ser erro de digitação. ` : ""}Se as questões te ajudam, siga o projeto e deixe seu contato para receber os avisos de concursos.</p>
      <div class="av-passo"><b>1. Siga no Instagram</b><a class="btn btn-primary btn-block" href="${IG}" target="_blank" rel="noopener" data-seguir>Seguir @raphaelbarretopro ↗</a></div>
      <div class="av-passo"><b>2. Deixe seus contatos</b><form novalidate>
        <label>Seu @ no Instagram<input name="ig" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="@seuusuario" value="${esc(conv.ig || "")}"></label>
        <label>Seu melhor e-mail<input name="email" type="email" autocomplete="email" placeholder="voce@email.com" value="${esc(u ? u.email : "")}"></label>
        <label>Celular com DDD (WhatsApp)<input name="zap" type="tel" autocomplete="tel-national" placeholder="(21) 99999-9999"></label>
        <label class="av-aceite"><input type="checkbox" name="aceite"><span>${ACEITE} Veja a <a href="/privacidade/" target="_blank">política de privacidade</a>.</span></label>
        <p class="av-erro" role="alert"></p><button type="submit" class="btn btn-primary btn-block">Enviar e continuar</button></form></div>
      <button type="button" class="av-nao" data-fechar>Agora não. As questões continuam liberadas</button>`,
      () => { conv.visto = Math.max(1, conv.n); if (!conv.fim) conv.nao++; guarda(); if (aoFechar) aoFechar(); });
    if (!d) return false;
    track("convite_instagram", { acao: "viu" });
    $("[data-seguir]", d).addEventListener("click", () => track("convite_instagram", { acao: "seguir" }));
    $("form", d).addEventListener("submit", enviar);
    return true;
  }
  async function enviar(e) {
    e.preventDefault();
    const f = e.target, erro = (m, campo) => { $(".av-erro", f).textContent = m; if (campo) f.elements[campo].focus(); };
    const ig = f.elements.ig.value.trim().replace(/^(https?:\/\/)?(www\.)?instagram\.com\/|^@/i, "").replace(/[/?].*$/, "").toLowerCase();
    let zap = f.elements.zap.value.replace(/\D/g, ""); if (zap.length === 13 && zap.startsWith("55")) zap = zap.slice(2);
    const email = f.elements.email.value.trim().toLowerCase();
    if (!ig && !zap && !email) return erro("Preencha pelo menos um campo.", "ig");
    if (ig && (!/^[a-z0-9_]([a-z0-9._]{0,28}[a-z0-9_])?$/.test(ig) || ig.includes(".."))) return erro("Confira o seu @ do Instagram.", "ig");
    if (ig === "raphaelbarretopro") return erro("Esse é o meu perfil! Coloque o seu @.", "ig");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(email)) return erro("Confira o e-mail.", "email");
    if (zap && !/^\d{2}9\d{8}$/.test(zap)) return erro("Confira o celular: DDD e 9 dígitos, como (21) 99999-9999.", "zap");
    if (!f.elements.aceite.checked) return erro("Marque a autorização para eu poder guardar seus contatos.", "aceite");
    const b = $("[type=submit]", f); b.disabled = true; erro("");
    if (!conv.codigo) { conv.codigo = crypto.randomUUID(); guarda(); }
    try {
      await C.rpc("salvar_contato", { p_codigo: conv.codigo, p_instagram: ig, p_whatsapp: zap, p_email: email, p_aceite: true, p_texto: ACEITE });
      Object.assign(conv, { ig, cadastro: 1, fim: 1, volta: 0 }); guarda(); track("contato_concursos", { instagram: !!ig, whatsapp: !!zap, email: !!email });
      const d = f.closest("dialog"); if (!d) return;
      d.innerHTML = '<h2 tabindex="-1">Pronto, contatos guardados!</h2><p>Para sair da lista e apagar esses dados, abra <a href="/minha-conta/">Meu desempenho</a> neste aparelho ou fale comigo no Instagram.</p><button type="button" class="btn btn-primary btn-block" data-fechar>Voltar aos estudos</button>'; $("h2", d).focus();
    } catch (er) { b.disabled = false; erro(/whatsapp invalido/.test(er.message) ? "Confira o DDD do celular." : /limite/.test(er.message) ? "Muitas tentativas. Tente mais tarde." : "Não consegui guardar agora. Tente de novo."); }
  }
  // Quem já informou o @ e não estava na última conferência de seguidores volta a ver o convite
  if (conv.codigo && conv.ig) C.rpc("convite_situacao", { p_codigo: conv.codigo }).then(x => { if (x === "nao_encontrado") { conv.fim = 0; conv.volta = 1; } else if (x === "segue") { conv.fim = 1; conv.volta = 0; } guarda(); }).catch(() => {});

  window.AVISOS = {
    entrar, convite,
    respondeu() { conv.n = (conv.n || 0) + 1; guarda(); if (ler(LOGIN) !== hoje() && C.preparar) C.preparar(); },   // adianta o botão do Google
    // Chamado entre uma questão e outra e no fim do tópico: nunca no meio da leitura. Mostra no máximo uma janela e depois segue
    pausa(seguir, fim) {
      if (conv.n && entrar(false, seguir)) return;
      if (!conv.fim && (conv.n - conv.visto >= espera() || (fim && conv.n >= 3 && conv.n - conv.visto >= 5)) && convite(seguir)) return;
      if (seguir) seguir();
    },
  };
})();

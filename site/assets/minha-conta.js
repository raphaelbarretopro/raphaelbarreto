/* Página Meu desempenho: resumo, acertos por disciplina e controle dos dados. */
(() => {
  "use strict";
  const { $, esc } = window.RB, C = window.CONTA, tela = $("#conta");
  if (!tela) return;
  let dados = null, vez = 0;
  // Contatos deixados no convite: a pessoa apaga sem precisar de login, neste mesmo aparelho
  const avisos = document.createElement("div"); tela.after(avisos); avisos.className = "sq-wrap";
  const lerConv = () => { try { return JSON.parse(localStorage.getItem("rb_convite")) || {}; } catch (e) { return {}; } };
  if (lerConv().cadastro) avisos.innerHTML = '<div class="sq"><h2>Avisos de concursos</h2><p>Você deixou contatos para receber avisos.</p><button type="button" class="btn btn-ghost" id="ctSairLista">Sair da lista e apagar contatos</button><p role="status"></p></div>';
  avisos.addEventListener("click", async (e) => {
    if (e.target.id !== "ctSairLista") return;
    const m = $("[role=status]", avisos), c = lerConv(); e.target.disabled = true;
    try { await C.rpc("apagar_contato", { p_codigo: c.codigo }); delete c.codigo; delete c.cadastro; delete c.ig; localStorage.setItem("rb_convite", JSON.stringify(c)); e.target.remove(); m.textContent = "Pronto, seus contatos foram apagados."; }
    catch (er) { e.target.disabled = false; m.textContent = "Não consegui apagar agora. Tente de novo."; }
  });
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  async function desenhar() {
    const minha = ++vez, u = C.usuario();
    if (!C.ligado) { tela.innerHTML = '<div class="sq"><h2>Entrada com conta em preparação</h2><p>Por enquanto, seu histórico fica neste navegador.</p><a class="btn btn-primary" href="/questoes/">Resolver questões</a></div>'; return; }
    if (!u) {
      tela.innerHTML = '<div class="sq"><h2>Entre para ver seu desempenho</h2><p>Seu histórico fica na sua conta e aparece em qualquer aparelho. O site recebe do Google seu nome, e-mail e foto de perfil, e nunca a sua senha.</p><div class="ct-google"></div><p data-ct-msg role="status"></p><p class="bq-fonte">Ao entrar, você concorda com a <a href="/privacidade/">política de privacidade</a>.</p></div>';
      C.botao($(".ct-google", tela)); return;
    }
    tela.innerHTML = '<div class="sq"><p>Carregando seu histórico…</p></div>';
    let indice;
    try { [dados, indice] = await Promise.all([C.rpc("meu_historico"), C.rpc("questoes_indice")]); }
    catch (e) { if (minha === vez && C.usuario()) { tela.innerHTML = '<div class="sq"><p role="alert">Não consegui carregar seu histórico.</p><button type="button" class="btn btn-primary" data-tentar>Tentar de novo</button></div>'; } return; }
    if (minha !== vez) return;
    const hojeISO = new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" }), nrev = dados.revisoes.filter(x => x.prox <= hojeISO).length;
    const q = Object.fromEntries(indice.map(x => [x.id, x])), h = dados.questoes, ok = h.filter(x => x.ok).length, d = {};
    h.forEach(x => { const k = q[x.id] ? q[x.id].disciplina : "Outras"; const v = d[k] = d[k] || [0, 0]; v[1]++; if (x.ok) v[0]++; });
    const max = Math.max(1, ...dados.dias.map(x => x.n)), porDia = Object.fromEntries(dados.dias.map(x => [x.dia, x]));
    const hoje = new Date(new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" }) + "T12:00:00Z");
    const barras = Array.from({ length: 30 }, (_, i) => { const t = new Date(hoje - (29 - i) * 864e5).toISOString().slice(0, 10), x = porDia[t]; return `<i style="height:${x ? Math.max(8, x.n / max * 100) : 2}%" title="${t.slice(8)}/${t.slice(5, 7)}: ${x ? `${x.n} respostas, ${x.ok} certas` : "nenhuma"}"></i>`; }).join("");
    const total = dados.dias.reduce((a, x) => a + x.n, 0);
    tela.innerHTML = `<div class="sq"><small>${esc(u.email)}</small><h2>Olá, ${esc((u.nome || "estudante").split(" ")[0])}</h2>
      ${h.length ? `<div class="ct-numeros"><p><b>${h.length}</b>questões respondidas</p><p><b>${pct(ok, h.length)}%</b>de acerto</p><p><b>${nrev}</b>para revisar hoje</p></div>
      <div class="cta-row">${nrev ? '<a class="btn btn-primary" href="/questoes/?situacao=revisar">Fazer a revisão de hoje</a>' : ok < h.length ? '<a class="btn btn-primary" href="/questoes/?situacao=errada">Revisar as que errei</a>' : ""}<a class="btn btn-ghost" href="/questoes/?situacao=nova">Ver questões novas</a></div>
      <p class="bq-fonte">Vale a sua última resposta em cada questão.</p>` : '<p>Você ainda não respondeu questões com esta conta.</p><a class="btn btn-primary" href="/questoes/">Começar agora</a>'}</div>
      ${h.length ? `<div class="sq"><h2>Acertos por disciplina</h2><ul class="sq-areas">${Object.keys(d).sort((a, b) => pct(...d[a]) - pct(...d[b])).map(k => `<li><p><span>${esc(k)}</span><b>${pct(...d[k])}%</b></p><div class="sq-barra" aria-hidden="true"><i style="width:${pct(...d[k])}%"></i></div><small>${d[k][0]} de ${d[k][1]} certas</small></li>`).join("")}</ul></div>
      <div class="sq"><h2>Últimos 30 dias</h2><p>${total} ${total === 1 ? "resposta" : "respostas"} em ${dados.dias.length} ${dados.dias.length === 1 ? "dia" : "dias"} de estudo.</p><div class="ct-dias" aria-hidden="true">${barras}</div></div>` : ""}
      <div class="sq"><h2>Seus dados</h2><div class="ct-dados"><button type="button" class="btn btn-ghost" data-baixar>Baixar meus dados</button><button type="button" class="btn btn-ghost" data-sair>Sair</button><button type="button" class="btn btn-ghost" data-perguntar="historico">Apagar histórico</button><button type="button" class="btn btn-ghost" data-perguntar="conta">Excluir conta</button></div><div id="ctConfirma" role="alert"></div></div>`;
  }
  tela.addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
    if ("tentar" in d) desenhar();
    else if ("baixar" in d) {
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ conta: C.usuario(), historico: dados }, null, 2)], { type: "application/json" }));
      a.download = "meus-dados.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } else if (d.perguntar) {
      const conta = d.perguntar === "conta";
      $("#ctConfirma").innerHTML = `<p>${conta ? "Excluir sua conta e todo o histórico?" : "Apagar todo o seu histórico de respostas?"} Não dá para desfazer.</p><div class="ct-dados"><button type="button" class="btn btn-primary" data-confirmar="${d.perguntar}">${conta ? "Sim, excluir conta" : "Sim, apagar histórico"}</button><button type="button" class="btn btn-ghost" data-cancelar>Cancelar</button></div>`;
    } else if ("cancelar" in d) $("#ctConfirma").innerHTML = "";
    else if (d.confirmar) {
      b.disabled = true;
      try { if (d.confirmar === "conta") { await C.rpc("excluir_minha_conta"); C.esquecer(); } else { await C.rpc("apagar_meu_historico"); desenhar(); } }
      catch (er) { $("#ctConfirma").innerHTML = "<p>Não consegui concluir. Nada foi apagado. Tente de novo.</p>"; }
    }
  });
  addEventListener("rb:conta", desenhar);
  desenhar();
})();

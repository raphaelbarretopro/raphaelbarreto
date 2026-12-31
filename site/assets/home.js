/* Página inicial: dias até a prova em cada cargo e "Continue de onde parou", lido do painel guardado neste navegador (rb_edital e rb_questoes) */
(() => {
  "use strict";
  const { $, $$, esc, track } = window.RB, ler = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const hoje = new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" }), pl = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  $$("[data-prova]").forEach(x => { const d = Math.round((Date.parse(x.dataset.prova + "T12:00:00Z") - Date.parse(hoje + "T12:00:00Z")) / 864e5); if (d > 0) x.textContent = pl(d, "dia", "dias"); else x.textContent = d ? "prova já realizada" : "é hoje"; });
  const cx = $("#continue"), dados = $("#cargosDados"); if (!cx || !dados) return;
  const E = ler("rb_edital"), Q = ler("rb_questoes"), C = JSON.parse(dados.textContent), t = E.t || {}, usados = Object.keys(C).filter(id => (E.c || {})[id] || (E.m || {})[id]);
  const rev = Object.values(Q).filter(f => f && f.et && f.px <= hoje).length;
  const cargo = usados.sort((a, b) => (((E.m || {})[b] || {}).d || "").localeCompare(((E.m || {})[a] || {}).d || "") || !!(E.c || {})[b] - !!(E.c || {})[a])[0];
  // Abrir a página do cargo já cria uma missão: só chama de volta quem marcou tópico, respondeu questão ou criou cronograma
  if (!cargo || !(Object.keys(t).length || Object.keys(Q).length || (E.c || {})[cargo])) return;
  const c = (E.c || {})[cargo], m = (E.m || {})[cargo], l = c ? c.l.filter(x => x[1] === hoje).map(x => x[0]) : m && m.d === hoje ? m.l.map(x => x[0]) : [], feitos = l.filter(id => (t[id] || {}).d).length, k = C[cargo];
  const total = c ? c.l.length : 0, ok = c ? c.l.filter(x => (t[x[0]] || {}).d).length : 0;
  cx.innerHTML = `<div><small>Continue de onde parou</small><b>${esc(k.n)}</b><p>${l.length ? feitos === l.length ? "Missão de hoje cumprida. Quer adiantar?" : `Hoje: ${pl(l.length - feitos, "tópico", "tópicos")} para estudar.` : "Sua missão de hoje está esperando."}${rev ? ` ${pl(rev, "questão", "questões")} para revisar.` : ""}</p>
    ${total ? `<span class="hm-barra" aria-hidden="true"><i style="width:${ok / total * 100}%"></i></span><small class="hm-fraco">${ok} de ${total} tópicos do cronograma</small>` : ""}</div>
    <div class="hm-acoes"><a class="btn btn-primary" href="${k.u}#painel">Abrir minha missão →</a>${rev ? '<a class="btn btn-ghost" href="/questoes/?situacao=revisar">Fazer a revisão</a>' : ""}</div>`;
  cx.hidden = false; track("home_continue", { cargo });
})();

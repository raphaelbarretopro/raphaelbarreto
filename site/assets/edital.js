/* Painel de estudos da página de cada cargo. Tudo fica neste navegador, em rb_edital:
   { t: { idTopico: { d: dia estudado, et: etapa da revisão, px: próxima revisão, r: resolvidas, a: acertos } }, log: { dia: [tópicos, questões, acertos, revisões] } }
   O id do tópico vem do texto do edital: a mesma matéria em dois cargos é marcada uma vez só. */
(() => {
  "use strict";
  const { $, $$, esc, track, toast } = window.RB, painel = $("#edPainel");
  if (!painel) return;
  const C = JSON.parse($("#edDados").textContent), CHAVE = "rb_edital", DIA = 864e5;
  const hoje = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  const soma = (d, n) => new Date(Date.parse(d + "T12:00:00Z") + n * DIA).toISOString().slice(0, 10);
  const entre = (a, b) => Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / DIA);
  const curta = (d) => d.slice(8) + "/" + d.slice(5, 7), pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const pl = (n, um, varios) => `${n.toLocaleString("pt-BR")} ${n === 1 ? um : varios}`;
  const ler = () => { try { const x = JSON.parse(localStorage.getItem(CHAVE)); if (x && x.t && x.log) return x; } catch (e) {} return { t: {}, log: {} }; };
  let E = ler(), filtro = "", site = {}, falhou = false;
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch (e) { if (!falhou) { falhou = true; toast && toast("Este navegador não deixou guardar seu progresso."); } } };
  const registrar = (i, n) => { const l = E.log[hoje()] = E.log[hoje()] || [0, 0, 0, 0]; l[i] = Math.max(0, l[i] + n); };

  const T = $$(".ed-t").map(li => ({ li, id: li.dataset.t, d: +li.closest(".ed-d").dataset.d }));
  const D = C.d.map((d, i) => ({ ...d, i, ts: T.filter(t => t.d === i), el: $(`.ed-d[data-d="${i}"]`), p: d.m === "e" ? C.peso : 1 }));
  const V = (id) => E.t[id] || {}, paraRevisar = (v) => !!(v.d && v.px && v.px <= hoje());
  const nota = (r, a) => a / r >= .8 ? "b" : a / r >= .6 ? "m" : "r";

  /* Questões respondidas no próprio site entram na conta da disciplina ligada ao assunto. */
  async function doSite() {
    let f = {};
    try { f = JSON.parse(localStorage.getItem("rb_questoes")) || {}; } catch (e) {}
    try {
      if (window.CONTA && window.CONTA.usuario()) (await window.CONTA.rpc("meu_historico")).questoes.forEach(x => f[x.id] = { ok: x.ok });
      if (!Object.keys(f).length) return;
      (await window.CONTA.rpc("questoes_indice")).forEach(q => { const v = f[q.id]; if (!v) return; const s = site[q.assunto] = site[q.assunto] || [0, 0]; s[0]++; if (v.ok) s[1]++; });
      pintar();
    } catch (e) {}
  }

  function conta() {
    const dias = Math.max(0, entre(hoje(), C.prova)), k = { dias, n: T.length, feitos: 0, rev: [], r: 0, a: 0, cob: 0, tot: 0, est: { g: 0, e: 0 }, comDados: 0 };
    D.forEach(d => {
      d.f = d.r = d.a = 0;
      d.ts.forEach(t => { const v = V(t.id); if (v.d) d.f++; if (paraRevisar(v)) k.rev.push(t); d.r += v.r || 0; d.a += v.a || 0; });
      d.b.forEach(x => { if (site[x]) { d.r += site[x][0]; d.a += site[x][1]; } });
      // Taxa puxada para o chute (1 em 5) quando há poucas questões, para a estimativa não se empolgar
      d.tx = (d.a + 1) / (d.r + 5);
      k.feitos += d.f; k.r += d.r; k.a += d.a; k.tot += d.q * d.p; k.cob += d.q * d.p * d.f / d.ts.length; k.est[d.m] += d.q * d.tx; if (d.r) k.comDados++;
      d.ganho = d.q * d.p * (1 - (d.r ? d.tx : .2 + .4 * d.f / d.ts.length));
    });
    k.cobertura = Math.round(k.cob / k.tot * 100); k.pontos = k.est.g + k.est.e * C.peso;
    const util = Math.max(1, dias - 14); k.falta = k.n - k.feitos; k.precisa = dias ? Math.ceil(k.falta / util * 7) : 0;
    k.semana = 0; k.dq = 0; for (let i = 0; i < 14; i++) { const l = E.log[soma(hoje(), -i)]; if (!l) continue; if (i < 7) k.semana += l[0]; if (l[0] || l[1] || l[3]) k.dq++; }
    const ds = Object.keys(E.log).sort(); k.maduro = !!ds.length && entre(ds[0], hoje()) >= 6;   // sem cor de alerta na primeira semana
    return k;
  }

  const nome = (t) => { const s = $("label span", t.li).textContent.trim(); return s.length > 110 ? s.slice(0, 107).replace(/\s+\S*$/, "") + "…" : s; };
  function missao(k) {
    const lista = k.rev.slice(0, 5).map(t => ({ t, tipo: "Revisar" })), quer = Math.min(6, Math.max(2, Math.ceil(k.precisa / 6)));
    const filas = [...D].sort((a, b) => b.ganho - a.ganho).map(d => ({ d, ts: d.ts.filter(t => !V(t.id).d) })).filter(x => x.ts.length).slice(0, 3);
    for (let i = 0, n = 0; n < quer && filas.some(x => x.ts.length); i++) { const x = filas[i % filas.length]; if (x.ts.length) { lista.push({ t: x.ts.shift(), tipo: "Estudar" }); n++; } }
    return lista;
  }

  function pintar() {
    const k = conta(), kpi = (v, t, s, c = "") => `<div class="${c}"><b>${v}</b><span>${t}</span><small>${s}</small></div>`, cor = (n, b, m) => n >= b ? "ed-bom" : n >= m ? "ed-med" : "ed-ruim";
    const m = missao(k), pior = D.filter(d => d.r >= 5).sort((a, b) => a.a / a.r - b.a / b.r)[0], ganhar = [...D].sort((a, b) => b.ganho - a.ganho).slice(0, 3);
    const corte = (r, est, min, tot) => `<div class="ed-corte"><p><span>${r}</span><b>${Math.round(est)} de ${tot} (mínimo ${min})</b></p><div class="ed-trilho" aria-hidden="true"><i style="width:${Math.min(100, est / tot * 100)}%"></i><u style="left:${min / tot * 100}%"></u></div></div>`;
    const qt = (x) => D.filter(d => d.m === x).reduce((a, d) => a + d.q, 0);
    painel.innerHTML = `<div class="ed-k">
      ${kpi(k.cobertura + "%", "do edital coberto", "Cada tópico conta pelos pontos da disciplina")}
      ${kpi(`${k.feitos}/${k.n}`, "tópicos estudados", k.falta ? `${k.falta === 1 ? "Falta" : "Faltam"} ${k.falta}` : "Tudo estudado: agora é revisar")}
      ${kpi(k.r ? pct(k.a, k.r) + "%" : "–", "de acerto", k.r ? `${pl(k.a, "certa", "certas")} e ${pl(k.r - k.a, "errada", "erradas")}` : "Registre questões nos tópicos", k.r >= 10 ? cor(k.a / k.r, .8, .6) : "")}
      ${kpi(k.dias, k.dias === 1 ? "dia até a prova" : "dias até a prova", k.dias ? "Data provável: " + curta(C.prova) + "/" + C.prova.slice(0, 4) : "A data prevista já chegou")}
      ${kpi(k.semana, "tópicos nos últimos 7 dias", k.falta && k.dias ? `Ritmo necessário: ${k.precisa} por semana` : "Meta de teoria concluída", k.maduro && k.falta && k.dias ? cor(k.semana / k.precisa, 1, .6) : "")}
      ${kpi(k.rev.length, k.rev.length === 1 ? "revisão para hoje" : "revisões para hoje", "Cada tópico volta em 1, 7 e 30 dias", k.feitos ? (k.rev.length > 10 ? "ed-ruim" : k.rev.length ? "ed-med" : "ed-bom") : "")}
      ${kpi(k.dq + "/14", "dias com estudo", "Constância nas últimas duas semanas", k.maduro ? cor(k.dq, 10, 5) : "")}
      ${kpi(k.comDados ? Math.round(k.pontos) : "–", `nota estimada, de ${C.objetiva}`, k.comDados ? `Com questões em ${k.comDados} de ${D.length} disciplinas` : "Aparece quando você registrar questões")}
    </div><div class="ed-2">
      <div class="ed-b ed-m"><h3>Missão de hoje</h3>${m.length ? `<ol>${m.map(x => `<li><button type="button" data-ir="${x.t.id}"><small>${x.tipo} · ${esc(D[x.t.d].n)}</small>${esc(nome(x.t))}</button></li>`).join("")}</ol>` : "<p>Tudo em dia. Aproveite para resolver questões.</p>"}</div>
      <div class="ed-b"><h3>Você passaria no corte?</h3>${k.comDados ? corte("Gerais", k.est.g, C.corte.g, qt("g")) + corte("Específicas", k.est.e, C.corte.e, qt("e")) + `<p>É uma estimativa, não uma previsão. Disciplina sem questões entra como chute: 1 acerto em 5.</p>` : "<p>Resolva questões, registre no tópico e veja aqui se você já alcança o mínimo em cada parte.</p>"}</div>
      <div class="ed-b"><h3>Onde você ganha mais pontos</h3><ol>${ganhar.map((d, i) => `<li>${i + 1}. <a href="#d${d.i + 1}" data-abre="${d.i}">${esc(d.n)}</a></li>`).join("")}</ol></div>
      <div class="ed-b"><h3>O que pede atenção</h3><p>${pior && pior.a / pior.r < .7 ? `<b>${esc(pior.n)}</b> está com ${pct(pior.a, pior.r)}% de acerto. Volte à teoria e refaça questões.` : pior ? "Nenhuma disciplina com 5 questões ou mais está abaixo de 70%. Siga assim." : "Registre pelo menos 5 questões em uma disciplina para ver seu ponto fraco."}</p></div>
    </div><div class="ed-dados"><span>Guardado só neste navegador.</span><button type="button" data-baixar>Baixar cópia</button><button type="button" data-trazer>Restaurar cópia</button><button type="button" data-zerar>Apagar tudo</button><input type="file" accept="application/json" hidden></div><div data-conf></div>`;
    D.forEach(d => { const p = Math.round(d.f / d.ts.length * 100); $("[data-dp]", d.el).textContent = p + "%"; $(".ed-barra i", d.el).style.width = p + "%"; });
    T.forEach(linha); filtrar();
  }

  function linha(t) {
    const v = V(t.id), c = $("input[type=checkbox]", t.li), rv = paraRevisar(v);
    c.checked = !!v.d; t.li.classList.toggle("ok", !!v.d);
    $(".ed-ac", t.li).innerHTML = (rv ? '<button type="button" class="rev" data-rev>Revisei</button>' : v.d && v.px ? `<span>revisar ${curta(v.px)}</span>` : v.d ? "<span>revisões feitas</span>" : "")
      + (v.r ? `<span class="${nota(v.r, v.a)}">${v.a}/${v.r} certas</span>` : "") + '<button type="button" data-reg>Registrar questões</button>';
  }
  function filtrar() {
    let algum = false;
    T.forEach(t => { const v = V(t.id); t.ve = !filtro || (filtro === "falta" ? !v.d : filtro === "revisar" ? paraRevisar(v) : v.r && v.a / v.r < .7); t.li.hidden = !t.ve; });
    D.forEach(d => { const n = d.ts.some(t => t.ve); d.el.hidden = !n; algum = algum || n; if (!filtro) $$(".ed-sub", d.el).forEach(s => s.hidden = false); else $$(".ed-sub", d.el).forEach(s => { let x = s.nextElementSibling, ve = false; while (x && !x.classList.contains("ed-sub")) { ve = ve || !x.hidden; x = x.nextElementSibling; } s.hidden = !ve; }); });
    $(".ed-vazio").hidden = algum;
  }
  const mudou = () => { salvar(); pintar(); };

  document.addEventListener("change", (ev) => {
    const li = ev.target.closest(".ed-t");
    if (li && ev.target.type === "checkbox") {
      const id = li.dataset.t, v = E.t[id] = V(id);
      if (ev.target.checked) { v.d = hoje(); v.et = 1; v.px = soma(hoje(), 1); registrar(0, 1); track && track("edital_topico", { cargo: C.id }); }
      else { const l = E.log[v.d]; if (l) l[0] = Math.max(0, l[0] - 1); delete v.d; delete v.et; delete v.px; if (!v.r) delete E.t[id]; }
      mudou();
    }
    if (ev.target.matches(".ed-dados input")) {
      const f = ev.target.files[0]; if (!f) return;
      f.text().then(s => {
        const x = JSON.parse(s), n = { t: {}, log: {} }, dia = /^\d{4}-\d\d-\d\d$/, int = (z) => Number.isInteger(z) && z >= 0 && z < 1e6;
        if (!x || typeof x.t !== "object" || typeof x.log !== "object") throw 0;
        for (const [id, v] of Object.entries(x.t)) { if (!/^[0-9a-f]{8}\d*$/.test(id)) continue; const o = {}; if (dia.test(v.d)) { o.d = v.d; if (dia.test(v.px)) { o.px = v.px; o.et = [1, 2, 3].includes(v.et) ? v.et : 1; } } if (int(v.r) && int(v.a) && v.a <= v.r && v.r) { o.r = v.r; o.a = v.a; } if (Object.keys(o).length) n.t[id] = o; }
        for (const [d, l] of Object.entries(x.log)) if (dia.test(d) && Array.isArray(l) && l.length === 4 && l.every(int)) n.log[d] = l;
        if (!Object.keys(n.t).length) throw 0;
        E = n; mudou(); toast && toast("Progresso restaurado.");
      }).catch(() => toast && toast("Este arquivo não é uma cópia do seu painel."));
    }
  });

  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("button, [data-abre]"); if (!b) return; const d = b.dataset, li = b.closest(".ed-t");
    if ("f" in d && b.closest(".ed-filtro")) { filtro = d.f; $$(".ed-filtro button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); filtrar(); if (filtro) D.forEach(x => { if (!x.el.hidden) x.el.open = true; }); }
    else if (d.ir) {
      const t = T.find(x => x.id === d.ir); if (t.li.hidden) $('.ed-filtro [data-f=""]').click();
      D[t.d].el.open = true; t.li.scrollIntoView({ block: "center" }); t.li.classList.add("foco"); $("input", t.li).focus({ preventScroll: true }); setTimeout(() => t.li.classList.remove("foco"), 2500);
    }
    else if (d.abre) D[+d.abre].el.open = true;
    else if (li && "rev" in d) { const v = E.t[li.dataset.t]; if (v.et >= 3) { delete v.px; delete v.et; } else { v.px = soma(hoje(), v.et === 1 ? 7 : 30); v.et++; } registrar(3, 1); mudou(); }
    else if (li && "reg" in d) {
      const aberto = $(".ed-form", li); if (aberto) { aberto.remove(); return; }
      li.insertAdjacentHTML("beforeend", '<form class="ed-form" novalidate><label>Resolvi<input name="r" type="number" inputmode="numeric" min="1" max="500"></label><label>Acertei<input name="a" type="number" inputmode="numeric" min="0" max="500"></label><button class="g">Somar</button>' + (V(li.dataset.t).r ? '<button type="button" data-limpa>Zerar questões</button>' : "") + '<em role="alert" hidden></em></form>');
      $("[name=r]", li).focus();
    }
    else if (li && "limpa" in d) { const v = E.t[li.dataset.t]; delete v.r; delete v.a; if (!v.d) delete E.t[li.dataset.t]; $(".ed-form", li).remove(); mudou(); }
    else if ("baixar" in d) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(E)], { type: "application/json" })); a.download = `meu-painel-${hoje()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
    else if ("trazer" in d) $(".ed-dados input").click();
    else if ("zerar" in d) $("[data-conf]").innerHTML = '<p>Apagar seu progresso em todos os cargos deste navegador? Não dá para desfazer.</p><button type="button" class="btn btn-ghost" data-simzera>Sim, apagar</button> <button type="button" class="btn btn-ghost" data-naozera>Cancelar</button>';
    else if ("naozera" in d) $("[data-conf]").innerHTML = "";
    else if ("simzera" in d) { E = { t: {}, log: {} }; mudou(); }
  });
  document.addEventListener("submit", (ev) => {
    const f = ev.target.closest(".ed-form"); if (!f) return; ev.preventDefault();
    const r = Number(f.r.value), a = Number(f.a.value), er = $("em", f), ruim = !Number.isInteger(r) || r < 1 || r > 500 ? "Diga quantas questões você resolveu." : f.a.value === "" || !Number.isInteger(a) || a < 0 || a > r ? "Os acertos vão de zero até o total resolvido." : "";
    if (ruim) { er.textContent = ruim; er.hidden = false; return; }
    const id = f.closest(".ed-t").dataset.t, v = E.t[id] = V(id); v.r = (v.r || 0) + r; v.a = (v.a || 0) + a; registrar(1, r); registrar(2, a); f.remove(); track && track("edital_questoes", { cargo: C.id }); mudou();
  });
  addEventListener("storage", (ev) => { if (ev.key === CHAVE) { E = ler(); pintar(); } });
  if (/^#d\d+$/.test(location.hash)) { const x = $(location.hash); if (x) x.open = true; }
  pintar(); doSite();
})();

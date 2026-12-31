/* Cronograma de estudos por cargo. Expõe window.CRONO = { gerar, montar }.
   Estrutura inspirada no que os grandes cursos pedem: matérias, ordem, disponibilidade por dia, início e término, com aviso quando não cabe no prazo.
   Conta: 85% do tempo vai para tópicos novos e 15% para revisões. Entre os tópicos, metade do tempo é dividida por igual e metade segue os pontos
   da disciplina na prova. Cada tópico fica entre 15 minutos e 2 horas e ocupa no máximo 70% de um dia médio, para não pesar um dia só.
   Guardado em rb_edital, em c[cargo] = { h: [minutos de dom a sáb], i: início, f: término, m: matérias por dia, o: ordem, x: [disciplinas fora], hr: horário, g: número da geração, l: [[idTopico, dia, minutos]], fim } */
(() => {
  "use strict";
  const DIA = 864e5, NOVO = .85, MIN = 15, MAX = 120;
  const soma = (d, n) => new Date(Date.parse(d + "T12:00:00Z") + n * DIA).toISOString().slice(0, 10), sem = (d) => new Date(d + "T12:00:00Z").getUTCDay();

  /* disc: [{ i, n, pts, ts: [ids] }], só com o que falta estudar. limite: véspera da prova */
  function gerar(cfg, disc, limite) {
    const ds = disc.filter(d => !cfg.x.includes(d.i) && d.ts.length), nt = ds.reduce((a, d) => a + d.ts.length, 0), dias = [];
    for (let d = cfg.i, k = 0; d <= limite && k < 800; d = soma(d, 1), k++) if (cfg.h[sem(d)]) dias.push([d, cfg.h[sem(d)] * NOVO]);
    const noPrazo = dias.filter(x => x[0] <= cfg.f), U = noPrazo.reduce((a, x) => a + x[1], 0), cabe = Math.max(MIN, Math.min(MAX, .7 * U / (noPrazo.length || 1))), piso = Math.min(MIN, cabe);
    if (!nt || !noPrazo.length) return { l: [], nt, dias: noPrazo.length, util: U, ok: !!noPrazo.length, disc: [] };
    // Tempo de cada tópico, com repartição do que sobra ou falta nos limites
    const P = ds.reduce((a, d) => a + d.pts, 0), t = ds.map(d => .5 / nt + .5 * d.pts / P / d.ts.length); let min = ds.map(() => 0), livre = new Set(ds.keys()), resta = U;
    for (let v = 0; v < 12 && livre.size; v++) {
      const w = [...livre].reduce((a, i) => a + t[i] * ds[i].ts.length, 0); let mexeu = false;
      const prova = [...livre].map(i => [i, resta * t[i] / w]), baixo = prova.filter(x => x[1] < piso), alto = prova.filter(x => x[1] > cabe), fora = baixo.length ? baixo : alto;
      fora.forEach(([i]) => { min[i] = baixo.length ? piso : cabe; livre.delete(i); resta -= min[i] * ds[i].ts.length; mexeu = true; });
      if (!mexeu) { prova.forEach(([i, x]) => min[i] = x); break; }
      if (resta <= 0) { livre.forEach(i => min[i] = piso); break; }
    }
    const total = ds.reduce((a, d, i) => a + min[i] * d.ts.length, 0), ok = total <= U * 1.001;
    // Ordem: alternar matérias (padrão), uma por vez pela que vale mais, ou a ordem do edital
    const fila = [], por = U / noPrazo.length / Math.max(1, cfg.m), F = ds.map((d, i) => ({ i, ts: [...d.ts], n: d.ts.length, pts: d.pts }));
    if (cfg.o === "alterna") {
      let ult = [];
      while (F.some(f => f.ts.length)) {
        const pode = F.filter(f => f.ts.length), novos = pode.filter(f => !ult.includes(f.i)), f = (novos.length ? novos : pode).sort((a, b) => (1 - a.ts.length / a.n) - (1 - b.ts.length / b.n) || b.pts - a.pts)[0];
        let g = 0; do { fila.push([f.ts.shift(), min[f.i]]); g += min[f.i]; } while (f.ts.length && g + min[f.i] / 2 <= por);
        ult = [...ult, f.i].slice(-Math.max(1, cfg.m - 1));
      }
    } else (cfg.o === "pontos" ? [...F].sort((a, b) => b.pts - a.pts) : F).forEach(f => f.ts.forEach(id => fila.push([id, min[f.i]])));
    // Cada tópico cai no dia em que está o meio do seu tempo: assim a sobra de um dia não se acumula
    const l = []; let k = 0, ate = dias[0][1], pos = 0, fora = 0;
    fila.forEach(([id, m]) => { const meio = pos + m / 2; while (k < dias.length && meio > ate + 1e-6) { k++; if (k < dias.length) ate += dias[k][1]; } if (k < dias.length) l.push([id, dias[k][0], Math.max(5, Math.round(m / 5) * 5)]); else fora++; pos += m; });
    return { l, nt, ok, fora, dias: noPrazo.length, util: U, fim: l.length ? l[l.length - 1][1] : "", media: total / nt, falta: ok ? 0 : total / U,
      disc: ds.map((d, i) => ({ n: d.n, i: d.i, q: d.ts.length, min: min[i], tot: min[i] * d.ts.length })) };
  }

  /* Tela. ctx: { C, D, E(), V(id), porId, hoje, salvar(), pintar(), acoes(t), nome(t), raiz } */
  function montar(ctx) {
    const { $, $$, esc, track, toast } = window.RB, { C, D, raiz } = ctx, NOMES = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"], CHEIO = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
    const br = (d) => d.slice(8) + "/" + d.slice(5, 7), brA = (d) => br(d) + "/" + d.slice(0, 4), dur = (m) => { m = Math.round(m); return m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`; };
    const limite = soma(C.prova, -1), atual = () => (ctx.E().c || {})[C.id];
    let editando = false, vista = "semana", dia = ctx.hoje(), R = null;
    const pendentes = () => D.map(d => ({ i: d.i, n: d.n, pts: d.q * d.p, ts: d.ts.filter(t => !ctx.V(t.id).d).map(t => t.id) }));
    const padrao = () => { const h = ctx.hoje(), f = soma(C.prova, -14); return { h: [0, 120, 120, 120, 120, 120, 120], i: h, f: f > h ? f : limite, m: 2, o: "alterna", x: [], hr: "" }; };
    const guardar = (cfg) => {
      const r = gerar(cfg, pendentes(), limite); if (!r.l.length) { toast && toast("Não há tempo ou tópicos para montar o cronograma."); return false; }
      const E = ctx.E(), a = atual(); E.c = E.c || {}; E.c[C.id] = { h: cfg.h, i: cfg.i, f: cfg.f, m: cfg.m, o: cfg.o, x: cfg.x, hr: cfg.hr, g: ((a && a.g) || 0) + 1, l: r.l, fim: r.fim, md: Math.round(r.media), ok: r.ok ? 1 : 0 };
      editando = false; dia = ctx.hoje(); vista = "semana"; ctx.salvar(); ctx.pintar(); track && track("cronograma", { cargo: C.id }); return true;
    };

    const horas = (v, id, rot) => `<select ${id} aria-label="${rot}">${[0, 30, 60, 90, 120, 150, 180, 210, 240, 300, 360, 420, 480, 600].map(x => `<option value="${x}"${x === v ? " selected" : ""}>${x ? dur(x) : "Folga"}</option>`).join("")}</select>`;
    function resumo() {
      const r = gerar(R, pendentes(), limite), s = R.h.reduce((a, x) => a + x, 0), alvo = $("[data-cr-res]", raiz); if (!alvo) return;
      const nd = R.h.filter(Boolean).length;
      if (!nd) return void (alvo.innerHTML = '<p class="cr-al">Escolha pelo menos um dia da semana.</p>');
      if (R.i > R.f) return void (alvo.innerHTML = '<p class="cr-al">A data de término precisa vir depois da data de início.</p>');
      if (!r.l.length) return void (alvo.innerHTML = '<p class="cr-al">Não sobrou nenhum dia ou tópico para distribuir. Confira as datas e as matérias.</p>');
      alvo.innerHTML = `<div class="cr-num"><p><b>${dur(r.media)}</b><span>em média por tópico</span></p><p><b>${(r.nt / r.dias).toFixed(1).replace(".", ",")}</b><span>tópicos por dia de estudo</span></p><p><b>${dur(s)}</b><span>por semana, em ${nd} ${nd === 1 ? "dia" : "dias"}</span></p><p><b>${brA(r.fim)}</b><span>último tópico novo</span></p></div>
        ${r.ok ? r.fim < soma(R.f, -10) ? `<p class="cr-bom">Sobra tempo: depois de ${br(r.fim)}, use os dias para questões e simulados.</p>` : r.media < 25 ? '<p class="cr-al">Cabe no prazo, mas o ritmo é apertado. Se puder, aumente as horas ou deixe de fora a matéria que você já domina.</p>' : '<p class="cr-bom">Cabe no prazo que você escolheu.</p>'
          : `<p class="cr-al">Não cabe até ${br(R.f)}, mesmo com 15 minutos por tópico. Seriam necessárias cerca de ${dur(Math.ceil(s * r.falta / 30) * 30)} por semana.${r.fora ? ` ${r.fora} tópicos ficariam sem data antes da prova.` : ` Neste ritmo, o último tópico fica para ${br(r.fim)}.`}</p>`}
        <details><summary>Tempo de cada matéria</summary><table class="tbl"><thead><tr><th>Matéria</th><th>Tópicos</th><th>Por tópico</th><th>Total</th></tr></thead><tbody>${r.disc.map(d => `<tr><td>${esc(d.n)}</td><td>${d.q}</td><td>${dur(d.min)}</td><td>${dur(d.tot)}</td></tr>`).join("")}</tbody></table>
        <p class="ed-nota">De cada hora, 51 minutos vão para tópicos novos e 9 para revisões. Metade do tempo é igual para todos os tópicos; a outra metade segue os pontos da matéria na prova.</p></details>`;
    }
    function formulario() {
      const a = atual(); R = R || (a ? { h: [...a.h], i: ctx.hoje(), f: a.f < ctx.hoje() ? limite : a.f, m: a.m, o: a.o, x: [...a.x], hr: a.hr || "" } : padrao());
      const comum = R.h.find(Boolean) || 120, igual = R.h.every(x => !x || x === comum);
      return `<form class="cr-form" novalidate>
        <fieldset><legend>1. Quando você estuda?</legend>
          <div class="cr-l2"><label>Horas por dia${horas(comum, 'data-cr="todos"', "Horas por dia")}</label><label>Horário de início (opcional)<input type="time" data-cr="hr" value="${esc(R.hr)}"></label></div>
          <div class="cr-dias" role="group" aria-label="Dias da semana">${[1, 2, 3, 4, 5, 6, 0].map(i => `<button type="button" data-cr-dia="${i}" aria-pressed="${!!R.h[i]}" aria-label="${CHEIO[i]}">${NOMES[i]}</button>`).join("")}</div>
          <details${igual ? "" : " open"}><summary>Horas diferentes em cada dia</summary><div class="cr-l7">${[1, 2, 3, 4, 5, 6, 0].map(i => `<label>${CHEIO[i]}${horas(R.h[i], `data-cr-h="${i}"`, "Horas de " + CHEIO[i])}</label>`).join("")}</div></details></fieldset>
        <fieldset><legend>2. De quando até quando?</legend><div class="cr-l2"><label>Início<input type="date" data-cr="i" value="${R.i}" min="${ctx.hoje()}" max="${limite}"></label><label>Término dos tópicos novos<input type="date" data-cr="f" value="${R.f}" min="${ctx.hoje()}" max="${limite}"></label></div>
          <p class="ed-nota">Sugerimos terminar 14 dias antes da prova (${br(C.prova)}) e usar o fim só para revisar.</p></fieldset>
        <fieldset><legend>3. Como organizar as matérias?</legend><div class="cr-l2"><label>Ordem<select data-cr="o">${[["alterna", "Alternar matérias (recomendado)"], ["pontos", "Uma por vez, da que vale mais"], ["edital", "Na ordem do edital"]].map(x => `<option value="${x[0]}"${R.o === x[0] ? " selected" : ""}>${x[1]}</option>`).join("")}</select></label>
          <label>Matérias por dia<select data-cr="m"${R.o === "alterna" ? "" : " disabled"}>${[1, 2, 3, 4].map(x => `<option${R.m === x ? " selected" : ""}>${x}</option>`).join("")}</select></label></div>
          <details><summary>Escolher matérias (${D.length - R.x.length} de ${D.length})</summary><div class="cr-mat">${D.map(d => `<label><input type="checkbox" data-cr-x="${d.i}"${R.x.includes(d.i) ? "" : " checked"}><span>${esc(d.n)}</span></label>`).join("")}</div></details></fieldset>
        <div class="cr-res" data-cr-res aria-live="polite"></div>
        <div class="cta-row"><button type="submit" class="btn btn-primary">${a ? "Salvar novo cronograma" : "Criar meu cronograma"}</button><button type="button" class="btn btn-ghost" data-cr-b="cancela">Cancelar</button></div>
        ${a ? '<p class="ed-nota">O que você já marcou como estudado continua marcado. O resto é distribuído de novo.</p>' : ""}</form>`;
    }

    const item = (id, m) => { const t = ctx.porId.get(id); if (!t) return ""; const ok = !!ctx.V(id).d; return `<li class="${ok ? "ok" : ""}"><p><small>${ok ? "✓ Estudado" : dur(m)} · ${esc(D[t.d].n)}</small><span>${esc(ctx.nome(t))}</span></p><div class="ed-ac">${ctx.acoes(t)}</div></li>`; };
    const doDia = (c, d) => c.l.filter(x => x[1] === d);
    const caixa = (c, d) => {
      const l = doDia(c, d), h = c.h[sem(d)], hj = d === ctx.hoje();
      return `<section class="cr-dia${hj ? " hoje" : ""}"><h4>${hj ? "Hoje, " : ""}${CHEIO[sem(d)]}, ${br(d)}<small>${h && d >= c.i ? `${dur(h)} de estudo${c.hr ? `, às ${esc(c.hr)}` : ""}` : "folga"}</small></h4>${l.length ? `<ol>${l.map(x => item(x[0], x[2])).join("")}</ol><p class="ed-nota">Reserve ${dur(h * .15)} para as revisões.</p>` : h && d >= c.i ? `<p>${d > c.fim ? "Dia livre de matéria nova: revise, refaça questões erradas e treine a escrita." : "Sem tópico novo: aproveite para resolver questões do que você já viu."}</p>` : ""}</section>`;
    };
    function calendario(c) {
      if (vista === "dia") return caixa(c, dia);
      if (vista === "semana") { const s = soma(dia, -((sem(dia) + 6) % 7)); return [0, 1, 2, 3, 4, 5, 6].map(n => soma(s, n)).filter(d => (d >= c.i && c.h[sem(d)]) || doDia(c, d).length || d === ctx.hoje()).map(d => caixa(c, d)).join("") || `<p class="ed-nota">Seu cronograma começa em ${br(c.i)}.</p>`; }
      const p = dia.slice(0, 8) + "01", ini = soma(p, -((sem(p) + 6) % 7)); let g = "";
      for (let n = 0; n < 42; n++) { const d = soma(ini, n); if (n >= 35 && d.slice(0, 7) !== p.slice(0, 7)) break; const l = doDia(c, d), f = l.filter(x => ctx.V(x[0]).d).length, st = !l.length ? "" : f === l.length ? "ok" : d < ctx.hoje() ? "atr" : "tem";
        g += d.slice(0, 7) !== p.slice(0, 7) ? '<span></span>' : `<button type="button" data-cr-ver="${d}" class="${st}${d === ctx.hoje() ? " hoje" : ""}" aria-label="${br(d)}: ${l.length} tópicos, ${f} estudados"><b>${+d.slice(8)}</b>${l.length ? `<small>${f}/${l.length}</small>` : ""}</button>`; }
      return `<div class="cr-mes"><i>seg</i><i>ter</i><i>qua</i><i>qui</i><i>sex</i><i>sáb</i><i>dom</i>${g}</div><p class="ed-nota">Verde: tudo estudado. Amarelo: ficou para trás. Toque em um dia para abrir.</p>`;
    }
    const agenda = (c) => {
      const s = [["SU", 0], ["MO", 1], ["TU", 2], ["WE", 3], ["TH", 4], ["FR", 5], ["SA", 6]].filter(x => c.h[x[1]]), h0 = ctx.hoje() > c.i ? ctx.hoje() : c.i; let d = h0; while (!c.h[sem(d)]) d = soma(d, 1);
      const m = c.h[sem(d)], [hh, mm] = c.hr.split(":").map(Number), z = (x) => String(x).padStart(2, "0"), fim = Math.min(1439, hh * 60 + mm + m), dt = d.replace(/-/g, "");
      return "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: `Estudar: ${C.nome}`, dates: `${dt}T${z(hh)}${z(mm)}00/${dt}T${z(Math.floor(fim / 60))}${z(fim % 60)}00`, ctz: "America/Sao_Paulo", recur: `RRULE:FREQ=WEEKLY;BYDAY=${s.map(x => x[0]).join(",")};UNTIL=${c.f.replace(/-/g, "")}T235959Z`, details: `Missão do dia: https://raphaelbarreto.com.br/concursos/${C.url}/#painel` });
    };
    function pintar() {
      const c = atual();
      if (editando) { if (!$(".cr-form", raiz)) { raiz.innerHTML = formulario(); resumo(); } return; }
      R = null;
      if (!c) { raiz.innerHTML = `<div class="cr-novo"><p><b>Diga quanto tempo você tem. O site distribui os ${D.reduce((a, d) => a + d.ts.length, 0)} tópicos até a prova.</b><span>Cada dia mostra o que estudar, com os botões de questões, infográfico e fonte. A Missão de hoje passa a seguir o seu cronograma.</span></p>
        <div class="cta-row"><button type="button" class="btn btn-primary" data-cr-b="editar">Montar do meu jeito</button><button type="button" class="btn btn-ghost" data-cr-b="rapido">Criar com 1 clique</button></div><p class="ed-nota">Com 1 clique: 2 horas por dia, de segunda a sábado, alternando duas matérias por dia. Dá para mudar depois.</p></div>`; return; }
      const h = ctx.hoje(), feitos = c.l.filter(x => ctx.V(x[0]).d).length, atr = c.l.filter(x => x[1] < h && !ctx.V(x[0]).d).length, prev = c.l.filter(x => x[1] <= h).length;
      const rot = vista === "dia" ? brA(dia) : vista === "mes" ? new Date(dia + "T12:00:00Z").toLocaleDateString("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" }) : (() => { const s = soma(dia, -((sem(dia) + 6) % 7)); return `${br(s)} a ${br(soma(s, 6))}`; })();
      raiz.innerHTML = `<div class="cr-topo"><p><b>${feitos} de ${c.l.length} tópicos do cronograma estudados</b><span>${dur(c.h.reduce((a, x) => a + x, 0))} por semana · média de ${dur(c.md)} por tópico · termina em ${brA(c.fim)}</span></p><span class="ed-barra" aria-hidden="true"><i style="width:${feitos / c.l.length * 100}%"></i></span>
        <div class="cta-row"><button type="button" class="btn btn-ghost" data-cr-b="editar">Editar</button>${c.hr ? `<a class="btn btn-ghost" href="${esc(agenda(c))}" target="_blank" rel="noopener nofollow">Pôr no Google Agenda ↗</a>` : ""}<button type="button" class="btn btn-ghost" data-cr-b="apagar">Apagar</button></div><div data-cr-conf></div></div>
        ${atr ? `<div class="cr-atr"><p><b>${atr} ${atr === 1 ? "tópico ficou" : "tópicos ficaram"} para trás.</b> Reorganizar distribui tudo de hoje em diante, sem mexer no que você já estudou.</p><button type="button" class="btn btn-primary" data-cr-b="refazer">Reorganizar a partir de hoje</button></div>` : prev && feitos >= prev ? '<p class="cr-bom">Você está em dia com o cronograma.</p>' : ""}
        <div class="cr-nav"><div class="cr-vista" role="group" aria-label="Ver por">${[["dia", "Dia"], ["semana", "Semana"], ["mes", "Mês"]].map(x => `<button type="button" data-cr-v="${x[0]}" aria-pressed="${vista === x[0]}">${x[1]}</button>`).join("")}</div><div><button type="button" data-cr-p="-1" aria-label="Anterior">‹</button><b>${rot}</b><button type="button" data-cr-p="1" aria-label="Próximo">›</button>${dia === h ? "" : '<button type="button" data-cr-p="0">Hoje</button>'}</div></div>${calendario(c)}`;
    }
    const abrir = () => { if (window.CONTA.preparar) window.CONTA.preparar(); editando = true; R = null; raiz.innerHTML = ""; pintar(); raiz.closest("section").scrollIntoView({ block: "start" }); };

    raiz.addEventListener("submit", (e) => { e.preventDefault(); if (guardar(R)) { raiz.closest("section").scrollIntoView({ block: "start" }); toast && toast("Cronograma pronto. A Missão de hoje já mudou."); ctx.criou && ctx.criou(); } });
    raiz.addEventListener("change", (e) => {
      const x = e.target, d = x.dataset; if (!R) return;
      if (d.cr === "todos") { R.h = R.h.map(v => v ? +x.value : 0); if (!+x.value) x.value = "0"; $$("[data-cr-h]", raiz).forEach(s => s.value = R.h[+s.dataset.crH]); $$("[data-cr-dia]", raiz).forEach(b => b.setAttribute("aria-pressed", !!R.h[+b.dataset.crDia])); }
      else if (d.crH) { R.h[+d.crH] = +x.value; $(`[data-cr-dia="${d.crH}"]`, raiz).setAttribute("aria-pressed", !!+x.value); }
      else if (d.cr === "i" || d.cr === "f") { if (/^\d{4}-\d\d-\d\d$/.test(x.value)) R[d.cr] = d.cr === "i" && x.value < ctx.hoje() ? ctx.hoje() : x.value > limite ? limite : x.value; }
      else if (d.cr === "hr") R.hr = /^\d\d:\d\d$/.test(x.value) ? x.value : "";
      else if (d.cr === "o") { R.o = x.value; $('[data-cr="m"]', raiz).disabled = R.o !== "alterna"; }
      else if (d.cr === "m") R.m = +x.value;
      else if (d.crX) { R.x = x.checked ? R.x.filter(i => i !== +d.crX) : [...R.x, +d.crX]; x.closest("details").querySelector("summary").textContent = `Escolher matérias (${D.length - R.x.length} de ${D.length})`; }
      resumo();
    });
    raiz.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return; const d = b.dataset, a = d.crB;
      if (d.crDia) { const i = +d.crDia, v = +$('[data-cr="todos"]', raiz).value || 120; R.h[i] = R.h[i] ? 0 : v; b.setAttribute("aria-pressed", !!R.h[i]); $(`[data-cr-h="${i}"]`, raiz).value = R.h[i]; resumo(); }
      else if (d.crV) { vista = d.crV; pintar(); }
      else if (d.crVer) { vista = "dia"; dia = d.crVer; pintar(); }
      else if (d.crP) { const n = +d.crP; if (!n) dia = ctx.hoje(); else if (vista === "mes") { const x = new Date(dia.slice(0, 8) + "01T12:00:00Z"); x.setUTCMonth(x.getUTCMonth() + n); dia = x.toISOString().slice(0, 10); } else dia = soma(dia, vista === "semana" ? 7 * n : n); pintar(); }
      else if (a === "editar") abrir();
      else if (a === "cancela") { editando = false; pintar(); }
      else if (a === "rapido") { if (guardar(padrao())) { toast && toast("Cronograma pronto. A Missão de hoje já mudou."); ctx.criou && ctx.criou(); } }
      else if (a === "refazer") { const c = atual(); if (guardar({ ...c, i: ctx.hoje(), f: c.f < ctx.hoje() ? limite : c.f })) toast && toast("Cronograma reorganizado."); }
      else if (a === "apagar") $("[data-cr-conf]", raiz).innerHTML = '<p>Apagar este cronograma? O que você já estudou continua marcado.</p><button type="button" class="btn btn-ghost" data-cr-b="sim">Sim, apagar</button> <button type="button" class="btn btn-ghost" data-cr-b="nao">Cancelar</button>';
      else if (a === "nao") $("[data-cr-conf]", raiz).innerHTML = "";
      else if (a === "sim") { delete ctx.E().c[C.id]; ctx.salvar(); ctx.pintar(); }
    });
    return { pintar, abrir, atual, dur, refazer: () => $('[data-cr-b="refazer"]', raiz) && $('[data-cr-b="refazer"]', raiz).click() };
  }
  window.CRONO = { gerar, montar };
})();

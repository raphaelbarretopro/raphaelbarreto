/* Painel de estudos da página de cada cargo. Fica neste navegador, em rb_edital:
   { t: { idTopico: { d: dia estudado, et: etapa da revisão, px: próxima revisão } }, log: { dia: [tópicos, questões, acertos, revisões] }, m: missão do dia por cargo,
     c: cronograma por cargo (ver cronograma.js), at: hora da última mudança, u: conta com que foi sincronizado }
   Com login, a mesma cópia fica na conta (tabela paineis, em supabase/questoes.sql).
   Questões: cada tópico traz os assuntos que cobra (data-a, vindos de ferramentas/temas.py). Cruzamos com o índice do banco e com as respostas
   da pessoa (rb_questoes ou a conta). Questão nova com assunto do catálogo aparece aqui sem mexer nesta página.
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
  let E = ler(), filtro = "", origem = "", banco = null, feitas = {}, falhou = false;
  const salvar = () => { E.at = Date.now(); gravarLocal(); subir(); };
  const gravarLocal = () => { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch (e) { if (!falhou) { falhou = true; toast && toast("Este navegador não deixou guardar seu progresso."); } } };
  /* Conta: ao entrar, junta o que havia neste navegador com o que está na conta; depois disso vale a cópia mais recente */
  let espera, naConta = false;
  const subir = () => { if (!naConta) return; clearTimeout(espera); espera = setTimeout(() => window.CONTA.rpc("painel_salvar", { p_dados: E }).catch(() => {}), 1200); };
  async function sincronizar() {
    const u = window.CONTA.usuario(); if (!u) { naConta = false; return; }
    if (naConta) return;
    try {
      const r = await window.CONTA.rpc("painel_abrir"), vazio = { t: {}, log: {} }, dela = r && r.t && r.log ? r : null;
      if (E.u && E.u !== u.email) E = dela || vazio;                                     // outra pessoa usou este navegador
      else if (dela && !E.u) {
        const log = { ...dela.log }; Object.entries(E.log).forEach(([d, l]) => log[d] = log[d] ? log[d].map((x, i) => Math.max(x, l[i])) : l);
        E = { t: { ...dela.t, ...E.t }, log, c: { ...dela.c, ...E.c }, m: E.m || dela.m };
      } else if (dela && (dela.at || 0) > (E.at || 0)) E = dela;
      E.u = u.email; naConta = true; E.at = Date.now(); gravarLocal(); subir();
    } catch (e) {}
  }
  const registrar = (i, n) => { const l = E.log[hoje()] = E.log[hoje()] || [0, 0, 0, 0]; l[i] = Math.max(0, l[i] + n); };

  const nums = (s) => s ? s.split(",").map(Number) : [];
  const T = $$(".ed-t").map(li => ({ li, id: li.dataset.t, d: +li.closest(".ed-d").dataset.d, a: li.dataset.a.split(",").map(i => C.a[i]), f: nums(li.dataset.f).map(i => C.f[i]), r: nums(li.dataset.r).map(i => C.r[i]), q: [] }));
  const D = C.d.map((d, i) => ({ ...d, i, ts: T.filter(t => t.d === i), el: $(`.ed-d[data-d="${i}"]`), p: C.v || (d.m === "e" ? C.peso : 1) }));
  const V = (id) => E.t[id] || {}, paraRevisar = (v) => !!(v.d && v.px && v.px <= hoje());

  /* Liga o banco aos tópicos: questão -> banca do concurso -> assunto -> tópicos que cobram o assunto.
     Questão de outra banca nunca entra, nem no placar nem nos indicadores. */
  const ligar = () => {
    const por = {}, dela = banco.filter(q => q.banca === C.banca && (q.situacao || "valida") === "valida");
    $$(".ed-origem button").forEach(b => { const n = dela.filter(q => !b.dataset.o || q.origem === b.dataset.o).length; b.textContent = `${{ prova: "Provas reais", inedita: "Inéditas" }[b.dataset.o] || "Todas"} (${n})`; });
    dela.filter(q => !origem || q.origem === origem).forEach(q => (q.assuntos || [q.assunto]).forEach(a => (por[a] = por[a] || []).push(q.id)));
    T.forEach(t => t.q = [...new Set(t.a.flatMap(x => por[x] || []))]);
  };
  async function doBanco() {
    await sincronizar();
    try {
      let f = {};
      try { f = JSON.parse(localStorage.getItem("rb_questoes")) || {}; } catch (e) {}
      const conta = window.CONTA.usuario(), [indice, h] = await Promise.all([banco || window.CONTA.rpc("questoes_indice"), conta ? window.CONTA.rpc("meu_historico") : null]);
      if (h) { f = {}; h.questoes.forEach(x => f[x.id] = { ok: x.ok }); }
      banco = indice; feitas = f; ligar();
    } catch (e) { if (!banco) banco = false; }
    pintar();
  }
  const placar = (ids) => { const r = ids.filter(i => feitas[i]), a = r.filter(i => feitas[i].ok); return { n: ids.length, r: r.length, a: a.length }; };

  function conta() {
    const uso = new Set(), dias = Math.max(0, entre(hoje(), C.prova)), k = { dias, n: T.length, feitos: 0, rev: [], r: 0, a: 0, cob: 0, tot: 0, est: Object.fromEntries((C.blocos || ["g", "e"]).map(x => [x, 0])), comDados: 0 };
    D.forEach(d => {
      // Tópico marcado vale 100%. Sem marcar, as questões feitas enchem a barra aos poucos: 10 respostas completam (ou todas, se houver mais)
      d.f = 0; d.pr = d.ts.reduce((x, t) => { const p = placar(t.q); return x + (V(t.id).d ? 1 : p.r / Math.max(10, p.n)); }, 0) / d.ts.length;
      d.ts.forEach(t => { const v = V(t.id); if (v.d) d.f++; if (paraRevisar(v)) k.rev.push(t); });
      const ids = [...new Set(d.ts.flatMap(t => t.q))]; Object.assign(d, placar(ids), { n: d.n, tq: ids.length }); ids.forEach(i => uso.add(i));
      // Taxa puxada para o chute quando há poucas questões, para a estimativa não se empolgar: 1 em 5 na múltipla escolha.
      // Certo ou errado com desconto (C.ce): vale certas menos erradas, e o chute dá zero, como o item em branco
      d.tx = C.ce ? (2 * d.a - d.r) / (d.r + 2) : (d.a + 1) / (d.r + 5);
      k.feitos += d.f; k.tot += d.q * d.p; k.cob += d.q * d.p * d.pr; k.est[d.m] += d.q * d.tx; if (d.r) k.comDados++;
      d.ganho = d.q * d.p * (1 - (d.r ? d.tx : (C.ce ? 0 : .2) + .4 * d.f / d.ts.length)) / (C.v ? d.ts.length : 1);   // grupos com o mesmo valor: vale o ganho por tópico, e a matéria menor passa na frente
    });
    const geral = placar([...uso]); k.r = geral.r; k.a = geral.a; k.q = geral.n;
    k.cobertura = Math.round(k.cob / k.tot * 100); k.pontos = C.v ? Object.values(k.est).reduce((a, b) => a + b, 0) * C.v : k.est.g + k.est.e * C.peso;
    const util = Math.max(1, dias - 14); k.falta = k.n - k.feitos; k.precisa = dias ? Math.ceil(k.falta / util * 7) : 0;
    k.semana = 0; k.dq = 0; for (let i = 0; i < 14; i++) { const l = E.log[soma(hoje(), -i)]; if (!l) continue; if (i < 7) k.semana += l[0]; if (l[0] || l[1] || l[3]) k.dq++; }
    const ds = Object.keys(E.log).sort(); k.maduro = !!ds.length && entre(ds[0], hoje()) >= 6;   // sem cor de alerta na primeira semana
    return k;
  }

  const nome = (t) => { const s = $(C.v ? "label span b" : "label span", t.li).textContent.trim(); return s.length > 110 ? s.slice(0, 107).replace(/\s+\S*$/, "") + "…" : s; };
  /* Missão do dia: montada uma vez por dia e por cargo, e guardada em E.m[cargo] = { d: dia, n: meta, l: [[idTopico, "r" revisar ou "e" estudar]] }.
     Meta de tópicos novos: o que falta, dividido pelas semanas até 14 dias antes da prova, em 6 dias de estudo por semana (de 2 a 6 por dia).
     Escolha: primeiro o que sobrou da última missão; depois, um tópico de cada disciplina, começando por onde há mais pontos a ganhar.
     Disciplina que esteve na última missão perde a vez, para variar o estudo. */
  const metaDia = (k) => k.falta ? Math.min(6, Math.max(2, Math.ceil(k.precisa / 6))) : 0;
  function novos(n, fora, ontem) {
    const r = [], filas = [...D].map(d => ({ g: d.ganho * (ontem.has(d.i) ? .35 : 1), ts: d.ts.filter(t => !V(t.id).d && !fora.has(t.id)) })).filter(x => x.ts.length).sort((a, b) => b.g - a.g);
    while (r.length < n && filas.some(x => x.ts.length)) for (const x of filas) if (r.length < n && x.ts.length) r.push(x.ts.shift().id);
    return r;
  }
  const porId = new Map(T.map(t => [t.id, t]));
  function missao(k) {
    const h = hoje(), todas = E.m = E.m && typeof E.m === "object" ? E.m : {}, c = (E.c || {})[C.id]; let m = todas[C.id];
    // Com cronograma, a missão é o que ele marcou para hoje, mais as revisões do dia
    if (c && (!m || m.d !== h || m.g !== c.g || !Array.isArray(m.l))) {
      const antes = m && m.d === h ? m.l.filter(x => x[1] === "r" || V(x[0]).d === h) : k.rev.slice(0, 5).map(t => [t.id, "r"]), ja = new Set(antes.map(x => x[0]));
      m = todas[C.id] = { d: h, g: c.g, l: [...antes, ...c.l.filter(x => x[1] === h && !ja.has(x[0])).map(x => [x[0], "e"])] }; gravarLocal();
    } else if (!c && (!m || m.d !== h || m.g || !Array.isArray(m.l))) {
      const antes = m && Array.isArray(m.l) ? m.l.filter(x => porId.has(x[0])) : [], n = metaDia(k);
      const sobra = antes.filter(([id, tp]) => tp === "e" && !V(id).d).map(x => x[0]).slice(0, n), fora = new Set(sobra), ontem = new Set(antes.map(([id]) => porId.get(id).d));
      m = todas[C.id] = { d: h, n, l: [...k.rev.slice(0, 5).map(t => [t.id, "r"]), ...sobra.map(id => [id, "e", 1]), ...novos(n - sobra.length, fora, ontem).map(id => [id, "e"])] };
      salvar();
    }
    return m.l.filter(x => porId.has(x[0])).map(([id, tp, s]) => { const t = porId.get(id), v = V(id); return { t, tipo: tp === "r" ? "Revisar" : s ? "Ficou da última vez" : "Estudar", ok: tp === "r" ? !v.d || !paraRevisar(v) : !!v.d }; });
  }

  /* Cada item da missão traz os mesmos acessos do tópico: questões, infográfico e fonte */
  function blocoMissao(k, m) {
    const c = (E.c || {})[C.id], tempo = new Map(c ? c.l.map(x => [x[0], x[2]]) : []), h = c ? c.h[new Date(hoje() + "T12:00:00Z").getUTCDay()] : 0, atr = c ? c.l.filter(x => x[1] < hoje() && !V(x[0]).d).length : 0;
    const antes = c && hoje() < c.i, min = (id) => tempo.has(id) ? ` · ${crono.dur(tempo.get(id))}` : "";
    return `<div class="ed-b ed-m ed-larga"><h3>Missão de hoje${m.length ? ` <small>${m.filter(x => x.ok).length} de ${m.length}</small>` : ""}${c ? '<small class="ed-selo">do seu cronograma</small>' : ""}</h3>
      ${m.length ? `<ol>${m.map(x => `<li class="${x.ok ? "ok" : ""}"><button type="button" data-ir="${x.t.id}"><small>${x.ok ? "✓ Feito" : x.tipo}${x.tipo === "Revisar" ? "" : min(x.t.id)} · ${esc(D[x.t.d].n)}</small>${esc(nome(x.t))}</button><div class="ed-ac">${acoes(x.t, true)}</div></li>`).join("")}</ol>` : ""}
      ${m.every(x => x.ok) ? `<p class="fim">${m.length ? "Missão cumprida. Amanhã tem outra." : antes ? `Seu cronograma começa em ${curta(c.i)}.` : c && !h ? "Hoje é folga no seu cronograma." : "Tudo em dia. Aproveite para resolver questões."}</p>${k.falta ? '<button type="button" class="btn btn-ghost mais" data-mais>Quero adiantar mais</button>' : ""}` : ""}
      ${c ? `${atr ? `<p class="meta">${atr} ${atr === 1 ? "tópico ficou" : "tópicos ficaram"} para trás. <button type="button" class="ed-lk" data-refazer>Reorganizar a partir de hoje</button></p>` : ""}<p class="meta">${h && !antes ? `Hoje você reservou ${crono.dur(h)}. ` : ""}<a href="#cronograma">Ver meu cronograma</a></p>`
        : `<div class="ed-chama"><p><b>Quer uma missão feita para o seu tempo?</b> Diga quantas horas e quais dias você estuda.</p><button type="button" class="btn btn-primary" data-criar>Criar meu cronograma</button></div>${k.falta ? `<p class="meta">Sem cronograma, a meta é de ${metaDia(k)} tópicos novos por dia, 6 dias por semana, para ver tudo até 14 dias antes da prova.</p>` : ""}`}</div>`;
  }
  /* Quantidade em destaque no topo: três origens, sem repetir questão. Conta de zero até o total uma vez por visita */
  let contou = false;
  function contador() {
    const cx = $("#edCont"); if (!cx || !banco) return;
    const da = new Set(T.flatMap(t => t.a)), v = banco.filter(q => (q.situacao || "valida") === "valida" && (q.assuntos || [q.assunto]).some(a => da.has(a)));
    const ant = v.filter(q => q.origem === "prova" && q.orgao === C.orgao && (q.cargos || []).some(c => c.startsWith(C.antes))), ba = v.filter(q => q.origem === "prova" && q.banca === C.banca && !ant.includes(q)), ine = v.filter(q => q.origem === "inedita" && q.banca === C.banca);
    const n = ant.length + ba.length + ine.length, p = placar([...ant, ...ba, ...ine].map(q => q.id)), alvo = $("[data-n]", cx), x = { nb: ba.length, na: ant.length, ni: ine.length };
    for (const k in x) $(`[data-${k}]`, cx).textContent = x[k].toLocaleString("pt-BR");
    $("[data-fez]", cx).textContent = p.r ? `Você já resolveu ${pl(p.r, "questão", "questões")} (${pct(p.r, n)}%) e acertou ${pct(p.a, p.r)}%.` : "Resolva a primeira e acompanhe aqui o seu avanço."; $(".ed-barra i", cx).style.width = pct(p.r, n) + "%";
    cx.classList.add("pronto");
    if (contou || matchMedia("(prefers-reduced-motion: reduce)").matches) { contou = true; alvo.textContent = n.toLocaleString("pt-BR"); return; }
    contou = true; const t0 = performance.now(), passo = (t) => { const f = Math.min(1, (t - t0) / 1600); alvo.textContent = Math.round(n * (1 - Math.pow(1 - f, 3))).toLocaleString("pt-BR"); if (f < 1) requestAnimationFrame(passo); }; requestAnimationFrame(passo);
    setTimeout(() => alvo.textContent = n.toLocaleString("pt-BR"), 2200);   // aba em segundo plano não anima: garante o número final
  }

  function pintar() {
    const k = conta(), kpi = (v, t, s, c = "") => `<div class="${c}"><b>${v}</b><span>${t}</span><small>${s}</small></div>`, cor = (n, b, m) => n >= b ? "ed-bom" : n >= m ? "ed-med" : "ed-ruim";
    const m = missao(k), pior = D.filter(d => d.r >= 5).sort((a, b) => a.a / a.r - b.a / b.r)[0], ganhar = [...D].sort((a, b) => b.ganho - a.ganho).slice(0, 3);
    const corte = (r, est, min, tot) => `<div class="ed-corte"><p><span>${r}</span><b>${Math.round(est)} de ${tot} (${min ? `mínimo ${min}` : "acima de 0"})</b></p><div class="ed-trilho" aria-hidden="true"><i style="width:${Math.max(0, Math.min(100, est / tot * 100))}%"></i><u style="left:${min / tot * 100}%"></u></div></div>`;
    const qt = (x) => Math.round(D.filter(d => d.m === x).reduce((a, d) => a + d.q, 0)), rot = C.rot || { g: "Gerais", e: "Específicas" };
    painel.innerHTML = `<div class="ed-k">
      ${kpi(k.cobertura + "%", "do edital coberto", "Soma tópicos marcados e questões feitas")}
      ${kpi(`${k.feitos}/${k.n}`, "tópicos estudados", k.falta ? `${k.falta === 1 ? "Falta" : "Faltam"} ${k.falta}` : "Tudo estudado: agora é revisar")}
      ${kpi(k.r ? pct(k.a, k.r) + "%" : "–", `de acerto ${C.no ? "no" : "na"} ${esc(C.banca)}`, k.r ? `${pl(k.a, "certa", "certas")} e ${pl(k.r - k.a, "errada", "erradas")}, de ${pl(k.q, "questão", "questões")}` : k.q ? `${pl(k.q, "questão espera", "questões esperam")} por você` : "Resolva questões nos tópicos", k.r >= 10 ? cor(k.a / k.r, .8, .6) : "")}
      ${kpi(k.dias, k.dias === 1 ? "dia até a prova" : "dias até a prova", k.dias ? "Data provável: " + curta(C.prova) + "/" + C.prova.slice(0, 4) : "A data prevista já chegou")}
      ${kpi(k.semana, "tópicos nos últimos 7 dias", k.falta && k.dias ? `Ritmo necessário: ${k.precisa} por semana` : "Meta de teoria concluída", k.maduro && k.falta && k.dias ? cor(k.semana / k.precisa, 1, .6) : "")}
      ${kpi(k.rev.length, k.rev.length === 1 ? "revisão para hoje" : "revisões para hoje", "Cada tópico volta em 1, 7 e 30 dias", k.feitos ? (k.rev.length > 10 ? "ed-ruim" : k.rev.length ? "ed-med" : "ed-bom") : "")}
      ${kpi(k.dq + "/14", "dias com estudo", "Constância nas últimas duas semanas", k.maduro ? cor(k.dq, 10, 5) : "")}
      ${kpi(k.comDados ? Math.round(k.pontos) : "–", `nota estimada, de ${C.objetiva}`, k.comDados ? `Com questões em ${k.comDados} de ${D.length} disciplinas` : "Aparece quando você resolver questões")}
    </div><div class="ed-2">
      ${blocoMissao(k, m)}
      <div class="ed-b"><h3>Você passaria no corte?</h3>${k.comDados ? (C.blocos ? C.blocos.map(x => corte(rot[x], k.est[x] * C.v, C.corte[x], qt(x) * C.v)).join("") : corte(rot.g, k.est.g, C.corte.g, qt("g")) + corte(rot.e, k.est.e, C.corte.e, qt("e"))) + (C.corte.s ? corte(C.blocos ? "Prova inteira" : "Soma das duas", k.pontos, C.corte.s, C.objetiva) : "") + `<p>É uma estimativa, não uma previsão. ${C.ce ? "Cada erro anula um acerto. Disciplina sem questões conta zero, como item em branco." : "Disciplina sem questões entra como chute: 1 acerto em 5."}</p>` : "<p>Resolva as questões dos tópicos e veja aqui se você já alcança o mínimo em cada parte.</p>"}</div>
      <div class="ed-b"><h3>Onde você ganha mais pontos</h3><ol>${ganhar.map((d, i) => `<li>${i + 1}. <a href="#d${d.i + 1}" data-abre="${d.i}">${esc(d.n)}</a></li>`).join("")}</ol></div>
      <div class="ed-b"><h3>O que pede atenção</h3><p>${pior && pior.a / pior.r < .7 ? `<b>${esc(pior.n)}</b> está com ${pct(pior.a, pior.r)}% de acerto. Volte à teoria e refaça questões.` : pior ? "Nenhuma disciplina com 5 questões ou mais está abaixo de 70%. Siga assim." : "Resolva pelo menos 5 questões de uma disciplina para ver seu ponto fraco."}</p></div>
    </div><div class="ed-dados"><span>${banco === false ? "Não consegui carregar as questões agora. Atualize a página para tentar de novo. " : ""}${naConta ? "Guardado na sua conta." : window.CONTA.ligado ? 'Guardado só neste navegador. <button type="button" data-entrar>Entrar para guardar na conta</button>' : "Guardado só neste navegador."}</span><button type="button" data-baixar>Baixar cópia</button><button type="button" data-trazer>Restaurar cópia</button><button type="button" data-zerar>Apagar tudo</button><input type="file" accept="application/json" hidden></div><div data-conf></div>`;
    D.forEach(d => { const p = Math.round(d.pr * 100); $("[data-dp]", d.el).textContent = (d.tq ? `${d.a}/${d.tq} certas · ` : "") + p + "% concluído"; $(".ed-barra i", d.el).style.width = p + "%"; });
    T.forEach(linha); filtrar(); contador(); crono.pintar();
  }

  const linkQ = (t, hj) => `/questoes/?${new URLSearchParams({ banca: C.banca, ...(origem ? { origem } : {}), temas: t.a.join("|"), painel: C.url, topico: t.id, ...(hj ? { seq: "hoje" } : {}) })}`;
  /* Acessos em uma linha, para a missão e o cronograma */
  function acoes(t, hj) {
    const p = placar(t.q), falta = p.n - p.r, varios = (rot, l) => `<details class="ed-mais"><summary>${rot} (${l.length})</summary><ul>${l.join("")}</ul></details>`;
    const fl = t.f.map(x => x.u ? `<a href="${x.u}" target="_blank" rel="noopener" data-ap="fonte">${esc(x.n)} ↗</a>` : esc(x.n)), rl = t.r.map(x => `<a href="${urlResumo(t, x)}" data-ap="infografico">${esc(x.n)}</a>`);
    return (t.q.length ? `<a class="res" href="${linkQ(t, hj)}">${falta ? `Resolver ${falta}` : p.a < p.n ? "Refazer erros" : "Rever questões"}</a>` : "")
      + (t.r.length === 1 ? `<a class="ap rs" href="${urlResumo(t, t.r[0])}" data-ap="infografico">Infográfico</a>` : t.r.length ? varios("Infográfico", rl.map(x => `<li>${x}</li>`)) : "")
      + (t.f.length === 1 && t.f[0].u ? `<a class="ap" href="${t.f[0].u}" target="_blank" rel="noopener" data-ap="fonte">Ler na fonte ↗</a>` : t.f.length ? varios("Ler na fonte", fl.map(x => `<li>${x}</li>`)) : "");
  }
  function questoes(t) {
    const p = placar(t.q), falta = p.n - p.r;
    return `<div class="ed-q" title="${p.a} certas, ${p.r - p.a} erradas e ${falta} para fazer"><b>${p.a}/${p.n} certas</b><u aria-hidden="true"><i style="width:${p.a / p.n * 100}%"></i><i style="width:${(p.r - p.a) / p.n * 100}%"></i></u></div>
      <a class="res" href="${linkQ(t)}">${falta ? `Resolver ${falta}` : p.a < p.n ? "Refazer erros" : "Rever"}</a>`;
  }
  /* Fonte e infográfico: um item abre direto; dois ou mais, ou obra sem endereço, abrem uma lista embaixo do tópico */
  const urlResumo = (t, r) => `/resumos/${r.s}/?${new URLSearchParams({ painel: C.url, topico: t.id, banca: C.banca })}`;
  function apoio(t) {
    const f = t.f.length === 1 && t.f[0].u ? `<a class="ap" href="${t.f[0].u}" target="_blank" rel="noopener" title="${esc(t.f[0].n)}" data-ap="fonte">Ler na fonte ↗</a>` : t.f.length ? `<button type="button" class="ap" data-lista="f" aria-expanded="${t.ab === "f"}">Ler na fonte (${t.f.length})</button>` : "";
    const r = t.r.length === 1 ? `<a class="ap rs" href="${urlResumo(t, t.r[0])}" data-ap="infografico">Infográfico</a>` : t.r.length ? `<button type="button" class="ap rs" data-lista="r" aria-expanded="${t.ab === "r"}">Infográfico (${t.r.length})</button>` : "";
    const l = t.ab === "f" ? t.f.map(x => `<li>${x.u ? `<a href="${x.u}" target="_blank" rel="noopener" data-ap="fonte">${esc(x.n)} ↗</a>` : esc(x.n)}</li>`) : t.ab === "r" ? t.r.map(x => `<li><a href="${urlResumo(t, x)}" data-ap="infografico">${esc(x.n)}</a></li>`) : [];
    return f + r + (l.length ? `<ul class="ed-ap">${l.join("")}</ul>` : "");
  }
  function linha(t) {
    const v = V(t.id), c = $("input[type=checkbox]", t.li), rv = paraRevisar(v);
    c.checked = !!v.d; t.li.classList.toggle("ok", !!v.d);
    $(".ed-ac", t.li).innerHTML = (rv ? '<button type="button" class="rev" data-rev>Revisei</button>' : v.d && v.px ? `<span>revisar ${curta(v.px)}</span>` : v.d ? "<span>revisões feitas</span>" : "")
      + (t.q.length ? questoes(t) : banco ? '<span class="em">Questões em breve</span>' : "") + apoio(t);
  }
  function filtrar() {
    let algum = false;
    T.forEach(t => { const v = V(t.id); t.ve = !filtro || (filtro === "falta" ? !v.d : filtro === "revisar" ? paraRevisar(v) : (() => { const p = placar(t.q); return p.r && p.a / p.r < .7; })()); t.li.hidden = !t.ve; });
    D.forEach(d => { const n = d.ts.some(t => t.ve); d.el.hidden = !n; algum = algum || n; if (!filtro) $$(".ed-sub", d.el).forEach(s => s.hidden = false); else $$(".ed-sub", d.el).forEach(s => { let x = s.nextElementSibling, ve = false; while (x && !x.classList.contains("ed-sub")) { ve = ve || !x.hidden; x = x.nextElementSibling; } s.hidden = !ve; }); });
    $(".ed-vazio").hidden = algum;
  }
  const crono = window.CRONO.montar({ C, D, E: () => E, V, porId, hoje, salvar, pintar: () => pintar(), acoes, nome, raiz: $("#edCrono"), criou: () => setTimeout(() => window.AVISOS.entrar(false) || window.AVISOS.convite(), 1800) });
  const irPara = (t) => {
    if (t.li.hidden) $('.ed-filtro [data-f=""]').click();
    D[t.d].el.open = true; t.li.scrollIntoView({ block: "center" }); t.li.classList.add("foco"); $("input", t.li).focus({ preventScroll: true }); setTimeout(() => t.li.classList.remove("foco"), 2500);
  };
  const mudou = () => { salvar(); pintar(); };

  document.addEventListener("change", (ev) => {
    const li = ev.target.closest(".ed-t");
    if (li && ev.target.type === "checkbox") {
      const id = li.dataset.t, v = E.t[id] = V(id);
      if (ev.target.checked) { v.d = hoje(); v.et = 1; v.px = soma(hoje(), 1); registrar(0, 1); track && track("edital_topico", { cargo: C.id }); }
      else { const l = E.log[v.d]; if (l) l[0] = Math.max(0, l[0] - 1); delete v.d; delete v.et; delete v.px; delete E.t[id]; }
      mudou();
      if (ev.target.checked) setTimeout(() => window.AVISOS.entrar(false), 600);
    }
    if (ev.target.matches(".ed-dados input")) {
      const f = ev.target.files[0]; if (!f) return;
      f.text().then(s => {
        const x = JSON.parse(s), n = { t: {}, log: {} }, dia = /^\d{4}-\d\d-\d\d$/, int = (z) => Number.isInteger(z) && z >= 0 && z < 1e6;
        if (!x || typeof x.t !== "object" || typeof x.log !== "object") throw 0;
        for (const [id, v] of Object.entries(x.t)) { if (!/^[0-9a-f]{8}\d*$/.test(id)) continue; const o = {}; if (dia.test(v.d)) { o.d = v.d; if (dia.test(v.px)) { o.px = v.px; o.et = [1, 2, 3].includes(v.et) ? v.et : 1; } } if (Object.keys(o).length) n.t[id] = o; }
        for (const [d, l] of Object.entries(x.log)) if (dia.test(d) && Array.isArray(l) && l.length === 4 && l.every(int)) n.log[d] = l;
        const hora = /^\d\d:\d\d$/, cs = x.c && typeof x.c === "object" ? x.c : {}; n.c = {};
        for (const [id, c] of Object.entries(cs)) if (/^[a-z]+$/.test(id) && c && Array.isArray(c.h) && c.h.length === 7 && c.h.every(z => int(z) && z <= 600) && dia.test(c.i) && dia.test(c.f) && dia.test(c.fim) && Array.isArray(c.l) && c.l.length && c.l.every(z => Array.isArray(z) && /^[0-9a-f]{8}\d*$/.test(z[0]) && dia.test(z[1]) && int(z[2])))
          n.c[id] = { h: c.h, i: c.i, f: c.f, fim: c.fim, m: [1, 2, 3, 4].includes(c.m) ? c.m : 2, o: ["alterna", "pontos", "edital"].includes(c.o) ? c.o : "alterna", x: (c.x || []).filter(int), hr: hora.test(c.hr) ? c.hr : "", g: int(c.g) ? c.g : 1, md: int(c.md) ? c.md : 30, l: c.l.map(z => z.slice(0, 3)) };
        if (!Object.keys(n.t).length && !Object.keys(n.c).length) throw 0;
        n.u = E.u; E = n; mudou(); toast && toast("Progresso restaurado.");
      }).catch(() => toast && toast("Este arquivo não é uma cópia do seu painel."));
    }
  });

  document.addEventListener("click", (ev) => {
    const ap = ev.target.closest("[data-ap]"); if (ap) { track && track("edital_apoio", { tipo: ap.dataset.ap, cargo: C.id }); return; }
    const b = ev.target.closest("button, [data-abre]"); if (!b) return; const d = b.dataset, li = b.closest(".ed-t");
    if ("f" in d && b.closest(".ed-filtro")) { filtro = d.f; $$(".ed-filtro button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); filtrar(); if (filtro) D.forEach(x => { if (!x.el.hidden) x.el.open = true; }); }
    else if ("o" in d && b.closest(".ed-origem")) { origem = d.o; $$(".ed-origem button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); if (banco) { ligar(); pintar(); } }
    else if ("mais" in d) { const k = conta(), m = E.m[C.id], c = (E.c || {})[C.id], ja = new Set(m.l.map(x => x[0]));
      m.l.push(...(c ? c.l.filter(x => !V(x[0]).d && !ja.has(x[0])).slice(0, 2).map(x => x[0]) : novos(metaDia(k), ja, new Set())).map(id => [id, "e"])); mudou(); }
    else if ("criar" in d) crono.abrir();
    else if ("refazer" in d) crono.refazer();
    else if (d.lista) { const t = T.find(x => x.li === li); t.ab = t.ab === d.lista ? "" : d.lista; linha(t); $(`[data-lista="${d.lista}"]`, li).focus({ preventScroll: true }); }
    else if (d.ir) {
      irPara(T.find(x => x.id === d.ir));
    }
    else if (d.abre) D[+d.abre].el.open = true;
    else if (li && "rev" in d) { const v = E.t[li.dataset.t]; if (v.et >= 3) { delete v.px; delete v.et; } else { v.px = soma(hoje(), v.et === 1 ? 7 : 30); v.et++; } registrar(3, 1); mudou(); }
    else if ("baixar" in d) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(E)], { type: "application/json" })); a.download = `meu-painel-${hoje()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
    else if ("trazer" in d) $(".ed-dados input").click();
    else if ("zerar" in d) $("[data-conf]").innerHTML = '<p>Apagar seu progresso e seus cronogramas, em todos os cargos? Não dá para desfazer.</p><button type="button" class="btn btn-ghost" data-simzera>Sim, apagar</button> <button type="button" class="btn btn-ghost" data-naozera>Cancelar</button>';
    else if ("naozera" in d) $("[data-conf]").innerHTML = "";
    else if ("simzera" in d) { E = { t: {}, log: {}, u: E.u }; mudou(); }
  });
  addEventListener("storage", (ev) => { if (ev.key === CHAVE) { E = ler(); pintar(); subir(); } else if (ev.key === "rb_questoes") doBanco(); });
  addEventListener("pageshow", (ev) => { if (ev.persisted) { E = ler(); doBanco().then(subir); } });   // voltou da página de questões
  addEventListener("rb:conta", () => { naConta = false; doBanco(); });
  if (/^#d\d+$/.test(location.hash)) { const x = $(location.hash); if (x) x.open = true; }
  pintar();
  doBanco().then(() => { const t = T.find(x => x.id === new URLSearchParams(location.search).get("t")); if (t) irPara(t); });
})();

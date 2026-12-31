/* Banco de questões: filtros, uma questão por vez e revisão das erradas.
   O texto vem do Supabase, uma questão por vez; o gabarito só chega depois da resposta (supabase/questoes.sql).
   Com login, o histórico fica na conta; sem login, neste navegador (rb_questoes). Os filtros ficam no endereço, para compartilhar. */
(async () => {
  "use strict";
  const { $, $$, esc, track } = window.RB, raiz = $("#banco");
  if (!raiz) return;
  const CHAVE = "rb_questoes";
  let feitas = {}, logado = false;
  const doNavegador = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; } };
  // Logado: o histórico vem da conta. Sem login: fica neste navegador.
  async function carregarHistorico() {
    logado = !!window.CONTA.usuario(); feitas = logado ? {} : doNavegador();
    if (logado) try { const h = await rpc("meu_historico"); h.questoes.forEach(x => feitas[x.id] = { ok: x.ok ? 1 : 0 }); h.revisoes.forEach(x => Object.assign(feitas[x.id] = feitas[x.id] || { ok: 0 }, { et: x.etapa, px: x.prox })); } catch (e) { window.RB.toast && window.RB.toast("Não consegui carregar seu histórico agora."); }
  }
  const salvar = () => { if (!logado) try { localStorage.setItem(CHAVE, JSON.stringify(feitas)); } catch (e) {} };

  const { rpc } = window.CONTA;
  /* Revisão do Método do Zero (mesma regra do questao_responder, no banco): errou, 1 dia; acertou na data, 7 e depois 30 */
  const hoje = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  const mais = (d) => new Date(Date.parse(hoje() + "T12:00:00Z") + d * 864e5).toISOString().slice(0, 10);
  const agendar = (f, ok) => {
    if (!ok) { f.et = 1; f.px = mais(1); }
    else if (f.et && f.px <= hoje()) { if (f.et === 3) { delete f.et; delete f.px; } else { f.px = mais(f.et === 1 ? 7 : 30); f.et++; } }
    return f;
  };
  const revisar = (id) => { const f = feitas[id]; return !!(f && f.et && f.px <= hoje()); };
  /* Dia de estudo do painel dos concursos (rb_edital, usado por edital.js) */
  const anotarDia = (ok) => { try { const x = JSON.parse(localStorage.getItem("rb_edital")) || {}; x.t = x.t || {}; x.log = x.log || {}; const l = x.log[hoje()] = x.log[hoje()] || [0, 0, 0, 0]; l[1]++; if (ok) l[2]++; x.at = Date.now(); localStorage.setItem("rb_edital", JSON.stringify(x)); } catch (e) {} };
  const falha = (e) => /limite de questoes/.test(e.message) ? "Você abriu muitas questões em pouco tempo. Faça uma pausa e volte mais tarde." : "Não consegui falar com o banco de questões. Confira sua internet e tente de novo.";

  let todas, dia;
  try { [todas, dia] = await Promise.all([rpc("questoes_indice"), rpc("questao_do_dia").catch(() => null), carregarHistorico()]); }
  catch (e) { $("#bqTotal").textContent = "Questões"; $("#bqLista").innerHTML = `<div class="sq"><p>${falha(e)}</p><button type="button" class="btn btn-primary" onclick="location.reload()">Tentar de novo</button></div>`; return; }

  const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  todas.forEach(q => {
    q.assuntos = q.assuntos || [q.assunto]; q.cargos = q.cargos || [q.cargo]; q.orgao = q.orgao || q.concurso; q.situacao = q.situacao || "valida";
    q._t = norm([q.disciplina, ...q.assuntos, q.banca, q.orgao, q.concurso, ...q.cargos, q.ano].join(" "));
  });
  const ESTADO = { desatualizada: "Desatualizada", anulada: "Anulada" };
  const situacao = (q) => { const f = feitas[q.id]; return !f ? "nova" : f.ok ? "certa" : "errada"; };
  /* Quem vem da página de um cargo traz painel=concurso/cargo. O arquivo do cargo tem os tópicos na ordem do edital: { nome, orgao, antes, d: [disciplinas], a: [assuntos], t: [[id, disciplina, nome, [assuntos]]] } */
  const qs = new URLSearchParams(location.search), CARGO = /^[a-z0-9-]+\/[a-z0-9-]+$/, cargoUrl = [qs.get("painel"), qs.get("edital")].find(x => CARGO.test(x || "")) || "";
  let ED = null;
  if (cargoUrl) try { const r = await fetch(`/assets/editais/${cargoUrl.replace("/", "--")}.json`); if (r.ok) ED = await r.json(); } catch (e) {}
  const doEdital = new Set(ED ? ED.a : []);
  // Do próprio concurso, só as provas do mesmo cargo (Analista virou Auditor)
  const cabe = (q) => q.assuntos.some(a => doEdital.has(a)) && (q.origem !== "prova" || q.orgao !== ED.orgao || q.cargos.some(c => c.startsWith(ED.antes)));
  const CAMPOS = {
    edital: (q) => !ED || cabe(q),
    trilha: (q, v) => q.trilhas.includes(v), origem: (q, v) => q.origem === v, banca: (q, v) => q.banca === v, concurso: (q, v) => q.concurso === v,
    ano: (q, v) => String(q.ano) === v, disciplina: (q, v) => q.disciplina === v, assunto: (q, v) => q.assuntos.includes(v), orgao: (q, v) => q.orgao === v, cargo: (q, v) => q.cargos.includes(v), nivel: (q, v) => q.nivel === v,
    estado: (q, v) => v === "todas" || q.situacao === v, situacao: (q, v) => v === "revisar" ? q.situacao === "valida" && revisar(q.id) : situacao(q) === v, dia: (q) => !!dia && q.id === dia.id,
    temas: (q, v) => v.split("|").some(a => q.assuntos.includes(a)),   // assuntos de um tópico do edital
    busca: (q, v) => norm(v).split(/\s+/).filter(Boolean).every(p => q._t.includes(p)),
  };
  const valor = { disciplina: q => [q.disciplina], assunto: q => q.assuntos, banca: q => [q.banca], orgao: q => [q.orgao], ano: q => [q.ano], cargo: q => q.cargos, nivel: q => q.nivel ? [q.nivel] : [] };
  // Em que disciplina mostrar cada assunto: a que mais usa o assunto como principal
  const casa = {}; { const c = {}; todas.forEach(q => q.assuntos.forEach((a, i) => { const x = c[a] = c[a] || {}; x[q.disciplina] = (x[q.disciplina] || 0) + (i ? 1 : 1000); })); for (const a in c) casa[a] = Object.keys(c[a]).sort((x, y) => c[a][y] - c[a][x])[0]; }
  const NOMES = { nivel: { medio: "Nível médio", superior: "Nível superior" }, estado: { todas: "Todas as situações", desatualizada: "Só desatualizadas", anulada: "Só anuladas" }, trilha: { ti: "Cargo de TI", info: "Informática na prova", geral: "Outras matérias" }, origem: { prova: "Provas reais", inedita: "Inéditas" }, dia: { hoje: "Questão do dia" }, situacao: { revisar: "Para revisar hoje", nova: "Não respondidas", errada: "Que eu errei", certa: "Que eu acertei" } };
  const F = {};
  if (innerWidth < 700) $("#bqDet").open = false;
  new URLSearchParams(location.search).forEach((v, k) => { if (CAMPOS[k] && v) F[k] = v.slice(0, k === "temas" ? 900 : 80); });
  // Quem veio do painel de um concurso ganha o caminho de volta
  const painel = CARGO.test(qs.get("painel") || "") ? { painel: qs.get("painel"), ...(/^[0-9a-f]{8}\d*$/.test(qs.get("topico") || "") ? { topico: qs.get("topico") } : {}), ...(qs.get("seq") === "hoje" ? { seq: "hoje" } : {}) } : null;
  /* Sequência de tópicos: a ordem do edital ou, vindo da Missão de hoje, a ordem da missão. Só entram tópicos com questão da banca */
  const lerPainel = () => { try { const x = JSON.parse(localStorage.getItem("rb_edital")) || {}; x.t = x.t || {}; x.log = x.log || {}; return x; } catch (e) { return { t: {}, log: {} }; } };
  const seq = (() => {
    if (!painel || !painel.topico || !ED) return null;
    const porId = new Map(ED.t.map(t => [t[0], t])), atual = porId.get(painel.topico); if (!atual) return null;
    const tem = (t) => todas.some(q => q.situacao === "valida" && (!F.banca || q.banca === F.banca) && (!F.origem || q.origem === F.origem) && t[3].some(a => q.assuntos.includes(ED.a[a])));
    const missao = painel.seq ? (((lerPainel().m || {})[ED.id] || {}).l || []).map(x => porId.get(x[0])).filter(Boolean) : [];
    const feitos = lerPainel().t; let extra = null;
    const daMissao = missao.includes(atual), l = daMissao ? missao : ED.t, i = l.indexOf(atual);
    return { atual, n: i + 1, total: l.length, missao: daMissao, prox: l.slice(i + 1).find(tem) || (daMissao && (extra = ED.t.slice(ED.t.indexOf(atual) + 1).find(t => tem(t) && !missao.includes(t) && !(feitos[t[0]] || {}).d))) || null, extra: !!extra };
  })();
  const linkTopico = (t) => `/questoes/?${new URLSearchParams({ ...(F.banca ? { banca: F.banca } : {}), ...(F.origem ? { origem: F.origem } : {}), temas: t[3].map(i => ED.a[i]).join("|"), painel: painel.painel, topico: t[0], ...(seq.missao && !seq.extra ? { seq: "hoje" } : {}) })}`;
  const voltar = painel ? `/concursos/${painel.painel}/${painel.topico ? `?t=${painel.topico}` : ""}` : "", curto = (s, n) => s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s;
  if (painel) raiz.insertAdjacentHTML("afterbegin", `<div class="ct-faixa bq-seq"><p>${seq ? `<small>${seq.missao ? "Missão de hoje: tópico" : "Tópico"} ${seq.n} de ${seq.total} · ${esc(ED.d[seq.atual[1]])}</small><b>${esc(curto(seq.atual[2], 140))}</b>` : "Suas respostas entram no painel do concurso."}</p><div class="ct-acoes"><a class="btn btn-ghost" href="${voltar}">← Voltar ao cargo</a>${seq && seq.prox ? `<a class="btn btn-ghost" href="${esc(linkTopico(seq.prox))}">Próximo tópico →</a>` : ""}</div></div>`);
  /* Fim do tópico: segue para o próximo sem passar pela página do cargo */
  const proximo = (pulou) => {
    if (!seq) return "";
    const feito = !!(lerPainel().t[seq.atual[0]] || {}).d;
    return `<div class="bq-prox"><small>#PróximoTópico</small>${seq.extra ? "<p><b>Missão de hoje cumprida!</b><span>Quer adiantar? Siga na ordem do edital:</span></p>" : ""}${seq.prox ? `<p><b>${esc(curto(seq.prox[2], 160))}</b><span>${esc(ED.d[seq.prox[1]])}</span></p>` : `<p><b>${seq.missao ? "Você chegou ao fim da missão de hoje." : "Este era o último tópico do edital."}</b></p>`}
      ${feito ? "" : `<label><input type="checkbox" data-estudei${pulou ? "" : " checked"}><span>Marcar “${esc(curto(seq.atual[2], 70))}” como estudado</span></label>`}
      <div class="cta-row">${seq.prox ? `<a class="btn btn-primary" data-sair-topico href="${esc(linkTopico(seq.prox))}">Ir para o próximo tópico →</a>` : ""}<a class="btn ${seq.prox ? "btn-ghost" : "btn-primary"}" data-sair-topico href="${voltar}">Voltar para a página do cargo</a></div></div>`;
  };
  raiz.addEventListener("click", (e) => {
    if (!e.target.closest("[data-sair-topico]")) return;
    const c = $("[data-estudei]", raiz); track("proximo_topico"); if (!c || !c.checked) return;
    const x = lerPainel(), id = seq.atual[0]; if ((x.t[id] || {}).d) return;
    x.t[id] = { d: hoje(), et: 1, px: mais(1) }; const l = x.log[hoje()] = x.log[hoje()] || [0, 0, 0, 0]; l[0]++; x.at = Date.now();
    try { localStorage.setItem("rb_edital", JSON.stringify(x)); } catch (er) {}
  });
  const nomeF = (k) => k === "temas" ? "Tópico: " + F.temas.split("|").slice(0, 2).join(", ") + (F.temas.split("|").length > 2 ? "…" : "") : k === "edital" ? `Edital: ${ED ? ED.nome : F.edital}` : (NOMES[k] || {})[F[k]] || F[k];
  // Desatualizadas e anuladas ficam de fora até a pessoa pedir
  const passa = (q, menos) => (F.estado || q.situacao === "valida") && Object.keys(F).every(k => k === menos || CAMPOS[k](q, F[k]));

  let lista = [], pos = 0, sessao = {};
  const plural = (n) => `${n} ${n === 1 ? "questão" : "questões"}`;

  function pintarFiltros() {
    for (const k in valor) {
      const base = todas.filter(q => passa(q, k)), n = {};
      base.forEach(q => valor[k](q).forEach(v => n[v] = (n[v] || 0) + 1));
      if (F[k] && !n[F[k]]) n[F[k]] = 0;
      const ops = Object.keys(n).sort((a, b) => k === "ano" ? b - a : a.localeCompare(b, "pt-BR"));
      const s = $(`#bq-${k}`);
      const op = (o) => `<option value="${esc(o)}">${esc((NOMES[k] || {})[o] || o)} (${n[o]})</option>`;
      // Assunto aparece dentro da disciplina, como nas árvores dos grandes sites
      const grupos = k === "assunto" && !F.disciplina ? [...new Set(ops.map(o => casa[o] || "Outros"))].sort((a, b) => a.localeCompare(b, "pt-BR")) : null;
      s.innerHTML = `<option value="">${esc(s.dataset.todos)}</option>` + (grupos ? grupos.map(g => `<optgroup label="${esc(g)}">${ops.filter(o => (casa[o] || "Outros") === g).map(op).join("")}</optgroup>`).join("") : ops.map(op).join(""));
      s.value = F[k] || "";
    }
    $("#bq-situacao").value = F.situacao || ""; $("#bq-estado").value = F.estado || "";
    if (document.activeElement !== $("#bq-busca")) $("#bq-busca").value = F.busca || "";
    $$("[data-chip]", raiz).forEach(b => b.setAttribute("aria-pressed", String((F[b.dataset.chip] || "") === b.dataset.v)));
    const ativos = Object.keys(F);
    $("#bqAtivos").innerHTML = ativos.map(k => `<button type="button" class="bq-tag" data-tirar="${k}" aria-label="Tirar filtro ${esc(nomeF(k))}">${esc(nomeF(k))} ✕</button>`).join("")
      + (ativos.length ? '<button type="button" class="bq-limpar" data-limpar>Limpar filtros</button>' : "");
    $("#bqTotal").textContent = plural(lista.length);
    const nrev = todas.filter(q => CAMPOS.situacao(q, "revisar")).length, b = $("#bqAtalhos");
    b.innerHTML = (dia ? `<button type="button" class="bq-atalho" data-so="dia" data-v="hoje" aria-pressed="${!!F.dia}"><b>Questão do dia</b><span>${dia.dia.slice(8)}/${dia.dia.slice(5, 7)}</span></button>` : "")
      + `<button type="button" class="bq-atalho" data-so="situacao" data-v="revisar" aria-pressed="${F.situacao === "revisar"}"><b>Revisão de hoje</b><span>${nrev ? plural(nrev) : "em dia"}</span></button>`;
    $("#bqMais").textContent = `Mais filtros${ativos.filter(k => !["trilha", "origem", "dia"].includes(k)).length ? " (em uso)" : ""}`;
  }
  function filtrar() {
    lista = todas.filter(q => passa(q)); pos = 0;
    if (F.temas) { const peso = (q) => { const f = feitas[q.id]; return !f ? 0 : f.ok ? 2 : 1; }; lista.sort((a, b) => peso(a) - peso(b)); }   // primeiro as novas, depois as erradas
    sessao = {};
    const p = new URLSearchParams({ ...F, ...(painel || {}) }).toString();
    history.replaceState(null, "", location.pathname + (p ? "?" + p : ""));
    pintarFiltros(); desenhar();
  }
  const por = (k, v) => { if (v) F[k] = v; else delete F[k]; filtrar(); };

  const bloco = ([t, v]) => t === "lista" ? `<ul>${v.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : t === "codigo" ? `<pre class="sq-code" tabindex="0"><code>${esc(v)}</code></pre>` : `<p>${esc(v)}</p>`;
  const letras = (q) => q.formato === "ce" ? "CE" : "ABCDE";
  const tag = (k, v, t) => `<button type="button" class="bq-tag" data-f="${k}" data-v="${esc(v)}" title="Filtrar por ${esc(t || v)}">${esc(t || v)}</button>`;

  /* Imagem 4:5 da questão do dia, para o Instagram. Feita no próprio navegador, sem o gabarito. */
  async function imagem(q, b) {
    b.disabled = true;
    try {
      await document.fonts.ready;
      const L = 1080, A = 1350, M = 80, c = document.createElement("canvas"); c.width = L; c.height = A;
      const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, L, A); g.addColorStop(0, "#16306b"); g.addColorStop(.45, "#090b16"); g.addColorStop(1, "#33246e");
      x.fillStyle = g; x.fillRect(0, 0, L, A);
      const quebra = (t, larg) => t.split("\n").flatMap(p => { const o = []; let l = ""; p.split(" ").forEach(w => { const n = l ? l + " " + w : w; if (x.measureText(n).width > larg && l) { o.push(l); l = w; } else l = n; }); o.push(l); return o; });
      const texto = [...q.antes.map(([t, v]) => t === "lista" ? v.map(i => "• " + i).join("\n") : v), q.pergunta], ops = q.ops.map((o, i) => `${letras(q)[i]}) ${o}`);
      const fonte = (t, peso) => `${peso} ${t}px Inter, Arial, sans-serif`, topo = 250, fim = A - 150;
      const medir = (t, blocos) => { const r = []; let y = topo; blocos.forEach(([s, peso, cor], i) => { x.font = fonte(t, peso); quebra(s, L - 2 * M).forEach(l => { r.push([l, y, peso, cor]); y += t * 1.36; }); y += t * .55; }); return [r, y]; };
      const tudo = [...texto.map((s, i) => [s, i === texto.length - 1 ? 700 : 400, "#eef1ff"]), ...ops.map(o => [o, 400, "#c9d0ee"])];
      let t = 44, r, y;
      for (; t >= 25; t--) { [r, y] = medir(t, tudo); if (y <= fim) break; }
      if (y > fim) { const s = texto.join(" "); t = 40; let n = s.length; do { n -= 20; [r, y] = medir(t, [[s.slice(0, n).replace(/\s+\S*$/, "") + "…", 400, "#eef1ff"], ["Leia a questão completa e responda no site.", 700, "#9dbcff"]]); } while (y > fim); }
      x.textBaseline = "top"; x.fillStyle = "#4f8cff"; x.beginPath(); x.roundRect(M, 70, 330, 60, 30); x.fill();
      x.fillStyle = "#07080f"; x.font = fonte(30, 700); x.fillText(`Questão do dia ${dia.dia.slice(8)}/${dia.dia.slice(5, 7)}`, M + 25, 86, 280);
      x.fillStyle = "#a9b0cc"; x.font = fonte(28, 500);
      x.fillText(q.origem === "prova" ? `${q.banca} · ${q.concurso} · questão ${q.numero}` : `Questão inédita, estilo ${q.banca}`, M, 156, L - 2 * M); x.fillText(q.assunto, M, 194, L - 2 * M);
      r.forEach(([l, yy, peso, cor]) => { x.font = fonte(t, peso); x.fillStyle = cor; x.fillText(l, M, yy); });
      x.fillStyle = "#eef1ff"; x.font = fonte(32, 700); x.fillText("Responda em raphaelbarreto.com.br/questoes", M, A - 105); x.fillStyle = "#a9b0cc"; x.font = fonte(27, 500); x.fillText("@raphaelbarretopro", M, A - 62);
      const blob = await new Promise(ok => c.toBlob(ok, "image/png")), arq = new File([blob], `questao-do-dia-${dia.dia}.png`, { type: "image/png" });
      track("questao_do_dia_imagem");
      if (matchMedia("(pointer:coarse)").matches && navigator.canShare && navigator.canShare({ files: [arq] })) await navigator.share({ files: [arq], text: "Questão do dia: https://raphaelbarreto.com.br/questoes/?dia=hoje" }).catch(() => {});
      else { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = arq.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
    } catch (e) { window.RB.toast && window.RB.toast("Não consegui criar a imagem."); }
    b.disabled = false;
  }

  let vez = 0;
  async function desenhar(foco) {
    const minha = ++vez;
    const alvo = $("#bqLista");
    if (!lista.length) {
      alvo.innerHTML = `<div class="sq"><h2>Nenhuma questão com esses filtros</h2><p>${F.situacao === "revisar" ? "Sua revisão está em dia. O que você errar volta em 1, 7 e 30 dias." : F.situacao === "errada" ? "Você não tem questões erradas aqui. Boa!" : "Tire um filtro para ver mais questões."}</p><button type="button" class="btn btn-ghost" data-limpar>Limpar filtros</button></div>`;
      return;
    }
    if (pos >= lista.length) return resultado();
    const q = lista[pos];
    if (!q.ops) {
      alvo.setAttribute("aria-busy", "true");
      if (!alvo.children.length) alvo.innerHTML = '<div class="sq"><p>Carregando a questão…</p></div>';
      try { Object.assign(q, await rpc("questao_abrir", { p_id: q.id })); }
      catch (e) { if (minha === vez) { alvo.removeAttribute("aria-busy"); alvo.innerHTML = `<div class="sq"><p role="alert">${falha(e)}</p><button type="button" class="btn btn-primary" data-tentar>Tentar de novo</button></div>`; } return; }
      if (minha !== vez) return;
    }
    alvo.removeAttribute("aria-busy");
    const real = q.origem === "prova", s = situacao(q);
    alvo.innerHTML = `<article class="sq respondivel">
      <small>${pos + 1} de ${lista.length}${s === "nova" ? "" : s === "certa" ? " · você já acertou esta" : " · você já errou esta"}</small>
      <div class="bq-tags">${real ? tag("origem", "prova", "Prova real") : `<button type="button" class="bq-tag bq-ined" data-f="origem" data-v="inedita">Inédita, estilo ${esc(q.banca)}</button>`}${real ? tag("banca", q.banca) : ""}${tag("concurso", q.concurso)}${tag("disciplina", q.disciplina)}${q.assuntos.map(a => tag("assunto", a)).join("")}</div>
      ${ESTADO[q.situacao] ? `<p class="bq-estado"><b>${ESTADO[q.situacao]}.</b> ${q.situacao === "anulada" ? "A banca anulou esta questão. Ela não conta nos seus acertos." : "A resposta valia na época da prova. Veja na explicação o que mudou. Ela não entra na sua revisão nem no painel dos concursos."}</p>` : ""}
      ${q.antes.length ? `<div class="sq-ctx">${q.antes.map(bloco).join("")}</div>` : ""}
      <h2 tabindex="-1">${esc(q.pergunta)}</h2>
      <ul class="sq-ops">${q.ops.map((o, i) => `<li><button type="button" class="sq-op" data-i="${i}"><i>${letras(q)[i]}</i><span>${esc(o)}</span></button></li>`).join("")}</ul>
      <p class="sq-aviso" role="status"></p>
      <div class="bq-expl" hidden><p></p></div><p class="bq-rev" hidden></p>${F.dia ? `<button type="button" class="btn btn-ghost bq-comp" data-imagem>Compartilhar a questão do dia</button>` : ""}
      <p class="bq-fonte">${real ? `${esc(q.banca)}, ${esc(q.concurso)}, ${esc(q.cargos.join("; "))}, questão ${q.numero} (${esc(q.caderno)}).` : `Questão criada para este site com base no edital ${esc(q.concurso)} (${esc(q.cargos.join("; "))}). Não é d${q.banca === "Cebraspe" ? "o" : "a"} ${esc(q.banca)}.`} <a href="${esc(q.pagina)}" target="_blank" rel="noopener">Página oficial ↗</a></p>
      <div class="bq-nav"><button type="button" class="btn btn-ghost" data-ir="-1"${pos ? "" : " disabled"}>← Anterior</button><button type="button" class="btn btn-ghost" data-ir="1">${pos === lista.length - 1 ? (seq ? "Concluir tópico" : "Ver resultado") : "Pular →"}</button></div>
    </article>`;
    if (sessao[q.id] != null) revelar(q, sessao[q.id]);
    if (foco) { scrollTo({ top: alvo.getBoundingClientRect().top + scrollY - 90, behavior: "instant" }); $("h2", alvo).focus({ preventScroll: true }); }
  }
  function revelar(q, i) {
    const a = $("#bqLista"), ok = i === q.certa, nula = q.situacao === "anulada";
    $$(".sq-op", a).forEach((b, j) => { b.setAttribute("aria-disabled", "true"); if (nula) return; if (j === q.certa) b.classList.add("ok"); else if (j === i) b.classList.add("erro"); });
    $(".sq-aviso", a).textContent = nula ? "Questão anulada: não há resposta certa." : ok ? "✓ Você acertou." : `✗ Não foi dessa vez. ${q.formato === "ce" ? `O item está ${q.certa ? "errado" : "certo"}.` : `A certa é a ${letras(q)[q.certa]}.`}`;
    $(".bq-expl p", a).innerHTML = `<b>Explicação.</b> ${esc(q.expl)}`; $(".bq-expl", a).hidden = false;
    const f = feitas[q.id], rv = $(".bq-rev", a);
    if (f && f.et) { rv.textContent = `Volta para a sua revisão em ${f.px.slice(8)}/${f.px.slice(5, 7)}.`; rv.hidden = false; }
    const p = $('[data-ir="1"]', a); p.className = "btn btn-primary"; p.textContent = pos === lista.length - 1 ? (seq ? "Concluir tópico →" : "Ver resultado →") : "Próxima →";
  }
  function resultado() {
    const r = lista.filter(q => sessao[q.id] != null && q.situacao !== "anulada"), ok = r.filter(q => sessao[q.id] === q.certa).length, d = {};
    const pulou = lista.filter(q => sessao[q.id] == null).length;
    r.forEach(q => { const x = d[q.disciplina] = d[q.disciplina] || [0, 0]; x[1]++; if (sessao[q.id] === q.certa) x[0]++; });
    $("#bqLista").innerHTML = `<section class="sq-res" tabindex="-1"><h2>${seq ? "Tópico concluído" : "Seu resultado"}</h2>
      ${r.length ? `<p class="sq-nota"><b>${Math.round(ok / r.length * 100)}%</b><span>Você acertou ${ok} de ${r.length}${pulou ? ` e pulou ${pulou}` : ""}.</span></p>
      <ul class="sq-areas">${Object.keys(d).map(k => { const v = Math.round(d[k][0] / d[k][1] * 100); return `<li><p><span>${esc(k)}</span><b>${v}%</b></p><div class="sq-barra" aria-hidden="true"><i style="width:${v}%"></i></div><small>${d[k][0]} de ${d[k][1]} certas</small></li>`; }).join("")}</ul>` : `<p>${pulou === lista.length ? "Você pulou todas as questões deste filtro." : "Questão anulada não conta na nota."}</p>`}
      ${proximo(pulou)}<div class="cta-row">${ok < r.length ? '<button type="button" class="btn ${seq ? "btn-ghost" : "btn-primary"}" data-erradas>Revisar as que errei</button>' : ""}<button type="button" class="btn btn-ghost" data-denovo>Refazer estas</button>${seq ? "" : '<button type="button" class="btn btn-ghost" data-limpar>Limpar filtros</button>'}</div></section>`;
    scrollTo({ top: $("#bqLista").getBoundingClientRect().top + scrollY - 90, behavior: "instant" });
    $(".sq-res", raiz).focus({ preventScroll: true });
    track("questoes_fim", { acertos: ok, total: r.length });
  }

  raiz.addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const d = b.dataset;
    if (d.so) { const liga = b.getAttribute("aria-pressed") !== "true"; Object.keys(F).forEach(k => delete F[k]); por(d.so, liga ? d.v : ""); }
    else if ("imagem" in d) imagem(lista[pos], b);
    else if (d.chip) por(d.chip, d.v);
    else if (d.tirar) por(d.tirar, "");
    else if (d.f) { por(d.f, d.v); $("#bqTotal").scrollIntoView({ block: "center" }); }
    else if ("limpar" in d) { Object.keys(F).forEach(k => delete F[k]); $("#bq-busca").value = ""; filtrar(); }
    else if ("tentar" in d) desenhar();
    else if ("denovo" in d) { pos = 0; sessao = {}; desenhar(true); }
    else if ("erradas" in d) por("situacao", "errada");
    else if (d.ir) { const n = Math.max(0, pos + +d.ir), vai = () => { pos = n; desenhar(true); }; if (d.ir === "1" && sessao[lista[pos].id] != null) window.AVISOS.pausa(vai, n >= lista.length); else vai(); }
    else if (b.classList.contains("sq-op")) {
      const q = lista[pos]; if (sessao[q.id] != null || b.closest("[aria-busy]")) return;
      const i = +d.i, alvo = $("#bqLista"), minha = vez;
      if (q.expl == null) {
        alvo.setAttribute("aria-busy", "true"); b.setAttribute("aria-pressed", "true"); $(".sq-aviso", alvo).textContent = "Conferindo…";
        try { Object.assign(q, await rpc("questao_responder", { p_id: q.id, p_escolha: i })); }
        catch (er) { if (minha === vez) { alvo.removeAttribute("aria-busy"); b.removeAttribute("aria-pressed"); $(".sq-aviso", alvo).textContent = falha(er); } return; }
        if (minha !== vez) return;
        alvo.removeAttribute("aria-busy"); b.removeAttribute("aria-pressed");
      }
      const ok = i === q.certa;
      if (!Object.keys(sessao).length) track("questoes_inicio", { banca: F.banca || "todas" });
      sessao[q.id] = i;
      if (q.situacao === "valida") { feitas[q.id] = agendar({ ...feitas[q.id], ok: ok ? 1 : 0 }, ok); salvar(); anotarDia(ok); }
      else if (q.situacao === "desatualizada") { feitas[q.id] = { ok: ok ? 1 : 0 }; salvar(); }
      revelar(q, i);
      window.AVISOS.respondeu();
    }
  });
  $$("select", raiz).forEach(s => s.addEventListener("change", () => por(s.id.slice(3), s.value)));
  let t; $("#bq-busca").addEventListener("input", (e) => { clearTimeout(t); t = setTimeout(() => por("busca", e.target.value.trim()), 250); });
  filtrar();
  addEventListener("rb:conta", async () => { await carregarHistorico(); if (F.situacao) filtrar(); else { pintarFiltros(); desenhar(); } });
})();

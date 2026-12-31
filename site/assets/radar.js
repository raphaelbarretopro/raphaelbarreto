/* Slides do Radar de concursos: mesmo formato e comportamento dos cupons (offers-track, em app.js).
   Ordem: inscrições abertas (a que fecha antes vem primeiro), as que vão abrir, as em andamento e, no fim, as encerradas. */
(() => {
  "use strict";
  const { $, $$, esc, reduced } = window.RB, box = $("#radarSlides"), track = box && $(".offers-track", box);
  if (!track) return;
  /* Etapa atual de cada concurso. g = ordem do slide: 0 inscrições abertas, 1 vão abrir, 2 em andamento, 3 sem data no edital, 4 encerrado */
  const DIA = 864e5, dia = (t) => new Date(t).toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  const dado = (a) => {
    const n = Date.now(), abre = +new Date(a.dataset.abre), fecha = +new Date(a.dataset.fecha), et = a._et = a._et || JSON.parse(a.dataset.etapas || "[]");
    if (n < abre) return { g: 1, i: 0, alvo: abre, falta: "Falta para abrir as inscrições", selo: ["rd-breve", `Abre em ${curta(a.dataset.abre)}`] };
    if (n < fecha) return { g: 0, i: 0, alvo: fecha, falta: "Falta para encerrar as inscrições", selo: ["rd-aberta", "Inscrições abertas"] };
    let ultima = fecha;
    for (let i = 0; i < et.length; i++) {
      const [nome, frase, data] = et[i];
      // Sem data no edital: espera até um ano depois da última etapa conhecida
      if (!data) { if (n > ultima + 365 * DIA) break; return { g: 3, i: i + 1, alvo: ultima, espera: frase, selo: ["rd-breve", `Aguardando ${frase.replace(/^(o|a) /, "")}`] }; }
      const alvo = +new Date(data.length === 10 ? data + "T00:00:00-03:00" : data); ultima = alvo;
      if (n < alvo) return { g: 2, i: i + 1, alvo, falta: `Falta para ${frase}`, selo: ["rd-breve", i ? "Prova realizada" : "Inscrições encerradas"] };
      if (dia(n) === dia(alvo)) return { g: 2, i: i + 1, alvo, hoje: frase, selo: ["rd-aberta", "É hoje"] };
    }
    return { g: 4, i: et.length + 1, alvo: -ultima, selo: ["rd-fim", "Concurso encerrado"] };
  };
  const curta = (iso) => new Date(iso).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit" });
  const slides = $$(".offer", track).sort((a, b) => { const x = dado(a), y = dado(b); return x.g - y.g || x.alvo - y.alvo; });
  slides.forEach((a, i) => { track.append(a); a.setAttribute("aria-label", `${i + 1} de ${slides.length}: ${$(".rd-orgao", a).textContent}`); });
  track.scrollLeft = 0;   // o navegador tenta manter à vista o slide que mudou de lugar

  const pintar = () => slides.forEach(a => {
    const x = dado(a), cd = $(".countdown", a), falta = $("[data-falta]", a), aviso = $("[data-aviso]", a), chave = `${x.g}-${x.i}-${x.hoje ? 1 : 0}`;
    if (a.dataset.fase !== chave) {
      a.dataset.fase = chave;
      const e = $("[data-estado]", a); e.className = "badge-hot " + x.selo[0]; $("span", e).textContent = x.selo[1];
      cd.hidden = falta.hidden = !x.falta; falta.textContent = x.falta || "";
      aviso.hidden = !!x.falta;
      aviso.innerHTML = x.hoje ? `<b>É hoje: ${esc(x.hoje)}.</b>Confira o horário na página oficial.`
        : x.espera ? `<b>Próxima etapa: ${esc(x.espera)}</b>O edital não traz a data. Acompanhe na página oficial.`
        : x.g === 4 ? "<b>As etapas deste concurso já passaram.</b>Você ainda pode entrar e revisar as questões para o próximo concurso." : "";
      $$(".rd-etapas li", a).forEach((l, i) => { l.className = i < x.i ? "foi" : i === x.i ? "agora" : ""; if (i === x.i) l.setAttribute("aria-current", "step"); else l.removeAttribute("aria-current"); });
      const L = $$(".rd-etapas li", a), at = L[x.i], pr = L[x.i + 1];
      $("[data-passo]", a).innerHTML = at ? `<span>Etapa ${x.i + 1} de ${L.length}: <b>${esc(at.dataset.n)}</b></span>${pr ? `<span>Depois: ${esc(pr.dataset.n.toLowerCase())}, ${esc(pr.dataset.q)}</span>` : ""}` : "<span>Todas as etapas concluídas</span>";
      const fim = x.g === 4; $("[data-revisar]", a).hidden = !fim; $("[data-normal]", a).hidden = fim;
    }
    if (!x.falta) return;
    const s = Math.max(0, Math.floor((x.alvo - Date.now()) / 1000)), u = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
    $$("[data-u]", cd).forEach(b => b.textContent = String(u[b.dataset.u]).padStart(2, "0"));
  });
  pintar(); setInterval(pintar, 1000);
  if (slides.length < 2) return;

  box.insertAdjacentHTML("beforeend", `<div class="offers-dots">${slides.map(a => `<button type="button" aria-label="Ver ${esc($(".rd-orgao", a).textContent)}"><i></i></button>`).join("")}</div>`);
  /* troca sozinho a cada 6 s; para com o mouse em cima e espera 12 s depois de um toque */
  const dots = $$(".offers-dots button", box), passo = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
  const atual = () => Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / passo())));
  const marcar = () => { const n = atual(); dots.forEach((d, i) => { d.classList.toggle("on", i === n); d.setAttribute("aria-current", i === n ? "true" : "false"); }); };
  const ir = (i) => track.scrollTo({ left: i * passo(), behavior: reduced ? "auto" : "smooth" });
  let quieto = 0, parado = false, vista = false;
  const esperar = () => { quieto = Date.now() + 12000; };
  dots.forEach((d, i) => d.addEventListener("click", () => { esperar(); ir(i); }));
  ["pointerdown", "wheel", "touchstart", "keydown"].forEach(ev => track.addEventListener(ev, esperar, { passive: true }));
  box.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") parado = true; });
  box.addEventListener("pointerleave", () => { parado = false; });
  track.addEventListener("scroll", marcar, { passive: true });
  addEventListener("resize", marcar);
  new IntersectionObserver(([en]) => { vista = en.isIntersecting; }, { threshold: .4 }).observe(box);
  if (!reduced) setInterval(() => {
    const f = document.activeElement;
    if (parado || !vista || document.hidden || Date.now() < quieto || (box.contains(f) && f.matches(":focus-visible"))) return;
    ir((atual() + 1) % slides.length);
  }, 6000);
  marcar();
})();

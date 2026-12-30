/* Slides do Radar de concursos: mesmo formato e comportamento dos cupons (offers-track, em app.js).
   Ordem: inscrições abertas (a que fecha antes vem primeiro), as que vão abrir e, no fim, as encerradas. */
(() => {
  "use strict";
  const { $, $$, esc, reduced } = window.RB, box = $("#radarSlides"), track = box && $(".offers-track", box);
  if (!track) return;
  const dado = (a) => { const n = Date.now(), abre = +new Date(a.dataset.abre), fecha = +new Date(a.dataset.fecha); return n < abre ? [1, abre] : n < fecha ? [0, fecha] : [2, -fecha]; };
  const slides = $$(".offer", track).sort((a, b) => { const x = dado(a), y = dado(b); return x[0] - y[0] || x[1] - y[1]; });
  slides.forEach((a, i) => { track.append(a); a.setAttribute("aria-label", `${i + 1} de ${slides.length}: ${$(".rd-orgao", a).textContent}`); });
  track.scrollLeft = 0;   // o navegador tenta manter à vista o slide que mudou de lugar

  const curta = (iso) => new Date(iso).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit" });
  const pintar = () => slides.forEach(a => {
    const [fase, alvo] = dado(a), cd = $(".countdown", a), falta = $("[data-falta]", a);
    if (a.dataset.fase !== String(fase)) {
      a.dataset.fase = fase;
      const e = $("[data-estado]", a);
      e.className = "badge-hot " + ["rd-aberta", "rd-breve", "rd-fim"][fase];
      $("span", e).textContent = ["Inscrições abertas", `Abre em ${curta(a.dataset.abre)}`, "Inscrições encerradas"][fase];
      falta.textContent = ["Falta para encerrar as inscrições", "Falta para abrir as inscrições", ""][fase];
      cd.hidden = falta.hidden = fase === 2;
    }
    if (fase === 2) return;
    const s = Math.max(0, Math.floor((alvo - Date.now()) / 1000)), u = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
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

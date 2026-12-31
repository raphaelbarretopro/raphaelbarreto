/* Efeitos visuais: título animado, cursor fantasma e faixas de certificações. */
(() => {
  "use strict";
  const RB = window.RB, { $, $$, esc, reduced } = RB;
  const mobile = matchMedia("(max-width: 640px)").matches;

  /* ---------- Dados das certificações (carregados uma vez) ---------- */
  let _certs;
  RB.loadCerts = () => _certs || (_certs = fetch("/assets/certificacoes.json").then(r => r.json()));

  /* ---------- Primeira interação (toque, rolagem ou tecla) ---------- */
  const fila = []; let vivo = false;
  RB.aoInteragir = (f) => { if (vivo) f(); else fila.push(f); };
  const acorda = () => {
    if (vivo) return; vivo = true;
    document.documentElement.classList.add("vivo");
    fila.splice(0).forEach(f => f());
  };
  ["pointerdown", "touchstart", "keydown", "scroll"].forEach(ev => addEventListener(ev, acorda, { once: true, passive: true }));

  /* ---------- Animações fora da tela ficam paradas ---------- */
  if ("IntersectionObserver" in window) {
    const pausa = new IntersectionObserver(es => es.forEach(x => x.target.classList.toggle("fora", !x.isIntersecting)), { rootMargin: "150px" });
    $$("main > *").forEach(x => pausa.observe(x));
  }

  /* ---------- 2. Título com palavras surgindo ---------- */
  $$("[data-kinetic]").forEach(h => {
    let i = 0;
    const wrap = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(p => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const s = document.createElement("span"); s.className = "kw"; s.textContent = p; s.style.setProperty("--i", i++); frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) wrap(n);
      });
    };
    wrap(h);
    requestAnimationFrame(() => h.classList.add("go"));
  });

  /* ---------- 3. Cursor fantasma que "clica" no guia ---------- */
  const gc = $("#ghostCursor"), alvo = $("#ctaGuia");
  if (gc && alvo && !mobile && !reduced && !sessionStorage.getItem("rb_cursor")) {
    sessionStorage.setItem("rb_cursor", "1");
    setTimeout(() => {
      const r = alvo.getBoundingClientRect();
      if (r.top > innerHeight || r.bottom < 0) return;
      const x0 = innerWidth * .82, y0 = innerHeight * .95;
      const x1 = r.left + r.width * .62, y1 = r.top + r.height * .55;
      gc.style.setProperty("--x0", x0 + "px"); gc.style.setProperty("--y0", y0 + "px");
      gc.style.setProperty("--x1", x1 + "px"); gc.style.setProperty("--y1", y1 + "px");
      gc.classList.add("run");
      setTimeout(() => { alvo.classList.add("clicked"); setTimeout(() => alvo.classList.remove("clicked"), 900); }, 1500);
      setTimeout(() => gc.classList.remove("run"), 3200);
    }, 1900);
  }

  /* ---------- 4. Faixas inclinadas com as certificações ---------- */
  const ra = $("#ribbonA"), rb = $("#ribbonB");
  if (ra) RB.loadCerts().then(d => {
    const cs = d.certificacoes;
    const item = (c) => `<a href="/certificacoes/${c.id}/" class="rb-item t-${c.trilha}"><i></i><b>${esc(c.codigo)}</b><span>${esc(c.nomePt)}</span></a>`;
    const a = cs.map(item).join("");
    ra.innerHTML = a + a;
    if (rb) { const b = [...cs].reverse().map(c => `<span class="rb-out">${esc(c.codigo)}</span>`).join(""); rb.innerHTML = b + b; }
    ra.style.setProperty("--dur", (cs.length * 3.2) + "s");
  });
})();

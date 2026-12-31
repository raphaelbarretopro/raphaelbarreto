/* Quantidade de questões na página inicial e na página do concurso. O número já vem escrito na página (gerar.py);
   aqui ele conta de zero até o total quando aparece na tela e, se o banco mudou, é corrigido.
   data-cargo="concurso--cargo" usa a mesma conta do topo da página do cargo (edital.js, contador); data-total soma todas. */
(() => {
  "use strict";
  const { $, $$ } = window.RB, alvos = $$("[data-cargo],[data-total],[data-conta]"); if (!alvos.length) return;
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches, br = (n) => n.toLocaleString("pt-BR");
  const num = (p) => $("[data-v]", p), itens = alvos.map(p => ({ p, b: num(p), n: +num(p).textContent.replace(/\D/g, "") || 0, viu: false }));
  const animar = (x) => {
    x.viu = true; if (parado || !x.n) return void (x.b.textContent = br(x.n));
    const t0 = performance.now(), passo = (t) => { const f = Math.min(1, (t - t0) / 1600); x.b.textContent = br(Math.round(x.n * (1 - Math.pow(1 - f, 3)))); if (f < 1) requestAnimationFrame(passo); }; requestAnimationFrame(passo); setTimeout(() => x.b.textContent = br(x.n), 2200);
  };
  const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); animar(itens.find(x => x.p === e.target)); } }), { threshold: .4 });
  itens.forEach(x => io.observe(x.p));
  const conferir = async () => {
    try {
      const banco = (await window.CONTA.rpc("questoes_indice")).filter(q => (q.situacao || "valida") === "valida");
      for (const x of itens) {
        let n = 0;
        if ("total" in x.p.dataset) n = banco.length;
        else if (x.p.dataset.cargo) {
          const r = await fetch(`/assets/editais/${x.p.dataset.cargo}.json`); if (!r.ok) continue;
          const E = await r.json(), da = new Set(E.a);
          n = banco.filter(q => (q.assuntos || [q.assunto]).some(a => da.has(a)) && (q.banca === x.p.dataset.banca || (q.origem === "prova" && q.orgao === E.orgao && (q.cargos || []).some(c => c.startsWith(E.antes))))).length;
        }
        if (n && n !== x.n) { x.n = n; if (x.viu) setTimeout(() => x.b.textContent = br(n), 2300); }
      }
    } catch (e) {}
  };
  setTimeout(() => (window.requestIdleCallback || setTimeout)(conferir), 2500);
})();

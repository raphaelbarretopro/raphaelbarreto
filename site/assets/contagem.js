/* Página do concurso: quantas questões há para cada cargo. A mesma conta do topo da página do cargo (edital.js, contador) */
(async () => {
  "use strict";
  const { $, $$ } = window.RB, alvos = $$("[data-cargo]"); if (!alvos.length) return;
  try {
    const banco = (await window.CONTA.rpc("questoes_indice")).filter(q => (q.situacao || "valida") === "valida"), parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    alvos.forEach(async (p) => {
      const r = await fetch(`/assets/editais/${p.dataset.cargo}.json`); if (!r.ok) return;
      const E = await r.json(), da = new Set(E.a), b = $("b", p), n = banco.filter(q => (q.assuntos || [q.assunto]).some(a => da.has(a)) && (q.banca === p.dataset.banca || (q.origem === "prova" && q.orgao === E.orgao && (q.cargos || []).some(c => c.startsWith(E.antes))))).length;
      if (!n) return; p.hidden = false; const fim = () => b.textContent = n.toLocaleString("pt-BR"); if (parado) return void fim();
      const t0 = performance.now(), passo = (t) => { const f = Math.min(1, (t - t0) / 1600); b.textContent = Math.round(n * (1 - Math.pow(1 - f, 3))).toLocaleString("pt-BR"); if (f < 1) requestAnimationFrame(passo); }; requestAnimationFrame(passo); setTimeout(fim, 2200);
    });
  } catch (e) {}
})();

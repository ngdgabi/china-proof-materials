(function () {
  const root = document.querySelector("[data-catalog]");
  if (!root) return;
  const search = document.getElementById("catalog-search");
  const empty = document.getElementById("catalog-empty");
  const cards = [...root.querySelectorAll("[data-item]")];
  const heads = [...root.querySelectorAll("[data-section]")];
  const state = { q: "", cat: "all", format: "all" };

  function show() {
    const q = state.q.trim().toLowerCase();
    let visible = 0;
    for (const card of cards) {
      const hay = (card.dataset.search || "").toLowerCase();
      const catOk = state.cat === "all" || card.dataset.cat === state.cat;
      const formats = (card.dataset.formats || "").split(",");
      const formatOk = state.format === "all" || formats.includes(state.format);
      const qOk = !q || hay.includes(q);
      const on = catOk && formatOk && qOk;
      card.hidden = !on;
      if (on) visible += 1;
    }
    for (const head of heads) {
      const cat = head.dataset.section;
      head.hidden = !cards.some((card) => !card.hidden && card.dataset.cat === cat);
    }
    if (empty) empty.hidden = visible !== 0;
  }

  search?.addEventListener("input", () => {
    state.q = search.value;
    show();
  });

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const kind = button.dataset.filter;
      const value = button.dataset.value;
      state[kind] = value;
      document.querySelectorAll(`[data-filter="${kind}"]`).forEach((peer) => {
        peer.setAttribute("aria-pressed", peer === button ? "true" : "false");
      });
      show();
    });
  });
})();

(function () {
  const key = "cpm-theme";
  const root = document.documentElement;
  function current() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }
  function apply(theme) {
    root.dataset.theme = theme;
    const button = document.getElementById("theme-toggle");
    if (button) {
      button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      const label = button.dataset.label || "Theme";
      button.setAttribute("aria-label", label);
    }
  }
  document.addEventListener("click", (event) => {
    const button = event.target.closest("#theme-toggle");
    if (!button) return;
    const next = current() === "dark" ? "light" : "dark";
    try { localStorage.setItem(key, next); } catch { /* private mode */ }
    apply(next);
  });
  apply(current());
})();

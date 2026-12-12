(function () {
  const key = "cpm-theme";
  const root = document.documentElement;
  function apply(theme) {
    root.dataset.theme = theme;
    const button = document.getElementById("theme-toggle");
    if (button) button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }
  document.addEventListener("click", (event) => {
    const button = event.target.closest("#theme-toggle");
    if (!button) return;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(key, next); } catch { /* private mode */ }
    apply(next);
  });
  apply(root.dataset.theme === "dark" ? "dark" : "light");
})();

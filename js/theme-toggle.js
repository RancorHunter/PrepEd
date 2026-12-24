(()=> {
  const key = "preped-theme";
  const button = document.getElementById("themeToggle");
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    if (!button) return;
    const dark = theme === "dark";
    button.textContent = dark ? "☀" : "☾";
    button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    button.title = dark ? "Switch to light mode" : "Switch to dark mode";
  };
  let saved = "light";
  try { saved = localStorage.getItem(key) === "dark" ? "dark" : "light"; } catch {}
  apply(saved);
  button?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem(key, next); } catch {}
  });
})();

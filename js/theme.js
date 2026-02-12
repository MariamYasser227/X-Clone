export function initTheme(themeBtn) {
  const root = document.documentElement;
  const currentTheme = localStorage.getItem("theme");
  if (currentTheme) root.setAttribute("data-theme", currentTheme);

  if (!themeBtn) return;

  themeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}

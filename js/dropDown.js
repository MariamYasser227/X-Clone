export function initMoreDropdown() {
  const moreBtn = document.getElementById("moreBtn");
  const moreDropdown = document.getElementById("moreDropdown");
  if (!moreBtn || !moreDropdown) return;

  moreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moreDropdown.classList.toggle("show-dropdown");
  });

  window.addEventListener("click", (e) => {
    if (!moreBtn.contains(e.target)) {
      moreDropdown.classList.remove("show-dropdown");
    }
  });
}

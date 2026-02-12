export function initFollowButtons() {
  const followBtns = document.querySelectorAll(".followBtn");
  followBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("following");
      btn.textContent = btn.classList.contains("following") ? "Following" : "Follow";
    });
  });
}

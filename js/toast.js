export function createUndoToast() {
  const undoToast = document.createElement("div");
  undoToast.className = "undoToast";
  undoToast.innerHTML = `
    <span>Post deleted.</span>
    <button class="undoBtn">Undo</button>
  `;
  document.body.appendChild(undoToast);

  return {
    root: undoToast,
    undoBtn: undoToast.querySelector(".undoBtn"),
    show() {
      undoToast.classList.add("show");
    },
    hide() {
      undoToast.classList.remove("show");
    },
  };
}

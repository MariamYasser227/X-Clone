import { getFromStorage } from "./storage.js";
import { renderFeed } from "./feed.js";
import { createUndoToast } from "./toast.js";
import { state } from "./state.js";

export function initBookmarksPage() {
  const postsGrid = document.getElementById("postsGrid");
  if (!postsGrid) return;

  const allPosts = getFromStorage("myPosts") || [];
  const savedPosts = allPosts.filter((post) => post.isSaved === true);

  if (savedPosts.length === 0) {
    postsGrid.innerHTML = `
      <div class="topi">
        <h2 class="savePosts">Save Posts for later</h2>
        <p class="paPosts">Don’t let the good stuff get away! Save posts to easily find them again in the future.</p>
      </div>`;
  } else {
    const undoToast = createUndoToast();
    renderFeed(postsGrid, savedPosts, { state, undoToast });
  }
}

import { createPostCard } from "./postCard.js";

export function renderFeed(postsGrid, postsArray, deps) {
  postsGrid.innerHTML = "";
  postsArray.forEach((post) => {
    const card = createPostCard(post.text, post, deps);
    postsGrid.appendChild(card);
  });
}

export function renderList(postsGrid, itemsArray) {
  postsGrid.innerHTML = "";
  itemsArray.forEach((item) => {
    const div = document.createElement("div");
    div.className = "feedListItem";
    div.innerHTML = `
      <div class="feedListContent">
        <span class="feedListCategory">${item.category}</span>
        <div class="feedListTitle">${item.title}</div>
        <span class="feedListStats">${item.stats}</span>
      </div>
      <div class="feedListMore">...</div>
    `;
    postsGrid.appendChild(div);
  });
}

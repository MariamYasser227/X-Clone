import { state } from "./state.js";
import { followingPosts } from "./posts.js";
import { trendingData, newsData } from "./sideBar.js";

import { createUndoToast } from "./toast.js";
import { renderFeed, renderList } from "./feed.js";
import { createPostCard } from "./postCard.js";

import { initTheme } from "./theme.js";
import { initFollowButtons } from "./follow.js";
import { initMoreDropdown } from "./dropDown.js";

import { setToStorage } from "./storage.js";
import { initNotificationsPage } from "./notification.js";
import { initBookmarksPage } from "./bookMarks.js";

const postsGrid = document.getElementById("postsGrid");
const feedTabs = document.querySelectorAll(".feedHeader button");
const forYouContent = document.getElementById("forYouContent");

const postInput = document.querySelector(".tweetInput");
const postBtn = document.querySelector(".postBtn");
const themeBtn = document.getElementById("themeBtn");

const undoToast = createUndoToast();

function deps() {
  return { state, undoToast };
}

function initFeedTabs() {
  if (!feedTabs.length || !postsGrid) return;

  feedTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelector(".feedHeader .active")?.classList.remove("active");
      tab.classList.add("active");

      if (tab.classList.contains("forYouSec")) {
        renderFeed(postsGrid, state.forYouPosts, deps());
        if (forYouContent) forYouContent.style.display = "block";
      } else {
        if (forYouContent) forYouContent.style.display = "none";

        if (tab.classList.contains("trendingSec"))
          renderList(postsGrid, trendingData);
        else if (tab.classList.contains("newsSec"))
          renderList(postsGrid, newsData);
        else if (tab.classList.contains("followingSec"))
          renderFeed(postsGrid, followingPosts, deps());
        else {
          postsGrid.innerHTML =
            "<div style='padding:2em; text-align:center; color:var(--text-secondary)'>Nothing to see here yet</div>";
        }
      }
    });
  });
}

function initCreatePost() {
  if (!postInput || !postBtn || !postsGrid) return;

  postBtn.disabled = true;

  postInput.addEventListener("input", () => {
    postBtn.disabled = postInput.value.trim() === "";
  });

  postBtn.addEventListener("click", () => {
    const content = postInput.value.trim();
    if (!content) return;

    const newPost = {
      id: Date.now(),
      text: content,
      name: "mariam yasser",
      handle: "@mariamyass71202",
      avatar: "assets/images/ana.png",
      likes: 0,
      reposts: 0,
      comments: [],
      views: 0,
      time: "now",
      isLiked: false,
      isReposted: false,
      isSaved: false,
    };

    state.forYouPosts.push(newPost);
    setToStorage("myPosts", state.forYouPosts);

    // prepend
    const card = createPostCard(content, newPost, deps());
    postsGrid.prepend(card);

    postInput.value = "";
    postBtn.disabled = true;
  });
}

function initUndo() {
  undoToast.undoBtn.addEventListener("click", () => {
    clearTimeout(state.undoTimeout);

    if (state.deletedPostData !== null && state.deletedPostIndex !== null) {
      state.forYouPosts.splice(
        state.deletedPostIndex,
        0,
        state.deletedPostData,
      );
      setToStorage("myPosts", state.forYouPosts);

      const card = createPostCard(
        state.deletedPostData.text,
        state.deletedPostData,
        deps(),
      );
      postsGrid?.prepend(card);
    }

    state.deletedPostData = null;
    state.deletedPostIndex = null;
    state.postToDeleteNode = null;
    undoToast.hide();
  });
}

function initGlobalCloseMenus() {
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".postOptions")) {
      document
        .querySelectorAll(".deleteMenu")
        .forEach((menu) => menu.classList.remove("show"));
    }
  });
}

function detectPagesAndInit() {
  // notifications page
  if (document.getElementById("notificationFeed")) {
    initNotificationsPage();
    return;
  }

  // bookmarks page
  if (window.location.pathname.includes("bookmarks.html")) {
    initBookmarksPage();
    return;
  }

  // home
  if (postsGrid) renderFeed(postsGrid, state.forYouPosts, deps());
  initFeedTabs();
  initCreatePost();
  initUndo();
  initGlobalCloseMenus();
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme(themeBtn);
  initFollowButtons();
  initMoreDropdown();
  detectPagesAndInit();
});

window.goBack = function goBack() {
  window.history.back();
};

import { updatePostInStorage, setToStorage } from "./storage.js";

export function createPostCard(content, user = null, deps) {
  const { state, undoToast } = deps;

  const defaults = {
    id: Date.now(),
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

  let postData = { ...defaults, ...user };
  if (!Array.isArray(postData.comments)) postData.comments = [];
  const commentsCount = postData.comments.length;

  const postCard = document.createElement("article");
  postCard.className = "postCard";


  postCard.innerHTML = `
    <div class="postLeft">
      <img src="${postData.avatar}" class="avatar" alt="User Avatar">
    </div>

    <div class="postRight">
      <div class="postHeader">
        <div class="postInfo">
          <span class="username">${postData.name}</span>
          <span class="handle">${postData.handle}</span>
          <span class="dot">·</span>
          <span class="time">${postData.time}</span>
        </div>

        <div style="position: relative;">
          <button class="postOptions">
            <img src="assets/icons/dots.png" alt="options">
          </button>
          <div class="deleteMenu">
            <button class="deletePostBtn">🗑 Delete</button>
          </div>
        </div>
      </div>

      <p class="postText">${content}</p>

      <div class="postFooter">
        <button class="actionBtn comment">
          <img src="assets/icons/comment.png" class="iconContainer" alt="Comment">
          <span class="count">${commentsCount}</span>
        </button>

        <button class="actionBtn repost ${postData.isReposted ? "active" : ""}">
          <img src="assets/icons/repost.png" class="iconContainer" alt="Repost">
          <span class="count">${postData.reposts}</span>
        </button>

        <button class="actionBtn like ${postData.isLiked ? "active" : ""}">
          <img src="assets/icons/like.png" class="iconContainer" alt="Like">
          <span class="count">${postData.likes}</span>
        </button>

        <button class="actionBtn view">
          <img src="assets/icons/view.png" class="iconContainer" alt="View">
          <span class="count">${postData.views}</span>
        </button>

        <div style="display:flex; gap:0.5em;" class="rightActions">
          <button class="actionBtn save ${postData.isSaved ? "active" : ""}">
            <img src="assets/icons/save.png" class="iconContainer" alt="Bookmark">
          </button>
          <button class="actionBtn share">
            <img src="assets/icons/share.png" class="iconContainer" alt="Share">
          </button>
        </div>
      </div>

      <div class="commentSection">
        <div class="commentInputArea">
          <input type="text" class="commentInput" placeholder="Post your reply">
          <button class="sendCommentBtn">Reply</button>
        </div>
        <div class="commentsList"></div>
      </div>
    </div>
  `;

  // ----- Options (Delete menu) -----
  const optionsBtn = postCard.querySelector(".postOptions");
  const deleteMenu = postCard.querySelector(".deleteMenu");
  const deleteBtn = postCard.querySelector(".deletePostBtn");

  optionsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    document.querySelectorAll(".deleteMenu").forEach((menu) => {
      if (menu !== deleteMenu) menu.classList.remove("show");
    });
    deleteMenu.classList.toggle("show");
  });

  deleteBtn.addEventListener("click", () => {
    deleteMenu.classList.remove("show");

    state.deletedPostIndex = state.forYouPosts.findIndex(
      (p) => p.id === postData.id,
    );
    if (state.deletedPostIndex > -1) {
      state.deletedPostData = state.forYouPosts[state.deletedPostIndex];
      state.forYouPosts.splice(state.deletedPostIndex, 1);
      setToStorage("myPosts", state.forYouPosts);
    }

    postCard.style.display = "none";
    undoToast.show();
    state.postToDeleteNode = postCard;

    if (state.undoTimeout) clearTimeout(state.undoTimeout);
    state.undoTimeout = setTimeout(() => {
      postCard.remove();
      state.deletedPostData = null;
      state.deletedPostIndex = null;
      state.postToDeleteNode = null;
      undoToast.hide();
    }, 5000);
  });

  // ----- Save -----
  const saveBtn = postCard.querySelector(".actionBtn.save");
  saveBtn.addEventListener("click", () => {
    postData.isSaved = !postData.isSaved;
    saveBtn.classList.toggle("active", postData.isSaved);

    const index = state.forYouPosts.findIndex((p) => p.id === postData.id);
    if (index > -1) {
      state.forYouPosts[index].isSaved = postData.isSaved;
      setToStorage("myPosts", state.forYouPosts);
    }
  });

  // ----- Like -----
  const likeBtn = postCard.querySelector(".actionBtn.like");
  const likeCountSpan = likeBtn.querySelector(".count");

  likeBtn.addEventListener("click", () => {
    postData.isLiked = !postData.isLiked;

    let count = parseInt(likeCountSpan.textContent);
    count = postData.isLiked ? count + 1 : count - 1;

    postData.likes = count;
    likeCountSpan.textContent = count;
    likeBtn.classList.toggle("active", postData.isLiked);

    updatePostInStorage(state.forYouPosts, postData);
  });

  // ----- Repost -----
  const repostBtn = postCard.querySelector(".actionBtn.repost");
  const repostCountSpan = repostBtn.querySelector(".count");

  repostBtn.addEventListener("click", () => {
    postData.isReposted = !postData.isReposted;

    let count = parseInt(repostCountSpan.textContent);
    count = postData.isReposted ? count + 1 : count - 1;

    postData.reposts = count;
    repostCountSpan.textContent = count;
    repostBtn.classList.toggle("active", postData.isReposted);

    updatePostInStorage(state.forYouPosts, postData);
  });

  // ----- Comments -----
  const commentBtn = postCard.querySelector(".actionBtn.comment");
  const commentCountSpan = commentBtn.querySelector(".count");
  const commentSection = postCard.querySelector(".commentSection");
  const commentInput = postCard.querySelector(".commentInput");
  const sendCommentBtn = postCard.querySelector(".sendCommentBtn");
  const commentsList = postCard.querySelector(".commentsList");

  function renderSingleComment(comment) {
    const commentDiv = document.createElement("div");
    commentDiv.className = "singleComment";

    commentDiv.innerHTML = `
      <img src="${comment.user.avatar}" class="commentAvatar" alt="avatar">
      <div class="commentContent">
        <div class="commentHeader">
          <div class="commentInfo">
            <span class="commentUser">${comment.user.name}</span>
            <span class="commentHandle">${comment.user.handle}</span>
          </div>

          <div style="position: relative;">
            <button class="commentOptionsBtn">
              <img src="assets/icons/dots.png" alt="options">
            </button>
            <div class="deleteMenu">
              <button class="deleteCommentBtn">🗑 Delete</button>
            </div>
          </div>
        </div>

        <div class="commentText">${comment.text}</div>

        <div class="commentActions">
          <button class="commentActionBtn likeCommentBtn ${comment.isLiked ? "liked" : ""}">
            ${comment.isLiked ? "❤️" : "🤍"} Like
          </button>
          <button class="commentActionBtn replyCommentBtn">💬 Reply</button>
        </div>
      </div>
    `;

    const optionsBtn = commentDiv.querySelector(".commentOptionsBtn");
    const deleteMenu = commentDiv.querySelector(".deleteMenu");

    optionsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll(".deleteMenu").forEach((menu) => {
        if (menu !== deleteMenu) menu.classList.remove("show");
      });
      deleteMenu.classList.toggle("show");
    });

    commentDiv
      .querySelector(".replyCommentBtn")
      .addEventListener("click", () => {
        commentSection.style.display = "block";
        const mention = `@${comment.user.name.split(" ")[0]} `;
        if (!commentInput.value.startsWith(mention)) {
          commentInput.value = mention + commentInput.value;
        }
        commentInput.focus();
      });

    const likeCommentBtn = commentDiv.querySelector(".likeCommentBtn");
    likeCommentBtn.addEventListener("click", () => {
      comment.isLiked = !comment.isLiked;
      likeCommentBtn.innerHTML = comment.isLiked ? "❤️ Like" : "🤍 Like";
      likeCommentBtn.classList.toggle("liked", comment.isLiked);
      updatePostInStorage(state.forYouPosts, postData);
    });

    commentDiv
      .querySelector(".replyCommentBtn")
      .addEventListener("click", () => {
        commentInput.value = `@${comment.user.name.split(" ")[0]} `;
        commentInput.focus();
      });

    commentsList.appendChild(commentDiv);
  }

  if (postData.comments.length > 0) {
    postData.comments.forEach(renderSingleComment);
  }

  commentBtn.addEventListener("click", () => {
    const hidden =
      commentSection.style.display === "none" ||
      commentSection.style.display === "";
    commentSection.style.display = hidden ? "block" : "none";
    if (hidden) commentInput.focus();
  });

  sendCommentBtn.addEventListener("click", () => {
    const commentText = commentInput.value.trim();
    if (!commentText) return;

    const newComment = {
      id: Date.now() + Math.random(),
      text: commentText,
      user: {
        name: "Mariam Yasser",
        handle: "@mariamyass71202",
        avatar: "assets/images/ana.png",
      },
      isLiked: false,
    };

    postData.comments.push(newComment);
    renderSingleComment(newComment);

    commentCountSpan.textContent = postData.comments.length;
    commentInput.value = "";

    updatePostInStorage(state.forYouPosts, postData);
  });

  return postCard;
}

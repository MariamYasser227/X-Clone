import { defaultPosts } from "./posts.js";
import { getFromStorage } from "./storage.js";

function ensureIds(posts) {
  return posts.map((post) => {
    if (!post.id) return { ...post, id: Date.now() + Math.random() };
    return post;
  });
}

const stored = getFromStorage("myPosts");
export const state = {
  forYouPosts: ensureIds(stored || defaultPosts),

  deletedPostData: null,
  deletedPostIndex: null,
  undoTimeout: null,
  postToDeleteNode: null,
};

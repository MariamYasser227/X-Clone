export function getFromStorage(key) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : null;
  } catch {
    return null;
  }
}

export function setToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function updatePostInStorage(postsArray, updatedPost) {
  const index = postsArray.findIndex((p) => p.id === updatedPost.id);
  if (index > -1) {
    postsArray[index] = updatedPost;
    setToStorage("myPosts", postsArray);
  }
}

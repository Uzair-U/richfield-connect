const USER_KEY = "richfield_user";
const POSTS_KEY = "richfield_posts";

export function loadUserFromStorage() {
  try {
    const rawUser = localStorage.getItem(USER_KEY);
    return rawUser ? JSON.parse(rawUser) : null;
  } catch {
    return null;
  }
}

export function loadPostsFromStorage() {
  try {
    const rawPosts = localStorage.getItem(POSTS_KEY);
    return rawPosts ? JSON.parse(rawPosts) : [];
  } catch {
    return [];
  }
}

export function saveUserToStorage(user) {
  if (!user) {
    localStorage.removeItem(USER_KEY);
    return;
  }

  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function savePostsToStorage(posts) {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

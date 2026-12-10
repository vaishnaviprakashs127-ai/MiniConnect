// These sample users make it easy to test different profiles before login is ready.
export const SAMPLE_USERS = [
  {
    id: "user-1",
    username: "alex",
    email: "alex@example.com",
    bio: "Sharing small thoughts and bright ideas.",
  },
  {
    id: "user-2",
    username: "sam",
    email: "sam@example.com",
    bio: "Finding inspiration in everyday moments.",
  },
];

// Use Alex as the default profile before someone logs in.
export const SAMPLE_USER = SAMPLE_USERS[0];

// Each post uses userId to show who wrote it.
export const SAMPLE_POSTS = [
  {
    id: "post-1",
    userId: "user-1",
    username: "alex",
    content: "Welcome to MiniConnect! This is my first post.",
    createdAt: "2026-01-15T10:00:00.000Z",
  },
  {
    id: "post-2",
    userId: "user-1",
    username: "alex",
    content: "A little progress every day adds up.",
    createdAt: "2026-01-16T10:00:00.000Z",
  },
  {
    id: "post-3",
    userId: "user-2",
    username: "sam",
    content: "Hello from Sam!",
    createdAt: "2026-01-17T10:00:00.000Z",
  },
];

const POSTS_STORAGE_KEY = "miniconnect_posts";
const CURRENT_USER_STORAGE_KEY = "miniconnect_current_user";

// Read saved posts, or put the sample posts in storage the first time.
export function getPosts() {
  if (typeof window === "undefined") {
    return SAMPLE_POSTS;
  }

  let savedPosts;
  try {
    savedPosts = window.localStorage.getItem(POSTS_STORAGE_KEY);
  } catch (error) {
    console.error("Could not read posts from localStorage.", error);
    return SAMPLE_POSTS;
  }

  if (savedPosts === null) {
    savePosts(SAMPLE_POSTS);
    return SAMPLE_POSTS;
  }

  try {
    const posts = JSON.parse(savedPosts);
    if (Array.isArray(posts)) {
      return posts;
    }

    console.error("Saved posts are not a list. Showing the sample posts instead.");
    return SAMPLE_POSTS;
  } catch (error) {
    console.error("Could not read saved posts. Showing the sample posts instead.", error);
    return SAMPLE_POSTS;
  }
}

// Save the full posts list so it is still available after refreshing the page.
export function savePosts(posts) {
  if (!Array.isArray(posts)) {
    throw new TypeError("savePosts expects an array of posts.");
  }

  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
  } catch (error) {
    console.error("Could not save posts to localStorage.", error);
    throw error;
  }
}

// Read the saved user, or use the sample user before anyone has logged in.
export function getCurrentUser() {
  if (typeof window === "undefined") {
    return SAMPLE_USER;
  }

  let savedUser;
  try {
    savedUser = window.localStorage.getItem(CURRENT_USER_STORAGE_KEY);
  } catch (error) {
    console.error("Could not read the current user from localStorage.", error);
    return SAMPLE_USER;
  }

  if (savedUser === null) {
    saveCurrentUser(SAMPLE_USER);
    return SAMPLE_USER;
  }

  try {
    const user = JSON.parse(savedUser);
    if (user && typeof user === "object" && !Array.isArray(user)) {
      return user;
    }

    console.error("Saved user details are invalid. Showing the sample user instead.");
    return SAMPLE_USER;
  } catch (error) {
    console.error("Could not read the saved user. Showing the sample user instead.", error);
    return SAMPLE_USER;
  }
}

// Save the logged-in user's details in the browser.
export function saveCurrentUser(user) {
  if (!user || typeof user !== "object" || Array.isArray(user)) {
    throw new TypeError("saveCurrentUser expects a user object.");
  }

  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
  } catch (error) {
    console.error("Could not save the current user to localStorage.", error);
    throw error;
  }
}
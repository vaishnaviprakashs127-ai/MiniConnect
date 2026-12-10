// Sample data used when the browser has no saved data yet.
export const sampleUsers = [
  {
    id: 'user-1',
    username: 'jordanlee',
    email: 'jordan@example.com',
    bio: 'College student sharing little moments and big ideas.',
    profilePicture: '',
  },
  {
    id: 'user-2',
    username: 'alexrivera',
    email: 'alex@example.com',
    bio: 'Learning, creating, and connecting one post at a time.',
    profilePicture: '',
  },
]

export const samplePosts = [
  {
    id: 'post-1',
    userId: 'user-1',
    username: 'jordanlee',
    content: 'Excited to share what our team is building at the hackathon!',
    createdAt: '2026-12-10T08:30:00.000Z',
  },
  {
    id: 'post-2',
    userId: 'user-2',
    username: 'alexrivera',
    content: 'A good idea gets even better when you build it together.',
    createdAt: '2026-12-10T08:45:00.000Z',
  },
  {
    id: 'post-3',
    userId: 'user-1',
    username: 'jordanlee',
    content: 'Taking a quick break, then back to coding.',
    createdAt: '2026-12-10T09:00:00.000Z',
  },
]

const POSTS_STORAGE_KEY = 'miniconnect_posts'
const USER_STORAGE_KEY = 'miniconnect_logged_in_user'

// Save the full posts list so other components can update or reuse it.
export function savePosts(posts) {
  if (!Array.isArray(posts)) {
    throw new TypeError('Posts must be provided as an array.')
  }

  localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts))
}

// Use sample posts when storage is empty or contains invalid data.
export function getPosts() {
  const savedPosts = localStorage.getItem(POSTS_STORAGE_KEY)

  if (savedPosts === null) {
    return samplePosts
  }

  try {
    const parsedPosts = JSON.parse(savedPosts)
    if (Array.isArray(parsedPosts)) {
      return parsedPosts
    }
  } catch (error) {
    console.warn('Saved posts could not be read. Using sample posts instead.', error)
  }

  console.warn('Saved posts were not an array. Using sample posts instead.')
  return samplePosts
}

// Save the user who is currently signed in.
export function saveLoggedInUser(user) {
  if (!user || typeof user !== 'object' || Array.isArray(user)) {
    throw new TypeError('A user object is required.')
  }

  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
}

// Use the first sample user when no valid user has been saved yet.
export function getLoggedInUser() {
  const savedUser = localStorage.getItem(USER_STORAGE_KEY)

  if (savedUser === null) {
    return sampleUsers[0]
  }

  try {
    const parsedUser = JSON.parse(savedUser)
    if (parsedUser && typeof parsedUser === 'object' && !Array.isArray(parsedUser)) {
      return parsedUser
    }
  } catch (error) {
    console.warn('The saved user could not be read. Using a sample user instead.', error)
  }

  console.warn('The saved user was invalid. Using a sample user instead.')
  return sampleUsers[0]
}
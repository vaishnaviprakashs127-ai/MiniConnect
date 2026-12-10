
const sampleUsers = [
  {
    id: 'user-1',
    name: 'Jordan Lee',
    username: 'jordanlee',
    email: 'jordan@example.com',
    bio: 'College student sharing little moments and big ideas.',
    profilePicture: '',
  },
  {
    id: 'user-2',
    name: 'Alex Rivera',
    username: 'alexrivera',
    email: 'alex@example.com',
    bio: 'Learning, creating, and connecting one post at a time.',
    profilePicture: '',
  },
]

const samplePosts = [
  {
    id: 'post-1',
    userId: 'user-1',
    author: sampleUsers[0],
    authorId: 'user-1',
    username: 'jordanlee',
    content: 'Excited to share what our team is building at the hackathon!',
    createdAt: '2026-12-10T08:30:00.000Z',
    likes: [],
    comments: [],
  },
  {
    id: 'post-2',
    userId: 'user-2',
    author: sampleUsers[1],
    authorId: 'user-2',
    username: 'alexrivera',
    content: 'A good idea gets even better when you build it together.',
    createdAt: '2026-12-10T08:45:00.000Z',
    likes: [],
    comments: [],
  },
  {
    id: 'post-3',
    userId: 'user-1',
    author: sampleUsers[0],
    authorId: 'user-1',
    username: 'jordanlee',
    content: 'Taking a quick break, then back to coding.',
    createdAt: '2026-12-10T09:00:00.000Z',
    likes: [],
    comments: [],
  },
]

const POSTS_STORAGE_KEY = 'miniconnect_posts'
const USER_STORAGE_KEY = 'miniconnect_logged_in_user'

// Save posts
export function savePosts(posts) {
  if (!Array.isArray(posts)) {
    throw new TypeError('Posts must be provided as an array.')
  }

  localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts))
}

// Get saved posts
export function getPosts() {
  try {
    const savedPosts = localStorage.getItem(POSTS_STORAGE_KEY)

    if (savedPosts !== null) {
      const parsedPosts = JSON.parse(savedPosts)

      if (Array.isArray(parsedPosts)) {
        return parsedPosts
      }
    }
  } catch (error) {
    console.warn('Could not read saved posts:', error)
  }

  return samplePosts
}

// Save logged-in user
export function saveLoggedInUser(user) {
  if (!user || typeof user !== 'object' || Array.isArray(user)) {
    throw new TypeError('A user object is required.')
  }

  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
}

// Get logged-in user
export function getLoggedInUser() {
  try {
    const savedUser = localStorage.getItem(USER_STORAGE_KEY)

    if (savedUser !== null) {
      const parsedUser = JSON.parse(savedUser)

      if (
        parsedUser &&
        typeof parsedUser === 'object' &&
        !Array.isArray(parsedUser)
      ) {
        return parsedUser
      }
    }
  } catch (error) {
    console.warn('Could not read saved user:', error)
  }

  return sampleUsers[0]
}

// Functions required by App.jsx
export function getDemoUser() {
  return sampleUsers[0]
}

export function getDemoPosts() {
  return samplePosts
}

// Export sample data
export { sampleUsers, samplePosts }

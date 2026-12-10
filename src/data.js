export function getDemoUser() {
  return {
    id: 'demo-user',
    name: 'Demo User',
    username: 'demo'
  }
}

export function getDemoPosts() {
  return [
    {
      id: '1',
      content: 'Welcome to MiniConnect! Share your thoughts here.',
      author: {
        id: 'demo-user',
        name: 'Demo User',
        username: 'demo'
      },
      authorId: 'demo-user',
      createdAt: new Date().toISOString(),
      likes: [],
      comments: []
    },
    {
      id: '2',
      content: 'Having a wonderful day at college!',
      author: {
        id: 'student1',
        name: 'Student One',
        username: 'student1'
      },
      authorId: 'student1',
      createdAt: new Date().toISOString(),
      likes: [],
      comments: []
    }
  ]
}
export const sampleUsers = [
  {
    id: 'demo-user',
    name: 'Demo User',
    username: 'demo',
    email: '',
    bio: ''
  }
]

export function saveLoggedInUser(user) {
  localStorage.setItem(
    'miniconnect_logged_in_user',
    JSON.stringify(user)
  )
}

export function getLoggedInUser() {
  const savedUser = localStorage.getItem('miniconnect_logged_in_user')

  return savedUser ? JSON.parse(savedUser) : sampleUsers[0]
}
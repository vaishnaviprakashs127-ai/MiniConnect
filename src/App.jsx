import { useEffect, useState } from 'react'
import Feed from './Feed'
import Auth from './Auth'
import Profile from './Profile'
import * as data from './data'
import './App.css'

const demoUserKey = 'miniconnectDemoUser'
const currentUserKey = 'miniconnectCurrentUser'
const postsKey = 'miniconnectPosts'

// Keep demo data in the browser so it is still available after a refresh.
function loadDemoUser() {
  const savedUser = localStorage.getItem(demoUserKey)
  if (savedUser) return JSON.parse(savedUser)

  const user = data.getDemoUser()
  localStorage.setItem(demoUserKey, JSON.stringify(user))
  return user
}

function loadCurrentUser() {
  const savedUser = localStorage.getItem(currentUserKey)
  return savedUser ? JSON.parse(savedUser) : null
}

function loadPosts() {
  const savedPosts = localStorage.getItem(postsKey)
  if (savedPosts) return JSON.parse(savedPosts)

  const posts = data.getDemoPosts()
  localStorage.setItem(postsKey, JSON.stringify(posts))
  return posts
}

function App() {
  const [demoUser] = useState(loadDemoUser)
  const [currentUser, setCurrentUser] = useState(loadCurrentUser)
  const [posts, setPosts] = useState(loadPosts)
  const [activePage, setActivePage] = useState('Home')
  const [postText, setPostText] = useState('')
  const [followedUsers, setFollowedUsers] = useState([])

  useEffect(() => {
    localStorage.setItem(postsKey, JSON.stringify(posts))
  }, [posts])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(currentUserKey, JSON.stringify(currentUser))
    } else {
      localStorage.removeItem(currentUserKey)
    }
  }, [currentUser])

  function handleLogin(user) {
    setCurrentUser(user)
    setActivePage('Home')
  }

  function handleLogout() {
    setCurrentUser(null)
    setActivePage('Home')
  }

  // Update the logged-in user's profile.
  function handleUpdateUser(updatedUser) {
    const oldUserId = currentUser.id || currentUser.username

    setCurrentUser(updatedUser)

    setPosts((oldPosts) =>
      oldPosts.map((post) =>
        post.authorId === oldUserId || post.author?.id === oldUserId
          ? {
              ...post,
              author: updatedUser,
              authorId: updatedUser.id || updatedUser.username
            }
          : post
      )
    )
  }

  function handleAddPost(content) {
    const text = content.trim()
    if (!text || !currentUser) return

    const newPost = {
      id: `${Date.now()}`,
      content: text,
      author: currentUser,
      authorId: currentUser.id || currentUser.username,
      createdAt: new Date().toISOString(),
      likes: [],
      comments: [],
    }

    setPosts((oldPosts) => [newPost, ...oldPosts])
    setPostText('')
  }

  function submitPost(event) {
    event.preventDefault()
    handleAddPost(postText)
  }

  // Feed callbacks use a post id; comments also receive the new comment text.
  function handleLike(postId) {
    setPosts((oldPosts) =>
      oldPosts.map((post) => {
        if (post.id !== postId) return post

        const likes = Array.isArray(post.likes) ? post.likes : []
        const userId = currentUser.id || currentUser.username
        const alreadyLiked = likes.some((like) =>
          typeof like === 'object' ? like.id === userId : like === userId,
        )

        return {
          ...post,
          likes: alreadyLiked
            ? likes.filter((like) =>
                typeof like === 'object' ? like.id !== userId : like !== userId,
              )
            : [...likes, userId],
        }
      }),
    )
  }

  function handleComment(postId, commentText) {
    const text = commentText.trim()
    if (!text) return

    const comment = {
      id: `${Date.now()}`,
      text,
      author: currentUser,
      createdAt: new Date().toISOString(),
    }

    setPosts((oldPosts) =>
      oldPosts.map((post) =>
        post.id === postId
          ? { ...post, comments: [...(post.comments || []), comment] }
          : post,
      ),
    )
  }

  function addTopic(topic) {
    setPostText((text) => `${text}${text && !text.endsWith(' ') ? ' ' : ''}#${topic} `)
  }

  function toggleFollow(username) {
    setFollowedUsers((users) =>
      users.includes(username)
        ? users.filter((user) => user !== username)
        : [...users, username],
    )
  }

  if (!currentUser) {
    return (
      <main className="login-page">
        <div className="login-brand">
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>MiniConnect</span>
        </div>
        <section className="login-card">
          <p className="eyebrow">A little space to share</p>
          <h1>Welcome to your community.</h1>
          <p className="login-intro">
            Sign in to catch up with friends and share what’s on your mind.
          </p>
          <Auth onLogin={handleLogin} demoUser={demoUser} />
          <p className="login-note">Your demo posts stay saved on this device.</p>
        </section>
      </main>
    )
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a
          className="brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            setActivePage('Home')
          }}
        >
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>MiniConnect</span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <button
            className={activePage === 'Home' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActivePage('Home')}
          >
            Home
          </button>
          <button
            className={activePage === 'Profile' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActivePage('Profile')}
          >
            Profile
          </button>
        </nav>

        <div className="account-actions">
          <span className="welcome-name">
            Hi, {currentUser.name || currentUser.username || 'friend'}
          </span>
          <button className="logout-button" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </header>

      {activePage === 'Profile' ? (
        <Profile
          currentUser={currentUser}
          posts={posts}
          onUpdateUser={handleUpdateUser}
        />
      ) : (
        <main className="page-layout">
          <section className="feed-column" aria-label="Your feed">
            <div className="page-heading">
              <div>
                <p className="eyebrow">YOUR COMMUNITY</p>
                <h1>Your feed</h1>
              </div>
              <span className="online-indicator">A good day to connect</span>
            </div>

            <form className="composer card" onSubmit={submitPost}>
              <div className="composer-top">
                <div className="avatar avatar-you">
                  {(currentUser.name || currentUser.username || 'Y').slice(0, 1).toUpperCase()}
                </div>
                <label className="sr-only" htmlFor="post-text">What’s on your mind?</label>
                <textarea
                  id="post-text"
                  value={postText}
                  onChange={(event) => setPostText(event.target.value)}
                  placeholder="What’s on your mind?"
                  maxLength={280}
                  rows={3}
                />
              </div>
              <div className="composer-bottom">
                <span className="character-count">{postText.length}/280</span>
                <button className="primary-button" type="submit" disabled={!postText.trim()}>
                  Share post
                </button>
              </div>
            </form>

            <Feed
              posts={posts}
              currentUser={currentUser}
              onAddPost={handleAddPost}
              onLike={handleLike}
              onComment={handleComment}
            />
          </section>

          <aside className="sidebar" aria-label="Discover">
            <section className="card sidebar-card">
              <div className="sidebar-title">
                <span className="sidebar-icon trend-icon" aria-hidden="true">↗</span>
                <h2>Trending topics</h2>
              </div>
              <p className="sidebar-subtitle">Conversations people love</p>
              <div className="topic-list">
                {['CampusLife', 'CreativeMinds', 'WeekendPlans'].map((topic, index) => (
                  <button className="topic-row" key={topic} onClick={() => addTopic(topic)}>
                    <span className="topic-rank">0{index + 1}</span>
                    <span>
                      <strong>#{topic}</strong>
                      <small>{[128, 84, 56][index]} posts today</small>
                    </span>
                    <span className="topic-arrow" aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="card sidebar-card suggestions-card">
              <div className="sidebar-title">
                <span className="sidebar-icon people-icon" aria-hidden="true">✦</span>
                <h2>People to follow</h2>
              </div>
              <p className="sidebar-subtitle">Meet your next favorite person</p>
              {[
                { name: 'Avery Chen', handle: '@averycreates', color: 'lavender' },
                { name: 'Jordan Lee', handle: '@jordanlee', color: 'blue' },
                { name: 'Sam Rivera', handle: '@samrivera', color: 'peach' },
              ].map((person) => (
                <div className="suggested-user" key={person.handle}>
                  <div className={`avatar ${person.color}`}>
                    {person.name.slice(0, 1)}
                  </div>
                  <div className="suggested-info">
                    <strong>{person.name}</strong>
                    <span>{person.handle}</span>
                  </div>
                  <button
                    className={followedUsers.includes(person.handle) ? 'follow-button following' : 'follow-button'}
                    onClick={() => toggleFollow(person.handle)}
                    aria-label={`${followedUsers.includes(person.handle) ? 'Unfollow' : 'Follow'} ${person.name}`}
                  >
                    {followedUsers.includes(person.handle) ? 'Following' : 'Follow'}
                  </button>
                </div>
              ))}
            </section>

            <p className="sidebar-footer">A kinder corner of the internet, one post at a time.</p>
          </aside>
        </main>
      )}
    </div>
  )
}

export default App
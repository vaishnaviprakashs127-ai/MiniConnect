
import { useState, useEffect } from 'react'
import {
  getLoggedInUser,
  saveLoggedInUser,
  sampleUsers,
} from './data'
import './Profile.css'

// Get initials for the default profile picture
function getInitials(username = '') {
  const words = username.trim().split(/[\s._-]+/).filter(Boolean)

  if (words.length > 1) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase()
  }

  return username.slice(0, 2).toUpperCase() || 'MC'
}

// Format post dates
function formatPostDate(dateValue) {
  if (!dateValue) return ''

  const date = new Date(dateValue)

  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
}

function Profile({ currentUser, posts = [], onUpdateUser }) {
  const [profileUser, setProfileUser] = useState(
    () => currentUser || getLoggedInUser() || sampleUsers[0]
  )

  const [isEditing, setIsEditing] = useState(false)
  const [draftUser, setDraftUser] = useState(profileUser)

  // Update profile when the logged-in user changes
  useEffect(() => {
    if (currentUser) {
      setProfileUser(currentUser)
      setDraftUser(currentUser)
    }
  }, [currentUser])

  const username =
    profileUser.username || profileUser.name || 'MiniConnect user'

  // Get posts belonging to the current user
  const userPosts = Array.isArray(posts)
    ? posts.filter((post) => {
        const postUsername =
          typeof post.author === 'string'
            ? post.author
            : post.author?.username

        return (
          (profileUser.id && post.userId === profileUser.id) ||
          post.username === username ||
          postUsername === username
        )
      })
    : []

  // Open edit form
  function startEditing() {
    setDraftUser({
      ...profileUser,
      username: profileUser.username || profileUser.name || '',
      email: profileUser.email || '',
      bio: profileUser.bio || '',
    })

    setIsEditing(true)
  }

  // Update form fields
  function handleFieldChange(event) {
    const { name, value } = event.target

    setDraftUser((user) => ({
      ...user,
      [name]: value,
    }))
  }

  // Save profile changes
  function handleSave(event) {
    event.preventDefault()

    const updatedUser = {
      ...profileUser,
      ...draftUser,
      username: draftUser.username.trim(),
      email: draftUser.email.trim(),
      bio: draftUser.bio.trim(),
    }

    saveLoggedInUser(updatedUser)

    setProfileUser(updatedUser)
    setDraftUser(updatedUser)
    setIsEditing(false)

    if (onUpdateUser) {
      onUpdateUser(updatedUser)
    }
  }

  // Cancel editing
  function handleCancel() {
    setDraftUser(profileUser)
    setIsEditing(false)
  }

  return (
    <main className="profile-page">
      <section
        className="profile-card"
        aria-labelledby="profile-title"
      >
        <div className="profile-header">
          <div
            className="profile-avatar"
            aria-label={`${username} profile picture`}
          >
            <span>{getInitials(username)}</span>

            {profileUser.profilePicture && (
              <img
                src={profileUser.profilePicture}
                alt=""
              />
            )}
          </div>

          <div className="profile-heading">
            <p className="profile-eyebrow">YOUR PROFILE</p>

            <h1 id="profile-title">{username}</h1>

            <p className="profile-email">
              {profileUser.email || 'No email added'}
            </p>
          </div>

          {!isEditing && (
            <button
              className="profile-button"
              type="button"
              onClick={startEditing}
            >
              Edit profile
            </button>
          )}
        </div>

        {isEditing ? (
          <form
            className="profile-edit-form"
            onSubmit={handleSave}
          >
            <label>
              Username
              <input
                name="username"
                value={draftUser.username || ''}
                onChange={handleFieldChange}
                required
              />
            </label>

            <label>
              Email
              <input
                name="email"
                type="email"
                value={draftUser.email || ''}
                onChange={handleFieldChange}
                required
              />
            </label>

            <label>
              Short bio
              <textarea
                name="bio"
                rows="3"
                maxLength="160"
                value={draftUser.bio || ''}
                onChange={handleFieldChange}
              />
            </label>

            <div className="profile-form-actions">
              <button
                className="profile-button profile-button-secondary"
                type="button"
                onClick={handleCancel}
              >
                Cancel
              </button>

              <button
                className="profile-button"
                type="submit"
              >
                Save changes
              </button>
            </div>
          </form>
        ) : (
          <p className="profile-bio">
            {profileUser.bio ||
              'Add a short bio about yourself.'}
          </p>
        )}

        <div className="profile-posts-heading">
          <div>
            <h2>Your posts</h2>
            <p>Things you have shared with the community</p>
          </div>

          <span className="profile-post-count">
            {userPosts.length}{' '}
            {userPosts.length === 1 ? 'post' : 'posts'}
          </span>
        </div>

        {userPosts.length > 0 ? (
          <ul className="profile-post-list">
            {userPosts.map((post, index) => (
              <li
                className="profile-post"
                key={post.id || `${username}-post-${index}`}
              >
                <p>
                  {post.content ||
                    post.text ||
                    post.body ||
                    'This post has no text.'}
                </p>

                {formatPostDate(
                  post.createdAt || post.date
                ) && (
                  <time dateTime={post.createdAt || post.date}>
                    {formatPostDate(
                      post.createdAt || post.date
                    )}
                  </time>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="profile-empty">
            No posts yet. Your posts will appear here.
          </p>
        )}
      </section>
    </main>
  )
}

export default Profile

import { useState } from 'react'

function Feed({ posts, currentUser, onLike, onComment }) {
  const [commentTexts, setCommentTexts] = useState({})

  return (
    <div className="feed">
      {posts.map((post) => (
        <div className="card post-card" key={post.id}>
          <h3>{post.author?.name || post.author?.username || 'User'}</h3>
          <p>{post.content}</p>

          <small>
            {new Date(post.createdAt).toLocaleString()}
          </small>

          <div className="post-actions">
            <button onClick={() => onLike(post.id)}>
              ❤️ Like ({post.likes?.length || 0})
            </button>
          </div>

          <div className="comments">
            <h4>Comments</h4>

            {(post.comments || []).map((comment) => (
              <p key={comment.id}>
                <strong>{comment.author?.name || 'User'}:</strong>
                {' '}{comment.text}
              </p>
            ))}

            <form onSubmit={(event) => {
              event.preventDefault()
              onComment(post.id, commentTexts[post.id] || '')
              setCommentTexts((old) => ({ ...old, [post.id]: '' }))
            }}>
              <input
                value={commentTexts[post.id] || ''}
                onChange={(event) =>
                  setCommentTexts((old) => ({
                    ...old,
                    [post.id]: event.target.value
                  }))
                }
                placeholder="Write a comment..."
              />
              <button type="submit">Comment</button>
            </form>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Feed
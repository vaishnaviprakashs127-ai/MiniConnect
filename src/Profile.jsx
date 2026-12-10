import "./Profile.css";

// Turn an optional post date into a readable date for the profile.
function showPostDate(dateValue) {
  if (!dateValue) {
    return "";
  }

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString();
}

// Show posts written by this user, supporting a few simple author field names.
function getUserPosts(posts, user) {
  const userId = user.id || user.userId;
  const username = user.username || user.name;

  return posts.filter((post) => {
    if (!post || typeof post !== "object") {
      return false;
    }

    const author = post.author;
    let postUserId = post.userId || post.authorId;
    let postUsername = post.username;

    if (author && typeof author === "object") {
      postUserId = postUserId || author.id || author.userId;
      postUsername = postUsername || author.username || author.name;
    } else if (typeof author === "string") {
      postUsername = postUsername || author;
    }

    if (userId && postUserId) {
      return String(postUserId) === String(userId);
    }

    const matchesName =
      username &&
      postUsername &&
      String(postUsername).toLowerCase() === String(username).toLowerCase();

    return Boolean(matchesName);
  });
}

// Display the current user's information and their posts.
function Profile({ currentUser, posts = [] }) {
  const user = currentUser || {};
  const username = user.username || user.name || "MiniConnect member";
  const email = user.email || "";
  const bio = user.bio || "This member has not added a bio yet.";
  const userPosts = getUserPosts(Array.isArray(posts) ? posts : [], user);

  return (
    <main className="profile-page">
      <section className="profile-card" aria-label="User profile">
        <div className="profile-banner" />
        <div className="profile-details">
          <div className="profile-avatar" aria-label={`${username}'s profile picture`}>
            {user.avatar ? (
              <img src={user.avatar} alt={`${username}'s profile`} />
            ) : (
              <svg
                viewBox="0 0 64 64"
                role="img"
                aria-label="Default profile picture"
              >
                <circle cx="32" cy="22" r="12" />
                <path d="M10 58c1-13 9-21 22-21s21 8 22 21" />
              </svg>
            )}
          </div>

          <div className="profile-heading">
            <div>
              <p className="profile-eyebrow">MINICONNECT PROFILE</p>
              <h1>{username}</h1>
              {email && <p className="profile-email">{email}</p>}
            </div>
            {email && (
              <a className="profile-button" href={`mailto:${email}`}>
                Send an email
              </a>
            )}
          </div>

          <p className="profile-bio">{bio}</p>

          <div className="profile-post-count" aria-live="polite">
            <span className="profile-count-number">{userPosts.length}</span>
            <span>{userPosts.length === 1 ? "post" : "posts"}</span>
          </div>
        </div>
      </section>

      <section className="profile-posts" aria-labelledby="profile-posts-title">
        <div className="profile-posts-heading">
          <div>
            <p className="profile-eyebrow">LATEST UPDATES</p>
            <h2 id="profile-posts-title">Posts by {username}</h2>
          </div>
        </div>

        {userPosts.length === 0 ? (
          <div className="profile-empty-card">
            <p>No posts yet. Your posts will appear here.</p>
          </div>
        ) : (
          <div className="profile-post-list">
            {userPosts.map((post, index) => {
              const postText = post.content || post.text || post.body || "";
              const postDate = showPostDate(post.createdAt || post.date);

              return (
                <article className="profile-post-card" key={post.id || index}>
                  <div className="profile-post-topline">
                    <span className="profile-post-author">{username}</span>
                    {postDate && <time>{postDate}</time>}
                  </div>
                  <p>{postText || "This post has no text."}</p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default Profile;
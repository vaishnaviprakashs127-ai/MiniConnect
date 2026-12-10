import { useState } from 'react';
import './Feed.css';

function getUserName(user) {
	if (!user) return '';
	if (typeof user === 'string') return user;
	return user.username || user.name || user.handle || '';
}

function getPostId(post, index) {
	return post.id ?? post._id ?? index;
}

function formatPostDate(dateValue) {
	if (!dateValue) return 'Date unavailable';

	const date = new Date(dateValue);
	if (Number.isNaN(date.getTime())) return 'Date unavailable';

	return date.toLocaleString([], {
		dateStyle: 'medium',
		timeStyle: 'short',
	});
} 

function Feed({
	posts = [],
	currentUser,
	onAddPost = () => {},
	onLike = () => {},
	onComment = () => {},
}) {
	const [newPost, setNewPost] = useState('');
	const [commentDrafts, setCommentDrafts] = useState({});
	const [hiddenPosts, setHiddenPosts] = useState([]);
	const currentUserName = getUserName(currentUser);

	function submitPost(event) {
		event.preventDefault();
		const content = newPost.trim();
		if (!content) return;

		// The parent owns the posts array, so send new content through its callback.
		onAddPost(content);
		setNewPost('');
	}

	function submitComment(event, postId) {
		event.preventDefault();
		const content = (commentDrafts[postId] || '').trim();
		if (!content) return;

		onComment(postId, content);
		setCommentDrafts((drafts) => ({ ...drafts, [postId]: '' }));
	}

	function deletePost(postId) {
		// No delete callback is part of the shared props, so hide it in this feed.
		setHiddenPosts((hidden) => [...hidden, postId]);
	}

	const visiblePosts = posts
		.map((post, index) => ({ post, index }))
		.filter(({ post, index }) => !hiddenPosts.includes(getPostId(post, index)));

	return (
		<section className="feed" aria-label="News feed">
			<header className="feed__header">
				<div>
					<p className="feed__eyebrow">MINICONNECT</p>
					<h1 className="feed__title">Your feed</h1>
				</div>
				<span className="feed__post-count">
					{visiblePosts.length} {visiblePosts.length === 1 ? 'post' : 'posts'}
				</span>
			</header>

			<form className="composer" onSubmit={submitPost}>
				<label className="composer__label" htmlFor="new-post">
					Share an update
				</label>
				<textarea
					id="new-post"
					className="composer__input"
					value={newPost}
					onChange={(event) => setNewPost(event.target.value)}
					placeholder="What's happening?"
					rows="3"
					maxLength="500"
				/>
				<div className="composer__footer">
					<span className="composer__hint">Up to 500 characters</span>
					<button className="button button--primary" type="submit" disabled={!newPost.trim()}>
						Post update
					</button>
				</div>
			</form>

			{visiblePosts.length === 0 ? (
				<div className="feed__empty">
					<span className="feed__empty-mark" aria-hidden="true">+</span>
					<h2>No posts yet</h2>
					<p>When someone shares an update, it will show up here.</p>
				</div>
			) : (
				<div className="feed__posts">
					  {visiblePosts.map(({ post, index }) => {
						const postId = getPostId(post, index);
						const postUser = post.user || post.author;
						const username = post.username || getUserName(postUser) || 'Unknown user';
						const authorId = post.userId ?? post.authorId ?? postUser?.id;
						const currentUserId = currentUser?.id ?? currentUser?._id;
						const isOwnPost = currentUserName
							? username === currentUserName
							: currentUserId != null && authorId === currentUserId;
						const content = post.content ?? post.text ?? '';
						const date = post.createdAt ?? post.date ?? post.timestamp;
						const likes = Array.isArray(post.likes)
							? post.likes.length
							: post.likesCount ?? post.likeCount ?? post.likes ?? 0;
						const comments = Array.isArray(post.comments) ? post.comments : [];

						return (
							<article className="post" key={postId}>
								<div className="post__topline">
									<div className="post__author">
										<span className="post__avatar" aria-hidden="true">
											{username.charAt(0).toUpperCase()}
										</span>
										<div>
											<h2 className="post__username">{username}</h2>
											<time className="post__date" dateTime={date || undefined}>
												{formatPostDate(date)}
											</time>
										</div>
									</div>
									{isOwnPost && (
										<button
											className="button button--quiet post__delete"
											type="button"
											onClick={() => deletePost(postId)}
											aria-label={`Delete ${username}'s post`}
										>
											Delete
										</button>
									)}
								</div>

								<p className="post__content">{content}</p>

								<div className="post__actions">
									<button
										className="button button--action"
										type="button"
										onClick={() => onLike(postId)}
										aria-label={`Like post by ${username}`}
									>
										<span aria-hidden="true">♡</span> Like
									</button>
									<span className="post__likes">
										<strong>{likes}</strong> {likes === 1 ? 'like' : 'likes'}
									</span>
									<a className="post__comment-link" href={`#comments-${postId}`}>
										{comments.length} {comments.length === 1 ? 'comment' : 'comments'}
									</a>
								</div>

								<div className="comments" id={`comments-${postId}`}>
									{comments.length > 0 && (
										<ul className="comments__list">
											{comments.map((comment, commentIndex) => {
												if (!comment) return null;

												const commentUser = comment.user || comment.author;
												const commentName = comment.username || getUserName(commentUser);
												const commentText = typeof comment === 'string'
													? comment
													: comment.content || comment.text || '';

												return (
													<li className="comment" key={comment.id ?? commentIndex}>
														{commentName && <strong className="comment__user">{commentName}</strong>}
														<span>{commentText}</span>
													</li>
												);
											})}
										</ul>
									)}

									<form className="comment-form" onSubmit={(event) => submitComment(event, postId)}>
										<label className="sr-only" htmlFor={`comment-${postId}`}>
											Write a comment
										</label>
										<input
											id={`comment-${postId}`}
											className="comment-form__input"
											value={commentDrafts[postId] || ''}
											onChange={(event) => setCommentDrafts((drafts) => ({
												...drafts,
												[postId]: event.target.value,
											}))}
											placeholder="Write a comment..."
											maxLength="300"
										/>
										<button
											className="button button--comment"
											type="submit"
											disabled={!(commentDrafts[postId] || '').trim()}
										>
											Comment
										</button>
									</form>
								</div>
							</article>
						);
					})}
				</div>
			)}
		</section>
	);
}

export default Feed;

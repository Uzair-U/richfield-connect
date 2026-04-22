function Post({ post, onToggleLike, onDeletePost }) {
  function handleDelete() {
    const userConfirmed = window.confirm("Are you sure you want to delete this post?");
    if (userConfirmed) {
      onDeletePost(post.id);
    }
  }

  return (
    <article className="panel post-card fade-in">
      <div className="post-top">
        <div>
          <h4>{post.username}</h4>
          <p className="muted">{post.timestamp}</p>
        </div>
      </div>

      <p className="post-content">{post.content}</p>

      <div className="post-actions">
        <button
          type="button"
          className={`btn-like ${post.liked ? "liked" : ""}`}
          onClick={() => onToggleLike(post.id)}
        >
          Like ({post.likes})
        </button>
        <button type="button" className="btn-delete" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default Post;

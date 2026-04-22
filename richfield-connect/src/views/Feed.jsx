import CreatePost from "../components/CreatePost";
import Post from "../components/Post";
import { useAppContext } from "../context/useAppContext";

function Feed() {
  const { user, posts, addPost, toggleLike, deletePost } = useAppContext();

  return (
    <section className="container page">
      <div className="panel">
        <h2>Student Feed</h2>
        <p>Share updates and engage with your classmates.</p>
      </div>

      <CreatePost username={user?.fullName} onAddPost={addPost} />

      <div className="feed-list">
        {posts.length === 0 ? (
          <div className="panel">
            <p>No posts yet. Create your first post above.</p>
          </div>
        ) : (
          posts.map((post) => (
            <Post
              key={post.id}
              post={post}
              onToggleLike={toggleLike}
              onDeletePost={deletePost}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default Feed;
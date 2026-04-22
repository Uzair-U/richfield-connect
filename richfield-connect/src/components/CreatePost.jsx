import { useState } from "react";

function CreatePost({ username, onAddPost }) {
  const [postContent, setPostContent] = useState("");
  const [postError, setPostError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!username || !username.trim()) {
      setPostError("Please register first before creating a post.");
      return;
    }

    const trimmedContent = postContent.trim();
    if (!trimmedContent) {
      setPostError("Post content cannot be empty.");
      return;
    }

    const newPost = {
      id: Date.now(),
      username: username || "Student",
      timestamp: new Date().toLocaleString(),
      content: trimmedContent,
      likes: 0,
      liked: false,
    };

    onAddPost(newPost);
    setPostContent("");
    setPostError("");
  }

  return (
    <form className="panel create-post" onSubmit={handleSubmit}>
      <h3>Create a Post</h3>
      <textarea
        rows="4"
        value={postContent}
        onChange={(event) => {
          setPostContent(event.target.value);
          if (postError) setPostError("");
        }}
        disabled={!username}
        placeholder="Share an academic thought with the community..."
      />
      {postError && <p className="error-text">{postError}</p>}
      <button type="submit" className="btn-primary">
        Post
      </button>
    </form>
  );
}

export default CreatePost;

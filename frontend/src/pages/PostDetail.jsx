import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "../components/PostCard.css";

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:3000/posts/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Post not found");
        return res.json();
      })
      .then((data) => setPost(data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) {
    return (
      <div className="container">
        <p>{error}</p>
        <Link to="/" className="post-read-more">
          ← Back to posts
        </Link>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container">
        <p>Loading...</p>
      </div>
    );
  }

  const date = new Date(post.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="container">
      <div className="post-card">
        <h2 className="post-title">{post.title}</h2>
        <p className="post-date">{date}</p>
        <p className="post-excerpt" style={{ whiteSpace: "pre-wrap" }}>
          {post.content}
        </p>
        <div className="post-actions">
          <Link to="/" className="post-read-more">
            ← Back to posts
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PostDetail;

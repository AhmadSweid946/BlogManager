import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "../components/PostCard.css";
import { API_URL } from "../api.js";
import { useAuth } from "../auth.jsx";

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetch(`${API_URL}/posts/${id}`)
      .then((res) => {
        if (res.status === 404) throw new Error("Post not found");
        if (!res.ok) throw new Error("Failed to load post, please try again.");
        return res.json();
      })
      .then((data) => setPost(data))
      .catch((err) => {
        console.error("Error loading post:", err);
        setError(
          err instanceof TypeError ? "Cannot reach the server." : err.message,
        );
      });
  }, [id]);

  if (error) {
    return (
      <div className="container">
        <p className="form-error">{error}</p>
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
      <button
        type="button"
        onClick={() => navigate("/")}
        className="btn-secondary"
        style={{ marginBottom: "1rem" }}
      >
        ← Back
      </button>
      <div className="post-card">
        <h2 className="post-title">{post.title}</h2>
        <p className="post-date">{date}</p>
        <p className="post-excerpt" style={{ whiteSpace: "pre-wrap" }}>
          {post.content}
        </p>
        {isAdmin && (
          <div className="post-actions">
            <Link to={`/posts/${post.id}/edit`} className="post-edit">
              Edit
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default PostDetail;

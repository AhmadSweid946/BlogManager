import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import { API_URL, adminHeaders } from "../api.js";
import { useAuth } from "../auth.jsx";

function Home() {
  const { isAdmin, logout } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/posts`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load posts, please try again.");
        return res.json();
      })
      .then((data) => setPosts(data))
      .catch((err) => {
        console.error("Error loading posts:", err);
        setError(
          err instanceof TypeError ? "Cannot reach the server." : err.message,
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    setError("");
    try {
      const res = await fetch(`${API_URL}/posts/${id}`, {
        method: "DELETE",
        headers: adminHeaders(),
      });
      if (res.ok) {
        setPosts(posts.filter((post) => post.id !== id));
      } else if (res.status === 401) {
        logout();
        setError("Your password is wrong or has changed. Please log in again.");
      } else if (res.status === 404) {
        // Already gone (e.g. deleted in another tab): drop it from the list.
        setPosts(posts.filter((post) => post.id !== id));
        setError("That post was already deleted.");
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to delete post, please try again.");
      }
    } catch (error) {
      console.error("Error deleting post:", error);
      setError("Cannot reach the server.");
    }
  };

  return (
    <div className="container">
      <div className="home-header">
        <div>
          <h2>Latest posts</h2>
          <p className="subtitle">Thoughts on learning to code</p>
        </div>
        {isAdmin && (
          <Link to="/compose" className="btn-primary">
            + New post
          </Link>
        )}
      </div>

      {error && <p className="form-error">{error}</p>}
      {loading && <p className="subtitle">Loading posts...</p>}
      {!loading && !error && posts.length === 0 && (
        <p className="subtitle">No posts yet. Write the first one!</p>
      )}

      {posts.map((post) => {
        const date = new Date(post.created_at).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });

        const content =
          post.content.length > 100
            ? post.content.substring(0, 100) + "..."
            : post.content;

        return (
          <PostCard
            key={post.id}
            title={post.title}
            content={content}
            date={date}
            onDelete={() => handleDelete(post.id)}
            id={post.id}
            isAdmin={isAdmin}
          />
        );
      })}
    </div>
  );
}

export default Home;

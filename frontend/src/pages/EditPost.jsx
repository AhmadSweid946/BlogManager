import { useEffect, useState } from "react";
import "../index.css";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL, adminHeaders } from "../api.js";
import { useAuth } from "../auth.jsx";

function EditPost() {
  const { logout } = useAuth();
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState("");
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_URL}/posts/${id}`)
      .then((res) => {
        if (res.status === 404) throw new Error("Post not found");
        if (!res.ok) throw new Error("Failed to load post, please try again.");
        return res.json();
      })
      .then((data) => {
        setTitle(data.title);
        setContent(data.content);
      })
      .catch((err) => {
        console.error("Error loading post:", err);
        setLoadError(
          err instanceof TypeError ? "Cannot reach the server." : err.message,
        );
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title.trim() === "" || content.trim() === "") {
      setErrors("Title and content are required");
      return;
    }
    setErrors("");
    try {
      const res = await fetch(`${API_URL}/posts/${id}`, {
        method: "PUT",
        headers: adminHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ title, content }),
      });
      if (res.ok) {
        navigate("/");
        return;
      }
      if (res.status === 401) {
        logout();
        navigate("/login", {
          state: {
            from: `/posts/${id}/edit`,
            message: "Your password is wrong or has changed. Please log in again.",
          },
        });
        return;
      }
      if (res.status === 404) {
        setErrors("This post no longer exists.");
        return;
      }
      const data = await res.json().catch(() => ({}));
      setErrors(data.error || "Failed to update post, please try again.");
    } catch (error) {
      console.error("Error updating post:", error);
      setErrors("Cannot reach the server.");
    }
  };

  if (loading) {
    return (
      <div className="container">
        <p className="subtitle">Loading post...</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="container">
        <h2>Edit post</h2>
        <p className="form-error">{loadError}</p>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="btn-secondary"
        >
          ← Back
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Edit post</h2>
      <p className="subtitle">Update your post and save the changes</p>

      <form className="compose-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            placeholder="My new post title"
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            name="content"
            rows="10"
            value={content}
            placeholder="Write your post content here..."
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>
        </div>
        {errors && <p className="form-error">{errors}</p>}
        <button type="submit" className="btn-primary">
          Save Changes
        </button>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="btn-secondary"
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditPost;

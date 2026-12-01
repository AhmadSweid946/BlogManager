import { useState } from "react";
import "../index.css";
import { useNavigate } from "react-router-dom";

function Compose() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      console.log("res.status", res.status);
      if (res.ok) {
        navigate("/");
      }
    } catch (error) {
      console.error("Error submitting post:", error);
    }
  };

  return (
    <div className="container">
      <h2>Compose a new post</h2>
      <p className="subtitle">Write something and publish it</p>

      <form className="compose-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            placeholder="My new post title"
            onChange={(e) => setTitle(e.target.value)}
          />{" "}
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
        <button type="submit" className="btn-primary">
          Publish Post
        </button>
        <button type="button" onClick={() => navigate("/")}  className="btn-secondary">
          Cancel
        </button>
      </form>
    </div>
  );
}

export default Compose;

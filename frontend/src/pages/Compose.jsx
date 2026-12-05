import { useState } from "react";
import "../index.css";
import { useNavigate } from "react-router-dom";

function Compose() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title.trim() === "" || content.trim() === "") {
      setErrors("Title and content are required");
      console.error("Title and content are required");

      return;
    }
    setErrors("");
    try {
      const res = await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      console.log("res.status", res.status);
      if (res.ok) {
        navigate("/");
      } else if (res.status === 400) {
        const data = await res.json().catch(() => ({}));
        setErrors(data.error || "Title and content are required");
      } else {
        setErrors("Failed to submit post, please try again.");
      }
    } catch (error) {
      console.error("Error submitting post:", error);
      setErrors("Cannot reach the server.");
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
        {errors && <p className="form-error">{errors}</p>}
        <button type="submit" className="btn-primary">
          Publish Post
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

export default Compose;

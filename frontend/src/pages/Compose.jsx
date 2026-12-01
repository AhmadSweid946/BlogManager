import { useState } from "react";
import "../index.css";
function Compose() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(title, content);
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
        <button type="button" className="btn-secondary">
          Cancel
        </button>
      </form>
    </div>
  );
}

export default Compose;

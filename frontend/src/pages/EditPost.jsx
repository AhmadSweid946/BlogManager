import { useEffect, useState } from "react";
import "../index.css";
import { useNavigate, useParams } from "react-router-dom";

function EditPost() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3000/posts/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Post not found");
        return res.json();
      })
      .then((data) => {
        setTitle(data.title);
        setContent(data.content);
      })
      .catch((err) => setErrors(err.message));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title.trim() === "" || content.trim() === "") {
      setErrors("Title and content are required");
      return;
    }
    setErrors("");
    try {
      const res = await fetch(`http://localhost:3000/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      if (res.ok) {
        navigate("/");
      } else {
        setErrors("Failed to update post, please try again.");
      }
    } catch (error) {
      console.error("Error updating post:", error);
      setErrors("Cannot reach the server.");
    }
  };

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

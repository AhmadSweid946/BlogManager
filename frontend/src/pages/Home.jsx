import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      const res = await fetch(`http://localhost:3000/posts/${id}`, {
        method: "DELETE",
      });
      console.log("delete status", res.status);
      if (res.ok) {
        setPosts(posts.filter((post) => post.id !== id));
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  return (
    <div className="container">
      <div className="home-header">
        <div>
          <h2>Latest posts</h2>
          <p className="subtitle">Thoughts on learning to code</p>
        </div>
        <Link to="/compose" className="btn-primary">
          + New post
        </Link>
      </div>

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
          />
        );
      })}
    </div>
  );
}

export default Home;

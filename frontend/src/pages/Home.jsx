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
          />
        );
      })}
    </div>
  );
}

export default Home;

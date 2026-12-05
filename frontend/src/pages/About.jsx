import { Link } from "react-router-dom";
import "../index.css";
import "../components/PostCard.css";

function About() {
  return (
    <div className="container">
      <h2>About</h2>
      <p className="subtitle">A little about this blog</p>

      <div className="post-card">
        <h2 className="post-title">What is MyBlog?</h2>
        <p className="post-excerpt">
          MyBlog is a place where I share my thoughts and notes on learning to
          code: what I'm building, what I'm stuck on, and what I've figured out
          along the way.
        </p>
      </div>

      <div className="post-card">
        <h2 className="post-title">How it's built</h2>
        <p className="post-excerpt">
          The frontend is built with React and React Router. The backend is a
          Node.js and Express API that stores posts in a PostgreSQL database.
          You can write, read, edit and delete posts.
        </p>
      </div>

      <Link to="/" className="btn-primary">
        Read the latest posts
      </Link>
    </div>
  );
}

export default About;

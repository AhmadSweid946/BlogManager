import PostCard from "../components/PostCard";

function Home() {
  return (
    <div className="container">
      <div className="home-header">
        <div>
          <h2>Latest posts</h2>
          <p className="subtitle">Thoughts on learning to code</p>
        </div>
        <a href="/compose" className="btn-primary">
          + New post
        </a>
      </div>
      <PostCard
        title="My First Post"
        date="January 1, 2023"
        excerpt="This is the excerpt for my first post..."
      />
    </div>
  );
}

export default Home;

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
    </div>
  );
}

export default Home;

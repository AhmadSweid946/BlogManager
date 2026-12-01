import "./PostCard.css";

function PostCard({ title, date, excerpt }) {
  return (
    <div className="post-card">
      <h2 className="post-title">{title}</h2>
      <p className="post-date">{date}</p>
      <p className="post-excerpt">{excerpt}</p>
      <div className="post-actions">
        <a href="#" className="post-read-more">
          Read more
        </a>
        <a href="#" className="post-edit">
          Edit
        </a>
        <button type="button" className="post-delete">
          Delete
        </button>
      </div>
    </div>
  );
}

export default PostCard;
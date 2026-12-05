import "./PostCard.css";
import { Link } from "react-router-dom";

function PostCard({ title, date, content, onDelete, id, isAdmin }) {
  return (
    <div className="post-card">
      <h2 className="post-title">{title}</h2>
      <p className="post-date">{date}</p>
      <p className="post-excerpt">{content}</p>
      <div className="post-actions">
        <Link to={`/posts/${id}`} className="post-read-more">
          Read more
        </Link>
        {isAdmin && (
          <>
            <Link to={`/posts/${id}/edit`} className="post-edit">
              Edit
            </Link>
            <button type="button" onClick={onDelete} className="post-delete">
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default PostCard;


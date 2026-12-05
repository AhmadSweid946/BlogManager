import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth.jsx";

function Navbar() {
  const { isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="NavContainer">
      <nav>
        <div>
          <h2>
            My<span style={{ color: "blue" }}>Blog</span>{" "}
          </h2>
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          {isAdmin ? (
            <button type="button" onClick={handleLogout} className="nav-logout">
              Log out
            </button>
          ) : (
            <Link to="/login">Log in</Link>
          )}
        </div>
      </nav>
    </div>
  );
}
export default Navbar;

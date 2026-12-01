import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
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
        </div>
      </nav>
    </div>
  );
}
export default Navbar;

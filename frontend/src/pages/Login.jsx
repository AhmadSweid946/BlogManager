import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../index.css";
import { API_URL } from "../api.js";
import { useAuth } from "../auth.jsx";

function Login() {
  const [password, setPassword] = useState("");
  const location = useLocation();
  // A page can send us here with a reason, e.g. after a wrong password.
  const [errors, setErrors] = useState(location.state?.message ?? "");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password === "") {
      setErrors("Please enter the password");
      return;
    }
    setErrors("");
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { Authorization: `Bearer ${password}` },
      });
      if (res.ok) {
        login(password);
        navigate(location.state?.from ?? "/", { replace: true });
        return;
      }
      const data = await res.json().catch(() => ({}));
      setErrors(data.error || "Login failed, please try again.");
    } catch (error) {
      console.error("Error logging in:", error);
      setErrors("Cannot reach the server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h2>Admin login</h2>
      <p className="subtitle">Log in to write, edit and delete posts</p>

      <form className="compose-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            autoComplete="current-password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {errors && <p className="form-error">{errors}</p>}
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? "Logging in..." : "Log in"}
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

export default Login;

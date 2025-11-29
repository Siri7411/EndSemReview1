import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  // Hide navbar on login page
  if (location.pathname === "/login") {
    return null;
  }

  // Logout function
  const handleLogout = () => {
    // Clear user session (optional)
    localStorage.removeItem("user");
    sessionStorage.clear();

    // Redirect to login page
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h1>Indian Heritage Explorer</h1>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/enthusiast">Cultural Enthusiast</Link>
        <Link to="/guide">Tour Guide</Link>


        {/* LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          className="logout-btn"
          style={{
            background: "transparent",
            border: "none",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

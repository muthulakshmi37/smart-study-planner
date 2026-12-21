import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">📚 Smart Study Planner</Link>
      {user && (
        <div className="nav-right">
          <Link to="/">Dashboard</Link>
          <Link to="/sessions/new">Add Session</Link>
          <span className="hello">Hi, {user.name}</span>
          <button className="btn small outline" onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
}

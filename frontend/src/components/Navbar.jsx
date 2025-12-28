import { useNavigate } from "react-router-dom";
import "./navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div
        className="navbar-brand"
        onClick={() => navigate("/")}
        role="button"
      >
        <span className="navbar-logo">🛡️</span>
        <span className="navbar-title">ZeroTrace</span>
        <span className="ripple"></span>
      </div>
    </nav>
  );
}

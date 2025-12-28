import { useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./roleselect.css";

export default function RoleSelect() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <div className="hero">
        <h1>College Visitor Management System</h1>
        <p>Secure • Smart • Privacy-First Campus Access</p>
      </div>

      {/* OPTIONS */}
      <div className="role-container">
        <div className="role-card">
          <h2>Select Your Option</h2>

          <button onClick={() => navigate("/apply")}>Visitor</button>
          <button onClick={() => navigate("/login")}>Admin</button>
          <button onClick={() => navigate("/get-qr")}>Get QR</button>
          <button onClick={() => navigate("/slogin")}>Security</button>
          <button onClick={() => navigate("/map")}>College Map</button>
        </div>
      </div>
    </>
  );
}

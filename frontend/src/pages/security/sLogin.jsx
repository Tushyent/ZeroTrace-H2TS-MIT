// LoginForm.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";   // adjust path if needed
import "./loginForm.css";

export default function LoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      navigate("/security-scan");
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <>
      {/* NAVBAR
      <Navbar /> */}

      {/* LOGIN CONTENT */}
      <div className="login-container">
        <div className="login-card">
          <h1>Security Portal</h1>
          <p>Enter your credentials to continue</p>

          <form className="login-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Sign In</button>
          </form>
        </div>
      </div>
    </>
  );
}

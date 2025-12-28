import { useState } from "react";
import QRCode from "react-qr-code";
import api, { sendOtp, verifyOtp } from "../../api/api";
import "./getqr.css";

export default function GetQR() {
  /* =========================
     COMMON STATE
  ========================= */
  const [qrToken, setQrToken] = useState(null);
  const [error, setError] = useState("");
  const [otpMsg, setOtpMsg] = useState("");

  /* =========================
     VISITOR (UUID) FLOW
  ========================= */
  const [visitId, setVisitId] = useState("");

  const fetchQR = async () => {
    if (!visitId) {
      setError("Visit ID cannot be empty");
      return;
    }

    try {
      const res = await api.get(`/qr/${visitId}`);
      setQrToken(res.data);
      setError("");
      setOtpMsg("");
    } catch {
      setError("Invalid or unapproved Visit ID");
      setQrToken(null);
    }
  };

  /* =========================
     STUDENT / STAFF (OTP) FLOW
  ========================= */
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const handleSendOtp = async () => {
    try {
      await sendOtp(email);
      setOtpMsg("OTP sent to your email");
      setError("");
    } catch {
      setOtpMsg("Failed to send OTP");
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const res = await verifyOtp(email, otp);
      setQrToken(res.data); // { payload, signature }
      setOtpMsg("OTP verified. QR generated");
      setError("");
    } catch {
      setOtpMsg("Invalid OTP");
      setQrToken(null);
    }
  };

  return (
    <div className="getqr-container">
      <div className="getqr-card">
        <h2>Get QR Code</h2>

        {/* ======================
            VISITORS (EXTERNAL)
        ====================== */}
        <div className="qr-section">
          <h4>👤 Visitors (Outside Organisation)</h4>
          <p className="hint-text">
            Enter the Visit ID provided after admin approval
          </p>

          <input
            type="text"
            value={visitId}
            placeholder="Paste Visit ID (UUID)"
            onChange={(e) => setVisitId(e.target.value)}
          />
          <button onClick={fetchQR}>Generate QR</button>
        </div>

        {/* SEPARATOR */}
        <div className="divider">
          <span>OR</span>
        </div>

        {/* ======================
            STUDENTS / STAFF
        ====================== */}
        <div className="qr-section">
          <h4>🎓 Students / Staff (Internal)</h4>
          <p className="hint-text">
            Login using your institutional email
          </p>

          <input
            type="email"
            placeholder="Enter college email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button onClick={handleSendOtp}>Send OTP</button>

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <button onClick={handleVerifyOtp}>Verify OTP</button>
        </div>

        {/* MESSAGES */}
        {otpMsg && <p className="info-text">{otpMsg}</p>}
        {error && <p className="error-text">{error}</p>}

        {/* ======================
            QR DISPLAY
        ====================== */}
        {qrToken && (
          <div className="qr-box">
            <QRCode value={JSON.stringify(qrToken)} size={220} />
            <p>Show this QR at the gate</p>
          </div>
        )}
      </div>
    </div>
  );
}

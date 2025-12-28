import { useState } from "react";
import QRCode from "react-qr-code";
import "./offline.css";

export default function OfflinePassGenerator() {
  const [dept, setDept] = useState("");
  const [color, setColor] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const payload = dept && color && from && to
    ? JSON.stringify({
        department: dept,
        color,
        valid_from: from,
        valid_to: to,
        date: new Date().toLocaleDateString(),
        mode: "OFFLINE_EMERGENCY"
      })
    : "";

  return (
    <div className="offline-container">
      <h2>Offline Emergency Pass Generator</h2>

      <select onChange={e => setDept(e.target.value)}>
        <option value="">Select Department</option>
        <option value="CSE">CSE</option>
        <option value="ECE">ECE</option>
        <option value="MECH">MECH</option>
      </select>

      <select onChange={e => setColor(e.target.value)}>
        <option value="">Assigned Color</option>
        <option value="RED">Red</option>
        <option value="BLUE">Blue</option>
        <option value="GREEN">Green</option>
      </select>

      <input type="time" onChange={e => setFrom(e.target.value)} />
      <input type="time" onChange={e => setTo(e.target.value)} />

      {payload && (
        <div className="qr-box">
          <QRCode value={payload} size={180} />
          <p>Print & stamp physically</p>
        </div>
      )}
    </div>
  );
}

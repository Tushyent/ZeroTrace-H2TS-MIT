import { useState } from "react";
import "./offline.css";

export default function OfflinePassViewer() {
  const [data, setData] = useState(null);

  const handlePaste = (e) => {
    try {
      setData(JSON.parse(e.target.value));
    } catch {
      setData(null);
    }
  };

  return (
    <div className="offline-container">
      <h2>Offline Pass Verification</h2>

      <textarea
        placeholder="Paste scanned QR text here"
        onChange={handlePaste}
      />

      {data && (
        <div className="pass-info">
          <p><b>Department:</b> {data.department}</p>
          <p><b>Color:</b> {data.color}</p>
          <p><b>Time:</b> {data.valid_from} – {data.valid_to}</p>
          <p><b>Date:</b> {data.date}</p>
          <p className="ok">VALID OFFLINE PASS</p>
        </div>
      )}
    </div>
  );
}

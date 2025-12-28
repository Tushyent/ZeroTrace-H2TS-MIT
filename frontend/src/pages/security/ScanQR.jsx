import { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import api from "../../api/api";
import "./scanqr.css";

export default function ScanQR() {
  const videoRef = useRef(null);
  const scannedRef = useRef(false); // ✅ prevent repeated scans

  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const codeReader = new BrowserMultiFormatReader();

    codeReader.decodeFromVideoDevice(
      null,
      videoRef.current,
      async (result) => {
        if (result && !scannedRef.current) {
          scannedRef.current = true; // 🔒 lock scanner

          try {
            setError("");
            setStatus(null);

            const parsed = JSON.parse(result.getText());

            const res = await api.post("/security/verify", parsed);
            setStatus(res.data);
          } catch (err) {
            setError(
              err?.response?.data?.error ||
              "❌ Invalid or Tampered QR Code"
            );
            scannedRef.current = false; // allow retry on failure
          }
        }
      }
    );

    return () => codeReader.reset();
  }, []);

  const resetScanner = () => {
    scannedRef.current = false;
    setStatus(null);
    setError("");
  };

  return (
    <div className="scanqr-container">
      <div className="scanqr-card">
        <h2>Security QR Scanner</h2>
        <p>Scan visitor QR code for verification</p>

        {!status && <video ref={videoRef} className="scanner-video" />}

        {error && <p className="error-text">{error}</p>}

        {status && (
          <div
            className={`status-box ${
              status.status === "VALID" ? "valid" : "invalid"
            }`}
          >
            <h3>Status: {status.status}</h3>

            {status.status === "VALID" ? (
              <>
                <p>
                  Visitor Type: <b>{status.visitor_type}</b>
                </p>
                <p>
                  Allowed Areas:{" "}
                  <b>{status.access_areas.join(", ")}</b>
                </p>
                <p>
                  Valid Till:{" "}
                  <b>{new Date(status.valid_till).toLocaleString()}</b>
                </p>
              </>
            ) : (
              <p>{status.error}</p>
            )}

            <button onClick={resetScanner} className="scan-again-btn">
              Scan Another QR
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

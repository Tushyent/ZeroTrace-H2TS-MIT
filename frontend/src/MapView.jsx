import { useState } from "react";
import admin from "./assets/gate_to_admin.png";
import cse from "./assets/gate_to_cse.png";
import ece from "./assets/gate_to_ece.png";
import "./map.css";

export default function MapView() {
  const [visitorType, setVisitorType] = useState("");
  const [place, setPlace] = useState("");
  const [key, setKey] = useState(0);

  const handlePlaceChange = (value) => {
    setPlace(value);
    setKey((k) => k + 1); // re-trigger animation
  };

  return (
    <div className="map-page">
      {/* LEFT PANEL */}
      <div className="control-panel">
        <h2>Visitor Navigation</h2>

        <label>Visitor Type</label>
        <select
          value={visitorType}
          onChange={(e) => {
            setVisitorType(e.target.value);
            setPlace("");
          }}
        >
          <option value="">Select</option>
          <option value="parent">Parent</option>
          <option value="stranger">Stranger</option>
        </select>

        <label>Place to Visit</label>
        <select
          value={place}
          onChange={(e) => handlePlaceChange(e.target.value)}
          disabled={!visitorType}
        >
          <option value="">Select</option>
          <option value="admin">Admin Office</option>
          <option value="cse">CSE Department</option>
          <option value="ece">ECE Department</option>
        </select>

        <p className="note">
          Access guidance is shown visually without storing personal data.
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="map-wrapper">
        {place === "admin" && (
          <img key={key} src={admin} className="map-overlay animate glow-blue" />
        )}

        {place === "cse" && (
          <img key={key} src={cse} className="map-overlay animate glow-green" />
        )}

        {place === "ece" && (
          <img key={key} src={ece} className="map-overlay animate glow-purple" />
        )}
      </div>
    </div>
  );
}

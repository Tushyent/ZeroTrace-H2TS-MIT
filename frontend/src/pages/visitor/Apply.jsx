import { useState } from "react";
import api from "../../api/api";
import "./apply.css";

const AREA_OPTIONS = ["CSE", "IT", "Admin", "Library", "Lab", "Canteen"];

export default function Apply() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    purpose: "",
    visit_date: "",
    in_time: "",
    out_time: "",
    id_type: "",
    id_hash: "",
    access_areas: [],
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ADD ACCESS AREA */
  const addArea = (area) => {
    if (!area) return;
    if (form.access_areas.includes(area)) return;

    setForm({
      ...form,
      access_areas: [...form.access_areas, area],
    });
  };

  /* REMOVE ACCESS AREA */
  const removeArea = (area) => {
    setForm({
      ...form,
      access_areas: form.access_areas.filter((a) => a !== area),
    });
  };

  /* SUBMIT FORM */
  const submitForm = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setIsSubmitted(false);

    try {
      await api.post("/visitor/apply", form);

      setMessage("✅ Application submitted successfully");
      setIsSubmitted(true);

      setForm({
        name: "",
        phone: "",
        email: "",
        purpose: "",
        visit_date: "",
        in_time: "",
        out_time: "",
        id_type: "",
        id_hash: "",
        access_areas: [],
      });
    } catch (err) {
      console.error(err);
      setMessage("❌ Error submitting application");
      setIsSubmitted(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="apply-container">
      <h2>Campus Visitor Application</h2>

      <form className="apply-form" onSubmit={submitForm}>
        <label>Full Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Phone Number</label>
        <input name="phone" value={form.phone} onChange={handleChange} required />

        <label>Email</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Purpose of Visit</label>
        <input
          name="purpose"
          value={form.purpose}
          onChange={handleChange}
          required
        />

        <label>Visit Date</label>
        <input
          type="date"
          name="visit_date"
          value={form.visit_date}
          onChange={handleChange}
          required
        />

        <label>In Time</label>
        <input
          type="time"
          name="in_time"
          value={form.in_time}
          onChange={handleChange}
          required
        />

        <label>Out Time</label>
        <input
          type="time"
          name="out_time"
          value={form.out_time}
          onChange={handleChange}
          required
        />

        <label>ID Type</label>
        <select
          name="id_type"
          value={form.id_type}
          onChange={handleChange}
          required
        >
          <option value="">Select ID Type</option>
          <option value="Aadhaar">Aadhaar</option>
          <option value="Passport">Passport</option>
          <option value="College ID">College ID</option>
          <option value="PAN Card">PAN Card</option>
          <option value="Driver License">Driver License</option>
          <option value="Employee ID">Employee ID</option>
        </select>

        <label>ID Number</label>
        <input
          name="id_hash"
          placeholder="Enter ID Number"
          value={form.id_hash}
          onChange={handleChange}
          required
        />

        <label>Access Areas</label>
        <select onChange={(e) => addArea(e.target.value)}>
          <option value="">Select Area</option>
          {AREA_OPTIONS.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>

        <div className="chip-container">
          {form.access_areas.map((area) => (
            <span key={area} className="chip">
              {area}
              <button
                type="button"
                className="chip-remove"
                onClick={() => removeArea(area)}
              >
                ×
              </button>
            </span>
          ))}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>

      {message && <p className="form-message">{message}</p>}

      {isSubmitted && (
        <p className="form-subtext">
          When approved / declined by the Admin, you will be notified through your
          mail ID.
        </p>
      )}
    </div>
  );
}

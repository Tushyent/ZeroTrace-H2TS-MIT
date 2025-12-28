import { useEffect, useState } from "react";
import api from "../../api/api";
import "./admin.css";

const AREA_OPTIONS = ["CSE", "IT", "Admin", "Library", "Lab", "Canteen"];

export default function AdminDashboard() {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    const res = await api.get("/admin/requests");
    setRequests(res.data);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const approve = async (id) => {
    await api.patch(`/admin/approve/${id}`);
    fetchRequests();
  };

  const reject = async (id) => {
    await api.patch(`/admin/reject/${id}`);
    fetchRequests();
  };

  const addArea = async (id, areas, newArea) => {
    if (!newArea || areas.includes(newArea)) return;

    await api.patch(`/admin/areas/${id}`, {
      access_areas: [...areas, newArea],
    });

    fetchRequests();
  };

  const removeArea = async (id, area, areas) => {
    const updated = areas.filter((a) => a !== area);

    await api.patch(`/admin/areas/${id}`, {
      access_areas: updated,
    });

    fetchRequests();
  };

  return (
    <div className="admin-container">
      <h2>Visitor Access Requests</h2>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Purpose</th>
            <th>Date</th>
            <th>In</th>
            <th>Out</th>
            <th>ID Type</th>
            <th>ID Hash</th>
            <th>Access Areas</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {requests.map((r) => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.phone}</td>
              <td>{r.email}</td>
              <td>{r.purpose}</td>
              <td>{r.visit_date}</td>
              <td>{r.in_time}</td>
              <td>{r.out_time}</td>
              <td>{r.id_type}</td>
              <td>{r.id_hash}</td>

              <td>
  <div className="chip-container">
    {(r.access_areas || []).map((area) => (
      <span key={area} className="chip">
        {area}
        <button
          className="chip-remove"
          disabled={r.status !== "Pending"}
          onClick={() =>
            removeArea(r.id, area, r.access_areas || [])
          }
        >
          ×
        </button>
      </span>
    ))}
  </div>

  <select
    className="area-select"
    disabled={r.status !== "Pending"}
    onChange={(e) =>
      addArea(r.id, r.access_areas || [], e.target.value)
    }
  >
    <option value="">Add Area</option>
    {AREA_OPTIONS.map((a) => (
      <option key={a} value={a}>
        {a}
      </option>
    ))}
  </select>
</td>


              <td>{r.status}</td>

              <td>
                {r.status === "Pending" && (
                  <>
                    <button
                      className="btn approve"
                      onClick={() => approve(r.id)}
                    >
                      Approve
                    </button>
                    <button
                      className="btn reject"
                      onClick={() => reject(r.id)}
                    >
                      Reject
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

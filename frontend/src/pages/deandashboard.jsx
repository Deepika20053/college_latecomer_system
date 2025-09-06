import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API || "http://localhost:5000";

export default function DeanDashboard() {
  const [needDecision, setNeedDecision] = useState([]);
  const [awaitingLetter, setAwaitingLetter] = useState([]);

  const token = localStorage.getItem("token");

  const load = async () => {
    const { data } = await axios.get(`${API_BASE}/dean/queue`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setNeedDecision(data.needDecision);
    setAwaitingLetter(data.awaitingLetter);
  };

  useEffect(() => {
    if (!token) window.location.href = "/login";
    load();
    // eslint-disable-next-line
  }, []);

  const decide = async (logId, action) => {
    await axios.post(
      `${API_BASE}/dean/decision`,
      { logId, action },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    load();
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Dean Dashboard</h2>

      <section style={{ marginTop: 24 }}>
        <h3>Needs Decision</h3>
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Reg No</th><th>Name</th><th>Dept</th><th>Year</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {needDecision.map((r) => (
              <tr key={r._id}>
                <td>{r.reg_no}</td>
                <td>{r.name}</td>
                <td>{r.dept}</td>
                <td>{r.year}</td>
                <td>
                  <button onClick={() => decide(r._id, "approve")}>Approve</button>{" "}
                  <button onClick={() => decide(r._id, "reject")}>Reject</button>
                </td>
              </tr>
            ))}
            {needDecision.length === 0 && (
              <tr><td colSpan="5">No records 🎉</td></tr>
            )}
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: 32 }}>
        <h3>Approved — Awaiting Letter</h3>
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Reg No</th><th>Name</th><th>Dept</th><th>Year</th><th>Letter</th>
            </tr>
          </thead>
        <tbody>
          {awaitingLetter.map((r) => (
            <tr key={r._id}>
              <td>{r.reg_no}</td>
              <td>{r.name}</td>
              <td>{r.dept}</td>
              <td>{r.year}</td>
              <td>Ask student to upload via Student Form (has Log ID).</td>
            </tr>
          ))}
          {awaitingLetter.length === 0 && (
            <tr><td colSpan="5">No pending letters</td></tr>
          )}
        </tbody>
        </table>
      </section>
    </div>
  );
}

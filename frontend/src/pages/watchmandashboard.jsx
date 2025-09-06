import { useEffect, useState } from "react";
import axios from "axios";

export default function WatchmanDashboard() {
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    const res = await axios.get("http://localhost:5000/watchman/today");
    setLogs(res.data);
  };

  const sendToDean = async (id) => {
    await axios.put(`http://localhost:5000/watchman/send-to-dean/${id}`);
    fetchLogs(); // refresh after update
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Watchman Dashboard</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Reg No</th>
            <th>Name</th>
            <th>Dept</th>
            <th>Year</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr
              key={log._id}
              style={{
                backgroundColor:
                  log.status === "pending"
                    ? "#fff3cd"
                    : log.status === "sent-to-dean"
                    ? "#f8d7da"
                    : "#d4edda",
              }}
            >
              <td>{log.reg_no}</td>
              <td>{log.name}</td>
              <td>{log.dept}</td>
              <td>{log.year}</td>
              <td>{log.status}</td>
              <td>
                {log.status === "pending" && (
                  <button onClick={() => sendToDean(log._id)}>
                    Send to Dean
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

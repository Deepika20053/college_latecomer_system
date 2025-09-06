import { useState } from "react";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API || "http://localhost:5000";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const { data } = await axios.post(`${API_BASE}/auth/login`, { username, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      window.location.href = data.role === "dean" ? "/dean" : "/student";
    } catch (err) {
      setMsg(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "60px auto" }}>
      <h2>Login</h2>
      <form onSubmit={onSubmit}>
        <input placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      {msg && <p style={{ color: "crimson" }}>{msg}</p>}
      <p style={{ marginTop: 8 }}>Tip (dev): seed users by POST /auth/seed</p>
    </div>
  );
}

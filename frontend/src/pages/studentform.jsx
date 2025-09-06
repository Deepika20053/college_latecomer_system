import { useState } from "react";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API || "http://localhost:5000";

export default function StudentForm() {
  const [form, setForm] = useState({ reg_no: "", name: "", dept: "", year: "" });
  const [result, setResult] = useState(null);
  const [file, setFile] = useState(null);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitLate = async (e) => {
    e.preventDefault();
    setResult(null);
    try {
      const { data } = await axios.post(`${API_BASE}/student/submit`, form);
      setResult(data);
    } catch (err) {
      setResult(err.response?.data || { message: "Error" });
    }
  };

  const uploadLetter = async (e) => {
    e.preventDefault();
    if (!result?.logId || !file) return;
    const fd = new FormData();
    fd.append("logId", result.logId);
    fd.append("letter", file);
    await axios.post(`${API_BASE}/student/upload-letter`, fd, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    alert("Letter uploaded!");
  };

  return (
    <div className="container" style={{ maxWidth: 520, margin: "40px auto" }}>
      <h2>Late Entry Form</h2>
      <form onSubmit={submitLate}>
        <input name="reg_no" placeholder="Register Number" onChange={onChange} required />
        <input name="name" placeholder="Name" onChange={onChange} required />
        <input name="dept" placeholder="Department" onChange={onChange} required />
        <input name="year" placeholder="Year" onChange={onChange} required />
        <button type="submit">Submit</button>
      </form>

      {result && (
        <div style={{ marginTop: 16 }}>
          <p><b>Status:</b> {result.status || "ok"}</p>
          <p>{result.message}</p>

          {result.status === "need_dean" && <p>Please meet the Dean.</p>}

          {result.status === "approved" && (
            <form onSubmit={uploadLetter}>
              <p>Upload Dean-signed letter:</p>
              <input type="file" onChange={(e) => setFile(e.target.files?.[0])} required />
              <button type="submit">Upload</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

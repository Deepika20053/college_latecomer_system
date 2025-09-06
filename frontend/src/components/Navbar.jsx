export default function Navbar() {
  const role = localStorage.getItem("role");
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };
  return (
    <div style={{
      padding: "12px 16px",
      display: "flex",
      gap: 16,
      alignItems: "center",
      background: "#f2f2f2"
    }}>
      <a href="/student">Student Form</a>
      <a href="/dean">Dean Dashboard</a>
      <span style={{ marginLeft: "auto" }}>Role: {role || "guest"}</span>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

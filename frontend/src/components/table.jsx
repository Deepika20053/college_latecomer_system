// Simple wrapper if you want reusable table later
export default function Table({ columns = [], rows = [] }) {
  return (
    <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>{columns.map((c) => <td key={c}>{r[c]}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}

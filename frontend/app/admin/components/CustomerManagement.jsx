"use client";
import { useState } from "react";

export default function CustomerManagement() {
  const [search, setSearch] = useState("");
  const [customers] = useState([
    { id: 1, name: "Suma", email: "suma@gmail.com", loan: "Home Loan", status: "Active" },
    { id: 2, name: "Preethi", email: "preethi@gmail.com", loan: "Personal Loan", status: "Pending" },
    { id: 3, name: "Anjani", email: "anjani@gmail.com", loan: "Car Loan", status: "Active" },
  ]);

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
      <div style={{ padding: "20px", background: "#e8f5e9" }}>
<h2 style={{ color: "#1b5e20" }}>Customer Management</h2>
      <input
        placeholder="Search customer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
       style={{ padding: "8px", margin: "10px 0", width: "300px", border: "2px solid #2e7d32", borderRadius: "5px" }}
      />
      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
        <thead style={{ background: "#2e7d32", color: "white" }}>
          <tr><th>Name</th><th>Email</th><th>Loan</th><th>Status</th></tr>
        </thead>
        <tbody>
          {filtered.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td><td>{c.email}</td><td>{c.loan}</td><td>{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
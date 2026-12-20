"use client";
import { useState } from "react";
export default function UsersPage() {
  const [users, setUsers] = useState([
    { name: "Suma", email: "suma@gmail.com", phone: "9876543210", role: "Customer", status: "Active" },
    { name: "Preethi", email: "preethi@gmail.com", phone: "9876543211", role: "Customer", status: "Active" },
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const addCustomer = () => {
    setError(""); setSuccess("");
    if (!name.trim()) { setError("Invalid Name - Name cannot be empty"); return; }
    if (!email.includes("@") || !email.includes(".")) { setError("Invalid Email - Please enter valid email"); return; }
    if (!/^[0-9]{10}$/.test(phone)) { setError("Invalid Phone - Phone must be 10 digits"); return; }
    setUsers([...users, { name, email, phone, role: "Customer", status: "Active" }]);
    setSuccess("Customer Added Successfully!");
    setName(""); setEmail(""); setPhone("");
  };

  return (
    <div style={{ background: "#f0fdf4", padding: "20px", minHeight: "100vh" }}>
      <div style={{ background: "#22c55e", color: "white", padding: "20px", borderRadius: "12px" }}>
        <h2 style={{ margin: 0 }}>Welcome to Customer Management</h2>
        <p>Manage customers, view details and add new customers from one place.</p>
      </div>

      <div style={{ background: "white", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h3>Add New Customer</h3>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: "10px", marginRight: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: "10px", marginRight: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
        <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: "10px", marginRight: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
        <button onClick={addCustomer} style={{ background: "#22c55e", color: "white", padding: "10px 20px", border: "none", borderRadius: "8px" }}>Add Customer</button>
        {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}
        {success && <p style={{ color: "green", fontWeight: "bold" }}>{success}</p>}
      </div>

      <div style={{ background: "white", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h3>Customer List</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#22c55e", color: "white" }}>
            <tr><th style={{ padding: "12px", textAlign: "left" }}>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th></tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "12px" }}>{u.name}</td><td>{u.email}</td><td>{u.phone}</td><td>{u.role}</td><td>{u.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
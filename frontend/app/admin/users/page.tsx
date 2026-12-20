"use client";
import { useState } from "react";
export default function UsersPage() {
  const [users] = useState([
    { name: "Suma", email: "suma@gmail.com", phone: "9876543210", role: "Customer", status: "Active" },
    { name: "Preethi", email: "preethi@gmail.com", phone: "9876543211", role: "Customer", status: "Active" },
    { name: "Kumar", email: "kumar@gmail.com", phone: "9876543212", role: "Customer", status: "Inactive" },
  ]);
  return (
    <div style={{ background: "#f0fdf4", padding: "20px", minHeight: "100vh" }}>
      <div style={{ background: "#22c55e", color: "white", padding: "20px", borderRadius: "12px" }}>
        <h2 style={{ margin: 0 }}>Welcome to Customer Management</h2>
        <p>Manage customers, view details and add new customers from one place.</p>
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
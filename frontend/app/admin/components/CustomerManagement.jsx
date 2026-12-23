export default function CustomerManagement({ customers, onAddCustomer }) {
  return (
    <div style={{ background: "#f0fdf4", padding: "20px", minHeight: "100vh" }}>
      <div style={{ background: "#22c55e", color: "white", padding: "20px", borderRadius: "12px" }}>
        <h2 style={{ margin: 0 }}>Welcome to Customer Management</h2>
        <p>Manage customers, view details and add new customers from one place.</p>
      </div>

      <div style={{ background: "white", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h3>Customer List</h3>
        <input placeholder="Search users..." style={{ padding: "10px", width: "300px", border: "1px solid #22c55e", borderRadius: "8px", marginBottom: "15px" }} />
        <table style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
          <thead style={{ background: "#22c55e", color: "white" }}>
            <tr><th style={{ padding: "12px", textAlign: "left" }}>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th></tr>
          </thead>
          <tbody>
            {customers && customers.map((c, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "12px" }}>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>{c.role}</td>
                <td>{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
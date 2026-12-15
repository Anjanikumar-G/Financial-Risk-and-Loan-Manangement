
import React from "react";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Rainbow Bank</h2>

      <ul>
        <li>Dashboard</li>
        <li>Loan Applications</li>
        <li>Customer Details</li>
        <li>Risk Analysis</li>
        <li>Reports</li>
        <li>Settings</li>
      </ul>

      <div className="logout">Logout</div>
    </div>
  );
}

export default Sidebar;

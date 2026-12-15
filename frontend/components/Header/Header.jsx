
import React from "react";
import "./Header.css";

function Header() {
  return (
    <div className="top-header">
      <div className="header-title">
        <h2>Employee Dashboard</h2>
      </div>

      <div className="header-actions">
        <input
          type="text"
          placeholder="Search applications..."
          className="search-box"
        />

        <button className="notification-btn">
          🔔
        </button>

        <div className="employee-profile">
          <div className="profile-circle">E</div>
          <div>
            <h4>Employee</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;

import { Bell } from "lucide-react";
import "./Header.css";

function Header() {
  return (
    <header className="top-header">
      <div className="header-title">
        <h2>Employee Dashboard</h2>
      </div>

      <div className="header-actions">
        <input
          type="text"
          placeholder="Search applications..."
          className="search-box"
          aria-label="Search applications"
        />

        <button
          type="button"
          className="notification-btn"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        <div className="employee-profile">
          <div className="profile-circle">E</div>
          <div>
            <h4>Employee</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

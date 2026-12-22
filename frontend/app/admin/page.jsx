
"use client";
import LoanManagement from "./components/LoanManagement";
import CreditRiskAnalysis from "./components/CreditAndRisk";
import FraudDetection from "./components/FraudDetection";
import AdminCharts from "./components/AdminCharts";
import CustomerManagement from "./components/CustomerManagement";
import AnalyticsReports from "./components/AnalyticsAndReports";
import AuditCompliance from "./components/AuditAndCompliance";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  UserRoundCog,
  HandCoins,
  ChartNoAxesCombined,
  ShieldAlert,
  FileText,
  ClipboardCheck,
  Bot,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  ArrowUpRight,
  Clock,
  CheckCircle,
  AlertTriangle,
  LogOut,
} from "lucide-react";

import "./admin.css";

const menuItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Customer Management", icon: Users },
  { name: "Employee Management", icon: UserRoundCog },
  { name: "Loan Management", icon: HandCoins },
  { name: "Credit & Risk Analysis", icon: ChartNoAxesCombined },
  { name: "Fraud Detection", icon: ShieldAlert },
  { name: "Analytics & Reports", icon: FileText },
  { name: "Audit & Compliance", icon: ClipboardCheck },
  { name: "AI & Automation", icon: Bot },
  { name: "System Settings", icon: Settings },
];

const statistics = [
  {
    title: "Total Customers",
    value: "12,450",
    note: "Registered customers",
    icon: Users,
  },
  {
    title: "Total Loan Applications",
    value: "4,280",
    note: "Applications received",
    icon: FileText,
  },
  {
    title: "Approved Loans",
    value: "3,280",
    note: "Successfully approved",
    icon: CheckCircle,
  },
  {
    title: "Pending Applications",
    value: "428",
    note: "Waiting for review",
    icon: Clock,
  },
  {
    title: "High Risk Customers",
    value: "156",
    note: "Require attention",
    icon: AlertTriangle,
  },
  {
    title: "Active Employees",
    value: "86",
    note: "Registered employees",
    icon: UserRoundCog,
  },
];

export default function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="admin-brand">
          <div className="brand-icon">R</div>
          <div>
            <h2>RAINBOW</h2>
            <span>Bank Management</span>
          </div>
          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-heading">MAIN MENU</div>

        <nav className="admin-navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activeMenu === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActiveMenu(item.name);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-user">
            <div className="user-avatar">SA</div>
            <div>
              <strong>Super Admin</strong>
              <span>Administrator</span>
            </div>
          </div>

          <button className="logout-button">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Top Header */}
        <header className="admin-header">
          <div className="header-left">
            <button
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="header-label">BANK ADMINISTRATION</p>
              <h1>{activeMenu}</h1>
            </div>
          </div>

          <div className="header-actions">
            <div className="search-box">
              <Search size={18} />
              <input placeholder="Search..." />
            </div>

            <button className="notification-button" aria-label="Notifications">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>

            <div className="header-avatar">SA</div>
          </div>
        </header>

              {activeMenu === "Customer Management" && <CustomerManagement />}

              {activeMenu === "Loan Management" && <LoanManagement />}

              {activeMenu === "Credit & Risk Analysis" && <CreditRiskAnalysis />}

              {activeMenu === "Fraud Detection" && <FraudDetection />}

              {activeMenu === "Analytics & Reports" && <AnalyticsReports />}

              {activeMenu === "Audit & Compliance" && <AuditCompliance />}

      {/* Dashboard Overview */}
      <section className="welcome-section">
        <div>
          <p className="welcome-tag">SUPER ADMIN PANEL</p>
          <h2>Welcome to Bank Administration</h2>
          <p>
            Manage customers, loan operations, employees and banking
            activities from one place.
          </p>
        </div>

        <div className="welcome-symbol">
          <LayoutDashboard size={82} />
        </div>
      </section>
        {/* Statistics */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Bank Overview</h2>
              <p>Summary of your banking operations</p>
            </div>
            <span className="sample-label">Sample Data</span>
          </div>

          <div className="stats-grid">
            {statistics.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-top">
                    <div className="stat-icon">
                      <Icon size={22} />
                    </div>
                    <ArrowUpRight size={19} className="stat-arrow" />
                  </div>

                  <h3>{stat.value}</h3>
                  <strong>{stat.title}</strong>
                  <p>{stat.note}</p>
                </div>
              );
            })}
          </div>
        </section>
        {/* Bank Performance Charts */}
        <AdminCharts />
        {/* Operations */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Loan Operations</h2>
              <p>Overview of application progress</p>
            </div>
          </div>

          <div className="operations-grid">
            <div className="operation-card">
              <span>Approved Applications</span>
              <h3>3,280</h3>
              <div className="progress-track">
                <div className="progress-fill approved"></div>
              </div>
            </div>

            <div className="operation-card">
              <span>Rejected Applications</span>
              <h3>572</h3>
              <div className="progress-track">
                <div className="progress-fill rejected"></div>
              </div>
            </div>

            <div className="operation-card">
              <span>Pending Applications</span>
              <h3>428</h3>
              <div className="progress-track">
                <div className="progress-fill pending"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Alerts and Activities */}
        <section className="bottom-grid">

          <div className="content-card">
            <div className="section-heading">
              <div>
                <h2>Important Alerts</h2>
                <p>Activities that need attention</p>
              </div>
            </div>

            <div className="alert-item">
              <AlertTriangle size={20} />
              <div>
                <strong>High Risk Applications</strong>
                <p>Applications require risk review.</p>
              </div>
              <span className="alert-count">12</span>
            </div>

            <div className="alert-item">
              <ShieldAlert size={20} />
              <div>
                <strong>Fraud Alerts</strong>
                <p>Suspicious applications flagged.</p>
              </div>
              <span className="alert-count">08</span>
            </div>

            <div className="alert-item">
              <Clock size={20} />
              <div>
                <strong>Pending KYC Verification</strong>
                <p>Customer documents need verification.</p>
              </div>
              <span className="alert-count">24</span>
            </div>
          </div>

          <div className="content-card">
            <div className="section-heading">
              <div>
                <h2>Recent Activities</h2>
                <p>Latest system activities</p>
              </div>
            </div>

            <div className="activity-item">
              <span className="activity-dot"></span>
              <div>
                <strong>New loan application received</strong>
                <p>Loan application submitted by a customer.</p>
              </div>
            </div>

            <div className="activity-item">
              <span className="activity-dot"></span>
              <div>
                <strong>Employee account created</strong>
                <p>A new employee account was registered.</p>
              </div>
            </div>

            <div className="activity-item">
              <span className="activity-dot"></span>
              <div>
                <strong>Risk assessment completed</strong>
                <p>An application risk assessment was updated.</p>
              </div>
            </div>
          </div>

        </section>

        <footer className="admin-footer">
          © 2026 RAINBOW Bank Management System
          <span>Secure Administration Portal</span>
        </footer>

      </main>
    </div>
  );
}

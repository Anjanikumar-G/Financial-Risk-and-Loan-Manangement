
import Link from "next/link";
import {
  Landmark,
  LayoutDashboard,
  Users,
  FileText,
  ShieldCheck,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

import "./admin.css";

const stats = [
  {
    title: "Total Users",
    value: "1,250",
    detail: "Registered users",
    icon: Users,
    color: "lavender",
  },
  {
    title: "Total Loans",
    value: "850",
    detail: "Loan applications",
    icon: FileText,
    color: "pink",
  },
  {
    title: "Pending Loans",
    value: "120",
    detail: "Awaiting review",
    icon: Clock,
    color: "peach",
  },
  {
    title: "Approved Loans",
    value: "650",
    detail: "Successfully approved",
    icon: CheckCircle,
    color: "lavender",
  },
];

const applications = [
  {
    id: "LN001",
    customer: "Rahul Kumar",
    amount: "₹5,00,000",
    status: "Pending",
  },
  {
    id: "LN002",
    customer: "Priya Sharma",
    amount: "₹3,00,000",
    status: "Approved",
  },
  {
    id: "LN003",
    customer: "Arjun Reddy",
    amount: "₹8,00,000",
    status: "Under Review",
  },
  {
    id: "LN004",
    customer: "Sneha Patel",
    amount: "₹2,50,000",
    status: "Pending",
  },
];

export default function AdminPage() {
  return (
    <main className="admin-page">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <Link href="/" className="admin-brand">
          <Landmark size={28} />
          <span>RAINBOW</span>
        </Link>

        <p className="admin-menu-label">MAIN MENU</p>

        <nav className="admin-nav">
          <Link href="/admin" className="admin-nav-link active">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link href="/admin/users" className="admin-nav-link">
            <Users size={19} />
            User Management
          </Link>

          <Link href="/admin/loans" className="admin-nav-link">
            <FileText size={19} />
            Loan Applications
          </Link>

          <Link href="/admin/risk" className="admin-nav-link">
            <ShieldCheck size={19} />
            Risk Analysis
          </Link>

          <Link href="/admin/analytics" className="admin-nav-link">
            <ChartNoAxesCombined size={19} />
            Analytics
          </Link>

          <Link href="/admin/settings" className="admin-nav-link">
            <Settings size={19} />
            Settings
          </Link>
        </nav>

        <Link href="/selection" className="admin-logout">
          <LogOut size={18} />
          Back to Role Selection
        </Link>

      </aside>

      {/* Main Dashboard */}
      <section className="admin-content">

        {/* Header */}
        <header className="admin-topbar">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back! Here's your financial overview.</p>
          </div>

          <div className="admin-user">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Super Admin</span>
            </div>
          </div>
        </header>

        {/* Welcome Banner */}
        <section className="admin-welcome">
          <div>
            <span className="admin-eyebrow">
              RAINBOW ADMIN PANEL
            </span>
            <h2>Manage Your Financial Operations</h2>
            <p>
              Monitor users, loan applications and financial
              risk activities from one dashboard.
            </p>
          </div>

          <div className="welcome-icon">
            <Landmark size={65} />
          </div>
        </section>

        {/* Statistics */}
        <section className="admin-section">
          <div className="admin-section-heading">
            <div>
              <h2>Overview</h2>
              <p>Summary of platform activities</p>
            </div>
          </div>

          <div className="admin-stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="admin-stat-card" key={stat.title}>
                  <div className={`admin-stat-icon ${stat.color}`}>
                    <Icon size={23} />
                  </div>

                  <p>{stat.title}</p>
                  <h3>{stat.value}</h3>
                  <span>{stat.detail}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quick Access */}
        <section className="admin-section">
          <div className="admin-section-heading">
            <div>
              <h2>Quick Access</h2>
              <p>Manage different areas of the platform</p>
            </div>
          </div>

          <div className="admin-quick-grid">

            <Link href="/admin/users" className="admin-quick-card">
              <Users size={25} />
              <div>
                <h3>User Management</h3>
                <p>View and manage registered users</p>
              </div>
              <ArrowUpRight size={19} />
            </Link>

            <Link href="/admin/loans" className="admin-quick-card">
              <FileText size={25} />
              <div>
                <h3>Loan Management</h3>
                <p>Review loan applications</p>
              </div>
              <ArrowUpRight size={19} />
            </Link>

            <Link href="/admin/risk" className="admin-quick-card">
              <ShieldCheck size={25} />
              <div>
                <h3>Risk Monitoring</h3>
                <p>Monitor financial risk levels</p>
              </div>
              <ArrowUpRight size={19} />
            </Link>

            <Link href="/admin/analytics" className="admin-quick-card">
              <ChartNoAxesCombined size={25} />
              <div>
                <h3>Analytics & Reports</h3>
                <p>View financial statistics</p>
              </div>
              <ArrowUpRight size={19} />
            </Link>

          </div>
        </section>

        {/* Recent Applications */}
        <section className="admin-section admin-table-section">
          <div className="admin-section-heading">
            <div>
              <h2>Recent Loan Applications</h2>
              <p>Latest submitted loan requests</p>
            </div>

            <Link href="/admin/loans" className="admin-view-link">
              View All
            </Link>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Loan ID</th>
                  <th>Customer</th>
                  <th>Loan Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((loan) => (
                  <tr key={loan.id}>
                    <td>{loan.id}</td>
                    <td>{loan.customer}</td>
                    <td>{loan.amount}</td>
                    <td>
                      <span
                        className={`loan-status ${
                          loan.status === "Approved"
                            ? "approved"
                            : loan.status === "Pending"
                            ? "pending"
                            : "review"
                        }`}
                      >
                        {loan.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="admin-footer">
          <ShieldCheck size={16} />
          RAINBOW Financial Risk and Loan Management
        </footer>

      </section>
    </main>
  );
}

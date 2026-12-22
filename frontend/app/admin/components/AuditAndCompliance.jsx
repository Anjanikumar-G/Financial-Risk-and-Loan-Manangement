"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Search,
  ClipboardList,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react";
import "./AdminCharts.css";

const auditLogs = [
  {
    id: "AUD001",
    user: "Admin User",
    action: "Customer record updated",
    category: "Customer",
    date: "2026-06-18 10:30 AM",
    status: "Completed",
  },
  {
    id: "AUD002",
    user: "Loan Officer",
    action: "Loan application reviewed",
    category: "Loan",
    date: "2026-06-18 11:15 AM",
    status: "Completed",
  },
  {
    id: "AUD003",
    user: "System Admin",
    action: "Login attempt flagged",
    category: "Security",
    date: "2026-06-18 12:05 PM",
    status: "Review",
  },
  {
    id: "AUD004",
    user: "Finance Manager",
    action: "Financial report generated",
    category: "Report",
    date: "2026-06-18 01:20 PM",
    status: "Completed",
  },
  {
    id: "AUD005",
    user: "Loan Officer",
    action: "Loan document verified",
    category: "Compliance",
    date: "2026-06-18 02:10 PM",
    status: "Pending",
  },
];

export default function AuditCompliance() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch =
      log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase()) ||
      log.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || log.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="audit-page">
      <div className="audit-header">
        <div>
          <span className="audit-kicker">SECURITY & GOVERNANCE</span>
          <h1>Audit & Compliance</h1>
          <p>Review administrative activities and compliance records.</p>
        </div>

        <div className="audit-header-icon">
          <ShieldCheck size={28} />
        </div>
      </div>

      <div className="audit-stats">
        <div className="audit-stat-card">
          <ClipboardList />
          <span>Total Audit Logs</span>
          <h2>1,284</h2>
        </div>

        <div className="audit-stat-card">
          <CheckCircle />
          <span>Completed Activities</span>
          <h2>1,190</h2>
        </div>

        <div className="audit-stat-card">
          <AlertTriangle />
          <span>Pending Reviews</span>
          <h2>18</h2>
        </div>

        <div className="audit-stat-card">
          <Clock />
          <span>Last Audit</span>
          <h2>Today</h2>
        </div>
      </div>

      <div className="audit-compliance-panel">
        <div>
          <h2>Compliance Overview</h2>
          <p>Illustrative compliance tracking for the demo dashboard.</p>
        </div>

        <div className="audit-compliance-status">
          <div className="audit-compliance-row">
            <span>Documentation Review</span>
            <strong className="audit-complete">Completed</strong>
          </div>

          <div className="audit-compliance-row">
            <span>Access Control Review</span>
            <strong className="audit-complete">Completed</strong>
          </div>

          <div className="audit-compliance-row">
            <span>Security Review</span>
            <strong className="audit-pending">In Progress</strong>
          </div>
        </div>
      </div>

      <div className="audit-logs-panel">
        <div className="audit-panel-heading">
          <div>
            <h2>Recent Audit Activity</h2>
            <p>Track recorded actions across the banking system.</p>
          </div>
        </div>

        <div className="audit-toolbar">
          <div className="audit-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search by user, action or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Completed">Completed</option>
            <option value="Review">Review</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <div className="audit-table-wrap">
          <table className="audit-table">
            <thead>
              <tr>
                <th>Audit ID</th>
                <th>User</th>
                <th>Activity</th>
                <th>Category</th>
                <th>Date & Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td>{log.id}</td>
                  <td>{log.user}</td>
                  <td>{log.action}</td>
                  <td>{log.category}</td>
                  <td>{log.date}</td>
                  <td>
                    <span className={`audit-status ${log.status.toLowerCase()}`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLogs.length === 0 && (
            <div className="audit-empty">
              No matching audit records found.
            </div>
          )}
        </div>

        <p className="audit-demo-note">
          Note: These are fictional audit records for demonstration only.
          This page does not perform actual regulatory or security audits.
        </p>
      </div>
    </div>
  );
}
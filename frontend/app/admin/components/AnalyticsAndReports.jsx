"use client";

import { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Wallet,
  Users,
  FileDown,
  CalendarDays,
} from "lucide-react";
import "./AdminCharts.css";

const monthlyData = [
  { month: "Jan", loans: 45, revenue: 30 },
  { month: "Feb", loans: 60, revenue: 42 },
  { month: "Mar", loans: 52, revenue: 38 },
  { month: "Apr", loans: 75, revenue: 55 },
  { month: "May", loans: 65, revenue: 48 },
  { month: "Jun", loans: 90, revenue: 68 },
];


const quarterlyData = [
  { month: "Q1", loans: 65, revenue: 45 },
  { month: "Q2", loans: 85, revenue: 60 },
  { month: "Q3", loans: 70, revenue: 52 },
  { month: "Q4", loans: 95, revenue: 78 },
];

const yearlyData = [
  { month: "2023", loans: 55, revenue: 40 },
  { month: "2024", loans: 70, revenue: 55 },
  { month: "2025", loans: 85, revenue: 68 },
  { month: "2026", loans: 95, revenue: 82 },
];


const reports = [
  { id: "RPT001", name: "Monthly Loan Report", date: "2026-06-01", type: "Loan" },
  { id: "RPT002", name: "Customer Analysis", date: "2026-06-05", type: "Customer" },
  { id: "RPT003", name: "Revenue Summary", date: "2026-06-10", type: "Finance" },
  { id: "RPT004", name: "Risk Assessment Report", date: "2026-06-15", type: "Risk" },
];

export default function AnalyticsReports() {
  const [period, setPeriod] = useState("Monthly");

  const chartData =
  period === "Monthly"
    ? monthlyData
    : period === "Quarterly"
    ? quarterlyData
    : yearlyData;

  const downloadReport = () => {
    const content = [
      "Report ID,Report Name,Date,Type",
      ...reports.map((r) => `${r.id},${r.name},${r.date},${r.type}`),
    ].join("\n");

    const blob = new Blob([content], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rainbow-bank-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <div>
          <span className="analytics-kicker">BANKING INSIGHTS</span>
          <h1>Analytics & Reports</h1>
          <p>Monitor financial performance and generate business reports.</p>
        </div>

        <button className="analytics-download" onClick={downloadReport}>
          <FileDown size={17} /> Export Report
        </button>
      </div>

      <div className="analytics-stats">
        <div className="analytics-card">
          <span>Total Loans</span>
          <h2>₹8.5 Cr</h2>
          <small className="analytics-positive">
            <TrendingUp size={14} /> +12.5% this month
          </small>
          <Wallet className="analytics-icon" />
        </div>

        <div className="analytics-card">
          <span>Approved Loans</span>
          <h2>1,248</h2>
          <small className="analytics-positive">+8.2% this month</small>
          <BarChart3 className="analytics-icon" />
        </div>

        <div className="analytics-card">
          <span>Total Customers</span>
          <h2>3,560</h2>
          <small className="analytics-positive">+5.4% this month</small>
          <Users className="analytics-icon" />
        </div>

        <div className="analytics-card">
          <span>Monthly Revenue</span>
          <h2>₹24.8 L</h2>
          <small className="analytics-positive">+10.8% this month</small>
          <TrendingUp className="analytics-icon" />
        </div>
      </div>

      <div className="analytics-chart-panel">
        <div className="analytics-panel-heading">
          <div>
            <h2>Financial Performance</h2>
            <p>Loan volume and revenue overview</p>
          </div>

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option>Monthly</option>
            <option>Quarterly</option>
            <option>Yearly</option>
          </select>
        </div>

        <div className="analytics-chart">
          {chartData.map((item) => (
            <div className="analytics-bar-group" key={item.month}>
              <div className="analytics-bars">
                <div
                  className="analytics-bar loans-bar"
                  style={{ height: `${item.loans}%` }}
                  title={`Loans: ${item.loans}`}
                />
                <div
                  className="analytics-bar revenue-bar"
                  style={{ height: `${item.revenue}%` }}
                  title={`Revenue: ${item.revenue}`}
                />
              </div>
              <span>{item.month}</span>
            </div>
          ))}
        </div>

        <div className="analytics-legend">
          <span><i className="legend-loans" /> Loan Volume</span>
          <span><i className="legend-revenue" /> Revenue</span>
        </div>
        <small className="analytics-demo-note">
          Illustrative demo data. The period selector is a visual demo control.
        </small>
      </div>

      <div className="analytics-table-panel">
        <div className="analytics-panel-heading">
          <div>
            <h2>Generated Reports</h2>
            <p>Recently available banking reports</p>
          </div>
          <CalendarDays size={21} />
        </div>

        <div className="analytics-table-wrap">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Report Name</th>
                <th>Date</th>
                <th>Category</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id}>
                  <td>{report.id}</td>
                  <td>{report.name}</td>
                  <td>{report.date}</td>
                  <td>{report.type}</td>
                  <td><span className="analytics-ready">Ready</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
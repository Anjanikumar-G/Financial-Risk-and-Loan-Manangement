
"use client";
import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line, Bar, Doughnut } from "react-chartjs-2";

import "./AdminCharts.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        usePointStyle: true,
        padding: 18,
      },
    },
  },
};

const monthlyApplications = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [
    {
      label: "Loan Applications",
      data: [180, 220, 195, 260, 240, 310, 285, 350, 320, 390, 370, 430],
      borderColor: "#59C749",
      backgroundColor: "rgba(89, 199, 73, 0.15)",
      fill: true,
      tension: 0.4,
      pointRadius: 4,
    },
  ],
};

const loanStatus = {
  labels: ["Approved", "Rejected", "Pending"],
  datasets: [
    {
      data: [3280, 572, 428],
      backgroundColor: ["#59C749", "#000000", "#C7B95C"],
      borderWidth: 2,
      borderColor: "#FFFFFF",
    },
  ],
};

const riskDistribution = {
  labels: ["Low Risk", "Medium Risk", "High Risk"],
  datasets: [
    {
      label: "Customers",
      data: [7200, 5094, 156],
      backgroundColor: ["#59C749", "#C7B95C", "#000000"],
      borderRadius: 6,
    },
  ],
};

const repaymentData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Expected Repayments",
      data: [420, 460, 480, 510, 550, 590],
      backgroundColor: "#B9EBAF",
      borderRadius: 5,
    },
    {
      label: "Received Repayments",
      data: [400, 430, 455, 470, 520, 560],
      backgroundColor: "#59C749",
      borderRadius: 5,
    },
  ],
};

export default function AdminCharts() {
    const [period, setPeriod] = useState("year");

const monthCount =
  period === "3months" ? 3 :
  period === "6months" ? 6 : 12;

const filteredApplications = {
  ...monthlyApplications,
  labels: monthlyApplications.labels.slice(-monthCount),
  datasets: monthlyApplications.datasets.map((dataset) => ({
    ...dataset,
    data: dataset.data.slice(-monthCount),
  })),
};

const filteredRepayments = {
  ...repaymentData,
  labels: repaymentData.labels.slice(
    -(period === "3months" ? 3 : 6)
  ),
  datasets: repaymentData.datasets.map((dataset) => ({
    ...dataset,
    data: dataset.data.slice(
      -(period === "3months" ? 3 : 6)
    ),
  })),
};
    const downloadReport = () => {
  const rows = [
    ["RAINBOW BANK - SAMPLE REPORT"],
    ["Selected Period", period],
    [],
    ["Monthly Loan Applications"],
    ["Month", "Applications"],
    ...filteredApplications.labels.map((month, index) => [
      month,
      filteredApplications.datasets[0].data[index],
    ]),
    [],
    ["Loan Application Status"],
    ["Status", "Applications"],
    ["Approved", 3280],
    ["Rejected", 572],
    ["Pending", 428],
    [],
    ["Credit Risk Distribution"],
    ["Risk Category", "Customers"],
    ["Low Risk", 7200],
    ["Medium Risk", 5094],
    ["High Risk", 156],
    [],
    ["Loan Repayment Overview"],
    ["Month", "Expected", "Received"],
    ...filteredRepayments.labels.map((month, index) => [
      month,
      filteredRepayments.datasets[0].data[index],
      filteredRepayments.datasets[1].data[index],
    ]),
  ];

  const csvContent = rows
    .map((row) => row.join(","))
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "Rainbow-Bank-Sample-Report.csv";
  link.click();

  URL.revokeObjectURL(url);
};
  return (
    <section className="charts-section">

      <div className="charts-heading">
  <div>
    <h2>Bank Performance & Analytics</h2>
    <p>Visual summary of loan and customer performance</p>
    <span className="sample-label">Sample Data</span>
  </div>

  <div className="chart-actions">
    <select
      value={period}
      onChange={(e) => setPeriod(e.target.value)}
      className="period-select"
    >
      <option value="year">Full Year</option>
      <option value="6months">Last 6 Months</option>
      <option value="3months">Last 3 Months</option>
    </select>

    <button
      className="download-report"
      onClick={downloadReport}
    >
      Download Report
    </button>
  </div>
</div>

      <div className="charts-grid">

        {/* Monthly Applications */}
        <div className="chart-card">
          <div className="chart-title">
            <h3>Monthly Loan Applications</h3>
            <p>Applications received throughout the year</p>
          </div>
          <div className="chart-container">
            <Line
              data={filteredApplications}
              options={{
                ...commonOptions,
                plugins: {
                  ...commonOptions.plugins,
                  legend: { display: false },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    grid: { color: "#EEEEEE" },
                  },
                  x: {
                    grid: { display: false },
                  },
                },
              }}
            />
          </div>
        </div>

        {/* Loan Status */}
        <div className="chart-card">
          <div className="chart-title">
            <h3>Loan Application Status</h3>
            <p>Approved, rejected and pending applications</p>
          </div>
          <div className="chart-container doughnut-container">
            <Doughnut
              data={loanStatus}
              options={{
                ...commonOptions,
                cutout: "65%",
              }}
            />
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="chart-card">
          <div className="chart-title">
            <h3>Credit Risk Distribution</h3>
            <p>Customers grouped by risk category</p>
          </div>
          <div className="chart-container">
            <Bar
              data={riskDistribution}
              options={{
                ...commonOptions,
                plugins: {
                  ...commonOptions.plugins,
                  legend: { display: false },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    grid: { color: "#EEEEEE" },
                  },
                  x: {
                    grid: { display: false },
                  },
                },
              }}
            />
          </div>
        </div>

        {/* Repayment Overview */}
        <div className="chart-card">
          <div className="chart-title">
            <h3>Loan Repayment Overview</h3>
            <p>Expected repayments compared with received repayments</p>
          </div>
          <div className="chart-container">
            <Bar
              data={filteredRepayments}
              options={{
                ...commonOptions,
                scales: {
                  y: {
                    beginAtZero: true,
                    grid: { color: "#EEEEEE" },
                  },
                  x: {
                    grid: { display: false },
                  },
                },
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}

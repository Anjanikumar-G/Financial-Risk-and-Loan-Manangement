
"use client";

import styles from "./FinancialReports.module.css";

type Report = {
  id: string;
  title: string;
  category: string;
  date: string;
  status: "Generated" | "Under Review";
};

const reportData: Report[] = [
  {
    id: "RPT001",
    title: "Monthly Loan Performance",
    category: "Loan Performance",
    date: "15 Dec 2026",
    status: "Generated",
  },
  {
    id: "RPT002",
    title: "Credit Risk Summary",
    category: "Risk Analysis",
    date: "12 Dec 2026",
    status: "Generated",
  },
  {
    id: "RPT003",
    title: "Fraud Alert Summary",
    category: "Fraud Detection",
    date: "10 Dec 2026",
    status: "Under Review",
  },
  {
    id: "RPT004",
    title: "Loan Approval Analysis",
    category: "Loan Performance",
    date: "08 Dec 2026",
    status: "Generated",
  },
];

const riskData = [
  { label: "Low Risk", count: 45, percentage: 45 },
  { label: "Medium Risk", count: 25, percentage: 25 },
  { label: "High Risk", count: 20, percentage: 20 },
  { label: "Critical Risk", count: 10, percentage: 10 },
];

function handleDownload(report: Report) {
  const content = [
    "Financial Risk and Loan Management System",
    `Report: ${report.title}`,
    `Report ID: ${report.id}`,
    `Category: ${report.category}`,
    `Date: ${report.date}`,
    `Status: ${report.status}`,
    "",
    "This is a sample frontend demonstration report.",
  ].join("\n");

  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${report.id}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

export default function FinancialReports() {
  return (
    <main className={styles.reportsPage}>
      <div className={styles.reportsHeading}>
        <div>
          <h2>Financial Reports and Insights</h2>
          <p>
            Monitor loan performance, credit risk, and financial activity.
          </p>
        </div>

        <span className={styles.reportsDemoLabel}>Demo Data</span>
      </div>

      <div className={styles.reportsStats}>
        <div className={styles.reportStatCard}>
          <span>Total Applications</span>
          <h3>120</h3>
          <p>Sample applications</p>
        </div>

        <div className={styles.reportStatCard}>
          <span>Approved Loans</span>
          <h3>78</h3>
          <p>65% of applications</p>
        </div>

        <div className={styles.reportStatCard}>
          <span>Rejected Loans</span>
          <h3>24</h3>
          <p>20% of applications</p>
        </div>

        <div className={styles.reportStatCard}>
          <span>Pending Applications</span>
          <h3>18</h3>
          <p>15% of applications</p>
        </div>
      </div>

      <div className={styles.reportsOverview}>
        <section className={styles.reportsPanel}>
          <h3>Loan Application Overview</h3>
          <p className={styles.reportsPanelSubtitle}>
            Sample distribution of loan applications
          </p>

          <div
            className={styles.loanOverviewBar}
            role="img"
            aria-label="Approved 65%, rejected 20%, pending 15%"
          >
            <div className={styles.approvedBar} style={{ width: "65%" }} />
            <div className={styles.rejectedBar} style={{ width: "20%" }} />
            <div className={styles.pendingBar} style={{ width: "15%" }} />
          </div>

          <div className={styles.reportsLegend}>
            <span>
              <i className={styles.legendApproved} />
              Approved: 65%
            </span>
            <span>
              <i className={styles.legendRejected} />
              Rejected: 20%
            </span>
            <span>
              <i className={styles.legendPending} />
              Pending: 15%
            </span>
          </div>
        </section>

        <section className={styles.reportsPanel}>
          <h3>Risk Category Distribution</h3>
          <p className={styles.reportsPanelSubtitle}>
            Sample distribution by risk level
          </p>

          {riskData.map((risk) => {
            const riskClass = risk.label
              .toLowerCase()
              .replace(" ", "-");

            return (
              <div className={styles.riskReportRow} key={risk.label}>
                <div className={styles.riskReportLabel}>
                  <span>{risk.label}</span>
                  <strong>{risk.count}%</strong>
                </div>

                <div
                  className={styles.riskReportTrack}
                  role="img"
                  aria-label={`${risk.label}: ${risk.percentage}%`}
                >
                  <div
                    className={`${styles.riskReportFill} ${
                      styles[riskClass as keyof typeof styles]
                    }`}
                    style={{ width: `${risk.percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </section>
      </div>

      <section className={`${styles.reportsPanel} ${styles.recentReports}`}>
        <div className={styles.recentReportsHeading}>
          <div>
            <h3>Recent Financial Reports</h3>
            <p className={styles.reportsPanelSubtitle}>
              View and download sample reports.
            </p>
          </div>
        </div>

        <div className={styles.reportsTableContainer}>
          <table className={styles.reportsTable}>
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Report Name</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {reportData.map((report) => (
                <tr key={report.id}>
                  <td>{report.id}</td>
                  <td>{report.title}</td>
                  <td>{report.category}</td>
                  <td>{report.date}</td>
                  <td>
                    <span className={styles.reportStatus}>
                      {report.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className={styles.reportDownloadBtn}
                      onClick={() => handleDownload(report)}
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className={styles.reportsDisclaimer}>
        Note: All figures and reports are illustrative sample data for
        frontend demonstration. They are not connected to live loan records.
      </p>
    </main>
  );
}

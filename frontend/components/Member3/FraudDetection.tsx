
"use client";

import { useMemo, useState } from "react";
import styles from "./FraudDetection.module.css";

type RiskLevel = "Low" | "Medium" | "High" | "Critical";

type FraudStatus =
  | "Under Investigation"
  | "Cleared"
  | "Pending Review";

type FraudApplication = {
  id: string;
  customer: string;
  loanType: string;
  amount: number;
  risk: RiskLevel;
  reason: string;
  status: FraudStatus;
};

const initialApplications: FraudApplication[] = [
  {
    id: "LN2001",
    customer: "Rahul Sharma",
    loanType: "Personal Loan",
    amount: 250000,
    risk: "High",
    reason: "Multiple applications submitted within a short period.",
    status: "Under Investigation",
  },
  {
    id: "LN2002",
    customer: "Priya Verma",
    loanType: "Home Loan",
    amount: 2500000,
    risk: "Low",
    reason: "No suspicious activity detected.",
    status: "Cleared",
  },
  {
    id: "LN2003",
    customer: "Amit Kumar",
    loanType: "Business Loan",
    amount: 800000,
    risk: "Critical",
    reason:
      "Unusual income documents and inconsistent financial details.",
    status: "Under Investigation",
  },
  {
    id: "LN2004",
    customer: "Sneha Reddy",
    loanType: "Education Loan",
    amount: 500000,
    risk: "Medium",
    reason: "Identity details mismatch.",
    status: "Pending Review",
  },
  {
    id: "LN2005",
    customer: "Arjun Mehta",
    loanType: "Car Loan",
    amount: 650000,
    risk: "High",
    reason: "Unusual transaction pattern.",
    status: "Pending Review",
  },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function FraudDetection() {
  const [applications, setApplications] =
    useState<FraudApplication[]>(initialApplications);

  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] =
    useState<FraudApplication | null>(null);

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const matchesSearch =
        application.customer
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        application.id.toLowerCase().includes(search.toLowerCase());

      const matchesRisk =
        riskFilter === "All" || application.risk === riskFilter;

      return matchesSearch && matchesRisk;
    });
  }, [applications, search, riskFilter]);

  const totalApplications = applications.length;

  const criticalCount = applications.filter(
    (application) => application.risk === "Critical"
  ).length;

  const highCount = applications.filter(
    (application) => application.risk === "High"
  ).length;

  const investigationCount = applications.filter(
    (application) => application.status === "Under Investigation"
  ).length;

  const updateStatus = (status: FraudStatus) => {
    if (!selectedApplication) return;

    setApplications((previous) =>
      previous.map((application) =>
        application.id === selectedApplication.id
          ? { ...application, status }
          : application
      )
    );

    setSelectedApplication(null);
  };

  return (
    <main className={styles.fraudPage}>
      <div className={styles.fraudHeading}>
        <div>
          <h2>Fraud Detection</h2>
          <p>
            Monitor suspicious loan applications and manage
            investigation activities.
          </p>
        </div>

        <span className={styles.demoLabel}>Demo Data</span>
      </div>

      <section className={styles.fraudStats}>
        <div className={styles.fraudStatCard}>
          <span>Total Applications</span>
          <h3>{totalApplications}</h3>
        </div>

        <div className={styles.fraudStatCard}>
          <span>Critical Risk</span>
          <h3>{criticalCount}</h3>
        </div>

        <div className={styles.fraudStatCard}>
          <span>High Risk</span>
          <h3>{highCount}</h3>
        </div>

        <div className={styles.fraudStatCard}>
          <span>Under Investigation</span>
          <h3>{investigationCount}</h3>
        </div>
      </section>

      <section className={styles.fraudToolbar}>
        <input
          type="text"
          placeholder="Search customer or application ID..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search customer or application ID"
        />

        <select
          value={riskFilter}
          onChange={(event) => setRiskFilter(event.target.value)}
          aria-label="Filter by risk level"
        >
          <option value="All">All Risk Levels</option>
          <option value="Low">Low Risk</option>
          <option value="Medium">Medium Risk</option>
          <option value="High">High Risk</option>
          <option value="Critical">Critical Risk</option>
        </select>
      </section>

      <div className={styles.fraudTableContainer}>
        <table className={styles.fraudTable}>
          <thead>
            <tr>
              <th>Application ID</th>
              <th>Customer</th>
              <th>Loan Type</th>
              <th>Amount</th>
              <th>Risk Level</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredApplications.length > 0 ? (
              filteredApplications.map((application) => (
                <tr key={application.id}>
                  <td>{application.id}</td>
                  <td>{application.customer}</td>
                  <td>{application.loanType}</td>
                  <td>{formatCurrency(application.amount)}</td>
                  <td>
                    <span className={styles.fraudRisk}>
                      {application.risk}
                    </span>
                  </td>
                  <td>{application.status}</td>
                  <td>
                    <button
                      className={styles.fraudViewBtn}
                      onClick={() =>
                        setSelectedApplication(application)
                      }
                    >
                      Investigate
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className={styles.fraudEmpty}>
                  No matching applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedApplication && (
        <div
          className={styles.fraudModalOverlay}
          onClick={() => setSelectedApplication(null)}
        >
          <section
            className={styles.fraudModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="fraud-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className={styles.fraudCloseBtn}
              onClick={() => setSelectedApplication(null)}
              aria-label="Close investigation details"
            >
              ×
            </button>

            <h2 id="fraud-modal-title">Investigation Details</h2>

            <div className={styles.fraudDetail}>
              <strong>Application ID</strong>
              <span>{selectedApplication.id}</span>
            </div>

            <div className={styles.fraudDetail}>
              <strong>Customer</strong>
              <span>{selectedApplication.customer}</span>
            </div>

            <div className={styles.fraudDetail}>
              <strong>Loan Type</strong>
              <span>{selectedApplication.loanType}</span>
            </div>

            <div className={styles.fraudDetail}>
              <strong>Loan Amount</strong>
              <span>{formatCurrency(selectedApplication.amount)}</span>
            </div>

            <div className={styles.fraudDetail}>
              <strong>Risk Level</strong>
              <span>{selectedApplication.risk}</span>
            </div>

            <div className={styles.fraudDetail}>
              <strong>Current Status</strong>
              <span>{selectedApplication.status}</span>
            </div>

            <div className={styles.fraudReason}>
              <strong>Reason for Flagging</strong>
              <p>{selectedApplication.reason}</p>
            </div>

            <div className={styles.fraudModalActions}>
              <button
                className={styles.fraudClearBtn}
                onClick={() => updateStatus("Cleared")}
              >
                Mark as Cleared
              </button>

              <button
                className={styles.fraudInvestigateBtn}
                onClick={() => updateStatus("Under Investigation")}
              >
                Continue Investigation
              </button>
            </div>
          </section>
        </div>
      )}

      <p className={styles.fraudDisclaimer}>
        Note: This module uses illustrative sample data for demonstration.
        It does not perform actual fraud detection or access real customer
        records.
      </p>
    </main>
  );
}

"use client";

import { useMemo, useState } from "react";
import styles from "./LoanApplications.module.css";

type ApplicationStatus = "Pending" | "Approved" | "Rejected";

interface LoanApplication {
  id: string;
  applicant: string;
  loanType: string;
  amount: number;
  date: string;
  status: ApplicationStatus;
  creditScore: number;
}

const initialApplications: LoanApplication[] = [
  { id: "LN1001", applicant: "Rahul Sharma", loanType: "Personal Loan", amount: 250000, date: "2026-12-10", status: "Pending", creditScore: 745 },
  { id: "LN1002", applicant: "Priya Verma", loanType: "Home Loan", amount: 2500000, date: "2026-12-09", status: "Approved", creditScore: 790 },
  { id: "LN1003", applicant: "Amit Kumar", loanType: "Business Loan", amount: 800000, date: "2026-12-08", status: "Rejected", creditScore: 580 },
  { id: "LN1004", applicant: "Sneha Reddy", loanType: "Education Loan", amount: 500000, date: "2026-12-07", status: "Pending", creditScore: 710 },
  { id: "LN1005", applicant: "Arjun Mehta", loanType: "Car Loan", amount: 650000, date: "2026-12-06", status: "Approved", creditScore: 765 },
];

export default function LoanApplications() {
  const [applications, setApplications] = useState<LoanApplication[]>(initialApplications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState<LoanApplication | null>(null);

  const counts = {
    total: applications.length,
    pending: applications.filter((item) => item.status === "Pending").length,
    approved: applications.filter((item) => item.status === "Approved").length,
    rejected: applications.filter((item) => item.status === "Rejected").length,
  };

  const filteredApplications = useMemo(() => {
    return applications.filter((item) => {
      const searchTerm = search.toLowerCase();
      const matchesSearch =
        item.applicant.toLowerCase().includes(searchTerm) ||
        item.id.toLowerCase().includes(searchTerm);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const updateStatus = (id: string, status: ApplicationStatus) => {
    setApplications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
    setSelectedApplication(null);
  };

  return (
    <main className={styles.loanPage}>
      <header className={styles.pageHeader}>
        <div>
          <h1>Loan Applications</h1>
          <p>Manage and review customer loan applications.</p>
        </div>
      </header>

      <section className={styles.summary}>
        <article className={styles.summaryCard}>
          <span>Total Applications</span>
          <h2>{counts.total}</h2>
        </article>
        <article className={styles.summaryCard}>
          <span>Pending</span>
          <h2>{counts.pending}</h2>
        </article>
        <article className={styles.summaryCard}>
          <span>Approved</span>
          <h2>{counts.approved}</h2>
        </article>
        <article className={styles.summaryCard}>
          <span>Rejected</span>
          <h2>{counts.rejected}</h2>
        </article>
      </section>

      <section className={styles.tableSection}>
        <div className={styles.tableHeader}>
          <h2>Applications List</h2>

          <div className={styles.filters}>
            <input
              type="text"
              placeholder="Search name or application ID..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search applications"
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by application status"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.loanTable}>
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Applicant</th>
                <th>Loan Type</th>
                <th>Amount</th>
                <th>Credit Score</th>
                <th>Application Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.applicant}</td>
                  <td>{item.loanType}</td>
                  <td>{formatAmount(item.amount)}</td>
                  <td>{item.creditScore}</td>
                  <td>{item.date}</td>
                  <td>
                    <span className={`${styles.status} ${styles[item.status.toLowerCase() as "pending" | "approved" | "rejected"]}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className={styles.viewButton}
                      onClick={() => setSelectedApplication(item)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td colSpan={8} className={styles.empty}>
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedApplication && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSelectedApplication(null)}
        >
          <section
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-details-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setSelectedApplication(null)}
              aria-label="Close details"
            >
              �
            </button>

            <h2 id="application-details-title">Application Details</h2>

            <div className={styles.detailList}>
              <p><strong>Application ID:</strong> {selectedApplication.id}</p>
              <p><strong>Applicant:</strong> {selectedApplication.applicant}</p>
              <p><strong>Loan Type:</strong> {selectedApplication.loanType}</p>
              <p><strong>Loan Amount:</strong> {formatAmount(selectedApplication.amount)}</p>
              <p><strong>Credit Score:</strong> {selectedApplication.creditScore}</p>
              <p><strong>Application Date:</strong> {selectedApplication.date}</p>
              <p><strong>Status:</strong> {selectedApplication.status}</p>
            </div>

            {selectedApplication.status === "Pending" && (
              <div className={styles.modalActions}>
                <button
                  type="button"
                  className={styles.approveButton}
                  onClick={() => updateStatus(selectedApplication.id, "Approved")}
                >
                  Approve
                </button>
                <button
                  type="button"
                  className={styles.rejectButton}
                  onClick={() => updateStatus(selectedApplication.id, "Rejected")}
                >
                  Reject
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      <p className={styles.disclaimer}>
        Note: This page currently uses illustrative sample data and does not
        connect to a live loan management database.
      </p>
    </main>
  );
}

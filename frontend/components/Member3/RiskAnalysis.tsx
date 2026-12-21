
"use client";

import { useState } from "react";
import styles from "./RiskAnalysis.module.css";

type RiskCategory = "Low" | "Medium" | "High" | "Critical";

type RiskApplication = {
  id: string;
  name: string;
  loanType: string;
  amount: number;
  score: number;
  category: RiskCategory;
  reason: string;
};

const riskData: RiskApplication[] = [
  {
    id: "LN1001",
    name: "Rahul Sharma",
    loanType: "Personal Loan",
    amount: 250000,
    score: 32,
    category: "Low",
    reason: "Stable income and good repayment history",
  },
  {
    id: "LN1002",
    name: "Priya Verma",
    loanType: "Home Loan",
    amount: 2500000,
    score: 18,
    category: "Low",
    reason: "Strong credit profile and low debt ratio",
  },
  {
    id: "LN1003",
    name: "Amit Kumar",
    loanType: "Business Loan",
    amount: 800000,
    score: 86,
    category: "Critical",
    reason: "High debt ratio and missed repayments",
  },
  {
    id: "LN1004",
    name: "Sneha Reddy",
    loanType: "Education Loan",
    amount: 500000,
    score: 58,
    category: "Medium",
    reason: "Moderate financial risk",
  },
  {
    id: "LN1005",
    name: "Arjun Mehta",
    loanType: "Car Loan",
    amount: 650000,
    score: 72,
    category: "High",
    reason: "High existing financial obligations",
  },
];

const categories: RiskCategory[] = [
  "Low",
  "Medium",
  "High",
  "Critical",
];

export default function RiskAnalysis() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<RiskApplication | null>(null);

  const filteredData = riskData.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.category === filter;

    return matchesSearch && matchesFilter;
  });

  const countRisk = (category: RiskCategory) =>
    riskData.filter((item) => item.category === category).length;

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className={styles.riskPage}>
      <div className={styles.riskHeading}>
        <div>
          <h2>Risk Analysis</h2>
          <p>Monitor customer financial risk and loan risk categories.</p>
        </div>
      </div>

      <div className={styles.riskSummary}>
        <div className={styles.riskCard}>
          <p>Total Applications</p>
          <h3>{riskData.length}</h3>
        </div>

        {categories.map((category) => (
          <div className={styles.riskCard} key={category}>
            <p>{category} Risk</p>
            <h3>{countRisk(category)}</h3>
          </div>
        ))}
      </div>

      <div className={styles.riskTableSection}>
        <div className={styles.riskTableHeader}>
          <h3>Customer Risk Overview</h3>
          <p>Review risk levels for loan applications.</p>
        </div>

        <div className={styles.riskControls}>
          <input
            type="text"
            placeholder="Search customer or application ID..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Risk Categories</option>
            {categories.map((category) => (
              <option value={category} key={category}>
                {category} Risk
              </option>
            ))}
          </select>
        </div>

        <div className={styles.riskTableWrapper}>
          <table className={styles.riskTable}>
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Customer</th>
                <th>Loan Type</th>
                <th>Loan Amount</th>
                <th>Risk Score</th>
                <th>Risk Category</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.loanType}</td>
                    <td>{formatAmount(item.amount)}</td>
                    <td>{item.score}/100</td>
                    <td>
                      <span className={styles.riskBadge}>
                        {item.category}
                      </span>
                    </td>
                    <td>
                      <button
                        className={styles.riskViewBtn}
                        onClick={() => setSelected(item)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className={styles.riskEmpty}>
                    No matching applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div
          className={styles.riskModalOverlay}
          onClick={() => setSelected(null)}
        >
          <div
            className={styles.riskModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="risk-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className={styles.riskClose}
              onClick={() => setSelected(null)}
              aria-label="Close details"
            >
              ×
            </button>

            <h3 id="risk-modal-title">Risk Assessment Details</h3>

            <div className={styles.riskDetail}>
              <p><strong>Application ID:</strong> {selected.id}</p>
              <p><strong>Customer:</strong> {selected.name}</p>
              <p><strong>Loan Type:</strong> {selected.loanType}</p>
              <p><strong>Loan Amount:</strong> {formatAmount(selected.amount)}</p>
              <p><strong>Risk Score:</strong> {selected.score}/100</p>
              <p><strong>Risk Category:</strong> {selected.category}</p>
              <p><strong>Assessment Reason:</strong> {selected.reason}</p>
            </div>

            <p className={styles.riskNote}>
              Demo risk assessment data for frontend testing only.
              Scores and categories are illustrative, not validated lending decisions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

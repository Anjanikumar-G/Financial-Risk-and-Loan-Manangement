"use client";

import { useState } from "react";
import styles from "./CreditAssessment.module.css";

type PaymentStatus = "Paid" | "Late" | "Missed";
type RiskLevel = "Low" | "Medium" | "High";

interface Repayment {
  month: string;
  status: PaymentStatus;
}

interface Customer {
  id: string;
  name: string;
  creditScore: number;
  monthlyIncome: number;
  monthlyDebt: number;
  loanAmount: number;
  repaymentHistory: Repayment[];
}

const customerData: Customer[] = [
  {
    id: "CUST001",
    name: "Rahul Sharma",
    creditScore: 745,
    monthlyIncome: 65000,
    monthlyDebt: 15000,
    loanAmount: 250000,
    repaymentHistory: [
      { month: "November 2026", status: "Paid" },
      { month: "October 2026", status: "Paid" },
      { month: "September 2026", status: "Paid" },
      { month: "August 2026", status: "Late" },
      { month: "July 2026", status: "Paid" },
    ],
  },
  {
    id: "CUST002",
    name: "Priya Verma",
    creditScore: 790,
    monthlyIncome: 95000,
    monthlyDebt: 12000,
    loanAmount: 2500000,
    repaymentHistory: [
      { month: "November 2026", status: "Paid" },
      { month: "October 2026", status: "Paid" },
      { month: "September 2026", status: "Paid" },
      { month: "August 2026", status: "Paid" },
      { month: "July 2026", status: "Paid" },
    ],
  },
  {
    id: "CUST003",
    name: "Amit Kumar",
    creditScore: 580,
    monthlyIncome: 35000,
    monthlyDebt: 22000,
    loanAmount: 800000,
    repaymentHistory: [
      { month: "November 2026", status: "Late" },
      { month: "October 2026", status: "Late" },
      { month: "September 2026", status: "Missed" },
      { month: "August 2026", status: "Paid" },
      { month: "July 2026", status: "Late" },
    ],
  },
];

function formatAmount(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function getCreditCategory(score: number): string {
  if (score >= 750) return "Excellent";
  if (score >= 700) return "Good";
  if (score >= 650) return "Fair";
  return "Needs Review";
}

function getRiskLevel(score: number, ratio: number): RiskLevel {
  if (score >= 750 && ratio < 30) return "Low";
  if (score >= 650 && ratio < 45) return "Medium";
  return "High";
}

export default function CreditAssessment() {
  const [selectedId, setSelectedId] = useState("CUST001");

  const customer =
    customerData.find((item) => item.id === selectedId) ?? customerData[0];

  const debtRatio =
    (customer.monthlyDebt / customer.monthlyIncome) * 100;

  const creditCategory = getCreditCategory(customer.creditScore);
  const riskLevel = getRiskLevel(customer.creditScore, debtRatio);

  return (
    <main className={styles.creditPage}>
      <header className={styles.heading}>
        <div>
          <h1>Credit Assessment</h1>
          <p>Review customer credit profiles and financial information.</p>
        </div>
      </header>

      <section className={styles.selector}>
        <label htmlFor="customerSelect">Select Customer</label>
        <select
          id="customerSelect"
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
        >
          {customerData.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} ({item.id})
            </option>
          ))}
        </select>
      </section>

      <section className={styles.profile}>
        <div>
          <h2>{customer.name}</h2>
          <p>Customer ID: {customer.id}</p>
        </div>

        <div className={styles.score}>
          <span>Credit Score</span>
          <strong>{customer.creditScore}</strong>
          <small>{creditCategory}</small>
        </div>
      </section>

      <section className={styles.cards}>
        <article className={styles.card}>
          <span>Monthly Income</span>
          <h2>{formatAmount(customer.monthlyIncome)}</h2>
        </article>

        <article className={styles.card}>
          <span>Existing Monthly Debt</span>
          <h2>{formatAmount(customer.monthlyDebt)}</h2>
        </article>

        <article className={styles.card}>
          <span>Debt-to-Income Ratio</span>
          <h2>{debtRatio.toFixed(1)}%</h2>
        </article>

        <article className={styles.card}>
          <span>Requested Loan</span>
          <h2>{formatAmount(customer.loanAmount)}</h2>
        </article>
      </section>

      <section className={styles.analysis}>
        <article className={styles.analysisCard}>
          <h3>Credit Risk Analysis</h3>

          <div className={styles.analysisRow}>
            <span>Credit Score Category</span>
            <strong>{creditCategory}</strong>
          </div>

          <div className={styles.analysisRow}>
            <span>Debt-to-Income Ratio</span>
            <strong>{debtRatio.toFixed(1)}%</strong>
          </div>

          <div className={styles.analysisRow}>
            <span>Risk Classification</span>
            <strong className={styles[riskLevel.toLowerCase()]}>
              {riskLevel} Risk
            </strong>
          </div>

          <p className={styles.disclaimer}>
            Illustrative assessment based on sample data and simplified
            thresholds. This is not an actual lending decision.
          </p>
        </article>

        <article className={styles.analysisCard}>
          <h3>Repayment History</h3>

          <div className={styles.repaymentWrapper}>
            <table className={styles.repaymentTable}>
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Payment Status</th>
                </tr>
              </thead>

              <tbody>
                {customer.repaymentHistory.map((payment) => (
                  <tr key={payment.month}>
                    <td>{payment.month}</td>
                    <td>
                      <span
                        className={`${styles.repaymentStatus} ${
                          styles[payment.status.toLowerCase()]
                        }`}
                      >
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>

      <p className={styles.sampleNote}>
        Note: This page uses illustrative sample data and simplified
        assessment rules. It does not connect to a live credit bureau or
        make actual lending decisions.
      </p>
    </main>
  );
}

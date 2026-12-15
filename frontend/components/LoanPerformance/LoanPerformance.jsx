
import React from "react";
import "./LoanPerformance.css";

function LoanPerformance() {
  return (
    <div className="loan-performance">
      <h2>Loan Performance</h2>
      <p>Overview of loan amounts and disbursement status</p>

      <div className="performance-cards">
        <div className="performance-card">
          <h3>Total Loan Amount</h3>
          <h2>₹50,00,000</h2>
        </div>

        <div className="performance-card">
          <h3>Approved Loan Amount</h3>
          <h2>₹35,00,000</h2>
        </div>

        <div className="performance-card">
          <h3>Pending Loan Amount</h3>
          <h2>₹10,00,000</h2>
        </div>
      </div>
    </div>
  );
}

export default LoanPerformance;

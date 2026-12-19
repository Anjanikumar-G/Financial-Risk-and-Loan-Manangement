import React from "react";
import "./RecentActivity.css";

function RecentActivity() {
  const applications = [
    {
      id: "LN001",
      customer: "Ravi Kumar",
      amount: "\u20B92,00,000",
      status: "Approved"
    },
    {
      id: "LN002",
      customer: "Priya",
      amount: "\u20B91,50,000",
      status: "Pending"
    },
    {
      id: "LN003",
      customer: "Suresh",
      amount: "\u20B93,00,000",
      status: "Rejected"
    }
  ];

  return (
    <div className="recent-activity">
      <h2>Recent Loan Decisions</h2>

      <table>
        <thead>
          <tr>
            <th>Application ID</th>
            <th>Customer</th>
            <th>Loan Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.customer}</td>
              <td>{item.amount}</td>
              <td>
                <span className={`status ${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentActivity;

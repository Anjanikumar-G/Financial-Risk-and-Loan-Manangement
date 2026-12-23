
import React from "react";
import "./DecisionHealth.css";

function DecisionHealth() {
  return (
    <div className="decision-health">
      <h2>Decision Health</h2>
      <p>Monitor loan application performance</p>

      <div className="health-cards">
        <div className="health-card">
          <h3>Approval Rate</h3>
          <h2>72%</h2>
        </div>

        <div className="health-card">
          <h3>Pending Rate</h3>
          <h2>18%</h2>
        </div>

        <div className="health-card">
          <h3>Rejection Rate</h3>
          <h2>10%</h2>
        </div>
      </div>
    </div>
  );
}

export default DecisionHealth;

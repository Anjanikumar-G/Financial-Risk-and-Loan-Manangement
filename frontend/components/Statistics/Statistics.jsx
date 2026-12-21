import React from "react";
import "./Statistics.css";

function Statistics() {
  const stats = [
    { title: "Total Applications", value: 250 },
    { title: "Pending", value: 45 },
    { title: "Approved", value: 180 },
    { title: "Rejected", value: 25 }
  ];

  return (
    <div className="statistics">
      {stats.map((item) => (
        <div className="stat-card" key={item.title}>
          <h3>{item.title}</h3>
          <h2>{item.value}</h2>
        </div>
      ))}
    </div>
  );
}

export default Statistics;

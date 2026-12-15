
import React from "react";
import "./Statistics.css";

function Statistics() {
  const stats = [
    { title: "Total Applications", value: 250, color: "#5DC9D5" },
    { title: "Pending", value: 45, color: "#E5A63B" },
    { title: "Approved", value: 180, color: "#62866B" },
    { title: "Rejected", value: 25, color: "#C96B6B" }
  ];

  return (
    <div className="statistics">
      {stats.map((item, index) => (
        <div className="stat-card" key={index}>
          <h3>{item.title}</h3>
          <h2 style={{ color: item.color }}>{item.value}</h2>
        </div>
      ))}
    </div>
  );
}

export default Statistics;

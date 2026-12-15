
import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import "./Charts.css";

ChartJS.register(ArcElement, Tooltip, Legend);

function Charts() {
  const data = {
    labels: ["Approved", "Pending", "Rejected"],
    datasets: [
      {
        data: [180, 45, 25],
        backgroundColor: ["#59C749", "#A5E89A", "#347D2B"],
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top"
      }
    }
  };

  return (
    <div className="chart-container">
      <h2>Application Overview</h2>
      <div className="chart-wrapper">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
}

export default Charts;


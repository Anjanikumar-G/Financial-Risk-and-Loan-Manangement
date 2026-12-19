"use client";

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
        backgroundColor: ["#59C749", "#FFFDF1", "#000000"],
        borderColor: "#FFFFFF",
        borderWidth: 3
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: "#000000"
        }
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

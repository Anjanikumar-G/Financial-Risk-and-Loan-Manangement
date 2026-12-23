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
        backgroundColor: [
          "#59C749",
          "rgba(89,199,73,0.38)",
          "rgba(0,0,0,0.22)"
        ],
        borderColor: "#FFFFFF",
        borderWidth: 3,
        hoverOffset: 8
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "0%",
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: "#000000",
          padding: 20,
          font: {
            size: 13
          }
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


import React from "react";
import "./Dashboard.css";
import DecisionHealth from "../DecisionHealth/DecisionHealth";
import LoanPerformance from "../LoanPerformance/LoanPerformance";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import Statistics from "../Statistics/Statistics";
import RecentActivity from "../RecentActivity/RecentActivity";
import Charts from "../Charts/Charts";

function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Header />

        <div className="dashboard-content">
          <h1>Employee Dashboard</h1>
          <p>Welcome to the Financial Risk and Loan Management System</p>

          <Statistics />

          <Charts />

          <RecentActivity />
          <DecisionHealth />
          <LoanPerformance />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;







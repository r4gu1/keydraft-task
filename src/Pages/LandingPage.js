import React from "react";
import "./LandingPage.css";
import Navbar from "./Navbar/Navbar";

import { FaClipboard, FaClipboardCheck, FaGasPump, FaRedo, FaBan, FaTruck } from "react-icons/fa";

function LandingPage() {
  const stats = [
    { title: "Coupon Requested", count: 0, color: "#4fc3f7", icon: <FaClipboard /> },
    { title: "Coupon Approved", count: 0, color: "#81c784", icon: <FaClipboardCheck /> },
    { title: "Coupon Generated", count: 0, color: "#4dd0e1", icon: <FaGasPump /> },
    { title: "Coupon InProgress", count: 0, color: "#9e9e9e", icon: <FaRedo /> },
    { title: "Coupon Cancelled", count: 0, color: "#e57373", icon: <FaBan /> },
    { title: "Vehicles", count: 0, color: "#f0c14b", icon: <FaTruck /> },
  ];

  return (
    <div className="app-layout" style={{ display: "flex", minHeight: "100vh" }}>
      <Navbar />

      <main style={{ flex: 1, padding: "40px" }}>
        <div className="dashboard-container">
          <h1>Welcome</h1>

          <div className="card-grid">
            {stats.map((item, index) => (
              <div key={index} className="stat-card" style={{ backgroundColor: item.color }}>
                <div className="icon">{item.icon}</div>
                <div className="count">{item.count}</div>
                <div className="label">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default LandingPage;

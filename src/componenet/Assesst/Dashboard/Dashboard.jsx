import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

import Overview from "./Overview";
import DemandForecast from "./DemandForecast";
import SupplyEnergyGap from "./SupplyEnergyGap";
import EconomicDispatch from "./EconomicDispatch";
import HydrogenStation from "./HydrogenStation";
import GisSiteSelection from "./GisSiteSelection";
import LoadShedding from "./LoadShedding";
import WhatIfScenarios from "./WhatIfScenarios";
import GridImpact from "./GridImpact";
import Reports from "./Reports";

const BASE_URL = "https://sage.runasp.net";

const MENU_ITEMS = [
  { id: "overview", label: "Overview", icon: "⊞" },
  { id: "demand", label: "Demand Forecast", icon: "📈" },
  { id: "supply", label: "Supply & Energy Gap", icon: "⚡" },
  { id: "dispatch", label: "Economic Dispatch", icon: "🎛️" },
  { id: "hydrogen", label: "Hydrogen Station", icon: "🧪" },
  { id: "gis", label: "GIS Site Selection", icon: "📍" },
  { id: "shedding", label: "Load Shedding", icon: "🔌" },
  { id: "whatif", label: "What-If Scenarios", icon: "🔀" },
  { id: "impact", label: "Grid Impact", icon: "📊" },
  { id: "reports", label: "Reports", icon: "📄" },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = async () => {
    const token =
      localStorage.getItem("sage_token") || sessionStorage.getItem("sage_token");
    try {
      await fetch(`${BASE_URL}/api/Identity/Account/Logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
    } catch (_) {
    } finally {
      localStorage.removeItem("sage_token");
      localStorage.removeItem("sage_user");
      sessionStorage.removeItem("sage_token");
      sessionStorage.removeItem("sage_user");
      navigate("/login");
    }
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case "overview":
        return <Overview />;
      case "demand":
        return <DemandForecast />;
      case "supply":
        return <SupplyEnergyGap />;
      case "dispatch":
        return <EconomicDispatch />;
      case "hydrogen":
        return <HydrogenStation />;
      case "gis":
        return <GisSiteSelection onNavigateTab={setActiveTab} />;
      case "shedding":
        return <LoadShedding />;
      case "whatif":
        return <WhatIfScenarios />;
      case "impact":
        return <GridImpact />;
      case "reports":
        return <Reports />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="sage-layout">
      <aside className="sage-sidebar">
        <div className="sidebar-brand" onClick={() => setActiveTab("overview")}>
          <svg
            className="sidebar-logo-icon"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="32"
              cy="32"
              r="24"
              stroke="#4ade80"
              strokeWidth="6"
              strokeDasharray="110 40"
              strokeLinecap="round"
            />
            <circle
              cx="32"
              cy="32"
              r="24"
              stroke="#38bdf8"
              strokeWidth="6"
              strokeDasharray="35 115"
              strokeDashoffset="-112"
              strokeLinecap="round"
            />
            <path
              d="M36 12L19 35H31L27 52L45 29H33L36 12Z"
              fill="#4ade80"
            />
          </svg>
          <span className="sidebar-brand-text">SAGE</span>
        </div>

        <nav className="sidebar-menu">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sidebar-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="sidebar-item"
            onClick={() => navigate("/profile")}
          >
            <span className="sidebar-icon">⚙️</span>
            <span>Settings</span>
          </button>

          <button
            type="button"
            className="sidebar-item logout-item"
            onClick={handleLogout}
          >
            <span className="sidebar-icon">↪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="sage-main">
        <header className="top-utility-bar">
          <div className="top-search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="top-actions-right">
            <button type="button" className="notif-bell-btn" title="Notifications">
              🔔
              <span className="notif-dot"></span>
            </button>
            <button
              type="button"
              className="profile-avatar-btn"
              onClick={() => navigate("/profile")}
              title="Profile"
            >
              U
            </button>
          </div>
        </header>

        {renderActivePage()}
      </main>
    </div>
  );
};

export default Dashboard;
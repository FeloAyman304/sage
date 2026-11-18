import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const BASE_URL = "https://sage.runasp.net";

const MENU_ITEMS = [
  { id: "demand", label: "Demand Forecast" },
  { id: "supply", label: "Supply & Energy Gap" },
  { id: "dispatch", label: "Economic Dispatch" },
  { id: "hydrogen", label: "Hydrogen Station" },
  { id: "gis", label: "GIS Site Selection" },
  { id: "shedding", label: "Load Shedding" },
  { id: "whatif", label: "What-If Scenarios" },
  { id: "impact", label: "Grid Impact" },
  { id: "reports", label: "Reports" },
];

const TOP_LOCATIONS = [
  { rank: 1, name: "Aswan", score: "96.5%" },
  { rank: 2, name: "Gulf of Suez", score: "94.2%" },
  { rank: 3, name: "Western Desert", score: "92.7%" },
  { rank: 4, name: "Red Sea", score: "90.1%" },
  { rank: 5, name: "Cairo Region", score: "87.3%" },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("supply");
  const [timeframe, setTimeframe] = useState("Today");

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

  return (
    <div className="sage-layout">
      {/* القائمة الجانبية */}
      <aside className="sage-sidebar">
        <div className="sidebar-brand">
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
              <span className="item-bullet"></span>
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
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>My Profile</span>
          </button>

          <button
            type="button"
            className="sidebar-item logout-item"
            onClick={handleLogout}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* المحتوى الرئيسي */}
      <main className="sage-main">
        {/* شريط علوي مختصر مع زر البروفايل */}
        <div className="top-utility-bar">
          <span className="breadcrumb-tag">Smart Grid Control Center</span>
          <button
            type="button"
            className="profile-pill-btn"
            onClick={() => navigate("/profile")}
          >
            <span className="pill-avatar">U</span>
            <span>Profile</span>
          </button>
        </div>

        {/* 1. قسم Supply & Energy Gap */}
        {(activeTab === "supply" || activeTab === "demand" || activeTab === "dispatch") && (
          <section className="dashboard-section">
            <div className="section-header-row">
              <div>
                <h1 className="section-title">Supply & Energy Gap</h1>
                <p className="section-subtitle">
                  Balance renewable and conventional sources
                </p>
              </div>
              <select
                className="timeframe-select"
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
              >
                <option value="Today">Today</option>
                <option value="This Week">This Week</option>
                <option value="This Month">This Month</option>
              </select>
            </div>

            {/* كروت المؤشرات الأربعة */}
            <div className="kpi-grid">
              <div className="kpi-card">
                <div className="kpi-icon solar-bg">☀️</div>
                <div className="kpi-info">
                  <span className="kpi-label">Solar</span>
                  <strong className="kpi-value">8.4 GW</strong>
                  <span className="kpi-trend positive">↑ +8%</span>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon wind-bg">💨</div>
                <div className="kpi-info">
                  <span className="kpi-label">Wind</span>
                  <strong className="kpi-value">3.2 GW</strong>
                  <span className="kpi-trend positive">↑ +8%</span>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon conv-bg">🏭</div>
                <div className="kpi-info">
                  <span className="kpi-label">Conventional</span>
                  <strong className="kpi-value">22.1 GW</strong>
                  <span className="kpi-trend negative">↓ -1%</span>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon gap-bg">⚖️</div>
                <div className="kpi-info">
                  <span className="kpi-label">Energy Gap</span>
                  <strong className="kpi-value">-0.3 GW</strong>
                  <span className="kpi-trend surplus">Surplus</span>
                </div>
              </div>
            </div>

            {/* الرسم البياني Supply vs Demand */}
            <div className="chart-card">
              <div className="chart-top-bar">
                <h3>Supply vs Demand</h3>
                <div className="chart-legend">
                  <span className="legend-item">
                    <i className="dot supply-dot"></i> Supply
                  </span>
                  <span className="legend-item">
                    <i className="dot demand-dot"></i> Demand
                  </span>
                </div>
              </div>

              <div className="svg-chart-container">
                <svg viewBox="0 0 800 240" className="supply-demand-svg">
                  <defs>
                    <linearGradient id="supplyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22c55e" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#22c55e" stopOpacity="0.02" />
                    </linearGradient>
                    <linearGradient id="demandGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>

                  {/* خطوط الشبكة الأفقية */}
                  {[40, 80, 120, 160, 200].map((y, idx) => (
                    <g key={y}>
                      <line x1="45" y1={y} x2="775" y2={y} stroke="#e2e8f0" strokeWidth="1" />
                      <text x="15" y={y + 4} fill="#64748b" fontSize="11">
                        {50 - idx * 10}
                      </text>
                    </g>
                  ))}

                  {/* مساحة ومنحنى Demand */}
                  <path
                    d="M55,95 C150,105 200,125 290,100 C400,90 480,105 580,82 C670,70 720,95 765,112 L765,200 L55,200 Z"
                    fill="url(#demandGrad)"
                  />
                  <path
                    d="M55,95 C150,105 200,125 290,100 C400,90 480,105 580,82 C670,70 720,95 765,112"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2.5"
                  />

                  {/* مساحة ومنحنى Supply */}
                  <path
                    d="M55,130 C140,135 200,165 290,135 C390,100 490,108 580,92 C670,82 720,115 765,138 L765,200 L55,200 Z"
                    fill="url(#supplyGrad)"
                  />
                  <path
                    d="M55,130 C140,135 200,165 290,135 C390,100 490,108 580,92 C670,82 720,115 765,138"
                    fill="none"
                    stroke="#16a34a"
                    strokeWidth="2.5"
                  />

                  {/* محور الساعات */}
                  {[
                    { x: 55, label: "12AM" },
                    { x: 173, label: "4AM" },
                    { x: 291, label: "8AM" },
                    { x: 410, label: "12PM" },
                    { x: 528, label: "4PM" },
                    { x: 646, label: "8PM" },
                    { x: 755, label: "12AM" },
                  ].map((tick) => (
                    <text key={tick.x} x={tick.x - 14} y="224" fill="#64748b" fontSize="11">
                      {tick.label}
                    </text>
                  ))}
                </svg>
              </div>
            </div>
          </section>
        )}

        {/* 2. قسم GIS Site Selection */}
        {(activeTab === "gis" || activeTab === "hydrogen" || activeTab === "supply") && (
          <section className="dashboard-section">
            <div className="section-header-row">
              <div>
                <h2 className="section-title">GIS Site Selection</h2>
                <p className="section-subtitle">
                  Find the best locations for hydrogen stations
                </p>
              </div>
            </div>

            <div className="gis-grid">
              {/* خريطة مصر الحرارية */}
              <div className="gis-map-box">
                <div className="map-zoom-controls">
                  <span>+</span>
                  <span>−</span>
                </div>

                {/* نقاط المواقع على الخريطة */}
                <div className="map-pin pin-aswan" title="Aswan (96.5%)">📍</div>
                <div className="map-pin pin-suez" title="Gulf of Suez (94.2%)">📍</div>
                <div className="map-pin pin-desert" title="Western Desert (92.7%)">📍</div>

                <div className="suitability-legend">
                  <strong>Suitability</strong>
                  <div className="suit-row">
                    <span className="suit-dot high"></span> High
                  </div>
                  <div className="suit-row">
                    <span className="suit-dot medium"></span> Medium
                  </div>
                  <div className="suit-row">
                    <span className="suit-dot low"></span> Low
                  </div>
                </div>
              </div>

              {/* قائمة أفضل المواقع */}
              <div className="top-locations-card">
                <h3>Top Locations</h3>
                <ul className="locations-list">
                  {TOP_LOCATIONS.map((loc) => (
                    <li key={loc.rank} className="location-row">
                      <div className="loc-left">
                        <span className="loc-rank">{loc.rank}</span>
                        <span className="loc-name">{loc.name}</span>
                      </div>
                      <div className="loc-right">
                        <strong className="loc-score">{loc.score}</strong>
                        <span className="loc-arrow">›</span>
                      </div>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="view-details-btn"
                  onClick={() => setActiveTab("gis")}
                >
                  View Details →
                </button>
              </div>
            </div>
          </section>
        )}

        {/* 3. قسم Grid Impact */}
        {(activeTab === "impact" ||
          activeTab === "shedding" ||
          activeTab === "whatif" ||
          activeTab === "reports" ||
          activeTab === "supply") && (
          <section className="dashboard-section">
            <div className="section-header-row">
              <div>
                <h2 className="section-title">Grid Impact</h2>
                <p className="section-subtitle">
                  Assess the impact of smart management
                </p>
              </div>
            </div>

            <div className="impact-grid">
              {/* Peak Load Comparison */}
              <div className="impact-card">
                <h3>Peak Load Comparison</h3>
                <div className="bar-legend">
                  <span>
                    <i className="sq without-sq"></i> Without SAGE
                  </span>
                  <span>
                    <i className="sq with-sq"></i> With SAGE
                  </span>
                </div>

                <div className="comparison-body">
                  <div className="bars-group">
                    <div className="bar-col">
                      <span className="bar-val">41.2 GW</span>
                      <div className="bar without-bar"></div>
                    </div>
                    <div className="bar-col">
                      <span className="bar-val highlight-blue">37.6 GW</span>
                      <div className="bar with-bar"></div>
                    </div>
                  </div>
                  <div className="reduction-badge">↓ 8.7%</div>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="impact-card">
                <h3>Key Metrics</h3>
                <div className="metrics-list">
                  <div className="metric-item">
                    <span className="metric-name">🌿 Renewable Share</span>
                    <strong className="metric-val green">64.5% ↑</strong>
                  </div>
                  <div className="metric-item">
                    <span className="metric-name">☁️ CO₂ Emissions</span>
                    <strong className="metric-val green">12% ↓</strong>
                  </div>
                  <div className="metric-item">
                    <span className="metric-name">⚡ Grid Stability</span>
                    <strong className="metric-val blue">99.8% ↑</strong>
                  </div>
                  <div className="metric-item">
                    <span className="metric-name">💰 Operational Cost</span>
                    <strong className="metric-val green">9% ↓</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
import React from "react";
import "./Overview.css";

const Overview = () => {
  return (
    <div>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Grid Overview</h1>
          <p className="page-subtitle">Real-time insights for a smarter Egypt</p>
        </div>
        <span className="live-time-badge">
          <i className="live-green-dot"></i> Live 14:32
        </span>
      </div>

      {/* 4 KPI Cards matching 01-overview-dashboard.jpg */}
      <div className="kpi-4-grid">
        <div className="kpi-box">
          <div className="kpi-box-left">
            <span className="kpi-box-title">Total Demand</span>
            <strong className="kpi-box-num">34.8 GW</strong>
            <span className="kpi-box-sub text-green">↑ +2.1%</span>
          </div>
          <div className="kpi-circle-icon bg-soft-blue">⚡</div>
        </div>

        <div className="kpi-box">
          <div className="kpi-box-left">
            <span className="kpi-box-title">Renewable Supply</span>
            <strong className="kpi-box-num">12.6 GW</strong>
            <span className="kpi-box-sub text-green">↑ +5.5%</span>
          </div>
          <div className="kpi-circle-icon bg-soft-amber">☀️</div>
        </div>

        <div className="kpi-box">
          <div className="kpi-box-left">
            <span className="kpi-box-title">Grid Balance</span>
            <strong className="kpi-box-num">+0.4 GW</strong>
            <span className="kpi-box-sub text-green">Balanced</span>
          </div>
          <div className="kpi-circle-icon bg-soft-green">⚖️</div>
        </div>

        <div className="kpi-box">
          <div className="kpi-box-left">
            <span className="kpi-box-title">Hydrogen Level</span>
            <strong className="kpi-box-num">78%</strong>
            <span className="kpi-box-sub text-green">↑ +2%</span>
          </div>
          <div className="kpi-circle-icon bg-soft-cyan">H₂</div>
        </div>
      </div>

      {/* Bottom Row: 24h Chart + Grid Status & Risk Level */}
      <div className="overview-bottom-grid">
        <div className="white-card">
          <div className="ov-chart-header">
            <h3>Egypt Grid Demand - 24h</h3>
            <div className="ov-legend">
              <span><i className="leg-dot blue-dot"></i> Demand</span>
              <span><i className="leg-dot green-dot"></i> Supply</span>
            </div>
          </div>

          <div className="ov-svg-wrap">
            <svg viewBox="0 0 720 220" className="ov-svg">
              <defs>
                <linearGradient id="ovDemandFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0.01" />
                </linearGradient>
                <linearGradient id="ovSupplyFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16a34a" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#16a34a" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {[35, 72, 110, 148, 185].map((y, i) => (
                <g key={y}>
                  <line x1="40" y1={y} x2="700" y2={y} stroke="#e2e8f0" strokeWidth="1" />
                  <text x="12" y={y + 4} fill="#64748b" fontSize="11">
                    {40 - i * 10}
                  </text>
                </g>
              ))}

              <path
                d="M50,115 C140,125 220,95 320,82 C420,72 520,62 610,55 L695,78 L695,185 L50,185 Z"
                fill="url(#ovDemandFill)"
              />
              <path
                d="M50,115 C140,125 220,95 320,82 C420,72 520,62 610,55 L695,78"
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
              />

              <path
                d="M50,145 C140,140 220,110 330,92 C430,85 520,98 610,115 L695,128 L695,185 L50,185 Z"
                fill="url(#ovSupplyFill)"
              />
              <path
                d="M50,145 C140,140 220,110 330,92 C430,85 520,98 610,115 L695,128"
                fill="none"
                stroke="#16a34a"
                strokeWidth="3"
              />

              {["12AM", "4AM", "8AM", "12PM", "4PM", "8PM", "12AM"].map((lbl, idx) => (
                <text key={idx} x={42 + idx * 106} y="208" fill="#64748b" fontSize="11">
                  {lbl}
                </text>
              ))}
            </svg>
          </div>
        </div>

        <div className="ov-side-stack">
          <div className="white-card status-info-card">
            <span className="status-card-label">Grid Status</span>
            <div className="status-main-row">
              <strong className="status-big-green">Stable</strong>
              <span className="status-check-circle">✓</span>
            </div>
            <p className="status-desc">Grid operating normally</p>
          </div>

          <div className="white-card status-info-card">
            <span className="status-card-label">Risk Level</span>
            <div className="status-main-row">
              <strong className="status-big-blue">Low</strong>
              <span className="status-shield-circle">🛡️</span>
            </div>
            <p className="status-desc">No overload alerts detected</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
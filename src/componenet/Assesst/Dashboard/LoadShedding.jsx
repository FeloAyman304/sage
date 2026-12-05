import React, { useState } from "react";
import "./LoadShedding.css";

const CRITICAL_LOADS = ["Hospitals", "Water Stations", "Communication", "Transport"];

const SHEDDING_PLAN = [
  { time: "6 PM - 9 PM", area: "Upper Egypt", reduction: "8%" },
  { time: "9 PM - 12 AM", area: "Delta", reduction: "10%" },
];

const LoadShedding = () => {
  const [mode, setMode] = useState("Simulation Mode");

  return (
    <div className="ls-page">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Load Shedding</h1>
          <p className="page-subtitle">Prioritize loads during critical conditions</p>
        </div>

        <select
          className="ls-select"
          value={mode}
          onChange={(e) => setMode(e.target.value)}
        >
          <option value="Simulation Mode">Simulation Mode</option>
          <option value="Live Mode">Live Mode</option>
        </select>
      </div>

      {/* Critical loads */}
      <div className="ls-card">
        <h3 className="ls-card-title">Critical Loads</h3>
        <div className="ls-critical-grid">
          {CRITICAL_LOADS.map((name) => (
            <div key={name} className="critical-item">
              <span className="crit-check">✓</span>
              <span className="crit-name">{name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Shedding plan */}
      <div className="ls-card ls-plan-card">
        <h3 className="ls-plan-title">Shedding Plan</h3>
        <div className="ls-table-wrap">
          <table className="ls-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Affected Areas</th>
                <th>Load Reduction</th>
              </tr>
            </thead>
            <tbody>
              {SHEDDING_PLAN.map((slot) => (
                <tr key={slot.time}>
                  <td>{slot.time}</td>
                  <td>{slot.area}</td>
                  <td>{slot.reduction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Warning banner */}
      <div className="ls-warning-banner">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3.5 30 28H2L16 3.5z" fill="#e0526b" />
          <rect x="14.6" y="11" width="2.8" height="9" rx="1.2" fill="#fff" />
          <circle cx="16" cy="23.3" r="1.6" fill="#fff" />
        </svg>
        <strong>
          Expected Risk of Load Shedding
          <br />
          in 2 time slots today
        </strong>
      </div>
    </div>
  );
};

export default LoadShedding;

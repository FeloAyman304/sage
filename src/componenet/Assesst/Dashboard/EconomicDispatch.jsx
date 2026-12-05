import React, { useState } from "react";
import "./EconomicDispatch.css";

const DISPATCH_PLAN = [
  { source: "Solar", cls: "src-solar", output: "8.4", cost: "12,600" },
  { source: "Wind", cls: "src-wind", output: "7.2", cost: "10,800" },
  { source: "Gas", cls: "src-gas", output: "12.1", cost: "48,400" },
  { source: "Hydrogen", cls: "src-hydrogen", output: "2.0", cost: "8,200" },
];

const MIX = [
  { name: "Solar", pct: 42, cls: "solar-c" },
  { name: "Wind", pct: 40, cls: "wind-c" },
  { name: "Natural Gas", pct: 18, cls: "gas-c" },
];

const EconomicDispatch = () => {
  const [mode, setMode] = useState("Real-time");

  return (
    <div className="ed-page">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Economic Dispatch</h1>
          <p className="page-subtitle">Optimal generation mix and cost</p>
        </div>

        <select
          className="ed-select"
          value={mode}
          onChange={(e) => setMode(e.target.value)}
        >
          <option value="Real-time">Real-time</option>
          <option value="Day-ahead">Day-ahead</option>
          <option value="Weekly">Weekly</option>
        </select>
      </div>

      {/* Generation Mix */}
      <div className="ed-card">
        <h3 className="ed-card-title">Generation Mix</h3>

        <div className="ed-donut-row">
          <div className="ed-donut-ring">
            <div className="ed-donut-center">
              <strong>82%</strong>
              <span>Renewables</span>
            </div>
          </div>

          <ul className="ed-mix-list">
            {MIX.map((m) => (
              <li key={m.name}>
                <span className="mix-left">
                  <i className={`mix-dot ${m.cls}`}></i> {m.name}
                </span>
                <span className="mix-right">
                  <i className={`mix-dot ${m.cls}`}></i>
                  <strong>{m.pct}%</strong>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Dispatch Plan */}
      <div className="ed-card">
        <h3 className="ed-card-title lg">Dispatch Plan</h3>

        <div className="ed-table-wrap">
          <table className="ed-table">
            <thead>
              <tr>
                <th>Source</th>
                <th>Output (GW)</th>
                <th>Cost (EGP/hr)</th>
              </tr>
            </thead>
            <tbody>
              {DISPATCH_PLAN.map((row) => (
                <tr key={row.source}>
                  <td>
                    <span className="src-cell">
                      <i className={`src-dot ${row.cls}`}></i> {row.source}
                    </span>
                  </td>
                  <td>{row.output}</td>
                  <td>{row.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="ed-total-banner">
          <div className="ed-total-left">
            <span className="total-lbl">Total Cost</span>
            <strong className="total-num">79,000 EGP/hr</strong>
          </div>
          <div className="ed-total-right">
            <strong className="saving-big">↓ 7.5%</strong>
            <span className="saving-sub">vs no hydrogen</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EconomicDispatch;

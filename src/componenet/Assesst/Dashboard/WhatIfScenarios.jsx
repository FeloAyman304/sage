import React, { useState } from "react";
import "./WhatIfScenarios.css";

const PRESETS = ["More Solar", "More Hydrogen", "Higher Demand"];

// ---- chart data (GW over the day) ----
const SERIES = [
  {
    name: "Base",
    color: "#2f6fd0",
    data: [26, 27.5, 32, 32, 30.5, 33.5, 34.5, 34.5, 33.5, 29, 30.5, 33],
  },
  {
    name: "+ Hydrogen",
    color: "#2fb39a",
    data: [29.5, 30.5, 33, 32, 33.5, 36, 36, 34.5, 33, 33.5, 35.5, 35.5],
  },
  {
    name: "+ Solar + Hydrogen",
    color: "#e8c43c",
    data: [30.5, 32.5, 38, 37, 36, 39.5, 39.5, 38, 34.5, 36, 39, 39],
  },
];

const X0 = 55;
const X1 = 740;
const X = (i, n) => X0 + (i * (X1 - X0)) / (n - 1);
const Y = (v) => 185 - (v - 10) * 5; // 10 GW -> 185, 40 GW -> 35

const smooth = (pts) =>
  pts
    .slice(1)
    .map((p, i) => {
      const [x0, y0] = pts[i];
      const mx = (x0 + p[0]) / 2;
      return `C${mx},${y0} ${mx},${p[1]} ${p[0]},${p[1]}`;
    })
    .join(" ");

const toPoints = (arr) => arr.map((v, i) => [X(i, arr.length), Y(v)]);
const linePath = (pts) => `M${pts[0][0]},${pts[0][1]} ${smooth(pts)}`;

const BoltIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
  </svg>
);

const WhatIfScenarios = () => {
  const [selectedPreset, setSelectedPreset] = useState("More Hydrogen");
  const [hydrogenCap, setHydrogenCap] = useState(500);

  const peakDrop = Math.round(8 + hydrogenCap / 125);
  const renewBoost = Math.round(5 + hydrogenCap / 160);
  const co2Drop = Math.round(10 + hydrogenCap / 100);

  const fill = `${((hydrogenCap - 100) / 900) * 100}%`;

  return (
    <div className="wi-page">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">What-If Scenarios</h1>
          <p className="page-subtitle">Simulate different scenarios and compare results</p>
        </div>
      </div>

      {/* Preset tabs */}
      <div className="wi-tabs">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            className={`wi-tab ${selectedPreset === p ? "active" : ""}`}
            onClick={() => setSelectedPreset(p)}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Slider */}
      <div className="wi-card">
        <div className="wi-slider-row">
          <span className="wi-slider-label">Hydrogen Capacity</span>
          <input
            type="range"
            min="100"
            max="1000"
            step="50"
            value={hydrogenCap}
            style={{ "--fill": fill }}
            onChange={(e) => setHydrogenCap(Number(e.target.value))}
          />
          <span className="wi-slider-value">{hydrogenCap} MW</span>
        </div>
      </div>

      {/* Chart */}
      <div className="wi-card">
        <div className="wi-chart-top">
          <h3>Results Comparison</h3>
          <div className="wi-legend">
            {SERIES.map((s) => (
              <span key={s.name}>
                <i className="wi-dot" style={{ background: s.color }}></i> {s.name}
              </span>
            ))}
          </div>
        </div>

        <div className="wi-svg-wrap">
          <svg viewBox="0 0 780 235" className="wi-svg">
            <defs>
              <linearGradient id="wiBaseFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2f6fd0" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#2f6fd0" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {[10, 20, 30, 40].map((v) => (
              <g key={v}>
                <line x1={X0 - 5} y1={Y(v)} x2={X1 + 5} y2={Y(v)} stroke="#e8eef5" strokeWidth="1" />
                <text x="42" y={Y(v) + 4} textAnchor="end" fill="#64748b" fontSize="11">
                  {v}
                </text>
              </g>
            ))}

            <text
              x="12"
              y="110"
              fill="#14284b"
              fontSize="10"
              fontWeight="600"
              textAnchor="middle"
              transform="rotate(-90 12 110)"
            >
              GW
            </text>

            {/* soft fill under the base line */}
            {(() => {
              const pts = toPoints(SERIES[0].data);
              return (
                <path
                  d={`${linePath(pts)} L${pts[pts.length - 1][0]},185 L${pts[0][0]},185 Z`}
                  fill="url(#wiBaseFill)"
                />
              );
            })()}

            {SERIES.map((s) => {
              const pts = toPoints(s.data);
              return (
                <g key={s.name}>
                  <path d={linePath(pts)} fill="none" stroke={s.color} strokeWidth="1.8" />
                  {pts.map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="2.2" fill={s.color} />
                  ))}
                </g>
              );
            })}

            {["12AM", "6AM", "12PM", "6PM", "12AM"].map((t, i) => (
              <text
                key={i}
                x={X0 + (i * (X1 - X0)) / 4}
                y="212"
                textAnchor="middle"
                fill="#475569"
                fontSize="11"
              >
                {t}
              </text>
            ))}
          </svg>
        </div>
      </div>

      {/* Key benefits + run button */}
      <div className="wi-benefits">
        <div className="wi-benefits-top">
          <h3>Key Benefits</h3>
          <button type="button" className="wi-run-btn">
            <BoltIcon /> Run Simulation
          </button>
        </div>

        <div className="benefit-list">
          <div className="benefit-item">
            <strong className="benefit-val">↓ {peakDrop}%</strong>
            <span className="benefit-label">Peak Load</span>
          </div>
          <div className="benefit-item">
            <strong className="benefit-val">↑ {renewBoost}%</strong>
            <span className="benefit-label">Renewable Share</span>
          </div>
          <div className="benefit-item">
            <strong className="benefit-val">↓ {co2Drop}%</strong>
            <span className="benefit-label">Emissions</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIfScenarios;

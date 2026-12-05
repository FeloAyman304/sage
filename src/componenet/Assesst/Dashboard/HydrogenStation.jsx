import React from "react";
import "./HydrogenStation.css";

// ---- chart helpers ----
const TREND = [50, 70, 87, 85, 74]; // storage % at 12AM, 6AM, 12PM, 6PM, 12AM
const LABELS = ["12AM", "6AM", "12PM", "6PM", "12AM"];
const X0 = 55;
const X1 = 725;
const X = (i) => X0 + (i * (X1 - X0)) / (TREND.length - 1);
const Y = (v) => 180 - v * 1.5; // 0% -> 180, 100% -> 30

const smooth = (pts) =>
  pts
    .slice(1)
    .map((p, i) => {
      const [x0, y0] = pts[i];
      const mx = (x0 + p[0]) / 2;
      return `C${mx},${y0} ${mx},${p[1]} ${p[0]},${p[1]}`;
    })
    .join(" ");

const points = TREND.map((v, i) => [X(i), Y(v)]);
const linePath = `M${points[0][0]},${points[0][1]} ${smooth(points)}`;
const areaPath = `${linePath} L${X1},180 L${X0},180 Z`;

const STATUS = [
  { name: "Electrolyzer", val: "On • 120 MW", on: true, icon: "🔋", bg: "ic-green" },
  { name: "Fuel Cell", val: "On • 100 MW", on: true, icon: "⚙️", bg: "ic-blue" },
  { name: "Temperature", val: "34.5°C", on: false, icon: "🌡️", bg: "ic-blue" },
  { name: "Pressure", val: "22.1 bar", on: false, icon: "🧭", bg: "ic-blue" },
];

const HydrogenStation = () => {
  return (
    <div className="h2-page">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Hydrogen Station</h1>
          <p className="page-subtitle">Storage & operations status</p>
        </div>
        <span className="h2-online-pill">
          <i className="h2-dot"></i> Online
        </span>
      </div>

      {/* Gauge + status list */}
      <div className="h2-card h2-top-card">
        <div className="h2-gauge-wrap">
          <div className="h2-ring">
            <div className="h2-ring-inner">
              <strong>78%</strong>
              <span>Storage Level</span>
            </div>
          </div>
        </div>

        <div className="h2-status-list">
          {STATUS.map((s) => (
            <div className="h2-status-item" key={s.name}>
              <span className={`h2-status-icon ${s.bg}`}>{s.icon}</span>
              <div className="h2-status-text">
                <span className="h2-status-name">{s.name}</span>
                <span className={`h2-status-val ${s.on ? "on" : ""}`}>{s.val}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Storage trend */}
      <div className="h2-card">
        <h3 className="h2-chart-title">Storage Trend</h3>
        <div className="h2-svg-wrap">
          <svg viewBox="0 0 760 230" className="h2-svg">
            <defs>
              <linearGradient id="h2TrendGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {[0, 25, 50, 75, 100].map((v) => (
              <g key={v}>
                <line x1={X0 - 5} y1={Y(v)} x2="735" y2={Y(v)} stroke="#e8eef5" strokeWidth="1" />
                <text x="42" y={Y(v) + 4} textAnchor="end" fill="#64748b" fontSize="12">
                  {v}%
                </text>
              </g>
            ))}

            <path d={areaPath} fill="url(#h2TrendGrad)" />
            <path d={linePath} fill="none" stroke="#2f80ed" strokeWidth="2" />

            {points.map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="3" fill="#2f80ed" />
            ))}

            {LABELS.map((t, i) => (
              <text
                key={i}
                x={X(i)}
                y="206"
                textAnchor="middle"
                fill="#64748b"
                fontSize="12"
              >
                {t}
              </text>
            ))}
          </svg>
        </div>
      </div>

      <div className="h2-ok-banner">
        <span className="h2-ok-check">✓</span> All systems normal
      </div>
    </div>
  );
};

export default HydrogenStation;

import React, { useState } from "react";
import "./SupplyEnergyGap.css";

// ---- chart helpers ----
const DEMAND = [30, 28, 25, 25, 28, 29, 29, 30, 30, 32, 32, 30, 25];
const SUPPLY = [20, 18, 15, 15, 19, 24, 25, 25, 26, 28, 30, 29, 20];
const X0 = 55;
const X1 = 765;
const X = (i, n) => X0 + (i * (X1 - X0)) / (n - 1);
const Y = (v) => 200 - v * 3.2; // 0 GW -> y=200, 50 GW -> y=40

const toPoints = (arr) => arr.map((v, i) => [X(i, arr.length), Y(v)]);

const smooth = (pts) =>
  pts
    .slice(1)
    .map((p, i) => {
      const [x0, y0] = pts[i];
      const mx = (x0 + p[0]) / 2;
      return `C${mx},${y0} ${mx},${p[1]} ${p[0]},${p[1]}`;
    })
    .join(" ");

const linePath = (pts) => `M${pts[0][0]},${pts[0][1]} ${smooth(pts)}`;
const areaPath = (pts) =>
  `${linePath(pts)} L${pts[pts.length - 1][0]},200 L${pts[0][0]},200 Z`;

const demandPts = toPoints(DEMAND);
const supplyPts = toPoints(SUPPLY);

const SupplyEnergyGap = () => {
  const [timeframe, setTimeframe] = useState("Today");

  return (
    <div className="seg-page">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Supply & Energy Gap</h1>
          <p className="page-subtitle">Balance renewable and conventional sources</p>
        </div>

        <select
          className="seg-select"
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
        >
          <option value="Today">Today</option>
          <option value="This Week">This Week</option>
          <option value="This Month">This Month</option>
        </select>
      </div>

      <div className="kpi-4-grid">
        <div className="kpi-box">
          <div className="kpi-box-left">
            <span className="kpi-box-title">Solar</span>
            <strong className="kpi-box-num">8.4 GW</strong>
            <span className="kpi-box-sub text-green">↑ +8%</span>
          </div>
          <div className="kpi-circle-icon bg-soft-amber">☀️</div>
        </div>

        <div className="kpi-box">
          <div className="kpi-box-left">
            <span className="kpi-box-title">Wind</span>
            <strong className="kpi-box-num">3.2 GW</strong>
            <span className="kpi-box-sub text-green">↑ +8%</span>
          </div>
          <div className="kpi-circle-icon bg-soft-cyan">💨</div>
        </div>

        <div className="kpi-box">
          <div className="kpi-box-left">
            <span className="kpi-box-title">Conventional</span>
            <strong className="kpi-box-num">22.1 GW</strong>
            <span className="kpi-box-sub text-red">↓ -1%</span>
          </div>
          <div className="kpi-circle-icon bg-soft-gray">🏭</div>
        </div>

        <div className="kpi-box">
          <div className="kpi-box-left">
            <span className="kpi-box-title">Energy Gap</span>
            <strong className="kpi-box-num">-0.3 GW</strong>
            <span className="kpi-box-sub text-green">Surplus</span>
          </div>
          <div className="kpi-circle-icon bg-soft-green">⚖️</div>
        </div>
      </div>

      <div className="seg-chart-card">
        <div className="seg-chart-top">
          <h3>Supply vs Demand</h3>
          <div className="seg-legend">
            <span><i className="seg-dot-green"></i> Supply</span>
            <span><i className="seg-dot-blue"></i> Demand</span>
          </div>
        </div>

        <div className="seg-svg-wrap">
          <svg viewBox="0 0 800 250" className="seg-svg">
            <defs>
              <linearGradient id="segSupplyFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#86d19a" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#f3dc8a" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="segDemandFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {[0, 10, 20, 30, 40, 50].map((v) => (
              <g key={v}>
                <line x1={X0} y1={Y(v)} x2={X1} y2={Y(v)} stroke="#e8eef5" strokeWidth="1" />
                <text x="44" y={Y(v) + 4} textAnchor="end" fill="#64748b" fontSize="12">
                  {v}
                </text>
              </g>
            ))}

            <text
              x="14"
              y="120"
              fill="#0f2447"
              fontSize="11"
              fontWeight="600"
              textAnchor="middle"
              transform="rotate(-90 14 120)"
            >
              GW
            </text>

            <path d={areaPath(demandPts)} fill="url(#segDemandFill)" />
            <path d={areaPath(supplyPts)} fill="url(#segSupplyFill)" />

            <path d={linePath(supplyPts)} fill="none" stroke="#22b573" strokeWidth="2" />
            <path d={linePath(demandPts)} fill="none" stroke="#2563eb" strokeWidth="2.5" />

            {demandPts.map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="2.5" fill="#2563eb" />
            ))}

            {["12AM", "4AM", "8AM", "12PM", "4PM", "8PM", "12AM"].map((lbl, i) => (
              <text
                key={i}
                x={X0 + i * ((X1 - X0) / 6)}
                y="226"
                textAnchor="middle"
                fill="#64748b"
                fontSize="12"
              >
                {lbl}
              </text>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
};

export default SupplyEnergyGap;

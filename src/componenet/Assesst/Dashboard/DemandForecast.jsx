import React, { useState } from "react";
import "./DemandForecast.css";

// ---- chart helpers ----
const VALUES = [36, 33.5, 31.8, 32.5, 35, 33.3, 36, 39.8, 41.3, 43, 43.2, 40, 37.5];
const X0 = 50;
const X1 = 680;
const X = (i) => X0 + (i * (X1 - X0)) / (VALUES.length - 1);
const Y = (v) => 190 - v * 3.2; // 0 GW -> y=190, 50 GW -> y=30

// smooth cubic segments between points (no leading "M")
const smooth = (pts) =>
  pts
    .slice(1)
    .map((p, i) => {
      const [x0, y0] = pts[i];
      const mx = (x0 + p[0]) / 2;
      return `C${mx},${y0} ${mx},${p[1]} ${p[0]},${p[1]}`;
    })
    .join(" ");

const line = VALUES.map((v, i) => [X(i), Y(v)]);
const upper = VALUES.map((v, i) => [X(i), Y(v + 1 + i * 0.45)]);
const lower = VALUES.map((v, i) => [X(i), Y(v - 1 - i * 0.45)]).reverse();

const linePath = `M${line[0][0]},${line[0][1]} ${smooth(line)}`;
const bandPath =
  `M${upper[0][0]},${upper[0][1]} ${smooth(upper)} ` +
  `L${lower[0][0]},${lower[0][1]} ${smooth(lower)} Z`;
const areaPath = `${linePath} L${X(VALUES.length - 1)},190 L${X0},190 Z`;

const DemandForecast = () => {
  const [range, setRange] = useState("Next 7 Days");

  return (
    <div>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Demand Forecast</h1>
          <p className="page-subtitle">AI-powered predictions for the next 7 days</p>
        </div>

        <select
          className="df-range-select"
          value={range}
          onChange={(e) => setRange(e.target.value)}
        >
          <option value="Next 7 Days">Next 7 Days</option>
          <option value="Next 14 Days">Next 14 Days</option>
          <option value="Next 30 Days">Next 30 Days</option>
        </select>
      </div>

      <div className="df-top-grid">
        {/* ===== Left column: chart + factors ===== */}
        <div className="df-left-col">
          <div className="white-card">
            <div className="df-chart-header">
              <h3>Demand Forecast</h3>
              <div className="df-legend">
                <span><i className="solid-line-tag"></i> Actual</span>
                <span><i className="dashed-line-tag"></i> Predicted</span>
              </div>
            </div>

            <div className="df-svg-wrap">
              <svg viewBox="0 0 700 230" className="df-svg">
                <defs>
                  <linearGradient id="dfArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2f80ed" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#2f80ed" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {[0, 10, 20, 30, 40, 50].map((v) => (
                  <g key={v}>
                    <line x1={X0} y1={Y(v)} x2={X1} y2={Y(v)} stroke="#e8eef5" strokeWidth="1" />
                    <text x="36" y={Y(v) + 4} textAnchor="end" fill="#64748b" fontSize="12">
                      {v}
                    </text>
                  </g>
                ))}

                <text
                  x="14"
                  y="110"
                  fill="#0f2447"
                  fontSize="11"
                  fontWeight="600"
                  transform="rotate(-90 14 110)"
                  textAnchor="middle"
                >
                  GW
                </text>

                <path d={areaPath} fill="url(#dfArea)" />
                <path d={bandPath} fill="#2f80ed" fillOpacity="0.14" />
                <path d={linePath} fill="none" stroke="#2f80ed" strokeWidth="2.5" />

                {line.map(([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r="2.5" fill="#2f80ed" />
                ))}

                {["12AM", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
                  <text
                    key={d}
                    x={X0 + i * 105}
                    y="215"
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="12"
                  >
                    {d}
                  </text>
                ))}
              </svg>
            </div>
          </div>

          <div className="white-card df-factors-card">
            <h3>Forecast Factors</h3>
            <div className="df-factors-grid">
              <div className="factor-pill-box">
                <span className="factor-icon f-amber">🌡️</span>
                <div>
                  <span className="factor-name">Temperature</span>
                  <strong className="factor-val">35°C ↑</strong>
                </div>
              </div>

              <div className="factor-pill-box">
                <span className="factor-icon f-teal">💧</span>
                <div>
                  <span className="factor-name">Humidity</span>
                  <strong className="factor-val">62%</strong>
                </div>
              </div>

              <div className="factor-pill-box">
                <span className="factor-icon f-blue">💨</span>
                <div>
                  <span className="factor-name">Wind Speed</span>
                  <strong className="factor-val">14 km/h</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Right column: insights + recommendation ===== */}
        <div className="df-right-col">
          <div className="white-card df-insights-card">
            <h3>Key Insights</h3>

            <div className="insight-row">
              <span className="insight-icon">📊</span>
              <div className="insight-text">
                <span>Peak Demand</span>
                <strong className="insight-big-val">41.2 GW</strong>
                <span className="insight-time">(Wed, 18:00)</span>
              </div>
            </div>

            <div className="insight-row">
              <span className="insight-icon">📈</span>
              <div className="insight-text">
                <span>+6.3% vs last week</span>
              </div>
            </div>

            <div className="insight-row">
              <span className="insight-icon">⚠️</span>
              <div className="insight-text">
                <p>High demand expected on Wednesday</p>
              </div>
            </div>
          </div>

          <div className="insight-rec-box">
            <span className="rec-icon">💡</span>
            <div>
              <strong>Recommendation</strong>
              <p>Prepare additional generation for Wed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemandForecast;

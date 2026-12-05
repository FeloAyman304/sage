import React from "react";
import "./GridImpact.css";

// Image file location: src/componenet/Assesst/image/wind-turbines-bg.png
// (files inside /src must be imported, they can't be a plain string path).
// To change the image: replace the file, or change the import path below.
import summaryBg from "../image/wind-turbines-bg.png";

const SUMMARY_IMAGE = summaryBg;
// Online link instead? Remove the import above and use:
// const SUMMARY_IMAGE = "https://example.com/my-image.jpg";

const WITHOUT_SAGE = 41.2;
const WITH_SAGE = 37.6;
const BAR_SCALE = 2.9; // px per GW

const METRICS = [
  { name: "Renewable Share", value: "64.5%", arrow: "↑", icon: "🔋" },
  { name: "CO₂ Emissions", value: "12%", arrow: "↓", icon: "☁️" },
  { name: "Grid Stability", value: "99.8%", arrow: "↑", icon: "🗼" },
  { name: "Operational Cost", value: "9%", arrow: "↓", icon: "💲" },
];

const GridImpact = () => {
  const drop = (((WITHOUT_SAGE - WITH_SAGE) / WITHOUT_SAGE) * 100).toFixed(1);

  return (
    <div className="gi-page">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Grid Impact</h1>
          <p className="page-subtitle">Assess the impact of smart management</p>
        </div>
      </div>

      {/* Peak load comparison */}
      <div className="gi-card">
        <h3 className="gi-card-title">Peak Load Comparison</h3>

        <div className="gi-legend">
          <span><i className="gi-swatch sw-gray"></i> Without SAGE</span>
          <span><i className="gi-swatch sw-blue"></i> With SAGE</span>
        </div>

        <div className="gi-chart-row">
          <div className="gi-chart">
            <div className="gi-bar-item">
              <strong className="gi-bar-top">{WITHOUT_SAGE} GW</strong>
              <div
                className="gi-bar-col bar-gray"
                style={{ height: `${WITHOUT_SAGE * BAR_SCALE}px` }}
              ></div>
            </div>

            <div className="gi-bar-item">
              <strong className="gi-bar-top text-blue">{WITH_SAGE} GW</strong>
              <div
                className="gi-bar-col bar-blue"
                style={{ height: `${WITH_SAGE * BAR_SCALE}px` }}
              ></div>
            </div>
          </div>

          <div className="gi-drop-badge">↓ {drop}%</div>
        </div>
      </div>

      {/* Key metrics + summary */}
      <div className="gi-bottom-grid">
        <div className="gi-card">
          <h3 className="gi-card-title sm">Key Metrics</h3>
          <div className="gi-metrics-list">
            {METRICS.map((m) => (
              <div className="gi-metric-row" key={m.name}>
                <span className="gi-metric-icon">{m.icon}</span>
                <span className="gi-metric-name">{m.name}</span>
                <strong className="gi-metric-val">{m.value}</strong>
                <span className="gi-metric-arrow">{m.arrow}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="gi-summary-card"
          style={{ backgroundImage: `url(${SUMMARY_IMAGE})` }}
        >
          <span className="gi-leaf">🌿</span>
          <p>
            SAGE helps reduce peak load by {drop}% and cuts emissions by 12%.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GridImpact;

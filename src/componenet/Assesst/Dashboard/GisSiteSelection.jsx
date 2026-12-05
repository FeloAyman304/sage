import React, { useState } from "react";
import "./GisSiteSelection.css";

// Optional: put a URL/path of the Egypt suitability heatmap here
// (e.g. a file inside /public like "/images/egypt-suitability.png").
// While it is empty, a CSS gradient placeholder is used.
const MAP_IMAGE = "";

const TOP_LOCATIONS = [
  { rank: 1, name: "Aswan", score: "96.5%", x: 62, y: 80 },
  { rank: 2, name: "Gulf of Suez", score: "94.2%", x: 70, y: 38 },
  { rank: 3, name: "Western Desert", score: "92.7%", x: 26, y: 62 },
  { rank: 4, name: "Red Sea", score: "90.1%", x: 78, y: 58 },
  { rank: 5, name: "Cairo Region", score: "87.3%", x: 58, y: 30 },
];

const GisSiteSelection = ({ onNavigateTab }) => {
  const [selectedRank, setSelectedRank] = useState(1);

  return (
    <div className="gis-page">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">GIS Site Selection</h1>
          <p className="page-subtitle">Find the best locations for hydrogen stations</p>
        </div>
      </div>

      {/* Map */}
      <div
        className={`gis-map-container ${MAP_IMAGE ? "has-image" : ""}`}
        style={MAP_IMAGE ? { backgroundImage: `url(${MAP_IMAGE})` } : undefined}
      >
        <div className="gis-zoom-box">
          <button type="button" aria-label="Zoom in">+</button>
          <button type="button" aria-label="Zoom out">−</button>
        </div>

        {TOP_LOCATIONS.map((loc) => (
          <button
            key={loc.rank}
            type="button"
            className={`gis-marker ${selectedRank === loc.rank ? "active" : ""}`}
            style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
            title={`${loc.name} (${loc.score})`}
            onClick={() => setSelectedRank(loc.rank)}
          />
        ))}

        <div className="gis-suit-card">
          <strong>Suitability</strong>
          <div className="suit-item"><i className="s-dot s-high"></i> High</div>
          <div className="suit-item"><i className="s-dot s-med"></i> Medium</div>
          <div className="suit-item"><i className="s-dot s-low"></i> Low</div>
        </div>
      </div>

      {/* Top locations */}
      <div className="gis-list-card">
        <h3>Top Locations</h3>

        <ul className="gis-rank-list">
          {TOP_LOCATIONS.map((loc) => (
            <li
              key={loc.rank}
              className={`gis-rank-row ${selectedRank === loc.rank ? "active" : ""}`}
              onClick={() => setSelectedRank(loc.rank)}
            >
              <div className="rank-left">
                <span className="rank-num">{loc.rank}</span>
                <span className="rank-city">{loc.name}</span>
              </div>
              <div className="rank-right">
                <strong>{loc.score}</strong>
                <span>›</span>
              </div>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="gis-details-btn"
          onClick={() => onNavigateTab && onNavigateTab("hydrogen")}
        >
          View Details <span className="arrow">→</span>
        </button>
      </div>
    </div>
  );
};

export default GisSiteSelection;

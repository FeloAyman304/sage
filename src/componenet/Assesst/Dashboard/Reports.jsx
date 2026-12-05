import React, { useState } from "react";
import "./Reports.css";

const TABS = [
  { label: "All Reports", category: null },
  { label: "Forecasting", category: "Forecasting" },
  { label: "Grid Analysis", category: "Analysis" },
  { label: "Solar & GIS", category: "GIS" },
  { label: "Hydrogen", category: "Hydrogen" },
];

const REPORTS = [
  { name: "Demand Forecast Report", type: "Forecasting", date: "Nov 16, 2026 - 14:20" },
  { name: "Grid Impact Analysis", type: "Analysis", date: "Nov 15, 2026 - 18:45" },
  { name: "Solar Site Suitability Report", type: "GIS", date: "Nov 14, 2026 - 16:30" },
];

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v11" />
    <path d="m7 11 5 5 5-5" />
    <path d="M5 20h14" />
  </svg>
);

const ExportIllustration = () => (
  <svg viewBox="0 0 130 130" aria-hidden="true">
    <rect x="22" y="14" width="78" height="100" rx="10" fill="#c9dcfa" />
    <rect x="34" y="8" width="70" height="100" rx="10" fill="#a9c6f7" />
    <rect x="46" y="30" width="46" height="6" rx="3" fill="#3f7fe0" />
    <rect x="46" y="46" width="46" height="6" rx="3" fill="#3f7fe0" />
    <rect x="46" y="62" width="46" height="6" rx="3" fill="#3f7fe0" />
    <rect x="46" y="78" width="30" height="6" rx="3" fill="#3f7fe0" />
    <circle cx="92" cy="94" r="9" fill="#3f7fe0" />
    <path d="M88 94l3 3 5-6" stroke="#fff" strokeWidth="2" fill="none"
          strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Reports = () => {
  const [activeTab, setActiveTab] = useState("All Reports");

  const current = TABS.find((t) => t.label === activeTab);
  const rows = current.category
    ? REPORTS.filter((r) => r.type === current.category)
    : REPORTS;

  const handleDownload = (report) => {
    // TODO: connect to your API / file URL, e.g. window.open(report.fileUrl)
    console.log("Download", report.name);
  };

  const handleExport = () => {
    // TODO: open export dialog (PDF / Excel / share)
    console.log("Export report");
  };

  return (
    <div className="rp-page">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="page-subtitle">Download detailed reports and analytics</p>
        </div>
      </div>

      <div className="rp-tabs">
        {TABS.map((t) => (
          <button
            key={t.label}
            type="button"
            className={`rp-tab ${activeTab === t.label ? "active" : ""}`}
            onClick={() => setActiveTab(t.label)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rp-card">
        <div className="rp-table-wrap">
          <table className="rp-table">
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Type</th>
                <th>Generated On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td className="rp-empty" colSpan={4}>
                    No reports in this category yet.
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.name}>
                    <td>{r.name}</td>
                    <td>{r.type}</td>
                    <td>{r.date}</td>
                    <td>
                      <button
                        type="button"
                        className="rp-download"
                        onClick={() => handleDownload(r)}
                      >
                        <DownloadIcon /> Download
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rp-export">
        <div className="rp-export-illu">
          <ExportIllustration />
        </div>

        <div className="rp-export-text">
          <h3>Export & Share</h3>
          <p>Export reports in PDF, Excel or share with your team.</p>
        </div>

        <button type="button" className="rp-export-btn" onClick={handleExport}>
          Export Report
        </button>
      </div>
    </div>
  );
};

export default Reports;

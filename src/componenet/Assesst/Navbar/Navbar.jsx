import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

const BASE_URL = "https://sage.runasp.net";

const parseJwt = (token) => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(window.atob(base64));
  } catch (e) {
    return null;
  }
};

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const token =
    localStorage.getItem("sage_token") || sessionStorage.getItem("sage_token");
  const savedUser = JSON.parse(
    localStorage.getItem("sage_user") ||
      sessionStorage.getItem("sage_user") ||
      "{}"
  );

  // التحقق هل المستخدم الحالي Admin لإظهار رابط لوحة الأدمن له
  const decoded = token ? parseJwt(token) : {};
  const roleClaim =
    savedUser.role ||
    savedUser.roles ||
    decoded?.role ||
    decoded?.["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] ||
    "";

  const isAdmin =
    (Array.isArray(roleClaim) &&
      roleClaim.some((r) => r.toLowerCase().includes("admin"))) ||
    (typeof roleClaim === "string" &&
      roleClaim.toLowerCase().includes("admin")) ||
    (savedUser.email && savedUser.email.toLowerCase().includes("admin"));

  const handleLogout = async () => {
    try {
      await fetch(`${BASE_URL}/api/Identity/Account/Logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
    } catch (_) {
    } finally {
      localStorage.removeItem("sage_token");
      localStorage.removeItem("sage_user");
      sessionStorage.removeItem("sage_token");
      sessionStorage.removeItem("sage_user");
      navigate("/login");
    }
  };

  return (
    <header className="sage-navbar">
      <div
        className="sage-brand"
        onClick={() => navigate(isAdmin ? "/admin" : "/dashboard")}
      >
        <span className="sage-logo-dot"></span>
        <h1>SAGE</h1>
      </div>

      <nav className="sage-nav-links">
        {isAdmin ? (
          <button
            type="button"
            className={`nav-link-btn ${
              location.pathname === "/admin" ? "active" : ""
            }`}
            onClick={() => navigate("/admin")}
          >
            Users Management
          </button>
        ) : (
          <button
            type="button"
            className={`nav-link-btn ${
              location.pathname === "/dashboard" ? "active" : ""
            }`}
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>
        )}

        {/* زر البروفايل يظهر للأدمن ولليوزر معاً */}
        <button
          type="button"
          className={`nav-link-btn profile-nav-btn ${
            location.pathname === "/profile" ? "active" : ""
          }`}
          onClick={() => navigate("/profile")}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            width="16"
            height="16"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span>Profile</span>
        </button>

        <button type="button" onClick={handleLogout} className="nav-logout-btn">
          Logout
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  getToken,
  getUserRole,
  getStoredUser,
  clearAuthStorage,
} from "../../../utils/auth";
import "./Navbar.css";

const BASE_URL = "https://sage.runasp.net";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const token = getToken();
  const savedUser = getStoredUser() || {};

  // استخراج الـ role من التوكن أو بيانات المستخدم المخزنة بدون فحص الإيميل
  const roleFromToken = getUserRole();
  const roleClaim = roleFromToken || savedUser.role || savedUser.roles || "";

  const isAdmin = Array.isArray(roleClaim)
    ? roleClaim.some((r) => String(r).toLowerCase().includes("admin"))
    : String(roleClaim).toLowerCase().includes("admin");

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
      clearAuthStorage();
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
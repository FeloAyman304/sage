import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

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

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${BASE_URL}/api/Identity/Account/Login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || data.title || "البريد الإلكتروني أو كلمة المرور غير صحيحة"
        );
      }

      const token = data.token || data.accessToken || data.data?.token || "";
      const storage = rememberMe ? localStorage : sessionStorage;

      if (token) {
        storage.setItem("sage_token", token);
      }
      storage.setItem("sage_user", JSON.stringify(data));

      const decoded = token ? parseJwt(token) : {};
      const roleClaim =
        data.role ||
        data.roles ||
        decoded?.role ||
        decoded?.["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] ||
        "";

      const isAdmin =
        (Array.isArray(roleClaim) &&
          roleClaim.some((r) => r.toLowerCase().includes("admin"))) ||
        (typeof roleClaim === "string" &&
          roleClaim.toLowerCase().includes("admin")) ||
        email.toLowerCase().includes("admin");

      if (isAdmin) {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.message || "حدث خطأ أثناء الاتصال بالسيرفر");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-overlay">
        <div className="login-brand-section">
          <div className="brand-header">
            <svg
              className="brand-logo"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="32"
                cy="32"
                r="24"
                stroke="#4ade80"
                strokeWidth="6"
                strokeDasharray="110 40"
                strokeLinecap="round"
              />
              <circle
                cx="32"
                cy="32"
                r="24"
                stroke="#38bdf8"
                strokeWidth="6"
                strokeDasharray="35 115"
                strokeDashoffset="-112"
                strokeLinecap="round"
              />
              <path
                d="M36 12L19 35H31L27 52L45 29H33L36 12Z"
                fill="#4ade80"
              />
            </svg>
            <div className="brand-title-group">
              <h1 className="brand-name">SAGE</h1>
              <p className="brand-tagline">Smarter Grid, A Greener Egypt.</p>
            </div>
          </div>

          <h2 className="brand-subtitle">
            AI-Powered Smart Grid Management
            <br />
            for a Sustainable Future
          </h2>
        </div>

        <div className="login-card">
          <h2 className="card-title">Welcome Back</h2>
          <p className="card-subtitle">Sign in to your SAGE account</p>

          {error && <div className="error-banner">{error}</div>}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <svg
                  className="input-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <svg
                  className="input-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="password-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-password-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
            </div>

            <button type="submit" className="signin-btn" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
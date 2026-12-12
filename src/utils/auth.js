// src/utils/auth.js

export function parseJwt(token) {
  if (!token || typeof token !== "string") return null;
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    const payload = JSON.parse(jsonPayload);

    // التأكد من عدم انتهاء صلاحية التوكن (exp بالثواني)
    if (payload.exp && Date.now() >= payload.exp * 1000) {
      clearAuthStorage();
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export function getToken() {
  return (
    localStorage.getItem("sage_token") ||
    sessionStorage.getItem("sage_token") ||
    null
  );
}

export function getUserRole() {
  const token = getToken();
  const payload = parseJwt(token);
  if (!payload) return null;

  // يدعم ASP.NET Identity claim URI أو الاسم المختصر role
  const rawRole =
    payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] ||
    payload.role ||
    payload.roles ||
    null;

  if (Array.isArray(rawRole)) return rawRole[0] || null;
  return rawRole;
}

export function getStoredUser() {
  const raw =
    localStorage.getItem("sage_user") || sessionStorage.getItem("sage_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    clearAuthStorage();
    return null;
  }
}

export function isAuthenticated() {
  const token = getToken();
  return Boolean(parseJwt(token));
}

export function clearAuthStorage() {
  localStorage.removeItem("sage_token");
  localStorage.removeItem("sage_user");
  sessionStorage.removeItem("sage_token");
  sessionStorage.removeItem("sage_user");
}
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import {
  getToken,
  getStoredUser,
  parseJwt,
  clearAuthStorage,
} from "../../../utils/auth";
import "./AdminUsers.css";

const BASE_URL = "https://sage.runasp.net";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  address: "",
};

const checkPasswordRules = (password) => ({
  minLength: password.length >= 8,
  hasUpper: /[A-Z]/.test(password),
  hasLower: /[a-z]/.test(password),
  hasDigit: /[0-9]/.test(password),
  hasSpecial: /[^A-Za-z0-9]/.test(password),
});

const isPasswordValid = (password) => {
  const r = checkPasswordRules(password);
  return r.minLength && r.hasUpper && r.hasLower && r.hasDigit && r.hasSpecial;
};

const AdminUsers = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingUserId, setEditingUserId] = useState(null);

  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // إخفاء الـ Toast Alarm تلقائياً بعد 4 ثوانٍ
  useEffect(() => {
    if (!message.text) return;
    const timer = setTimeout(() => {
      setMessage({ type: "", text: "" });
    }, 4000);
    return () => clearTimeout(timer);
  }, [message]);

  const currentUser = getStoredUser() || {};
  const tokenPayload = parseJwt(getToken()) || {};
  const currentEmail =
    currentUser.email ||
    tokenPayload.email ||
    tokenPayload[
      "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
    ] ||
    "";

  const isAdminAccount = (user) => {
    const roleField = user.role || user.roles || user.userRole || "";
    const hasAdminRole =
      (Array.isArray(roleField) &&
        roleField.some((r) => String(r).toLowerCase().includes("admin"))) ||
      (typeof roleField === "string" &&
        roleField.toLowerCase().includes("admin"));

    const isCurrentLoggedInAdmin =
      currentEmail &&
      user.email &&
      currentEmail.toLowerCase() === user.email.toLowerCase();

    return hasAdminRole || isCurrentLoggedInAdmin;
  };

  const getAuthHeaders = useCallback(() => {
    const token = getToken();
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }, []);

  const fetchUsers = useCallback(async () => {
    setLoadingUsers(true);
    try {
      const response = await fetch(`${BASE_URL}/api/Admin/Users/GetUsers`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      if (response.status === 401 || response.status === 403) {
        clearAuthStorage();
        navigate("/login");
        return;
      }

      const data = await response.json();
      const usersList = Array.isArray(data)
        ? data
        : data.data || data.items || data.users || [];
      setUsers(usersList);
    } catch (err) {
      setMessage({ type: "error", text: "Failed to load users list." });
    } finally {
      setLoadingUsers(false);
    }
  }, [getAuthHeaders, navigate]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const validateForm = useCallback(
    (values, editId = editingUserId) => {
      const errors = {};

      // 1. firstName
      const firstName = values.firstName.trim();
      if (!firstName) {
        errors.firstName = "First name is required.";
      } else if (firstName.length < 2 || firstName.length > 50) {
        errors.firstName = "First name must be between 2 and 50 characters.";
      }

      // 2. lastName
      const lastName = values.lastName.trim();
      if (!lastName) {
        errors.lastName = "Last name is required.";
      } else if (lastName.length < 2 || lastName.length > 50) {
        errors.lastName = "Last name must be between 2 and 50 characters.";
      }

      // 3. Email
      const email = values.email.trim();
      if (!email) {
        errors.email = "Email is required.";
      } else if (!EMAIL_REGEX.test(email)) {
        errors.email = "Invalid email format.";
      } else if (
        users.some(
          (u) =>
            u.id !== editId &&
            u.email &&
            u.email.toLowerCase() === email.toLowerCase()
        )
      ) {
        errors.email = "Email already exists.";
      }

      // 4. Password (8 أحرف + كبير + صغير + رقم + رمز خاص)
      const password = values.password;
      if (!editId && !password) {
        errors.password = "Password is required.";
      } else if (password && !isPasswordValid(password)) {
        errors.password = "Password does not meet all security requirements below.";
      }

      // 5. Address
      if (values.address && values.address.trim().length > 200) {
        errors.address = "Address cannot exceed 200 characters.";
      }

      return errors;
    },
    [users, editingUserId]
  );

  // التحقق الفوري أثناء الكتابة
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    setTouched((prev) => ({ ...prev, [name]: true }));
    setFieldErrors(validateForm(updated, editingUserId));
  };

  const getInputStatusClass = (fieldName, isOptional = false) => {
    if (!touched[fieldName]) return "";
    if (fieldErrors[fieldName]) return "input-error";
    if (isOptional && !formData[fieldName].trim()) return "";
    return "input-valid";
  };

  const handleStartEdit = (user) => {
    setMessage({ type: "", text: "" });
    setEditingUserId(user.id);
    setFormData({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email || "",
      password: "",
      address: user.address || "",
    });
    setFieldErrors({});
    setTouched({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingUserId(null);
    setFormData(EMPTY_FORM);
    setFieldErrors({});
    setTouched({});
    setMessage({ type: "", text: "" });
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      password: true,
      address: true,
    });

    const errors = validateForm(formData, editingUserId);
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setMessage({
        type: "error",
        text: "Please fix the highlighted validation errors before submitting.",
      });
      return;
    }

    setSubmitting(true);

    try {
      const isEditing = Boolean(editingUserId);
      const url = isEditing
        ? `${BASE_URL}/api/Admin/Users/EditUser/${editingUserId}`
        : `${BASE_URL}/api/Admin/Users/AddUser`;

      const payload = isEditing
        ? {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            Email: formData.email.trim(),
            Address: formData.address.trim() || null,
            NewPassword: formData.password ? formData.password : null,
          }
        : {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            Email: formData.email.trim(),
            Password: formData.password,
            Address: formData.address.trim() || null,
          };

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (result.errors && typeof result.errors === "object") {
          const apiFieldErrors = {};
          Object.entries(result.errors).forEach(([key, msgs]) => {
            const lower = key.toLowerCase();
            const targetKey =
              lower === "newpassword"
                ? "password"
                : lower === "email"
                ? "email"
                : lower === "address"
                ? "address"
                : key.charAt(0).toLowerCase() + key.slice(1);
            apiFieldErrors[targetKey] = Array.isArray(msgs)
              ? msgs.join(" | ")
              : String(msgs);
          });
          setFieldErrors((prev) => ({ ...prev, ...apiFieldErrors }));
        }

        const validationErrors = result.errors
          ? Object.values(result.errors).flat().join(" | ")
          : null;
        throw new Error(
          validationErrors ||
            result.message ||
            result.title ||
            (typeof result === "string" ? result : null) ||
            (isEditing ? "Failed to update user." : "Failed to add user.")
        );
      }

      setMessage({
        type: "success",
        text: isEditing
          ? "User Updated Successfully!"
          : "User Created Successfully!",
      });

      setEditingUserId(null);
      setFormData(EMPTY_FORM);
      setFieldErrors({});
      setTouched({});
      fetchUsers();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteUser = async (user) => {
    if (isAdminAccount(user)) {
      setMessage({ type: "error", text: "You cannot delete an Admin account." });
      return;
    }

    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const response = await fetch(
        `${BASE_URL}/api/Admin/Users/DeleteUser/${user.id}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete user.");
      }

      if (editingUserId === user.id) {
        handleCancelEdit();
      }

      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setMessage({ type: "success", text: "User Deleted Successfully!" });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
  };

  const passRules = checkPasswordRules(formData.password);

  return (
    <div className="admin-container">
      <Navbar />

      {/* Floating Toast Alarm */}
      {message.text && (
        <div className={`sage-alarm-toast ${message.type}`} role="alert">
          <div className="sage-alarm-icon">
            {message.type === "success" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            )}
          </div>

          <div className="sage-alarm-body">
            <strong>
              {message.type === "success" ? "System Notification" : "Alert / Warning"}
            </strong>
            <span>{message.text}</span>
          </div>

          <button
            type="button"
            className="sage-alarm-close"
            onClick={() => setMessage({ type: "", text: "" })}
            aria-label="Close notification"
          >
            ✕
          </button>

          <div className="sage-alarm-progress"></div>
        </div>
      )}

      <main className="admin-content">
        <div className="admin-grid">
          <section className="admin-card">
            <div className="form-mode-header">
              <div>
                <h2>{editingUserId ? "Edit User" : "Add New User"}</h2>
                <p className="admin-card-sub">
                  {editingUserId
                    ? "Update user account details"
                    : "Create a new user account to access SAGE Smart Grid"}
                </p>
              </div>
              {editingUserId && (
                <button
                  type="button"
                  className="cancel-edit-btn"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>

            <form onSubmit={handleSubmitForm} className="add-user-form" noValidate>
              <div className="form-row">
                <div className="field-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Ahmed"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={getInputStatusClass("firstName")}
                  />
                  {touched.firstName && fieldErrors.firstName && (
                    <span className="field-error-text">{fieldErrors.firstName}</span>
                  )}
                </div>

                <div className="field-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Ali"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={getInputStatusClass("lastName")}
                  />
                  {touched.lastName && fieldErrors.lastName && (
                    <span className="field-error-text">{fieldErrors.lastName}</span>
                  )}
                </div>
              </div>

              <div className="field-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="user@sage.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={getInputStatusClass("email")}
                />
                {touched.email && fieldErrors.email && (
                  <span className="field-error-text">{fieldErrors.email}</span>
                )}
              </div>

              <div className="field-group">
                <label>
                  {editingUserId
                    ? "New Password (Optional — min 8 characters)"
                    : "Password * (min 8 characters)"}
                </label>
                <div className="admin-pass-wrap">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className={getInputStatusClass("password", Boolean(editingUserId))}
                  />
                  <button
                    type="button"
                    className="admin-pass-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {touched.password && fieldErrors.password && (
                  <span className="field-error-text">{fieldErrors.password}</span>
                )}

                {touched.password && (!editingUserId || formData.password.length > 0) && (
                  <ul className="pass-checklist">
                    <li className={passRules.minLength ? "rule-ok" : "rule-bad"}>
                      {passRules.minLength ? "✓" : "•"} At least 8 characters ({formData.password.length}/8)
                    </li>
                    <li className={passRules.hasUpper ? "rule-ok" : "rule-bad"}>
                      {passRules.hasUpper ? "✓" : "•"} One uppercase letter (A-Z)
                    </li>
                    <li className={passRules.hasLower ? "rule-ok" : "rule-bad"}>
                      {passRules.hasLower ? "✓" : "•"} One lowercase letter (a-z)
                    </li>
                    <li className={passRules.hasDigit ? "rule-ok" : "rule-bad"}>
                      {passRules.hasDigit ? "✓" : "•"} One number (0-9)
                    </li>
                    <li className={passRules.hasSpecial ? "rule-ok" : "rule-bad"}>
                      {passRules.hasSpecial ? "✓" : "•"} One special character (@, #, $, !...)
                    </li>
                  </ul>
                )}
              </div>

              <div className="field-group">
                <label>Address (Optional — max 200 characters)</label>
                <input
                  type="text"
                  name="address"
                  placeholder="Cairo, Egypt"
                  value={formData.address}
                  onChange={handleChange}
                  className={getInputStatusClass("address", true)}
                />
                {touched.address && fieldErrors.address && (
                  <span className="field-error-text">{fieldErrors.address}</span>
                )}
              </div>

              <button type="submit" className="add-btn" disabled={submitting}>
                {submitting
                  ? editingUserId
                    ? "Saving Changes..."
                    : "Adding User..."
                  : editingUserId
                  ? "Save Changes"
                  : "+ Add User"}
              </button>
            </form>
          </section>

          <section className="admin-card">
            <div className="table-header">
              <h2>Registered Users ({users.length})</h2>
              <button onClick={fetchUsers} className="refresh-btn" type="button">
                Refresh
              </button>
            </div>

            {loadingUsers ? (
              <p className="status-text">Loading users...</p>
            ) : users.length === 0 ? (
              <p className="status-text">No users found.</p>
            ) : (
              <div className="table-wrapper">
                <table className="users-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Address</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, index) => {
                      const protectedAdmin = isAdminAccount(user);
                      return (
                        <tr
                          key={user.id || index}
                          className={editingUserId === user.id ? "editing-row" : ""}
                        >
                          <td>
                            {user.firstName || user.fullName || ""}{" "}
                            {user.lastName || ""}
                          </td>
                          <td>{user.email}</td>
                          <td>{user.address || "—"}</td>
                          <td>
                            {protectedAdmin ? (
                              <span className="admin-badge">Admin</span>
                            ) : (
                              user.id && (
                                <div className="action-btns-group">
                                  <button
                                    type="button"
                                    className="edit-btn"
                                    onClick={() => handleStartEdit(user)}
                                  >
                                    Edit
                                  </button>
                                  <button
                                    type="button"
                                    className="delete-btn"
                                    onClick={() => handleDeleteUser(user)}
                                  >
                                    Delete
                                  </button>
                                </div>
                              )
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default AdminUsers;
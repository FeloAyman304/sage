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

const AdminUsers = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    address: "",
  });

  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // جلب بيانات المستخدم الحالي بأمان عبر getStoredUser والتوكن
  const currentUser = getStoredUser() || {};
  const tokenPayload = parseJwt(getToken()) || {};
  const currentEmail =
    currentUser.email ||
    tokenPayload.email ||
    tokenPayload[
      "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
    ] ||
    "";

  // دالة للتحقق هل الحساب هو Admin أم User عادي (بدون فحص نص الإيميل)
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
      setMessage({ type: "error", text: "فشل في تحميل قائمة المستخدمين" });
    } finally {
      setLoadingUsers(false);
    }
  }, [getAuthHeaders, navigate]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    setSubmitting(true);

    try {
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        password: formData.password,
        address: formData.address.trim() || null,
      };

      const response = await fetch(`${BASE_URL}/api/Admin/Users/AddUser`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const validationErrors = result.errors
          ? Object.values(result.errors).flat().join(" | ")
          : null;
        throw new Error(
          validationErrors ||
            result.message ||
            result.title ||
            "فشل إضافة المستخدم"
        );
      }

      setMessage({ type: "success", text: "تمت إضافة المستخدم بنجاح!" });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        address: "",
      });
      fetchUsers();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteUser = async (user) => {
    if (isAdminAccount(user)) {
      setMessage({ type: "error", text: "لا يمكن حذف حساب الأدمن!" });
      return;
    }

    if (!window.confirm("هل أنت متأكد من حذف هذا المستخدم؟")) return;

    try {
      const response = await fetch(
        `${BASE_URL}/api/Admin/Users/DeleteUser/${user.id}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      if (!response.ok) {
        throw new Error("فشل حذف المستخدم");
      }

      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setMessage({ type: "success", text: "تم حذف المستخدم بنجاح" });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
  };

  return (
    <div className="admin-container">
      <Navbar />

      <main className="admin-content">
        {message.text && (
          <div className={`alert-box ${message.type}`}>{message.text}</div>
        )}

        <div className="admin-grid">
          <section className="admin-card">
            <h2>Add New User</h2>
            <p className="admin-card-sub">
              Create a new user account to access SAGE Smart Grid
            </p>

            <form onSubmit={handleAddUser} className="add-user-form">
              <div className="form-row">
                <div className="field-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    minLength={2}
                    maxLength={50}
                    placeholder="Ahmed"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="field-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    minLength={2}
                    maxLength={50}
                    placeholder="Ali"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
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
                  required
                />
              </div>

              <div className="field-group">
                <label>Password * (min 6 characters)</label>
                <input
                  type="password"
                  name="password"
                  minLength={6}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field-group">
                <label>Address (Optional)</label>
                <input
                  type="text"
                  name="address"
                  maxLength={200}
                  placeholder="Cairo, Egypt"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="add-btn" disabled={submitting}>
                {submitting ? "Adding User..." : "+ Add User"}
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
                        <tr key={user.id || index}>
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
                                <button
                                  type="button"
                                  className="delete-btn"
                                  onClick={() => handleDeleteUser(user)}
                                >
                                  Delete
                                </button>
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
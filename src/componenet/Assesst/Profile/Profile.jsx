import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import "./Profile.css";

const BASE_URL = "https://sage.runasp.net";

const Profile = () => {
  const navigate = useNavigate();

  // بيانات البروفايل حسب UpdateProfileDTO
  const [profileData, setProfileData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
  });

  // بيانات تغيير كلمة المرور حسب ChangePasswordDTO
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);

  const [loadingProfile, setLoadingProfile] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [message, setMessage] = useState({ type: "", text: "" });

  const getToken = useCallback(
    () =>
      localStorage.getItem("sage_token") || sessionStorage.getItem("sage_token"),
    []
  );

  const getAuthHeaders = useCallback(() => {
    const token = getToken();
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }, [getToken]);

  // جلب بيانات البروفايل عند فتح الصفحة
  const fetchProfile = useCallback(async () => {
    setLoadingProfile(true);
    try {
      const response = await fetch(`${BASE_URL}/api/Profile/GetProfile`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      if (response.status === 401 || response.status === 403) {
        navigate("/login");
        return;
      }

      const result = await response.json();
      const user = result.data || result;

      setProfileData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || "",
      });
    } catch (err) {
      setMessage({ type: "error", text: "فشل في تحميل بيانات البروفايل" });
    } finally {
      setLoadingProfile(false);
    }
  }, [getAuthHeaders, navigate]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  // تحديث البيانات الشخصية
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    setSavingProfile(true);

    try {
      const payload = {
        firstName: profileData.firstName.trim(),
        lastName: profileData.lastName.trim(),
        email: profileData.email.trim(),
        phoneNumber: profileData.phoneNumber.trim() || null,
      };

      const response = await fetch(`${BASE_URL}/api/Profile/UpdateProfile`, {
        method: "PUT",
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
            "فشل تحديث بيانات البروفايل"
        );
      }

      setMessage({ type: "success", text: "تم تحديث بيانات البروفايل بنجاح!" });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSavingProfile(false);
    }
  };

  // تغيير كلمة المرور
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    setChangingPassword(true);

    try {
      const response = await fetch(`${BASE_URL}/api/Profile/ChangePassword`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(passwordData),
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
            "كلمة المرور الحالية غير صحيحة أو فشل التحديث"
        );
      }

      setMessage({ type: "success", text: "تم تغيير كلمة المرور بنجاح!" });
      setPasswordData({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setChangingPassword(false);
    }
  };

  const initials = `${profileData.firstName?.[0] || ""}${
    profileData.lastName?.[0] || ""
  }`.toUpperCase();

  return (
    <div className="profile-container">
      {/* الشريط العلوي الموحد */}
      <Navbar />

      <main className="profile-content">
        {message.text && (
          <div className={`alert-box ${message.type}`}>{message.text}</div>
        )}

        {loadingProfile ? (
          <div className="loading-card">Loading profile information...</div>
        ) : (
          <>
            {/* كارت ملخص الحساب */}
            <div className="profile-header-card">
              <div className="avatar-circle">{initials || "U"}</div>
              <div className="profile-summary">
                <h2>
                  {profileData.firstName} {profileData.lastName}
                </h2>
                <p>{profileData.email}</p>
              </div>
            </div>

            <div className="profile-grid">
              {/* نموذج تعديل البيانات الشخصية */}
              <section className="profile-card">
                <h3>Personal Information</h3>
                <p className="card-sub">Update your account details</p>

                <form onSubmit={handleUpdateProfile}>
                  <div className="form-row">
                    <div className="field-group">
                      <label>First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={profileData.firstName}
                        onChange={handleProfileChange}
                        required
                      />
                    </div>

                    <div className="field-group">
                      <label>Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={profileData.lastName}
                        onChange={handleProfileChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleProfileChange}
                      required
                    />
                  </div>

                  <div className="field-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      placeholder="+20 100 000 0000"
                      value={profileData.phoneNumber}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <button
                    type="submit"
                    className="primary-btn"
                    disabled={savingProfile}
                  >
                    {savingProfile ? "Saving Changes..." : "Save Changes"}
                  </button>
                </form>
              </section>

              {/* نموذج تغيير كلمة المرور */}
              <section className="profile-card">
                <h3>Change Password</h3>
                <p className="card-sub">
                  Ensure your account is using a strong password
                </p>

                <form onSubmit={handleChangePassword}>
                  <div className="field-group">
                    <label>Current Password *</label>
                    <div className="pass-wrapper">
                      <input
                        type={showCurrentPass ? "text" : "password"}
                        name="currentPassword"
                        placeholder="••••••••"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        required
                      />
                      <button
                        type="button"
                        className="eye-btn"
                        onClick={() => setShowCurrentPass((prev) => !prev)}
                        aria-label="Toggle current password visibility"
                      >
                        {showCurrentPass ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <div className="field-group">
                    <label>New Password * (min 6 characters)</label>
                    <div className="pass-wrapper">
                      <input
                        type={showNewPass ? "text" : "password"}
                        name="newPassword"
                        minLength={6}
                        placeholder="••••••••"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        required
                      />
                      <button
                        type="button"
                        className="eye-btn"
                        onClick={() => setShowNewPass((prev) => !prev)}
                        aria-label="Toggle new password visibility"
                      >
                        {showNewPass ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="primary-btn"
                    disabled={changingPassword}
                  >
                    {changingPassword ? "Updating..." : "Update Password"}
                  </button>
                </form>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Profile;
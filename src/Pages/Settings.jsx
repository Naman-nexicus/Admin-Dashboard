import { useState, useEffect } from "react";
import {
  User,
  Sliders,
  Palette,
  Bell,
  Shield,
  Upload,
  Trash2,
  CheckCircle2,
  X,
  Laptop,
  Smartphone,
  Sun,
  Moon,
  Lock,
  RotateCcw
} from "lucide-react";
import {
  DEFAULT_PROFILE,
  DEFAULT_PREFERENCES,
  getStoredProfile,
  saveStoredProfile,
  getStoredPreferences,
  saveStoredPreferences,
  getStoredAppearance,
  saveStoredAppearance,
  getStoredNotifications,
  saveStoredNotifications,
  getStoredSecurity,
  saveStoredSecurity
} from "../data/mockSettingsData";

function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [toast, setToast] = useState(null);

  // Profile State
  const [profile, setProfile] = useState(() => getStoredProfile());
  const [profileErrors, setProfileErrors] = useState({});

  // Preferences State
  const [preferences, setPreferences] = useState(() => getStoredPreferences());

  // Appearance State
  const [appearance, setAppearance] = useState(() => getStoredAppearance());

  // Notifications State
  const [notifications, setNotifications] = useState(() => getStoredNotifications());

  // Security State
  const [security, setSecurity] = useState(() => getStoredSecurity());
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [passwordErrors, setPasswordErrors] = useState({});

  // Auto-dismiss toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message) => {
    setToast(message);
  };

  // ----------------------------------------------------
  // PROFILE HANDLERS
  // ----------------------------------------------------
  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setProfileErrors((prev) => ({
        ...prev,
        avatar: "Selected file must be an image (PNG, JPG, or WEBP)."
      }));
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setProfileErrors((prev) => ({
        ...prev,
        avatar: "Image size must be smaller than 2MB."
      }));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      setProfile((prev) => ({ ...prev, avatarUrl: result }));
      setProfileErrors((prev) => ({ ...prev, avatar: null }));
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setProfile((prev) => ({ ...prev, avatarUrl: null }));
  };

  const validateProfile = () => {
    const errors = {};
    if (!profile.name.trim()) {
      errors.name = "Full name is required.";
    } else if (profile.name.trim().length < 2) {
      errors.name = "Full name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!profile.email.trim()) {
      errors.email = "Email address is required.";
    } else if (!emailRegex.test(profile.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    const phoneRegex = /^(\+?\d{1,3}[-.\s]?)?(\(?\d{2,4}\)?[-.\s]?)?\d{3,4}[-.\s]?\d{3,4}$/;
    if (!profile.phone.trim()) {
      errors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(profile.phone.trim())) {
      errors.phone = "Please enter a valid phone number format.";
    }

    if (!profile.jobTitle.trim()) {
      errors.jobTitle = "Job title is required.";
    }

    setProfileErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (validateProfile()) {
      saveStoredProfile(profile);
      showToast("Profile details updated successfully.");
    }
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    saveStoredProfile(DEFAULT_PROFILE);
    setProfileErrors({});
    showToast("Profile reset to defaults.");
  };

  // ----------------------------------------------------
  // PREFERENCES HANDLERS
  // ----------------------------------------------------
  const handleSavePreferences = (e) => {
    e.preventDefault();
    saveStoredPreferences(preferences);
    showToast("General preferences saved successfully.");
  };

  const handleResetPreferences = () => {
    setPreferences(DEFAULT_PREFERENCES);
    saveStoredPreferences(DEFAULT_PREFERENCES);
    showToast("Preferences reset to defaults.");
  };

  // ----------------------------------------------------
  // APPEARANCE HANDLERS
  // ----------------------------------------------------
  const handleThemeChange = (newTheme) => {
    const updated = { ...appearance, theme: newTheme };
    setAppearance(updated);
    saveStoredAppearance(updated);
    showToast(`Switched to ${newTheme === "dark" ? "Dark" : "Light"} theme.`);
  };

  const handleDensityChange = (newDensity) => {
    const updated = { ...appearance, density: newDensity };
    setAppearance(updated);
    saveStoredAppearance(updated);
    showToast(`Layout density set to ${newDensity}.`);
  };

  // ----------------------------------------------------
  // NOTIFICATIONS HANDLERS
  // ----------------------------------------------------
  const handleSaveNotifications = (e) => {
    e.preventDefault();
    saveStoredNotifications(notifications);
    showToast("Notification rules saved successfully.");
  };

  // ----------------------------------------------------
  // SECURITY HANDLERS
  // ----------------------------------------------------
  const handlePasswordChange = (e) => {
    e.preventDefault();
    const errors = {};

    if (!passwordForm.currentPassword) {
      errors.currentPassword = "Current password is required.";
    }

    if (!passwordForm.newPassword) {
      errors.newPassword = "New password is required.";
    } else if (passwordForm.newPassword.length < 8) {
      errors.newPassword = "New password must be at least 8 characters long.";
    } else if (!/\d/.test(passwordForm.newPassword)) {
      errors.newPassword = "Password must include at least one number.";
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    setPasswordErrors(errors);

    if (Object.keys(errors).length === 0) {
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
      showToast("Password updated successfully.");
    }
  };

  const handleToggle2FA = () => {
    const updated = { ...security, twoFactorEnabled: !security.twoFactorEnabled };
    setSecurity(updated);
    saveStoredSecurity(updated);
    showToast(
      updated.twoFactorEnabled
        ? "Two-Factor Authentication has been enabled."
        : "Two-Factor Authentication has been disabled."
    );
  };

  const handleTerminateOtherSessions = () => {
    const currentSessionOnly = security.sessions.filter((s) => s.isCurrent);
    const updated = { ...security, sessions: currentSessionOnly };
    setSecurity(updated);
    saveStoredSecurity(updated);
    showToast("All other active sessions have been terminated.");
  };

  return (
    <>
      {/* Toast Notification */}
      {toast && (
        <div className="toast-notification">
          <CheckCircle2 size={18} style={{ color: "#16a34a" }} />
          <span>{toast}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => setToast(null)}
            aria-label="Close notification"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="dashboard-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your profile, theme appearance, and application preferences.</p>
        </div>
      </div>

      <div className="page-content">
        <div className="settings-layout">
          {/* Settings Sidebar Tabs */}
          <aside className="settings-nav-panel">
            <button
              type="button"
              className={`settings-tab-btn ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              <User size={18} />
              <span>Profile Settings</span>
            </button>

            <button
              type="button"
              className={`settings-tab-btn ${activeTab === "preferences" ? "active" : ""}`}
              onClick={() => setActiveTab("preferences")}
            >
              <Sliders size={18} />
              <span>General Preferences</span>
            </button>

            <button
              type="button"
              className={`settings-tab-btn ${activeTab === "appearance" ? "active" : ""}`}
              onClick={() => setActiveTab("appearance")}
            >
              <Palette size={18} />
              <span>Appearance</span>
            </button>

            <button
              type="button"
              className={`settings-tab-btn ${activeTab === "notifications" ? "active" : ""}`}
              onClick={() => setActiveTab("notifications")}
            >
              <Bell size={18} />
              <span>Notifications</span>
            </button>

            <button
              type="button"
              className={`settings-tab-btn ${activeTab === "security" ? "active" : ""}`}
              onClick={() => setActiveTab("security")}
            >
              <Shield size={18} />
              <span>Security</span>
            </button>
          </aside>

          {/* Settings Main Content */}
          <main className="settings-main-card panel">
            {/* 1. PROFILE SETTINGS */}
            {activeTab === "profile" && (
              <div>
                <div className="settings-section-header">
                  <h2>Profile Settings</h2>
                  <p>Update your personal information, contact email, and avatar.</p>
                </div>

                {/* Avatar Uploader Section */}
                <div className="settings-avatar-row">
                  <div className="settings-avatar-preview">
                    {profile.avatarUrl ? (
                      <img
                        src={profile.avatarUrl}
                        alt="Profile preview"
                        style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover" }}
                      />
                    ) : (
                      <div className="settings-avatar-fallback">
                        {profile.name ? profile.name.slice(0, 2).toUpperCase() : "AD"}
                      </div>
                    )}
                  </div>

                  <div className="settings-avatar-actions">
                    <label className="btn-secondary" style={{ display: "inline-flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                      <Upload size={15} />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarUpload}
                        style={{ display: "none" }}
                      />
                    </label>

                    {profile.avatarUrl && (
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={handleRemoveAvatar}
                        style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#ef4444" }}
                      >
                        <Trash2 size={15} />
                        <span>Remove</span>
                      </button>
                    )}
                    <span style={{ fontSize: "12px", color: "#94a3b8" }}>
                      JPG, PNG, or WEBP under 2MB.
                    </span>
                  </div>
                </div>

                {profileErrors.avatar && (
                  <p className="form-error-msg" style={{ marginBottom: "16px" }}>
                    {profileErrors.avatar}
                  </p>
                )}

                <form onSubmit={handleSaveProfile}>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="profile-name">
                        Full Name <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        id="profile-name"
                        type="text"
                        className={`form-input ${profileErrors.name ? "input-error" : ""}`}
                        value={profile.name}
                        onChange={(e) => {
                          setProfile({ ...profile, name: e.target.value });
                          if (profileErrors.name) setProfileErrors({ ...profileErrors, name: null });
                        }}
                      />
                      {profileErrors.name && (
                        <span className="form-error-msg">{profileErrors.name}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="profile-email">
                        Email Address <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        id="profile-email"
                        type="email"
                        className={`form-input ${profileErrors.email ? "input-error" : ""}`}
                        value={profile.email}
                        onChange={(e) => {
                          setProfile({ ...profile, email: e.target.value });
                          if (profileErrors.email) setProfileErrors({ ...profileErrors, email: null });
                        }}
                      />
                      {profileErrors.email && (
                        <span className="form-error-msg">{profileErrors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="profile-phone">
                        Phone Number <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        id="profile-phone"
                        type="text"
                        className={`form-input ${profileErrors.phone ? "input-error" : ""}`}
                        value={profile.phone}
                        onChange={(e) => {
                          setProfile({ ...profile, phone: e.target.value });
                          if (profileErrors.phone) setProfileErrors({ ...profileErrors, phone: null });
                        }}
                      />
                      {profileErrors.phone && (
                        <span className="form-error-msg">{profileErrors.phone}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="profile-job">
                        Job Title <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        id="profile-job"
                        type="text"
                        className={`form-input ${profileErrors.jobTitle ? "input-error" : ""}`}
                        value={profile.jobTitle}
                        onChange={(e) => {
                          setProfile({ ...profile, jobTitle: e.target.value });
                          if (profileErrors.jobTitle) setProfileErrors({ ...profileErrors, jobTitle: null });
                        }}
                      />
                      {profileErrors.jobTitle && (
                        <span className="form-error-msg">{profileErrors.jobTitle}</span>
                      )}
                    </div>
                  </div>

                  <div className="settings-actions-bar">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={handleResetProfile}
                      style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
                    >
                      <RotateCcw size={15} />
                      <span>Reset</span>
                    </button>
                    <button type="submit" className="btn-primary">
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* 2. GENERAL PREFERENCES */}
            {activeTab === "preferences" && (
              <div>
                <div className="settings-section-header">
                  <h2>General Preferences</h2>
                  <p>Configure localization, timezone, and calendar formats.</p>
                </div>

                <div className="demo-notice" style={{ marginBottom: "20px" }}>
                  Note: These settings represent frontend application preferences saved in localStorage.
                </div>

                <form onSubmit={handleSavePreferences}>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="pref-lang">Interface Language</label>
                      <select
                        id="pref-lang"
                        className="form-select"
                        value={preferences.language}
                        onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
                      >
                        <option value="en">English (US)</option>
                        <option value="hi">Hindi (हिंदी)</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="pref-tz">Time Zone</label>
                      <select
                        id="pref-tz"
                        className="form-select"
                        value={preferences.timezone}
                        onChange={(e) => setPreferences({ ...preferences, timezone: e.target.value })}
                      >
                        <option value="UTC">UTC (Coordinated Universal Time)</option>
                        <option value="America/New_York">Eastern Time (US & Canada)</option>
                        <option value="America/Los_Angeles">Pacific Time (US & Canada)</option>
                        <option value="Europe/London">London (GMT)</option>
                        <option value="Asia/Kolkata">Kolkata / New Delhi (IST)</option>
                        <option value="Asia/Tokyo">Tokyo (JST)</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="pref-date">Date Format</label>
                      <select
                        id="pref-date"
                        className="form-select"
                        value={preferences.dateFormat}
                        onChange={(e) => setPreferences({ ...preferences, dateFormat: e.target.value })}
                      >
                        <option value="DD/MM/YYYY">DD/MM/YYYY (e.g. 20/11/2026)</option>
                        <option value="MM/DD/YYYY">MM/DD/YYYY (e.g. 11/20/2026)</option>
                        <option value="YYYY-MM-DD">YYYY-MM-DD (e.g. 2026-11-20)</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="pref-time">Time Format</label>
                      <select
                        id="pref-time"
                        className="form-select"
                        value={preferences.timeFormat}
                        onChange={(e) => setPreferences({ ...preferences, timeFormat: e.target.value })}
                      >
                        <option value="12h">12-Hour (e.g. 02:30 PM)</option>
                        <option value="24h">24-Hour (e.g. 14:30)</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group" style={{ maxWidth: "50%" }}>
                    <label htmlFor="pref-range">Default Dashboard Date Range</label>
                    <select
                      id="pref-range"
                      className="form-select"
                      value={preferences.defaultRange}
                      onChange={(e) => setPreferences({ ...preferences, defaultRange: e.target.value })}
                    >
                      <option value="7d">Last 7 Days</option>
                      <option value="30d">Last 30 Days (Default)</option>
                      <option value="90d">Last 90 Days</option>
                    </select>
                  </div>

                  <div className="settings-actions-bar">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={handleResetPreferences}
                      style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
                    >
                      <RotateCcw size={15} />
                      <span>Reset</span>
                    </button>
                    <button type="submit" className="btn-primary">
                      Save Preferences
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* 3. APPEARANCE SETTINGS */}
            {activeTab === "appearance" && (
              <div>
                <div className="settings-section-header">
                  <h2>Appearance & Theme</h2>
                  <p>Customize the look and feel of the Nexicus admin portal.</p>
                </div>

                <div style={{ marginBottom: "28px" }}>
                  <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "12px" }}>
                    Color Theme
                  </label>
                  <div className="theme-options-grid">
                    {/* Light Theme Card */}
                    <div
                      className={`theme-card ${appearance.theme === "light" ? "active" : ""}`}
                      onClick={() => handleThemeChange("light")}
                    >
                      <div className="theme-preview light-preview">
                        <div className="theme-preview-sidebar" />
                        <div className="theme-preview-content">
                          <div className="theme-preview-bar" />
                          <div className="theme-preview-boxes">
                            <span />
                            <span />
                          </div>
                        </div>
                      </div>
                      <div className="theme-card-footer">
                        <Sun size={16} />
                        <strong>Light Theme</strong>
                      </div>
                    </div>

                    {/* Dark Theme Card */}
                    <div
                      className={`theme-card ${appearance.theme === "dark" ? "active" : ""}`}
                      onClick={() => handleThemeChange("dark")}
                    >
                      <div className="theme-preview dark-preview">
                        <div className="theme-preview-sidebar" />
                        <div className="theme-preview-content">
                          <div className="theme-preview-bar" />
                          <div className="theme-preview-boxes">
                            <span />
                            <span />
                          </div>
                        </div>
                      </div>
                      <div className="theme-card-footer">
                        <Moon size={16} />
                        <strong>Dark Theme</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Layout Density */}
                <div style={{ marginBottom: "24px" }}>
                  <label style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "12px" }}>
                    Layout Density
                  </label>
                  <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className={`btn-secondary ${appearance.density === "comfortable" ? "density-active" : ""}`}
                      onClick={() => handleDensityChange("comfortable")}
                    >
                      Comfortable (Default)
                    </button>
                    <button
                      type="button"
                      className={`btn-secondary ${appearance.density === "compact" ? "density-active" : ""}`}
                      onClick={() => handleDensityChange("compact")}
                    >
                      Compact
                    </button>
                  </div>
                  <small style={{ display: "block", marginTop: "8px", color: "#94a3b8" }}>
                    Compact density tightens table rows and card padding for higher information density.
                  </small>
                </div>
              </div>
            )}

            {/* 4. NOTIFICATION PREFERENCES */}
            {activeTab === "notifications" && (
              <div>
                <div className="settings-section-header">
                  <h2>Notification Preferences</h2>
                  <p>Choose which events trigger real-time and email alerts.</p>
                </div>

                <form onSubmit={handleSaveNotifications}>
                  <div className="notifications-list">
                    <div className="notification-toggle-row">
                      <div>
                        <strong>Order Alerts</strong>
                        <p>Receive notifications whenever high-value transactions occur.</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={notifications.orderAlerts}
                          onChange={(e) => setNotifications({ ...notifications, orderAlerts: e.target.checked })}
                        />
                        <span className="toggle-slider" />
                      </label>
                    </div>

                    <div className="notification-toggle-row">
                      <div>
                        <strong>User Registrations</strong>
                        <p>Alert when new team members sign up or request account access.</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={notifications.userRegistrations}
                          onChange={(e) => setNotifications({ ...notifications, userRegistrations: e.target.checked })}
                        />
                        <span className="toggle-slider" />
                      </label>
                    </div>

                    <div className="notification-toggle-row">
                      <div>
                        <strong>Security & Login Alerts</strong>
                        <p>Immediate notices for unrecognized login attempts or password resets.</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={notifications.securityAlerts}
                          onChange={(e) => setNotifications({ ...notifications, securityAlerts: e.target.checked })}
                        />
                        <span className="toggle-slider" />
                      </label>
                    </div>

                    <div className="notification-toggle-row">
                      <div>
                        <strong>Weekly Summary Digest</strong>
                        <p>Receive an automated weekly performance summary.</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={notifications.weeklyDigest}
                          onChange={(e) => setNotifications({ ...notifications, weeklyDigest: e.target.checked })}
                        />
                        <span className="toggle-slider" />
                      </label>
                    </div>

                    <div className="notification-toggle-row">
                      <div>
                        <strong>System Maintenance Updates</strong>
                        <p>Advance notices about scheduled platform and API maintenance.</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={notifications.systemUpdates}
                          onChange={(e) => setNotifications({ ...notifications, systemUpdates: e.target.checked })}
                        />
                        <span className="toggle-slider" />
                      </label>
                    </div>
                  </div>

                  <div className="form-group" style={{ maxWidth: "340px", marginTop: "20px" }}>
                    <label htmlFor="email-freq">Digest Frequency</label>
                    <select
                      id="email-freq"
                      className="form-select"
                      value={notifications.emailFrequency}
                      onChange={(e) => setNotifications({ ...notifications, emailFrequency: e.target.value })}
                    >
                      <option value="daily">Daily Digest</option>
                      <option value="weekly">Weekly Digest</option>
                      <option value="disabled">Do not send email digest</option>
                    </select>
                  </div>

                  <div className="settings-actions-bar">
                    <button type="submit" className="btn-primary">
                      Save Notification Rules
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* 5. SECURITY SETTINGS */}
            {activeTab === "security" && (
              <div>
                <div className="settings-section-header">
                  <h2>Security & Authentication</h2>
                  <p>Manage account credentials, two-factor authentication, and active sessions.</p>
                </div>

                {/* Change Password Form */}
                <div style={{ marginBottom: "32px" }}>
                  <h3 style={{ fontSize: "16px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <Lock size={16} style={{ color: "#4f46e5" }} />
                    Change Password
                  </h3>

                  <form onSubmit={handlePasswordChange}>
                    <div className="form-group">
                      <label htmlFor="current-pass">Current Password</label>
                      <input
                        id="current-pass"
                        type="password"
                        className={`form-input ${passwordErrors.currentPassword ? "input-error" : ""}`}
                        placeholder="••••••••"
                        value={passwordForm.currentPassword}
                        onChange={(e) => {
                          setPasswordForm({ ...passwordForm, currentPassword: e.target.value });
                          if (passwordErrors.currentPassword) setPasswordErrors({ ...passwordErrors, currentPassword: null });
                        }}
                      />
                      {passwordErrors.currentPassword && (
                        <span className="form-error-msg">{passwordErrors.currentPassword}</span>
                      )}
                    </div>

                    <div className="form-row-2">
                      <div className="form-group">
                        <label htmlFor="new-pass">New Password</label>
                        <input
                          id="new-pass"
                          type="password"
                          className={`form-input ${passwordErrors.newPassword ? "input-error" : ""}`}
                          placeholder="At least 8 chars with 1 number"
                          value={passwordForm.newPassword}
                          onChange={(e) => {
                            setPasswordForm({ ...passwordForm, newPassword: e.target.value });
                            if (passwordErrors.newPassword) setPasswordErrors({ ...passwordErrors, newPassword: null });
                          }}
                        />
                        {passwordErrors.newPassword && (
                          <span className="form-error-msg">{passwordErrors.newPassword}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="confirm-pass">Confirm New Password</label>
                        <input
                          id="confirm-pass"
                          type="password"
                          className={`form-input ${passwordErrors.confirmPassword ? "input-error" : ""}`}
                          placeholder="Re-enter new password"
                          value={passwordForm.confirmPassword}
                          onChange={(e) => {
                            setPasswordForm({ ...passwordForm, confirmPassword: e.target.value });
                            if (passwordErrors.confirmPassword) setPasswordErrors({ ...passwordErrors, confirmPassword: null });
                          }}
                        />
                        {passwordErrors.confirmPassword && (
                          <span className="form-error-msg">{passwordErrors.confirmPassword}</span>
                        )}
                      </div>
                    </div>

                    <button type="submit" className="btn-primary" style={{ marginTop: "6px" }}>
                      Update Password
                    </button>
                  </form>
                </div>

                <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "28px 0" }} />

                {/* Two-Factor Authentication */}
                <div style={{ marginBottom: "32px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                    <div>
                      <h3 style={{ fontSize: "16px", marginBottom: "6px" }}>
                        Two-Factor Authentication (2FA)
                      </h3>
                      <p style={{ fontSize: "13px", color: "#64748b" }}>
                        Add an extra layer of security to your admin account by requiring a code during login.
                      </p>
                    </div>

                    <button
                      type="button"
                      className={security.twoFactorEnabled ? "btn-danger" : "btn-primary"}
                      onClick={handleToggle2FA}
                    >
                      {security.twoFactorEnabled ? "Disable 2FA" : "Enable 2FA"}
                    </button>
                  </div>

                  <div style={{ marginTop: "12px" }}>
                    <span
                      style={{
                        display: "inline-block",
                        padding: "4px 10px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: "600",
                        background: security.twoFactorEnabled ? "#dcfce7" : "#f1f5f9",
                        color: security.twoFactorEnabled ? "#15803d" : "#64748b"
                      }}
                    >
                      ● Status: {security.twoFactorEnabled ? "Active & Verified" : "Disabled"}
                    </span>
                  </div>
                </div>

                <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "28px 0" }} />

                {/* Active Sessions */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <div>
                      <h3 style={{ fontSize: "16px", marginBottom: "4px" }}>Active Sessions</h3>
                      <p style={{ fontSize: "13px", color: "#64748b" }}>
                        Devices currently signed in to your Nexicus account.
                      </p>
                    </div>

                    {security.sessions.length > 1 && (
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={handleTerminateOtherSessions}
                        style={{ color: "#ef4444" }}
                      >
                        Terminate Other Sessions
                      </button>
                    )}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {security.sessions.map((sess) => (
                      <div
                        key={sess.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "14px 18px",
                          border: "1px solid #e2e8f0",
                          borderRadius: "8px",
                          background: "#f8fafc"
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          {sess.device.includes("iPhone") || sess.device.includes("Mobile") ? (
                            <Smartphone size={20} style={{ color: "#64748b" }} />
                          ) : (
                            <Laptop size={20} style={{ color: "#4f46e5" }} />
                          )}
                          <div>
                            <strong style={{ fontSize: "13px", color: "#1e293b", display: "block" }}>
                              {sess.device}
                            </strong>
                            <span style={{ fontSize: "12px", color: "#64748b" }}>
                              {sess.location} • IP: {sess.ip}
                            </span>
                          </div>
                        </div>

                        <div>
                          {sess.isCurrent ? (
                            <span
                              style={{
                                background: "#eef2ff",
                                color: "#4f46e5",
                                padding: "3px 8px",
                                borderRadius: "6px",
                                fontSize: "11px",
                                fontWeight: "600"
                              }}
                            >
                              Current Device
                            </span>
                          ) : (
                            <span style={{ fontSize: "12px", color: "#94a3b8" }}>
                              {sess.lastActive}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
}

export default Settings;

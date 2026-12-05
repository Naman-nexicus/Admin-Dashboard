/**
 * Centralized Settings Data & LocalStorage Handlers
 * Nexicus Admin Dashboard - Phase 5
 */

export const DEFAULT_PROFILE = {
  name: "Admin User",
  email: "admin@nexicus.com",
  phone: "+1 (555) 234-5678",
  jobTitle: "Lead Administrator",
  avatarUrl: null
};

export const DEFAULT_PREFERENCES = {
  language: "en",
  timezone: "America/New_York",
  dateFormat: "DD/MM/YYYY",
  timeFormat: "12h",
  defaultRange: "30d"
};

export const DEFAULT_APPEARANCE = {
  theme: "light",
  density: "comfortable"
};

export const DEFAULT_NOTIFICATIONS = {
  orderAlerts: true,
  userRegistrations: true,
  securityAlerts: true,
  weeklyDigest: false,
  systemUpdates: true,
  emailFrequency: "weekly"
};

export const DEFAULT_SECURITY = {
  twoFactorEnabled: false,
  sessions: [
    {
      id: "sess-1",
      device: "Chrome on Windows 11",
      location: "New York, USA",
      ip: "192.168.1.42",
      isCurrent: true,
      lastActive: "Active now"
    },
    {
      id: "sess-2",
      device: "Safari on iPhone 15 Pro",
      location: "New York, USA",
      ip: "104.28.19.12",
      isCurrent: false,
      lastActive: "2 hours ago"
    }
  ]
};

// Storage Keys
const PROFILE_KEY = "nexicus_profile_data";
const PREFS_KEY = "nexicus_general_preferences";
const APPEARANCE_KEY = "nexicus_appearance_settings";
const NOTIFS_KEY = "nexicus_notifications_settings";
const SECURITY_KEY = "nexicus_security_settings";

export const getStoredProfile = () => {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
};

export const saveStoredProfile = (profile) => {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    window.dispatchEvent(new Event("profileUpdated"));
  } catch (err) {
    console.error("Failed to save profile:", err);
  }
};

export const getStoredPreferences = () => {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    return raw ? { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) } : DEFAULT_PREFERENCES;
  } catch {
    return DEFAULT_PREFERENCES;
  }
};

export const saveStoredPreferences = (prefs) => {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch (err) {
    console.error("Failed to save preferences:", err);
  }
};

export const getStoredAppearance = () => {
  try {
    const raw = localStorage.getItem(APPEARANCE_KEY);
    return raw ? { ...DEFAULT_APPEARANCE, ...JSON.parse(raw) } : DEFAULT_APPEARANCE;
  } catch {
    return DEFAULT_APPEARANCE;
  }
};

export const saveStoredAppearance = (appearance) => {
  try {
    localStorage.setItem(APPEARANCE_KEY, JSON.stringify(appearance));
    // Apply attributes immediately
    document.documentElement.setAttribute("data-theme", appearance.theme || "light");
    document.documentElement.setAttribute("data-density", appearance.density || "comfortable");
  } catch (err) {
    console.error("Failed to save appearance:", err);
  }
};

export const getStoredNotifications = () => {
  try {
    const raw = localStorage.getItem(NOTIFS_KEY);
    return raw ? { ...DEFAULT_NOTIFICATIONS, ...JSON.parse(raw) } : DEFAULT_NOTIFICATIONS;
  } catch {
    return DEFAULT_NOTIFICATIONS;
  }
};

export const saveStoredNotifications = (notifs) => {
  try {
    localStorage.setItem(NOTIFS_KEY, JSON.stringify(notifs));
  } catch (err) {
    console.error("Failed to save notifications:", err);
  }
};

export const getStoredSecurity = () => {
  try {
    const raw = localStorage.getItem(SECURITY_KEY);
    return raw ? { ...DEFAULT_SECURITY, ...JSON.parse(raw) } : DEFAULT_SECURITY;
  } catch {
    return DEFAULT_SECURITY;
  }
};

export const saveStoredSecurity = (sec) => {
  try {
    localStorage.setItem(SECURITY_KEY, JSON.stringify(sec));
  } catch (err) {
    console.error("Failed to save security settings:", err);
  }
};

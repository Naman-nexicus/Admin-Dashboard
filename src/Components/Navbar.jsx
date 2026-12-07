import { useState, useEffect } from "react";
import { Search, Bell } from "lucide-react";
import { getStoredProfile } from "../data/mockSettingsData";

function Navbar() {
  const [profile, setProfile] = useState(() => getStoredProfile());

  useEffect(() => {
    const handleProfileUpdate = () => {
      setProfile(getStoredProfile());
    };
    window.addEventListener("profileUpdated", handleProfileUpdate);
    return () => window.removeEventListener("profileUpdated", handleProfileUpdate);
  }, []);

  return (
    <header className="navbar">
      <div className="search-box">
        <Search size={16} className="search-icon" />
        <input placeholder="Search metrics, reports, team..." aria-label="Global search" />
        <kbd className="search-kbd">⌘K</kbd>
      </div>

      <div className="navbar-right">
        <button className="notification-btn" type="button" aria-label="Notifications">
          <Bell size={18} />
          <span className="notification-dot" />
        </button>

        <div className="profile-divider" />

        <div className="profile">
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="profile-avatar-img"
            />
          ) : (
            <div className="profile-avatar-fallback">
              {profile.name ? profile.name.slice(0, 2).toUpperCase() : "AD"}
            </div>
          )}
          <div className="profile-text">
            <strong className="profile-name">{profile.name || "Admin User"}</strong>
            <span className="profile-title">{profile.jobTitle || "Administrator"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;

import { useState, useEffect } from "react";
import { X, UserPlus, UserCheck } from "lucide-react";
import { USER_ROLES, USER_STATUSES } from "../data/mockUsers";

function UserModal({ isOpen, onClose, onSave, userToEdit, existingUsers = [] }) {
  const isEditing = Boolean(userToEdit);

  const [formData, setFormData] = useState(() => ({
    name: userToEdit?.name || "",
    email: userToEdit?.email || "",
    role: userToEdit?.role || "Viewer",
    status: userToEdit?.status || "Active"
  }));

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Full name must be at least 2 characters.";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    } else {
      // Check for duplicate email
      const isDuplicate = existingUsers.some(
        (u) =>
          u.email.toLowerCase() === formData.email.trim().toLowerCase() &&
          u.id !== userToEdit?.id
      );
      if (isDuplicate) {
        newErrors.email = "This email address is already in use by another user.";
      }
    }

    // Role validation
    if (!USER_ROLES.includes(formData.role)) {
      newErrors.role = "Please select a valid role.";
    }

    // Status validation
    if (!USER_STATUSES.includes(formData.status)) {
      newErrors.status = "Please select a valid status.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave({
        name: formData.name.trim(),
        email: formData.email.trim(),
        role: formData.role,
        status: formData.status
      });
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div className="modal-icon-badge">
              {isEditing ? <UserCheck size={20} /> : <UserPlus size={20} />}
            </div>
            <div>
              <h3>{isEditing ? "Edit User Details" : "Add New User"}</h3>
              <p className="modal-subtitle">
                {isEditing
                  ? "Update account information and permissions."
                  : "Create a new user record with role and access status."}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="user-name">
                Full Name <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                id="user-name"
                type="text"
                className={`form-input ${errors.name ? "input-error" : ""}`}
                placeholder="e.g. Sarah Wilson"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: null });
                }}
              />
              {errors.name && <span className="form-error-msg">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="user-email">
                Email Address <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                id="user-email"
                type="email"
                className={`form-input ${errors.email ? "input-error" : ""}`}
                placeholder="e.g. sarah.wilson@nexicus.com"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: null });
                }}
              />
              {errors.email && <span className="form-error-msg">{errors.email}</span>}
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="user-role">
                  Role <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <select
                  id="user-role"
                  className={`form-select ${errors.role ? "input-error" : ""}`}
                  value={formData.role}
                  onChange={(e) => {
                    setFormData({ ...formData, role: e.target.value });
                    if (errors.role) setErrors({ ...errors, role: null });
                  }}
                >
                  {USER_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
                {errors.role && <span className="form-error-msg">{errors.role}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="user-status">
                  Status <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <select
                  id="user-status"
                  className={`form-select ${errors.status ? "input-error" : ""}`}
                  value={formData.status}
                  onChange={(e) => {
                    setFormData({ ...formData, status: e.target.value });
                    if (errors.status) setErrors({ ...errors, status: null });
                  }}
                >
                  {USER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                {errors.status && <span className="form-error-msg">{errors.status}</span>}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {isEditing ? "Save Changes" : "Create User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UserModal;

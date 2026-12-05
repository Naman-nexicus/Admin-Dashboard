import { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";

function DeleteConfirmModal({ isOpen, onClose, onConfirm, userName }) {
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

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card modal-confirm-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header" style={{ borderBottom: "none", paddingBottom: 0 }}>
          <div className="delete-icon-wrap">
            <AlertTriangle size={24} />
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

        <div className="modal-body" style={{ textAlign: "center", paddingTop: "10px" }}>
          <h3 style={{ fontSize: "18px", color: "#1e293b", marginBottom: "8px" }}>
            Delete User Account?
          </h3>
          <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.5 }}>
            Are you sure you want to remove <strong>{userName}</strong> from the system?
            This record will be permanently deleted from local storage.
          </p>
        </div>

        <div className="modal-footer" style={{ borderTop: "none", justifyContent: "center", gap: "12px" }}>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn-danger" onClick={onConfirm}>
            Yes, Delete User
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmModal;

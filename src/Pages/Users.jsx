import { useState, useMemo, useEffect } from "react";
import {
  Users as UsersIcon,
  UserPlus,
  Search,
  Filter,
  X,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  UserX,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
  Clock,
  Ban
} from "lucide-react";
import {
  getStoredUsers,
  saveStoredUsers,
  getInitials,
  formatDate,
  USER_ROLES,
  USER_STATUSES,
  AVATAR_COLORS
} from "../data/mockUsers";
import UserModal from "../Components/UserModal";
import DeleteConfirmModal from "../Components/DeleteConfirmModal";

function Users() {
  // Data state initialized from localStorage
  const [users, setUsers] = useState(() => getStoredUsers());

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modal dialog states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);

  // Toast feedback state
  const [toast, setToast] = useState(null);

  // Auto-dismiss toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  // Handlers for filters that reset pagination
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleRoleChange = (e) => {
    setRoleFilter(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusFilterChange = (e) => {
    setStatusFilter(e.target.value);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setRoleFilter("all");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  // Combined search and filtering logic
  const filteredUsers = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return users.filter((user) => {
      const matchesSearch =
        query === "" ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);

      const matchesRole = roleFilter === "all" || user.role === roleFilter;
      const matchesStatus = statusFilter === "all" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchQuery, roleFilter, statusFilter]);

  // Pagination calculations
  const totalUsers = filteredUsers.length;
  const totalPages = Math.max(1, Math.ceil(totalUsers / pageSize));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  const paginatedUsers = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * pageSize;
    return filteredUsers.slice(startIndex, startIndex + pageSize);
  }, [filteredUsers, safeCurrentPage, pageSize]);

  // Summary counts
  const summaryCounts = useMemo(() => {
    return {
      total: users.length,
      active: users.filter((u) => u.status === "Active").length,
      pending: users.filter((u) => u.status === "Pending").length,
      inactive: users.filter((u) => u.status === "Inactive").length
    };
  }, [users]);

  const isFiltered = searchQuery !== "" || roleFilter !== "all" || statusFilter !== "all";

  // Handler: Add or Edit User
  const handleSaveUser = (userData) => {
    if (userToEdit) {
      // Edit User
      const updated = users.map((u) =>
        u.id === userToEdit.id ? { ...u, ...userData } : u
      );
      setUsers(updated);
      saveStoredUsers(updated);
      showToast(`User "${userData.name}" was updated successfully.`);
    } else {
      // Add User
      const newUser = {
        id: `user-${Date.now()}`,
        name: userData.name,
        email: userData.email,
        role: userData.role,
        status: userData.status,
        joinDate: new Date().toISOString().split("T")[0],
        colorIndex: Math.floor(Math.random() * AVATAR_COLORS.length)
      };
      const updated = [newUser, ...users];
      setUsers(updated);
      saveStoredUsers(updated);
      showToast(`User "${userData.name}" was added successfully.`);
    }
    setIsModalOpen(false);
    setUserToEdit(null);
  };

  // Handler: Delete User
  const handleConfirmDelete = () => {
    if (userToDelete) {
      const updated = users.filter((u) => u.id !== userToDelete.id);
      setUsers(updated);
      saveStoredUsers(updated);
      showToast(`User "${userToDelete.name}" was removed.`);
      setUserToDelete(null);
    }
  };

  // Handler: Quick Status Change
  const handleStatusChange = (userId, newStatus) => {
    const targetUser = users.find((u) => u.id === userId);
    if (targetUser && targetUser.status !== newStatus) {
      const updated = users.map((u) =>
        u.id === userId ? { ...u, status: newStatus } : u
      );
      setUsers(updated);
      saveStoredUsers(updated);
      showToast(`Status for "${targetUser.name}" changed to ${newStatus}.`);
    }
  };

  // Helper for Role badge styling
  const getRoleBadgeStyle = (role) => {
    switch (role) {
      case "Admin":
        return { bg: "#eef2ff", text: "#4f46e5", border: "#c7d2fe" };
      case "Manager":
        return { bg: "#e0f2fe", text: "#0284c7", border: "#bae6fd" };
      case "Editor":
        return { bg: "#f3e8ff", text: "#7c3aed", border: "#e9d5ff" };
      case "Viewer":
      default:
        return { bg: "#f1f5f9", text: "#475569", border: "#e2e8f0" };
    }
  };

  return (
    <>
      {/* Toast Notification */}
      {toast && (
        <div className="toast-notification">
          <CheckCircle2 size={18} style={{ color: "#16a34a" }} />
          <span>{toast.message}</span>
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

      {/* Page Heading */}
      <div className="dashboard-heading">
        <div>
          <h1>Users Management</h1>
          <p>Manage application users, role permissions, and access states.</p>
        </div>
        <button
          className="add-user-btn"
          type="button"
          onClick={() => {
            setUserToEdit(null);
            setIsModalOpen(true);
          }}
        >
          <UserPlus size={16} />
          <span>Add User</span>
        </button>
      </div>

      <div className="page-content">
        {/* Metric Summary Cards */}
        <div className="users-metrics-strip">
          <div className="user-metric-card">
            <div className="metric-icon" style={{ background: "#eef2ff", color: "#4f46e5" }}>
              <UsersIcon size={18} />
            </div>
            <div>
              <span className="metric-label">Total Users</span>
              <strong className="metric-value">{summaryCounts.total}</strong>
            </div>
          </div>

          <div className="user-metric-card">
            <div className="metric-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
              <UserCheck size={18} />
            </div>
            <div>
              <span className="metric-label">Active</span>
              <strong className="metric-value">{summaryCounts.active}</strong>
            </div>
          </div>

          <div className="user-metric-card">
            <div className="metric-icon" style={{ background: "#fef3c7", color: "#d97706" }}>
              <Clock size={18} />
            </div>
            <div>
              <span className="metric-label">Pending</span>
              <strong className="metric-value">{summaryCounts.pending}</strong>
            </div>
          </div>

          <div className="user-metric-card">
            <div className="metric-icon" style={{ background: "#f1f5f9", color: "#64748b" }}>
              <Ban size={18} />
            </div>
            <div>
              <span className="metric-label">Inactive</span>
              <strong className="metric-value">{summaryCounts.inactive}</strong>
            </div>
          </div>
        </div>

        {/* Toolbar: Search, Filters & Counters */}
        <div className="panel users-toolbar-panel">
          <div className="users-filters-row">
            {/* Search Box */}
            <div className="users-search-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={handleSearchChange}
                aria-label="Search users"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-search-btn"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Role Filter */}
            <div className="filter-dropdown-wrap">
              <ShieldCheck size={15} className="filter-icon" />
              <select
                className="filter-select"
                value={roleFilter}
                onChange={handleRoleChange}
                aria-label="Filter by role"
              >
                <option value="all">All Roles</option>
                {USER_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="filter-dropdown-wrap">
              <Filter size={15} className="filter-icon" />
              <select
                className="filter-select"
                value={statusFilter}
                onChange={handleStatusFilterChange}
                aria-label="Filter by status"
              >
                <option value="all">All Statuses</option>
                {USER_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear All Filters Button */}
            {isFiltered && (
              <button
                type="button"
                className="btn-clear-filters"
                onClick={handleClearFilters}
              >
                <X size={14} />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          <div className="users-count-meta">
            <span>
              Showing <strong>{filteredUsers.length}</strong> of{" "}
              <strong>{users.length}</strong> users
            </span>
          </div>
        </div>

        {/* Users Table Container */}
        <div className="panel users-table-panel">
          {paginatedUsers.length === 0 ? (
            <div className="empty-users-state">
              <div className="empty-icon-wrap">
                <UserX size={36} />
              </div>
              <h3>No users found</h3>
              <p>
                {isFiltered
                  ? "No user records match the selected filter criteria. Try adjusting your search query or reset filters."
                  : "No user accounts are currently present in local storage."}
              </p>
              {isFiltered && (
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ marginTop: "16px" }}
                  onClick={handleClearFilters}
                >
                  Reset All Filters
                </button>
              )}
            </div>
          ) : (
            <div className="table-responsive">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th style={{ textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.map((user) => {
                    const avatarColor =
                      AVATAR_COLORS[user.colorIndex ?? 0] || AVATAR_COLORS[0];
                    const roleStyle = getRoleBadgeStyle(user.role);

                    return (
                      <tr key={user.id}>
                        {/* User identity & avatar */}
                        <td>
                          <div className="user-cell">
                            <div
                              className="user-avatar"
                              style={{
                                backgroundColor: avatarColor.bg,
                                color: avatarColor.text
                              }}
                            >
                              {getInitials(user.name)}
                            </div>
                            <div className="user-info">
                              <span className="user-name">{user.name}</span>
                              <span className="user-email">{user.email}</span>
                            </div>
                          </div>
                        </td>

                        {/* Role badge */}
                        <td>
                          <span
                            className="role-badge"
                            style={{
                              backgroundColor: roleStyle.bg,
                              color: roleStyle.text,
                              borderColor: roleStyle.border
                            }}
                          >
                            {user.role}
                          </span>
                        </td>

                        {/* Status interactive selector */}
                        <td>
                          <div className="status-cell">
                            <select
                              className={`status-inline-select status-${user.status.toLowerCase()}`}
                              value={user.status}
                              onChange={(e) =>
                                handleStatusChange(user.id, e.target.value)
                              }
                              aria-label={`Change status for ${user.name}`}
                            >
                              <option value="Active">● Active</option>
                              <option value="Pending">● Pending</option>
                              <option value="Inactive">● Inactive</option>
                            </select>
                          </div>
                        </td>

                        {/* Join Date */}
                        <td>
                          <span className="date-cell">
                            {formatDate(user.joinDate)}
                          </span>
                        </td>

                        {/* Actions */}
                        <td>
                          <div className="actions-cell">
                            <button
                              type="button"
                              className="action-icon-btn edit-btn"
                              title={`Edit ${user.name}`}
                              onClick={() => {
                                setUserToEdit(user);
                                setIsModalOpen(true);
                              }}
                              aria-label={`Edit ${user.name}`}
                            >
                              <Edit2 size={15} />
                            </button>
                            <button
                              type="button"
                              className="action-icon-btn delete-btn"
                              title={`Delete ${user.name}`}
                              onClick={() => setUserToDelete(user)}
                              aria-label={`Delete ${user.name}`}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination Controls */}
          {filteredUsers.length > 0 && (
            <div className="pagination-bar">
              <div className="pagination-page-size">
                <span>Rows per page:</span>
                <select
                  className="page-size-select"
                  value={pageSize}
                  onChange={handlePageSizeChange}
                  aria-label="Rows per page"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
                <span className="pagination-range-text">
                  Showing{" "}
                  <strong>
                    {(safeCurrentPage - 1) * pageSize + 1}
                  </strong>
                  –
                  <strong>
                    {Math.min(safeCurrentPage * pageSize, totalUsers)}
                  </strong>{" "}
                  of <strong>{totalUsers}</strong>
                </span>
              </div>

              <div className="pagination-nav">
                <button
                  type="button"
                  className="pagination-btn"
                  disabled={safeCurrentPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16} />
                  <span>Prev</span>
                </button>

                <div className="page-numbers">
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        className={`page-num-btn ${
                          pageNum === safeCurrentPage ? "active" : ""
                        }`}
                        onClick={() => setCurrentPage(pageNum)}
                      >
                        {pageNum}
                      </button>
                    )
                  )}
                </div>

                <button
                  type="button"
                  className="pagination-btn"
                  disabled={safeCurrentPage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  aria-label="Next page"
                >
                  <span>Next</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit User Modal - keyed so state resets cleanly */}
      <UserModal
        key={userToEdit ? userToEdit.id : "new-user-modal"}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setUserToEdit(null);
        }}
        onSave={handleSaveUser}
        userToEdit={userToEdit}
        existingUsers={users}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={Boolean(userToDelete)}
        onClose={() => setUserToDelete(null)}
        onConfirm={handleConfirmDelete}
        userName={userToDelete ? userToDelete.name : ""}
      />
    </>
  );
}

export default Users;

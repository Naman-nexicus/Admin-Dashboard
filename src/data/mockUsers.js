/**
 * Mock Users Data Architecture for Nexicus Admin Dashboard
 * Provides initial sample users, role definitions, and localStorage persistence layer.
 */

const STORAGE_KEY = "nexicus_users_data";

export const USER_ROLES = ["Admin", "Manager", "Editor", "Viewer"];
export const USER_STATUSES = ["Active", "Inactive", "Pending"];

export const AVATAR_COLORS = [
  { bg: "#e0e7ff", text: "#4338ca" }, // Indigo
  { bg: "#dbeafe", text: "#1d4ed8" }, // Blue
  { bg: "#dcfce7", text: "#15803d" }, // Green
  { bg: "#fef3c7", text: "#b45309" }, // Amber
  { bg: "#f3e8ff", text: "#7e22ce" }, // Purple
  { bg: "#fce7f3", text: "#be185d" }, // Pink
  { bg: "#ffedd5", text: "#c2410c" }, // Orange
  { bg: "#ccfbf1", text: "#0f766e" }  // Teal
];

/**
 * 22 realistic initial users with unique IDs, diverse roles, and statuses
 */
export const INITIAL_USERS = [
  {
    id: "user-1",
    name: "Sarah Wilson",
    email: "sarah.wilson@nexicus.com",
    role: "Admin",
    status: "Active",
    joinDate: "2023-04-12",
    colorIndex: 0
  },
  {
    id: "user-2",
    name: "Alex Morgan",
    email: "alex.morgan@nexicus.com",
    role: "Manager",
    status: "Active",
    joinDate: "2023-06-20",
    colorIndex: 1
  },
  {
    id: "user-3",
    name: "John Smith",
    email: "john.smith@nexicus.com",
    role: "Editor",
    status: "Pending",
    joinDate: "2023-08-15",
    colorIndex: 2
  },
  {
    id: "user-4",
    name: "Emma Davis",
    email: "emma.davis@nexicus.com",
    role: "Viewer",
    status: "Inactive",
    joinDate: "2023-09-01",
    colorIndex: 3
  },
  {
    id: "user-5",
    name: "Michael Chen",
    email: "michael.chen@nexicus.com",
    role: "Admin",
    status: "Active",
    joinDate: "2023-10-10",
    colorIndex: 4
  },
  {
    id: "user-6",
    name: "Jessica Taylor",
    email: "jessica.t@nexicus.com",
    role: "Manager",
    status: "Active",
    joinDate: "2023-11-05",
    colorIndex: 5
  },
  {
    id: "user-7",
    name: "David Miller",
    email: "david.miller@nexicus.com",
    role: "Editor",
    status: "Active",
    joinDate: "2023-12-18",
    colorIndex: 6
  },
  {
    id: "user-8",
    name: "Rachel Green",
    email: "rachel.green@nexicus.com",
    role: "Viewer",
    status: "Pending",
    joinDate: "2024-01-08",
    colorIndex: 7
  },
  {
    id: "user-9",
    name: "James Wilson",
    email: "james.wilson@nexicus.com",
    role: "Editor",
    status: "Inactive",
    joinDate: "2024-01-22",
    colorIndex: 0
  },
  {
    id: "user-10",
    name: "Olivia Martinez",
    email: "olivia.m@nexicus.com",
    role: "Manager",
    status: "Active",
    joinDate: "2024-02-14",
    colorIndex: 1
  },
  {
    id: "user-11",
    name: "Daniel Brown",
    email: "daniel.brown@nexicus.com",
    role: "Viewer",
    status: "Active",
    joinDate: "2024-02-28",
    colorIndex: 2
  },
  {
    id: "user-12",
    name: "Sophia Anderson",
    email: "sophia.a@nexicus.com",
    role: "Admin",
    status: "Active",
    joinDate: "2024-03-05",
    colorIndex: 3
  },
  {
    id: "user-13",
    name: "Lucas Garcia",
    email: "lucas.garcia@nexicus.com",
    role: "Editor",
    status: "Active",
    joinDate: "2024-03-19",
    colorIndex: 4
  },
  {
    id: "user-14",
    name: "Mia Robinson",
    email: "mia.robinson@nexicus.com",
    role: "Viewer",
    status: "Pending",
    joinDate: "2024-04-02",
    colorIndex: 5
  },
  {
    id: "user-15",
    name: "Ethan White",
    email: "ethan.white@nexicus.com",
    role: "Manager",
    status: "Inactive",
    joinDate: "2024-04-18",
    colorIndex: 6
  },
  {
    id: "user-16",
    name: "Charlotte Harris",
    email: "charlotte.h@nexicus.com",
    role: "Editor",
    status: "Active",
    joinDate: "2024-05-09",
    colorIndex: 7
  },
  {
    id: "user-17",
    name: "William Clark",
    email: "william.clark@nexicus.com",
    role: "Viewer",
    status: "Active",
    joinDate: "2024-05-23",
    colorIndex: 0
  },
  {
    id: "user-18",
    name: "Ava Lewis",
    email: "ava.lewis@nexicus.com",
    role: "Manager",
    status: "Active",
    joinDate: "2024-06-11",
    colorIndex: 1
  },
  {
    id: "user-19",
    name: "Benjamin Lee",
    email: "benjamin.lee@nexicus.com",
    role: "Editor",
    status: "Pending",
    joinDate: "2024-06-30",
    colorIndex: 2
  },
  {
    id: "user-20",
    name: "Amelia Walker",
    email: "amelia.walker@nexicus.com",
    role: "Viewer",
    status: "Inactive",
    joinDate: "2024-07-14",
    colorIndex: 3
  },
  {
    id: "user-21",
    name: "Henry Hall",
    email: "henry.hall@nexicus.com",
    role: "Admin",
    status: "Active",
    joinDate: "2024-08-01",
    colorIndex: 4
  },
  {
    id: "user-22",
    name: "Chloe Allen",
    email: "chloe.allen@nexicus.com",
    role: "Editor",
    status: "Active",
    joinDate: "2024-08-20",
    colorIndex: 5
  }
];

/**
 * Retrieve user list from localStorage with fallback to default INITIAL_USERS
 * @returns {Array} Array of user objects
 */
export const getStoredUsers = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_USERS));
      return INITIAL_USERS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_USERS));
      return INITIAL_USERS;
    }
    return parsed;
  } catch (err) {
    console.error("Failed to parse stored users, resetting to default:", err);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_USERS));
    return INITIAL_USERS;
  }
};

/**
 * Persist user list into localStorage
 * @param {Array} users Array of user objects
 */
export const saveStoredUsers = (users) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch (err) {
    console.error("Failed to save users to localStorage:", err);
  }
};

/**
 * Helper to get user initials (e.g. "Sarah Wilson" -> "SW")
 */
export const getInitials = (name = "") => {
  const parts = name.trim().split(" ");
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || "U";
};

/**
 * Helper to format date strings into human-readable format (e.g. "Apr 12, 2023")
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return "N/A";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  } catch {
    return dateStr;
  }
};

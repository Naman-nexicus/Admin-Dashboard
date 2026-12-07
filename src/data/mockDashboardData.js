/**
 * Centralized Mock Data for Nexicus Admin Dashboard
 * Provides structured, internally consistent mock data for various time ranges
 * and recent user/system activities.
 */

export const mockDashboardData = {
  "7d": {
    stats: {
      revenue: {
        current: 11420,
        previous: 10150,
        change: "+12.5%"
      },
      users: {
        current: 620,
        previous: 573,
        change: "+8.2%"
      },
      orders: {
        current: 310,
        previous: 269,
        change: "+15.3%"
      },
      growth: {
        current: 18.2,
        previous: 17.3,
        change: "+5.4%"
      }
    },
    revenueChart: [
      { name: "Mon", revenue: 1450 },
      { name: "Tue", revenue: 1820 },
      { name: "Wed", revenue: 1390 },
      { name: "Thu", revenue: 2100 },
      { name: "Fri", revenue: 1950 },
      { name: "Sat", revenue: 1260 },
      { name: "Sun", revenue: 1450 }
    ],
    comparisonLabel: "from last week"
  },
  "30d": {
    stats: {
      revenue: {
        current: 45230,
        previous: 40200,
        change: "+12.5%"
      },
      users: {
        current: 2450,
        previous: 2264,
        change: "+8.2%"
      },
      orders: {
        current: 1250,
        previous: 1084,
        change: "+15.3%"
      },
      growth: {
        current: 24.8,
        previous: 23.5,
        change: "+5.4%"
      }
    },
    revenueChart: [
      { name: "Jan", revenue: 22000 },
      { name: "Feb", revenue: 34000 },
      { name: "Mar", revenue: 26000 },
      { name: "Apr", revenue: 41000 },
      { name: "May", revenue: 29000 },
      { name: "Jun", revenue: 48000 },
      { name: "Jul", revenue: 38000 },
      { name: "Aug", revenue: 52000 },
      { name: "Sep", revenue: 33000 },
      { name: "Oct", revenue: 45230 },
      { name: "Nov", revenue: 28000 },
      { name: "Dec", revenue: 42000 }
    ],
    comparisonLabel: "from last month"
  },
  "90d": {
    stats: {
      revenue: {
        current: 138750,
        previous: 121500,
        change: "+14.2%"
      },
      users: {
        current: 7120,
        previous: 6480,
        change: "+9.9%"
      },
      orders: {
        current: 3890,
        previous: 3350,
        change: "+16.1%"
      },
      growth: {
        current: 31.5,
        previous: 29.5,
        change: "+6.8%"
      }
    },
    revenueChart: [
      { name: "W1-2", revenue: 21500 },
      { name: "W3-4", revenue: 24200 },
      { name: "W5-6", revenue: 21800 },
      { name: "W7-8", revenue: 26400 },
      { name: "W9-10", revenue: 22900 },
      { name: "W11-12", revenue: 21950 }
    ],
    comparisonLabel: "from last quarter"
  }
};

export const recentActivities = [
  {
    id: "act-1",
    title: "New user registered",
    description: "John Smith",
    timeAgo: "2 min ago",
    type: "user"
  },
  {
    id: "act-2",
    title: "New order received",
    description: "Order #1024",
    timeAgo: "15 min ago",
    type: "order"
  },
  {
    id: "act-3",
    title: "Payment completed",
    description: "₹450.00",
    timeAgo: "1 hour ago",
    type: "payment"
  },
  {
    id: "act-4",
    title: "New user registered",
    description: "Sarah Wilson",
    timeAgo: "3 hours ago",
    type: "user"
  },
  {
    id: "act-5",
    title: "System backup completed",
    description: "Daily automated snapshot",
    timeAgo: "5 hours ago",
    type: "system"
  }
];

/**
 * Currency formatter with Indian Rupees (INR)
 * @param {number} val
 * @returns {string} e.g. "₹45,230"
 */
export const formatCurrency = (val) => {
  if (typeof val !== "number" || isNaN(val)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    currencyDisplay: "symbol",
    maximumFractionDigits: val % 1 === 0 ? 0 : 2
  }).format(val);
};

/**
 * Standard integer formatter with Indian locale separators
 * @param {number} val
 * @returns {string} e.g. "2,450"
 */
export const formatNumber = (val) => {
  if (typeof val !== "number" || isNaN(val)) return "0";
  return new Intl.NumberFormat("en-IN").format(val);
};

/**
 * Percentage rate formatter with one decimal place
 * @param {number|string} val
 * @returns {string} e.g. "24.8%"
 */
export const formatPercentage = (val) => {
  if (typeof val === "string") return val;
  if (typeof val !== "number" || isNaN(val)) return "0.0%";
  return `${val.toFixed(1)}%`;
};

/**
 * Retrieve dashboard data by range key
 * @param {"7d" | "30d" | "90d"} range
 * @returns {typeof mockDashboardData["30d"]}
 */
export const getDashboardData = (range = "30d") => {
  return mockDashboardData[range] || mockDashboardData["30d"];
};

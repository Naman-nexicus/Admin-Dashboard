/**
 * Centralized Mock Data for Nexicus Analytics Module
 * Provides deterministic, internally consistent analytics datasets across
 * four distinct time ranges: 7d, 30d, 90d, and 1y.
 */

export const mockAnalyticsData = {
  "7d": {
    metrics: {
      totalRevenue: {
        current: 11420,
        previous: 9950,
        change: "+14.8%"
      },
      totalOrders: {
        current: 310,
        previous: 278,
        change: "+11.5%"
      },
      totalUsers: {
        current: 620,
        previous: 572,
        change: "+8.4%"
      },
      averageOrderValue: {
        current: 36.84,
        previous: 35.79,
        change: "+2.9%"
      }
    },
    comparisonLabel: "vs previous 7 days",
    revenueTrend: [
      { date: "Mon", revenue: 1450 },
      { date: "Tue", revenue: 1820 },
      { date: "Wed", revenue: 1390 },
      { date: "Thu", revenue: 2100 },
      { date: "Fri", revenue: 1950 },
      { date: "Sat", revenue: 1260 },
      { date: "Sun", revenue: 1450 }
    ],
    ordersTrend: [
      { date: "Mon", orders: 38 },
      { date: "Tue", orders: 49 },
      { date: "Wed", orders: 36 },
      { date: "Thu", orders: 58 },
      { date: "Fri", orders: 52 },
      { date: "Sat", orders: 35 },
      { date: "Sun", orders: 42 }
    ],
    categoryRevenue: [
      { name: "Electronics", revenue: 4568, percentage: 40, color: "#4f46e5" },
      { name: "Clothing", revenue: 3198, percentage: 28, color: "#0284c7" },
      { name: "Accessories", revenue: 2056, percentage: 18, color: "#10b981" },
      { name: "Home", revenue: 1598, percentage: 14, color: "#f59e0b" }
    ]
  },

  "30d": {
    metrics: {
      totalRevenue: {
        current: 45230,
        previous: 39800,
        change: "+13.6%"
      },
      totalOrders: {
        current: 1250,
        previous: 1120,
        change: "+11.6%"
      },
      totalUsers: {
        current: 2450,
        previous: 2260,
        change: "+8.4%"
      },
      averageOrderValue: {
        current: 36.18,
        previous: 35.53,
        change: "+1.8%"
      }
    },
    comparisonLabel: "vs previous month",
    revenueTrend: [
      { date: "Day 1-5", revenue: 6800 },
      { date: "Day 6-10", revenue: 7950 },
      { date: "Day 11-15", revenue: 7120 },
      { date: "Day 16-20", revenue: 8460 },
      { date: "Day 21-25", revenue: 7200 },
      { date: "Day 26-30", revenue: 7700 }
    ],
    ordersTrend: [
      { date: "Day 1-5", orders: 185 },
      { date: "Day 6-10", orders: 220 },
      { date: "Day 11-15", orders: 198 },
      { date: "Day 16-20", orders: 235 },
      { date: "Day 21-25", orders: 202 },
      { date: "Day 26-30", orders: 210 }
    ],
    categoryRevenue: [
      { name: "Electronics", revenue: 18544, percentage: 41, color: "#4f46e5" },
      { name: "Clothing", revenue: 12664, percentage: 28, color: "#0284c7" },
      { name: "Accessories", revenue: 7689, percentage: 17, color: "#10b981" },
      { name: "Home", revenue: 6333, percentage: 14, color: "#f59e0b" }
    ]
  },

  "90d": {
    metrics: {
      totalRevenue: {
        current: 138750,
        previous: 119400,
        change: "+16.2%"
      },
      totalOrders: {
        current: 3890,
        previous: 3390,
        change: "+14.7%"
      },
      totalUsers: {
        current: 7120,
        previous: 6420,
        change: "+10.9%"
      },
      averageOrderValue: {
        current: 35.67,
        previous: 35.22,
        change: "+1.3%"
      }
    },
    comparisonLabel: "vs previous quarter",
    revenueTrend: [
      { date: "W1-2", revenue: 21500 },
      { date: "W3-4", revenue: 24200 },
      { date: "W5-6", revenue: 21800 },
      { date: "W7-8", revenue: 26400 },
      { date: "W9-10", revenue: 22900 },
      { date: "W11-12", revenue: 21950 }
    ],
    ordersTrend: [
      { date: "W1-2", orders: 602 },
      { date: "W3-4", orders: 678 },
      { date: "W5-6", orders: 612 },
      { date: "W7-8", orders: 740 },
      { date: "W9-10", orders: 642 },
      { date: "W11-12", orders: 616 }
    ],
    categoryRevenue: [
      { name: "Electronics", revenue: 58275, percentage: 42, color: "#4f46e5" },
      { name: "Clothing", revenue: 37462, percentage: 27, color: "#0284c7" },
      { name: "Accessories", revenue: 23588, percentage: 17, color: "#10b981" },
      { name: "Home", revenue: 19425, percentage: 14, color: "#f59e0b" }
    ]
  },

  "1y": {
    metrics: {
      totalRevenue: {
        current: 542000,
        previous: 465000,
        change: "+16.6%"
      },
      totalOrders: {
        current: 15200,
        previous: 13400,
        change: "+13.4%"
      },
      totalUsers: {
        current: 26800,
        previous: 23100,
        change: "+16.0%"
      },
      averageOrderValue: {
        current: 35.66,
        previous: 34.70,
        change: "+2.8%"
      }
    },
    comparisonLabel: "vs previous year",
    revenueTrend: [
      { date: "Jan", revenue: 38000 },
      { date: "Feb", revenue: 41000 },
      { date: "Mar", revenue: 44500 },
      { date: "Apr", revenue: 42000 },
      { date: "May", revenue: 46000 },
      { date: "Jun", revenue: 49500 },
      { date: "Jul", revenue: 45000 },
      { date: "Aug", revenue: 48000 },
      { date: "Sep", revenue: 43000 },
      { date: "Oct", revenue: 47000 },
      { date: "Nov", revenue: 45230 },
      { date: "Dec", revenue: 52770 }
    ],
    ordersTrend: [
      { date: "Jan", orders: 1060 },
      { date: "Feb", orders: 1140 },
      { date: "Mar", orders: 1250 },
      { date: "Apr", orders: 1180 },
      { date: "May", orders: 1290 },
      { date: "Jun", orders: 1380 },
      { date: "Jul", orders: 1260 },
      { date: "Aug", orders: 1340 },
      { date: "Sep", orders: 1210 },
      { date: "Oct", orders: 1320 },
      { date: "Nov", orders: 1250 },
      { date: "Dec", orders: 1470 }
    ],
    categoryRevenue: [
      { name: "Electronics", revenue: 233060, percentage: 43, color: "#4f46e5" },
      { name: "Clothing", revenue: 146340, percentage: 27, color: "#0284c7" },
      { name: "Accessories", revenue: 86720, percentage: 16, color: "#10b981" },
      { name: "Home", revenue: 75880, percentage: 14, color: "#f59e0b" }
    ]
  }
};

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
 * Safe accessor for analytics data by range
 * @param {"7d" | "30d" | "90d" | "1y"} range
 * @returns {typeof mockAnalyticsData["30d"]}
 */
export const getAnalyticsData = (range = "30d") => {
  return mockAnalyticsData[range] || mockAnalyticsData["30d"];
};

import { useState } from "react";
import StatCard from "../Components/StatCard";
import RevenueChart from "../Components/RevenueChart";
import RecentActivity from "../Components/RecentActivity";
import {
  Users,
  IndianRupee,
  ShoppingCart,
  TrendingUp,
  Calendar
} from "lucide-react";
import {
  getDashboardData,
  recentActivities,
  formatCurrency,
  formatNumber,
  formatPercentage
} from "../data/mockDashboardData";

function Dashboard() {
  const [dateRange, setDateRange] = useState("30d");

  const currentData = getDashboardData(dateRange);
  const { stats, revenueChart, comparisonLabel } = currentData;

  const getRangeSubtitle = (range) => {
    switch (range) {
      case "7d":
        return "Daily";
      case "90d":
        return "Quarterly";
      case "30d":
      default:
        return "Monthly";
    }
  };

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>

        <div className="date-filter-wrapper">
          <Calendar size={16} className="date-filter-icon" />
          <select
            className="date-select"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            aria-label="Filter by date range"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats.revenue.current)}
          change={stats.revenue.change}
          comparisonLabel={comparisonLabel}
          icon={<IndianRupee />}
        />

        <StatCard
          title="Total Users"
          value={formatNumber(stats.users.current)}
          change={stats.users.change}
          comparisonLabel={comparisonLabel}
          icon={<Users />}
        />

        <StatCard
          title="Total Orders"
          value={formatNumber(stats.orders.current)}
          change={stats.orders.change}
          comparisonLabel={comparisonLabel}
          icon={<ShoppingCart />}
        />

        <StatCard
          title="Growth Rate"
          value={formatPercentage(stats.growth.current)}
          change={stats.growth.change}
          comparisonLabel={comparisonLabel}
          icon={<TrendingUp />}
        />
      </div>

      <div className="content-grid">
        <RevenueChart
          data={revenueChart}
          timeRangeLabel={getRangeSubtitle(dateRange)}
        />

        <RecentActivity activities={recentActivities} />
      </div>
    </>
  );
}

export default Dashboard;

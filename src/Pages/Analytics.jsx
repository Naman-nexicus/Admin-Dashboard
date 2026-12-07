import { useState } from "react";
import {
  IndianRupee,
  ShoppingBag,
  Users,
  CreditCard,
  Calendar,
  Download,
  CheckCircle2,
  X
} from "lucide-react";
import StatCard from "../Components/StatCard";
import AnalyticsRevenueChart from "../Components/AnalyticsRevenueChart";
import OrdersAnalyticsChart from "../Components/OrdersAnalyticsChart";
import CategoryRevenueChart from "../Components/CategoryRevenueChart";
import {
  getAnalyticsData,
  formatCurrency,
  formatNumber
} from "../data/mockAnalyticsData";

function Analytics() {
  const [dateRange, setDateRange] = useState("30d");
  const [toast, setToast] = useState(null);

  const analyticsData = getAnalyticsData(dateRange);
  const { metrics, comparisonLabel, revenueTrend, ordersTrend, categoryRevenue } =
    analyticsData;

  const getRangeLabel = (range) => {
    switch (range) {
      case "7d":
        return "Daily";
      case "90d":
        return "Quarterly";
      case "1y":
        return "Annual";
      case "30d":
      default:
        return "Monthly";
    }
  };

  const handleExport = () => {
    const rangeName =
      dateRange === "7d"
        ? "Last 7 Days"
        : dateRange === "90d"
        ? "Last 90 Days"
        : dateRange === "1y"
        ? "Last 12 Months"
        : "Last 30 Days";

    setToast(`Analytics dataset for "${rangeName}" exported successfully.`);
    setTimeout(() => {
      setToast(null);
    }, 3500);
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

      {/* Header with Title and Controls */}
      <div className="dashboard-heading">
        <div>
          <h1>Analytics & Reports</h1>
          <p>Comprehensive business performance, sales metrics, and product breakdown.</p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          {/* Interactive Date Range Selector */}
          <div className="date-filter-wrapper">
            <Calendar size={16} className="date-filter-icon" />
            <select
              className="date-select"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              aria-label="Filter analytics by date range"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="1y">Last 12 Months</option>
            </select>
          </div>

          <button
            className="date-btn"
            type="button"
            onClick={handleExport}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
          >
            <Download size={15} />
            <span>Export Data</span>
          </button>
        </div>
      </div>

      <div className="page-content">
        {/* 4 Analytics Summary Cards */}
        <div className="stats-grid" style={{ padding: 0, marginBottom: "25px" }}>
          <StatCard
            title="Total Revenue"
            value={formatCurrency(metrics.totalRevenue.current)}
            change={metrics.totalRevenue.change}
            comparisonLabel={comparisonLabel}
            icon={<IndianRupee />}
          />

          <StatCard
            title="Total Orders"
            value={formatNumber(metrics.totalOrders.current)}
            change={metrics.totalOrders.change}
            comparisonLabel={comparisonLabel}
            icon={<ShoppingBag />}
          />

          <StatCard
            title="Total Users"
            value={formatNumber(metrics.totalUsers.current)}
            change={metrics.totalUsers.change}
            comparisonLabel={comparisonLabel}
            icon={<Users />}
          />

          <StatCard
            title="Average Order Value"
            value={formatCurrency(metrics.averageOrderValue.current)}
            change={metrics.averageOrderValue.change}
            comparisonLabel={comparisonLabel}
            icon={<CreditCard />}
          />
        </div>

        {/* 2 Side-by-Side Charts: Revenue Trend & Orders Volume */}
        <div className="analytics-charts-grid">
          <AnalyticsRevenueChart
            data={revenueTrend}
            timeRangeLabel={getRangeLabel(dateRange)}
          />

          <OrdersAnalyticsChart
            data={ordersTrend}
            timeRangeLabel={getRangeLabel(dateRange)}
          />
        </div>

        {/* Category Revenue Distribution */}
        <div style={{ marginTop: "25px" }}>
          <CategoryRevenueChart data={categoryRevenue} />
        </div>
      </div>
    </>
  );
}

export default Analytics;

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

const RevenueTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const val = payload[0].value;
    return (
      <div className="recharts-custom-tooltip">
        <p className="tooltip-label">{label}</p>
        <p className="tooltip-value" style={{ color: "#4f46e5" }}>
          ₹{val.toLocaleString("en-IN")}
        </p>
      </div>
    );
  }
  return null;
};

function AnalyticsRevenueChart({ data, timeRangeLabel = "Monthly" }) {
  if (!data || data.length === 0) {
    return (
      <div className="panel chart-panel">
        <div className="panel-header">
          <h3>Revenue Trend</h3>
          <p>No revenue trend data available for this period.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="panel chart-panel">
      <div className="panel-header">
        <div>
          <h3>Revenue Trend</h3>
          <p>{timeRangeLabel} revenue trajectory</p>
        </div>
      </div>

      <div style={{ width: "100%", height: 260, marginTop: "16px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="analyticsRevenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle, #f1f5f9)" />
            <XAxis
              dataKey="date"
              axisLine={{ stroke: "var(--border-default, #e2e8f0)" }}
              tickLine={false}
              tick={{ fill: "var(--text-muted, #94a3b8)", fontSize: 11, fontWeight: 500 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--text-muted, #94a3b8)", fontSize: 11, fontWeight: 500 }}
              tickFormatter={(val) =>
                val >= 1000 ? `₹${(val / 1000).toFixed(0)}k` : `₹${val}`
              }
            />
            <Tooltip content={<RevenueTooltip />} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#4f46e5"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#analyticsRevenueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AnalyticsRevenueChart;

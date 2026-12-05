import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const val = payload[0].value;
    return (
      <div className="recharts-custom-tooltip">
        <p className="tooltip-label">{label}</p>
        <p className="tooltip-value">₹{val.toLocaleString("en-IN")}</p>
      </div>
    );
  }
  return null;
};

function RevenueChart({ data, timeRangeLabel = "Monthly" }) {
  if (!data || data.length === 0) {
    return (
      <div className="panel chart-panel">
        <div className="panel-header">
          <h3>Revenue Overview</h3>
          <p>No revenue data available for this period.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="panel chart-panel">
      <div className="panel-header">
        <div>
          <h3>Revenue Overview</h3>
          <p>{timeRangeLabel} revenue performance</p>
        </div>
      </div>

      <div style={{ width: "100%", height: 260, marginTop: "16px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle, #f1f5f9)" />
            <XAxis
              dataKey="name"
              axisLine={{ stroke: "var(--border-default, #e2e8f0)" }}
              tickLine={false}
              tick={{ fill: "var(--text-muted, #94a3b8)", fontSize: 11, fontWeight: 500 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--text-muted, #94a3b8)", fontSize: 11, fontWeight: 500 }}
              tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(79, 70, 229, 0.04)" }} />
            <Bar
              dataKey="revenue"
              fill="#6366f1"
              radius={[5, 5, 0, 0]}
              activeBar={{ fill: "#4f46e5" }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RevenueChart;

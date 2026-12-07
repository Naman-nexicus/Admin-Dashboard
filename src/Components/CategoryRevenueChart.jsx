import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

const CategoryTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="recharts-custom-tooltip">
        <p className="tooltip-label">{data.name}</p>
        <p className="tooltip-value" style={{ color: data.color }}>
          ₹{data.revenue.toLocaleString("en-IN")}{" "}
          <span style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: "normal" }}>
            ({data.percentage}%)
          </span>
        </p>
      </div>
    );
  }
  return null;
};

function CategoryRevenueChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="panel chart-panel">
        <div className="panel-header">
          <h3>Revenue by Category</h3>
          <p>No category breakdown available for this period.</p>
        </div>
      </div>
    );
  }

  const totalRevenue = data.reduce((acc, item) => acc + item.revenue, 0);

  return (
    <div className="panel chart-panel">
      <div className="panel-header">
        <div>
          <h3>Revenue by Category</h3>
          <p>Product category distribution and sales share</p>
        </div>
      </div>

      <div className="category-analytics-layout">
        {/* Donut Chart */}
        <div style={{ width: "100%", height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip content={<CategoryTooltip />} />
              <Pie
                data={data}
                dataKey="revenue"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={88}
                paddingAngle={4}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                formatter={(value) => (
                  <span style={{ fontSize: "12px", color: "var(--text-secondary, #64748b)", fontWeight: 500 }}>
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Category Progress Breakdown */}
        <div className="category-breakdown-list">
          {data.map((item) => (
            <div key={item.name} className="category-item-row">
              <div className="category-item-top">
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor: item.color
                    }}
                  />
                  <strong style={{ fontSize: "13px", color: "var(--text-primary, #1e293b)" }}>
                    {item.name}
                  </strong>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--text-primary, #1e293b)" }}>
                    ₹{item.revenue.toLocaleString("en-IN")}
                  </span>
                  <small style={{ marginLeft: "6px", color: "var(--text-muted, #94a3b8)", fontSize: "11px" }}>
                    ({item.percentage}%)
                  </small>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="category-progress-track">
                <div
                  className="category-progress-fill"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color
                  }}
                />
              </div>
            </div>
          ))}

          <div className="category-total-footer">
            <span style={{ fontSize: "12px", color: "var(--text-secondary, #64748b)" }}>
              Total Period Revenue:
            </span>
            <strong style={{ fontSize: "14px", color: "var(--text-primary, #1e293b)", fontWeight: 700 }}>
              ₹{totalRevenue.toLocaleString("en-IN")}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CategoryRevenueChart;

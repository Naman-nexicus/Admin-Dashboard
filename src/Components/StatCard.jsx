import { TrendingUp, TrendingDown } from "lucide-react";

function StatCard({
  title,
  value,
  change,
  icon,
  comparisonLabel = "from last month"
}) {
  const isPositive = typeof change === "string" ? !change.startsWith("-") : change >= 0;

  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-title">{title}</span>
        <div className="stat-icon">{icon}</div>
      </div>

      <h2 className="stat-value">{value}</h2>

      <div className="stat-bottom">
        <span className={`stat-badge ${isPositive ? "positive" : "negative"}`}>
          {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          <span>{change}</span>
        </span>
        <span className="stat-comparison">{comparisonLabel}</span>
      </div>
    </div>
  );
}

export default StatCard;

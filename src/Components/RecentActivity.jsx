import { ArrowUpRight, UserPlus, ShoppingBag, CreditCard, ShieldCheck } from "lucide-react";

function RecentActivity({ activities = [] }) {
  const getIconConfig = (type) => {
    switch (type) {
      case "user":
        return {
          icon: <UserPlus size={16} />,
          bg: "#eef2ff",
          color: "#4f46e5"
        };
      case "order":
        return {
          icon: <ShoppingBag size={16} />,
          bg: "#e0f2fe",
          color: "#0284c7"
        };
      case "payment":
        return {
          icon: <CreditCard size={16} />,
          bg: "#dcfce7",
          color: "#16a34a"
        };
      case "system":
        return {
          icon: <ShieldCheck size={16} />,
          bg: "#fef3c7",
          color: "#d97706"
        };
      default:
        return {
          icon: <ArrowUpRight size={16} />,
          bg: "#f1f5f9",
          color: "#64748b"
        };
    }
  };

  return (
    <div className="panel activity-panel">
      <div className="panel-header">
        <div>
          <h3>Recent Activity</h3>
          <p>Real-time system events & user actions</p>
        </div>
      </div>

      {activities.length === 0 ? (
        <p className="empty-notice">No recent activity to display.</p>
      ) : (
        <div className="activity-list">
          {activities.map((item) => {
            const config = getIconConfig(item.type);
            return (
              <div className="activity-item" key={item.id}>
                <div
                  className="activity-icon-wrap"
                  style={{ backgroundColor: config.bg, color: config.color }}
                >
                  {config.icon}
                </div>
                <div className="activity-info">
                  <strong className="activity-title">{item.title}</strong>
                  <span className="activity-desc">{item.description}</span>
                </div>
                <span className="activity-time">{item.timeAgo}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default RecentActivity;

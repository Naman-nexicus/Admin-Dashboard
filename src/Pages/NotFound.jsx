import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";

function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-card">
        <div style={{ display: "inline-flex", padding: "14px", background: "#fef2f2", color: "#ef4444", borderRadius: "50%", marginBottom: "16px" }}>
          <AlertCircle size={40} />
        </div>
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/dashboard" className="login-btn not-found-btn">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFound;

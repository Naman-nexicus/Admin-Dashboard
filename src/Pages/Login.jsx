import { useState } from "react";
import { Link } from "react-router-dom";
import { Lock, Mail, Eye, EyeOff, ShieldCheck } from "lucide-react";

function Login({ onLogin, isAuthenticated }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo-wrap">
            <div className="login-logo">N</div>
          </div>
          <h1>Welcome back</h1>
          <p className="login-subtitle">
            Sign in to manage your Nexicus workspace
          </p>
        </div>

        <div className="demo-notice">
          <ShieldCheck size={16} />
          <span>Demo Environment: Any email & password will grant access.</span>
        </div>

        {isAuthenticated && (
          <div style={{ marginBottom: "16px", textAlign: "center" }}>
            <Link
              to="/dashboard"
              style={{
                fontSize: "13px",
                color: "#4f46e5",
                textDecoration: "none",
                fontWeight: "600"
              }}
            >
              Active session detected &rarr; Go to Dashboard
            </Link>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onLogin();
          }}
          className="login-form"
        >
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <div className="input-box">
              <Mail size={16} className="input-icon" />
              <input
                id="login-email"
                type="email"
                placeholder="name@company.com"
                defaultValue="admin@nexicus.com"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <div className="input-box">
              <Lock size={16} className="input-icon" />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                defaultValue="admin123"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button className="login-btn" type="submit">
            Sign In to Nexicus
          </button>
        </form>

        <p className="login-footer">
          © 2026 Nexicus SaaS Systems. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default Login;

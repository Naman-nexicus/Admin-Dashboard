
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";




import "./App.css";

import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import Users from "./Pages/Users";
import Analytics from "./Pages/Analytics";
import Settings from "./Pages/Settings";
import NotFound from "./Pages/NotFound";
import DashboardLayout from "./Components/DashboardLayout";
import { getStoredAppearance } from "./data/mockSettingsData";

function AppRoutes() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("nexicus_auth") !== "false";
  });

  useEffect(() => {
    const appearance = getStoredAppearance();
    document.documentElement.setAttribute("data-theme", appearance.theme || "light");
    document.documentElement.setAttribute("data-density", appearance.density || "comfortable");
  }, []);

  const handleLogin = () => {
    localStorage.setItem("nexicus_auth", "true");
    setIsAuthenticated(true);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    localStorage.setItem("nexicus_auth", "false");
    setIsAuthenticated(false);
    navigate("/login");
  };

  return (
    <Routes>
      {/* Login Route */}
      <Route
        path="/login"
        element={<Login onLogin={handleLogin} isAuthenticated={isAuthenticated} />}
      />

      {/* Authenticated Dashboard Pages wrapped in DashboardLayout */}
      <Route
        element={
          isAuthenticated ? (
            <DashboardLayout onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      {/* Root redirect */}
      <Route
        path="/"
        element={
          <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
        }
      />

      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;

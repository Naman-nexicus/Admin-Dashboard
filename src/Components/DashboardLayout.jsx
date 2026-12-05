import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function DashboardLayout({ onLogout }) {
  return (
    <div className="dashboard-layout">
      <Sidebar onLogout={onLogout} />
      <main className="main-content">
        <Navbar />
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;

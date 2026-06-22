import { Outlet } from "react-router-dom";
import { Sidebar } from "../components/Sidebar";
import { Header  } from "../components/Header";
import { useState } from "react";

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  return (
    <div className="relative flex h-screen bg-bg overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,9,20,0.14),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(0,191,255,0.075),transparent_24%)]" />
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}>
        <Header onMenuClick={() => setSidebarOpen(o => !o)} />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

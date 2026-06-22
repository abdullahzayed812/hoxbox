import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./stores/authStore";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { LoginPage }      from "./pages/LoginPage";
import { OverviewPage }   from "./pages/OverviewPage";
import { UsersPage }      from "./pages/UsersPage";
import { SeriesPage }     from "./pages/SeriesPage";
import { EpisodesPage }   from "./pages/EpisodesPage";
import { AnalyticsPage }  from "./pages/AnalyticsPage";
import { SettingsPage }   from "./pages/SettingsPage";
import { CoinsPage }      from "./pages/CoinsPage";

function RequireAuth({ children }: { children: React.ReactNode }) {
  const token = useAuthStore(s => s.token);
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={
        <RequireAuth>
          <DashboardLayout />
        </RequireAuth>
      }>
        <Route index element={<OverviewPage />} />
        <Route path="users"     element={<UsersPage />} />
        <Route path="series"    element={<SeriesPage />} />
        <Route path="episodes"  element={<EpisodesPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="coins"     element={<CoinsPage />} />
        <Route path="settings"  element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

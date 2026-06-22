/**
 * HOXBOX - Admin Dashboard Main App
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';

// Import Components
import { StatsCard } from './components/AdminComponents';

// Import Views
import { UsersManager } from './features/users/views/UsersManager';
import { SeriesManager } from './features/dramas/views/SeriesManager';
import { AnalyticsDashboard } from './features/analytics/views/AnalyticsDashboard';
import { AdsManager } from './features/ads/views/AdsManager';
import { SettingsManager } from './features/settings/views/SettingsManager';
import { NotificationsManager } from './features/notifications/views/NotificationsManager';
import { SystemHealth } from './features/system-health/views/SystemHealth';
import { FraudDetection } from './features/fraud/views/FraudDetection';
import { AuditLogs } from './features/audit/views/AuditLogs';
import { RolesManager } from './features/roles/views/RolesManager';
import { MediaLibrary } from './features/media/views/MediaLibrary';
import { BannersManager } from './features/banners/views/BannersManager';
import { EpisodesManager } from './features/episodes/views/EpisodesManager';

// Navigation Items
const navItems = [
  { path: '/', icon: '📊', label: 'Dashboard', component: AnalyticsDashboard },
  { path: '/users', icon: '👥', label: 'Users' },
  { path: '/dramas', icon: '🎭', label: 'Series' },
  { path: '/episodes', icon: '🎬', label: 'Episodes' },
  { path: '/ads', icon: '📢', label: 'Ads' },
  { path: '/banners', icon: '🎨', label: 'Banners' },
  { path: '/media', icon: '🖼️', label: 'Media' },
  { path: '/notifications', icon: '🔔', label: 'Notifications' },
  { path: '/analytics', icon: '📈', label: 'Analytics' },
  { path: '/fraud', icon: '🔒', label: 'Fraud' },
  { path: '/audit', icon: '📋', label: 'Audit Logs' },
  { path: '/roles', icon: '👑', label: 'Roles' },
  { path: '/settings', icon: '⚙️', label: 'Settings' },
  { path: '/health', icon: '💚', label: 'Health' },
];

// Sidebar Component
const Sidebar: React.FC = () => {
  const location = useLocation();
  
  return (
    <aside style={styles.sidebar}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>🎭</span>
        <span style={styles.logoText}>HOXBOX Admin</span>
      </div>
      
      <nav style={styles.nav}>
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            style={[
              styles.navItem,
              location.pathname === item.path && styles.navItemActive
            ]}
          >
            <span style={styles.navIcon}>{item.icon}</span>
            <span style={styles.navLabel}>{item.label}</span>
          </Link>
        ))}
      </nav>
      
      <div style={styles.sidebarFooter}>
        <Link to="/" style={styles.footerLink}>🏠 Back to App</Link>
        <button style={styles.logoutBtn}>🚪 Logout</button>
      </div>
    </aside>
  );
};

// Main Layout
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={styles.layout}>
    <Sidebar />
    <main style={styles.main}>
      {children}
    </main>
  </div>
);

// Route Wrapper
const RouteWrapper: React.FC<{ component: React.FC }> = ({ component: Component }) => (
  <Layout><Component /></Layout>
);

// Main App
export const AdminDashboard: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RouteWrapper component={AnalyticsDashboard} />} />
        <Route path="/users" element={<RouteWrapper component={UsersManager} />} />
        <Route path="/dramas" element={<RouteWrapper component={SeriesManager} />} />
        <Route path="/episodes" element={<RouteWrapper component={EpisodesManager} />} />
        <Route path="/ads" element={<RouteWrapper component={AdsManager} />} />
        <Route path="/banners" element={<RouteWrapper component={BannersManager} />} />
        <Route path="/media" element={<RouteWrapper component={MediaLibrary} />} />
        <Route path="/notifications" element={<RouteWrapper component={NotificationsManager} />} />
        <Route path="/analytics" element={<RouteWrapper component={AnalyticsDashboard} />} />
        <Route path="/fraud" element={<RouteWrapper component={FraudDetection} />} />
        <Route path="/audit" element={<RouteWrapper component={AuditLogs} />} />
        <Route path="/roles" element={<RouteWrapper component={RolesManager} />} />
        <Route path="/settings" element={<RouteWrapper component={SettingsManager} />} />
        <Route path="/health" element={<RouteWrapper component={SystemHealth} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

// Styles
const styles: any = {
  layout: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#0f172a',
    color: '#e2e8f0',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  sidebar: {
    width: '260px',
    backgroundColor: '#1e293b',
    display: 'flex',
    flexDirection: 'column',
    borderRight: '1px solid #334155',
    position: 'fixed',
    height: '100vh',
    overflowY: 'auto',
  },
  logo: {
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    borderBottom: '1px solid #334155',
  },
  logoIcon: { fontSize: '28px' },
  logoText: { fontSize: '18px', fontWeight: 'bold', color: '#fff' },
  nav: { flex: 1, padding: '12px', overflowY: 'auto' },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    borderRadius: '8px',
    color: '#94a3b8',
    textDecoration: 'none',
    marginBottom: '4px',
    transition: 'all 0.2s',
  },
  navItemActive: {
    backgroundColor: '#3b82f6',
    color: '#fff',
  },
  navIcon: { fontSize: '18px' },
  navLabel: { fontSize: '14px', fontWeight: '500' },
  sidebarFooter: {
    padding: '16px',
    borderTop: '1px solid #334155',
  },
  footerLink: {
    display: 'block',
    padding: '8px',
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '14px',
    marginBottom: '8px',
  },
  logoutBtn: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#dc2626',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  main: {
    flex: 1,
    marginLeft: '260px',
    overflow: 'auto',
    minHeight: '100vh',
  },
};

export default AdminDashboard;
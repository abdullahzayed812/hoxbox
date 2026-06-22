/**
 * HOXBOX - Admin Dashboard System Health Monitor
 */

import React, { useState, useEffect } from 'react';
import { StatsCard, Card, Badge } from '../../components/AdminComponents';

const mockServices = [
  { name: 'API Server', status: 'healthy', uptime: '99.9%', responseTime: '45ms', lastCheck: 'Just now' },
  { name: 'Database', status: 'healthy', uptime: '99.99%', responseTime: '12ms', lastCheck: 'Just now' },
  { name: 'CDN', status: 'healthy', uptime: '99.8%', responseTime: '23ms', lastCheck: 'Just now' },
  { name: 'Video Streaming', status: 'healthy', uptime: '98.5%', responseTime: '156ms', lastCheck: 'Just now' },
  { name: 'Payments', status: 'healthy', uptime: '100%', responseTime: '89ms', lastCheck: 'Just now' },
  { name: 'Auth Service', status: 'warning', uptime: '97.2%', responseTime: '234ms', lastCheck: '5 min ago' },
  { name: 'Search Engine', status: 'healthy', uptime: '99.5%', responseTime: '67ms', lastCheck: 'Just now' },
  { name: 'Notifications', status: 'healthy', uptime: '99.1%', responseTime: '34ms', lastCheck: 'Just now' },
];

const mockMetrics = {
  cpu: 45,
  memory: 62,
  disk: 38,
  network: 28,
};

export const SystemHealth: React.FC = () => {
  const [services, setServices] = useState(mockServices);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return '#22c55e';
      case 'warning': return '#f59e0b';
      case 'critical': return '#ef4444';
      default: return '#94a3b8';
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>System Health</h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>Monitor platform infrastructure status</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: '#94a3b8', fontSize: '14px' }}>
            Last update: {lastUpdate.toLocaleTimeString()}
          </span>
          <button style={{ padding: '8px 16px', backgroundColor: '#3b82f6', border: 'none', borderRadius: '6px', color: '#fff', cursor: 'pointer' }}>
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Overall Status */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatsCard icon="✅" label="All Systems" value="Operational" color="#22c55e" />
        <StatsCard icon="⚡" label="Avg Response" value="78ms" color="#3b82f6" />
        <StatsCard icon="📊" label="Uptime" value="99.4%" color="#8b5cf6" />
        <StatsCard icon="🕐" label="Incidents" value="0" color="#f59e0b" />
      </div>

      {/* System Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        <Card title="Server Metrics">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              { label: 'CPU Usage', value: mockMetrics.cpu, color: '#3b82f6' },
              { label: 'Memory', value: mockMetrics.memory, color: '#8b5cf6' },
              { label: 'Disk I/O', value: mockMetrics.disk, color: '#22c55e' },
              { label: 'Network', value: mockMetrics.network, color: '#f59e0b' },
            ].map((metric, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '14px' }}>{metric.label}</span>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>{metric.value}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', backgroundColor: '#334155', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${metric.value}%`, height: '100%', backgroundColor: metric.color, borderRadius: '4px' }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Quick Stats">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#0f172a', borderRadius: '8px' }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#3b82f6' }}>12,847</div>
              <div style={{ fontSize: '14px', color: '#94a3b8' }}>Active Users</div>
            </div>
            <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#0f172a', borderRadius: '8px' }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#22c55e' }}>234K</div>
              <div style={{ fontSize: '14px', color: '#94a3b8' }}>API Calls/Hour</div>
            </div>
            <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#0f172a', borderRadius: '8px' }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#8b5cf6' }}>45ms</div>
              <div style={{ fontSize: '14px', color: '#94a3b8' }}>Avg Latency</div>
            </div>
            <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#0f172a', borderRadius: '8px' }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#f59e0b' }}>99.9%</div>
              <div style={{ fontSize: '14px', color: '#94a3b8' }}>Uptime</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Services Status */}
      <Card title="Services Status">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>Service</th>
              <th style={{ textAlign: 'left', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>Status</th>
              <th style={{ textAlign: 'right', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>Uptime</th>
              <th style={{ textAlign: 'right', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>Response</th>
              <th style={{ textAlign: 'right', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>Last Check</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service, idx) => (
              <tr key={idx} style={{ borderTop: '1px solid #334155' }}>
                <td style={{ padding: '16px' }}>
                  <span style={{ fontWeight: 600 }}>{service.name}</span>
                </td>
                <td style={{ padding: '16px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: getStatusColor(service.status) }} />
                    <Badge variant={service.status === 'healthy' ? 'success' : 'warning'}>{service.status}</Badge>
                  </span>
                </td>
                <td style={{ padding: '16px', textAlign: 'right', color: '#22c55e' }}>{service.uptime}</td>
                <td style={{ padding: '16px', textAlign: 'right' }}>{service.responseTime}</td>
                <td style={{ padding: '16px', textAlign: 'right', color: '#94a3b8' }}>{service.lastCheck}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default SystemHealth;
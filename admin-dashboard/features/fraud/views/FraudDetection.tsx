/**
 * HOXBOX - Admin Dashboard Fraud Detection
 */

import React, { useState } from 'react';
import { StatsCard, DataTable, Badge, Card } from '../../components/AdminComponents';

const mockAlerts = [
  { id: '1', type: 'suspicious_watch', user: 'user_1234', description: 'Abnormal watch pattern detected', severity: 'high', status: 'pending', detectedAt: '2 hours ago' },
  { id: '2', type: 'coin_farming', user: 'user_5678', description: 'Multiple accounts from same IP', severity: 'medium', status: 'investigating', detectedAt: '5 hours ago' },
  { id: '3', type: 'bot_activity', user: 'user_9012', description: 'Automated bot-like behavior', severity: 'high', status: 'pending', detectedAt: '1 day ago' },
  { id: '4', type: 'payment_fraud', user: 'user_3456', description: 'Suspicious payment attempt', severity: 'critical', status: 'blocked', detectedAt: '1 day ago' },
];

export const FraudDetection: React.FC = () => {
  const [alerts] = useState(mockAlerts);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return '#ef4444';
      case 'high': return '#f59e0b';
      case 'medium': return '#3b82f6';
      default: return '#94a3b8';
    }
  };

  const columns = [
    { key: 'user', label: 'User', render: (v: string) => <span style={{ fontWeight: 600 }}>{v}</span> },
    { key: 'type', label: 'Type', render: (v: string) => <Badge variant="warning">{v.replace('_', ' ')}</Badge> },
    { key: 'description', label: 'Description' },
    { key: 'severity', label: 'Severity', render: (v: string) => (
      <span style={{ padding: '4px 8px', borderRadius: '4px', backgroundColor: getSeverityColor(v) + '20', color: getSeverityColor(v), fontWeight: 600, fontSize: '12px' }}>
        {v.toUpperCase()}
      </span>
    )},
    { key: 'status', label: 'Status', render: (v: string) => (
      <Badge variant={v === 'blocked' ? 'danger' : v === 'investigating' ? 'warning' : 'info'}>{v}</Badge>
    )},
    { key: 'detectedAt', label: 'Detected' },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>Fraud Detection</h1>
      <p style={{ color: '#94a3b8', margin: 0, marginBottom: '24px' }}>Monitor and prevent fraudulent activities</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatsCard icon="🚨" label="Total Alerts" value={alerts.length} color="#ef4444" />
        <StatsCard icon="⏳" label="Pending" value={alerts.filter(a => a.status === 'pending').length} color="#f59e0b" />
        <StatsCard icon="🔍" label="Investigating" value={alerts.filter(a => a.status === 'investigating').length} color="#3b82f6" />
        <StatsCard icon="🛡️" label="Blocked" value={alerts.filter(a => a.status === 'blocked').length} color="#22c55e" />
      </div>

      <Card title="Recent Alerts">
        <DataTable columns={columns} data={alerts} />
      </Card>
    </div>
  );
};

export default FraudDetection;
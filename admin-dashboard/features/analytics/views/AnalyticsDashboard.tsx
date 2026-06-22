/**
 * HOXBOX - Admin Dashboard Analytics
 * Complete Analytics Dashboard
 */

import React, { useState } from 'react';
import { StatsCard, Card, Chart } from '../../components/AdminComponents';

const mockStats = {
  revenue: { value: '$45,230', change: '+12.5%', trend: 'up' },
  users: { value: '12,847', change: '+8.3%', trend: 'up' },
  watchTime: { value: '234K hrs', change: '+15.2%', trend: 'up' },
  engagement: { value: '78%', change: '-2.1%', trend: 'down' },
};

const chartData = {
  daily: [
    { label: 'Mon', value: 65, color: '#3b82f6' },
    { label: 'Tue', value: 78, color: '#3b82f6' },
    { label: 'Wed', value: 72, color: '#3b82f6' },
    { label: 'Thu', value: 85, color: '#3b82f6' },
    { label: 'Fri', value: 92, color: '#3b82f6' },
    { label: 'Sat', value: 88, color: '#3b82f6' },
    { label: 'Sun', value: 95, color: '#3b82f6' },
  ],
  weekly: [
    { label: 'W1', value: 520, color: '#22c55e' },
    { label: 'W2', value: 580, color: '#22c55e' },
    { label: 'W3', value: 540, color: '#22c55e' },
    { label: 'W4', value: 620, color: '#22c55e' },
  ],
  monthly: [
    { label: 'Jan', value: 2200, color: '#f59e0b' },
    { label: 'Feb', value: 2400, color: '#f59e0b' },
    { label: 'Mar', value: 2800, color: '#f59e0b' },
    { label: 'Apr', value: 2600, color: '#f59e0b' },
    { label: 'May', value: 3200, color: '#f59e0b' },
    { label: 'Jun', value: 3500, color: '#f59e0b' },
  ],
};

const topSeries = [
  { rank: 1, title: 'Solo Leveling', world: 'boy', views: '2.5M', growth: '+15%' },
  { rank: 2, title: 'Attack on Titan', world: 'classic', views: '2.1M', growth: '+8%' },
  { rank: 3, title: 'Kawaii Romance', world: 'girl', views: '890K', growth: '+22%' },
  { rank: 4, title: 'Neon Nights', world: 'femboy', views: '650K', growth: '+35%' },
  { rank: 5, title: 'Cyber Warriors', world: 'boy', views: '420K', growth: '+5%' },
];

const worldStats = [
  { world: 'Boy', users: 4520, percentage: 35, color: '#00BFFF' },
  { world: 'Girl', users: 3850, percentage: 30, color: '#FF69B4' },
  { world: 'Femboy', users: 2900, percentage: 23, color: '#B388FF' },
  { world: 'Classic', users: 1577, percentage: 12, color: '#E50914' },
];

export const AnalyticsDashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState('weekly');

  const getChartData = () => {
    switch (timeRange) {
      case 'daily': return chartData.daily;
      case 'weekly': return chartData.weekly;
      case 'monthly': return chartData.monthly;
      default: return chartData.weekly;
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>Analytics Dashboard</h1>
        <p style={{ color: '#94a3b8', margin: 0 }}>Track platform performance and user engagement</p>
      </div>

      {/* Time Range Selector */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {['daily', 'weekly', 'monthly'].map(range => (
          <button key={range} onClick={() => setTimeRange(range)} style={{
            padding: '8px 16px',
            backgroundColor: timeRange === range ? '#3b82f6' : '#334155',
            border: 'none',
            borderRadius: '6px',
            color: '#fff',
            cursor: 'pointer',
            textTransform: 'capitalize',
          }}>
            {range}
          </button>
        ))}
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatsCard icon="💰" label="Revenue" value={mockStats.revenue.value} change={mockStats.revenue.change} color="#22c55e" />
        <StatsCard icon="👥" label="Active Users" value={mockStats.users.value} change={mockStats.users.change} color="#3b82f6" />
        <StatsCard icon="⏱️" label="Watch Time" value={mockStats.watchTime.value} change={mockStats.watchTime.change} color="#8b5cf6" />
        <StatsCard icon="📊" label="Engagement" value={mockStats.engagement.value} change={mockStats.engagement.change} color="#f59e0b" />
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '24px' }}>
        {/* Main Chart */}
        <Card title={`User Activity - ${timeRange.charAt(0).toUpperCase() + timeRange.slice(1)}`}>
          <Chart title="" data={getChartData()} />
        </Card>

        {/* World Distribution */}
        <Card title="World Distribution">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {worldStats.map((item, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: item.color }} />
                    {item.world}
                  </span>
                  <span style={{ color: '#94a3b8' }}>{item.users.toLocaleString()} ({item.percentage}%)</span>
                </div>
                <div style={{ width: '100%', height: '8px', backgroundColor: '#334155', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${item.percentage}%`, height: '100%', backgroundColor: item.color, borderRadius: '4px' }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Series */}
      <Card title="Top Performing Series">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>#</th>
              <th style={{ textAlign: 'left', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>Series</th>
              <th style={{ textAlign: 'left', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>World</th>
              <th style={{ textAlign: 'right', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>Views</th>
              <th style={{ textAlign: 'right', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>Growth</th>
            </tr>
          </thead>
          <tbody>
            {topSeries.map((item, idx) => (
              <tr key={idx} style={{ borderTop: '1px solid #334155' }}>
                <td style={{ padding: '12px', fontWeight: 600 }}>{item.rank}</td>
                <td style={{ padding: '12px', fontWeight: 600 }}>{item.title}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '12px', backgroundColor: item.world === 'boy' ? '#00BFFF20' : item.world === 'girl' ? '#FF69B420' : item.world === 'femboy' ? '#B388FF20' : '#E5091420', color: item.world === 'boy' ? '#00BFFF' : item.world === 'girl' ? '#FF69B4' : item.world === 'femboy' ? '#B388FF' : '#E50914' }}>
                    {item.world}
                  </span>
                </td>
                <td style={{ padding: '12px', textAlign: 'right' }}>{item.views}</td>
                <td style={{ padding: '12px', textAlign: 'right', color: '#22c55e' }}>↑ {item.growth}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default AnalyticsDashboard;
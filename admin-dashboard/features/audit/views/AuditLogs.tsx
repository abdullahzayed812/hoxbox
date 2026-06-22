/**
 * HOXBOX - Admin Dashboard Audit Logs
 */

import React, { useState } from 'react';
import { Card, Badge, SearchInput, Pagination } from '../../components/AdminComponents';

const mockLogs = [
  { id: '1', action: 'USER_LOGIN', user: 'admin@hoxbox.com', details: 'Successful login from 192.168.1.1', timestamp: '2024-06-14 10:30:45' },
  { id: '2', action: 'USER_UPDATE', user: 'admin@hoxbox.com', details: 'Updated user user_1234 coins from 100 to 500', timestamp: '2024-06-14 10:25:30' },
  { id: '3', action: 'SERIES_CREATE', user: 'editor@hoxbox.com', details: 'Created new series "New Drama"', timestamp: '2024-06-14 10:20:15' },
  { id: '4', action: 'USER_BAN', user: 'admin@hoxbox.com', details: 'Banned user spam_user123', timestamp: '2024-06-14 10:15:00' },
  { id: '5', action: 'SETTINGS_UPDATE', user: 'admin@hoxbox.com', details: 'Updated daily bonus from 30 to 50', timestamp: '2024-06-14 09:45:22' },
  { id: '6', action: 'ADS_CREATE', user: 'marketing@hoxbox.com', details: 'Created campaign "Summer Sale"', timestamp: '2024-06-14 09:30:10' },
];

export const AuditLogs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredLogs = mockLogs.filter(log => 
    log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.user.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getActionColor = (action: string) => {
    if (action.includes('DELETE') || action.includes('BAN')) return '#ef4444';
    if (action.includes('CREATE')) return '#22c55e';
    if (action.includes('UPDATE')) return '#3b82f6';
    if (action.includes('LOGIN')) return '#8b5cf6';
    return '#94a3b8';
  };

  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>Audit Logs</h1>
      <p style={{ color: '#94a3b8', margin: 0, marginBottom: '24px' }}>Track all admin actions and system changes</p>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Search logs..." />
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)} style={{ padding: '10px', backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '6px', color: '#fff' }}>
          <option value="all">All Actions</option>
          <option value="USER">User Actions</option>
          <option value="SERIES">Series Actions</option>
          <option value="SETTINGS">Settings</option>
        </select>
      </div>

      <Card>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>Timestamp</th>
              <th style={{ textAlign: 'left', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>Action</th>
              <th style={{ textAlign: 'left', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>User</th>
              <th style={{ textAlign: 'left', padding: '12px', color: '#94a3b8', fontSize: '12px', fontWeight: 600 }}>Details</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log) => (
              <tr key={log.id} style={{ borderTop: '1px solid #334155' }}>
                <td style={{ padding: '16px', fontSize: '13px', color: '#94a3b8' }}>{log.timestamp}</td>
                <td style={{ padding: '16px' }}>
                  <Badge variant="info">{log.action}</Badge>
                </td>
                <td style={{ padding: '16px', fontSize: '13px' }}>{log.user}</td>
                <td style={{ padding: '16px', fontSize: '13px' }}>{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Pagination currentPage={1} totalPages={10} onPageChange={() => {}} />
    </div>
  );
};

export default AuditLogs;
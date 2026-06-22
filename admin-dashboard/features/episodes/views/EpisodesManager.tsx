/**
 * HOXBOX - Admin Dashboard Episodes Manager
 */

import React, { useState } from 'react';
import { DataTable, Modal, FormInput, Button, Badge, Card } from '../../components/AdminComponents';

const mockEpisodes = [
  { id: '1', series: 'Solo Leveling', number: 1, title: 'Awakening', duration: '24:30', views: '125K', status: 'published' },
  { id: '2', series: 'Solo Leveling', number: 2, title: 'The Gate', duration: '23:45', views: '98K', status: 'published' },
  { id: '3', series: 'Solo Leveling', number: 3, title: 'Double Gate', duration: '24:00', views: '87K', status: 'published' },
  { id: '4', series: 'Kawaii Romance', number: 1, title: 'First Meeting', duration: '22:00', views: '45K', status: 'draft' },
];

export const EpisodesManager: React.FC = () => {
  const [episodes] = useState(mockEpisodes);

  const columns = [
    { key: 'series', label: 'Series' },
    { key: 'number', label: '#' },
    { key: 'title', label: 'Title', render: (v: string) => <span style={{ fontWeight: 600 }}>{v}</span> },
    { key: 'duration', label: 'Duration' },
    { key: 'views', label: 'Views' },
    { key: 'status', label: 'Status', render: (v: string) => <Badge variant={v === 'published' ? 'success' : 'warning'}>{v}</Badge> },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>Episodes</h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>Manage series episodes</p>
        </div>
        <Button>➕ Add Episode</Button>
      </div>
      <Card title={`Total Episodes: ${episodes.length}`}>
        <DataTable columns={columns} data={episodes} />
      </Card>
    </div>
  );
};

export default EpisodesManager;
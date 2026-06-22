/**
 * HOXBOX - Admin Dashboard Banners Manager
 */

import React, { useState } from 'react';
import { DataTable, Modal, FormInput, FormSelect, Button, Badge, Card } from '../../components/AdminComponents';

const mockBanners = [
  { id: '1', title: 'Summer Sale', image: '🖼️', position: 'Home Top', world: 'all', status: 'active', clicks: '2.3K', startDate: '2024-06-01', endDate: '2024-06-30' },
  { id: '2', title: 'New Series', image: '🎬', position: 'Home Mid', world: 'boy', status: 'active', clicks: '1.8K', startDate: '2024-06-05', endDate: '2024-06-20' },
  { id: '3', title: 'Coin Bonus', image: '💰', position: 'Home Bottom', world: 'girl', status: 'paused', clicks: '890', startDate: '2024-05-20', endDate: '2024-06-10' },
];

export const BannersManager: React.FC = () => {
  const [banners] = useState(mockBanners);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const columns = [
    { key: 'image', label: '', render: (v: string) => <div style={{ width: '80px', height: '45px', backgroundColor: '#0f172a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>{v}</div> },
    { key: 'title', label: 'Title', render: (v: string) => <span style={{ fontWeight: 600 }}>{v}</span> },
    { key: 'position', label: 'Position' },
    { key: 'world', label: 'World', render: (v: string) => <Badge variant={v === 'all' ? 'info' : 'success'}>{v}</Badge> },
    { key: 'status', label: 'Status', render: (v: string) => <Badge variant={v === 'active' ? 'success' : 'warning'}>{v}</Badge> },
    { key: 'clicks', label: 'Clicks' },
    { key: 'endDate', label: 'Expires' },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>Banners</h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>Manage promotional banners</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>➕ Add Banner</Button>
      </div>
      <DataTable columns={columns} data={banners} />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Banner">
        <FormInput label="Title" value="" onChange={() => {}} required />
        <FormSelect label="Position" value="home" onChange={() => {}} options={[{ value: 'home', label: 'Home Top' }, { value: 'mid', label: 'Home Mid' }, { value: 'bottom', label: 'Home Bottom' }]} />
        <FormSelect label="World" value="all" onChange={() => {}} options={[{ value: 'all', label: 'All Worlds' }, { value: 'boy', label: 'Boy' }, { value: 'girl', label: 'Girl' }, { value: 'femboy', label: 'Femboy' }]} />
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px', justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
          <Button onClick={() => setIsModalOpen(false)}>Create</Button>
        </div>
      </Modal>
    </div>
  );
};

export default BannersManager;
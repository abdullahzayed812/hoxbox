/**
 * HOXBOX - Admin Dashboard Notifications Manager
 */

import React, { useState } from 'react';
import { StatsCard, DataTable, Modal, FormInput, FormSelect, FormTextarea, Button, Badge, SearchInput } from '../../components/AdminComponents';

const mockNotifications = [
  { id: '1', title: 'Summer Sale', message: 'Get 50% off on all gifts!', type: 'promo', sentTo: 'All Users', status: 'sent', sentAt: '2024-06-01', reach: '12,847' },
  { id: '2', title: 'New Series Alert', message: 'Solo Leveling Season 2 is here!', type: 'series', sentTo: 'Boy World', status: 'scheduled', sentAt: '2024-06-05', reach: '4,520' },
  { id: '3', title: 'Coin Bonus', message: 'Double coins this weekend!', type: 'coins', sentTo: 'Active Users', status: 'sent', sentAt: '2024-05-28', reach: '8,234' },
];

export const NotificationsManager: React.FC = () => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'system',
    sentTo: 'all',
  });

  const filtered = notifications.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSend = () => {
    setNotifications([{
      id: String(notifications.length + 1),
      ...formData,
      status: 'sent',
      sentAt: new Date().toISOString().split('T')[0],
      reach: '0',
    }, ...notifications]);
    setIsModalOpen(false);
  };

  const columns = [
    { key: 'title', label: 'Title', render: (v: string, item: any) => (
      <div>
        <div style={{ fontWeight: 600 }}>{v}</div>
        <div style={{ fontSize: '12px', color: '#94a3b8' }}>{item.message}</div>
      </div>
    )},
    { key: 'type', label: 'Type', render: (v: string) => (
      <Badge variant={v === 'promo' ? 'warning' : v === 'series' ? 'info' : 'success'}>{v}</Badge>
    )},
    { key: 'sentTo', label: 'Sent To' },
    { key: 'reach', label: 'Reach' },
    { key: 'status', label: 'Status', render: (v: string) => (
      <Badge variant={v === 'sent' ? 'success' : 'warning'}>{v}</Badge>
    )},
    { key: 'sentAt', label: 'Sent At' },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>Notifications</h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>Send push notifications to users</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>📤 Send Notification</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatsCard icon="📤" label="Sent" value="45" color="#22c55e" />
        <StatsCard icon="📬" label="Received" value="125K" color="#3b82f6" />
        <StatsCard icon="👁️" label="Open Rate" value="68%" color="#8b5cf6" />
        <StatsCard icon="⏰" label="Scheduled" value="3" color="#f59e0b" />
      </div>

      <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Search notifications..." />
      
      <div style={{ marginTop: '20px' }}>
        <DataTable columns={columns} data={filtered} />
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Send Notification">
        <FormInput label="Title" value={formData.title} onChange={(v) => setFormData({ ...formData, title: v })} required />
        <FormTextarea label="Message" value={formData.message} onChange={(v) => setFormData({ ...formData, message: v })} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <FormSelect label="Type" value={formData.type} onChange={(v) => setFormData({ ...formData, type: v })} options={[
            { value: 'system', label: 'System' },
            { value: 'promo', label: 'Promotion' },
            { value: 'series', label: 'New Series' },
            { value: 'coins', label: 'Coins' },
          ]} />
          <FormSelect label="Send To" value={formData.sentTo} onChange={(v) => setFormData({ ...formData, sentTo: v })} options={[
            { value: 'all', label: 'All Users' },
            { value: 'active', label: 'Active Users' },
            { value: 'boy', label: 'Boy World' },
            { value: 'girl', label: 'Girl World' },
            { value: 'femboy', label: 'Femboy World' },
          ]} />
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px', justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
          <Button onClick={handleSend}>Send Now</Button>
        </div>
      </Modal>
    </div>
  );
};

export default NotificationsManager;
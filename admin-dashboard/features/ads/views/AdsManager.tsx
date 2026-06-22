/**
 * HOXBOX - Admin Dashboard Ads Manager
 */

import React, { useState } from 'react';
import { StatsCard, DataTable, Modal, FormInput, FormSelect, FormTextarea, Button, Tabs, Badge, SearchInput } from '../../components/AdminComponents';

const mockAds = [
  { id: '1', title: 'Summer Sale', type: 'banner', position: 'Home Top', status: 'active', impressions: '45K', clicks: '1.2K', ctr: '2.7%', startDate: '2024-06-01', endDate: '2024-06-30' },
  { id: '2', title: 'New Series Promo', type: 'video', position: 'Pre-roll', status: 'active', impressions: '120K', clicks: '3.5K', ctr: '2.9%', startDate: '2024-05-15', endDate: '2024-07-15' },
  { id: '3', title: 'Coin Bonus', type: 'interstitial', position: 'Level Up', status: 'paused', impressions: '28K', clicks: '890', ctr: '3.2%', startDate: '2024-04-01', endDate: '2024-05-01' },
  { id: '4', title: 'Premium Upgrade', type: 'banner', position: 'Player Bottom', status: 'active', impressions: '89K', clicks: '2.1K', ctr: '2.4%', startDate: '2024-06-10', endDate: '2024-08-10' },
];

export const AdsManager: React.FC = () => {
  const [ads, setAds] = useState(mockAds);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    type: 'banner',
    position: 'Home Top',
    status: 'draft',
    startDate: '',
    endDate: '',
  });

  const filteredAds = ads.filter(ad => {
    const matchesSearch = ad.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = selectedTab === 'all' || 
                      (selectedTab === 'active' && ad.status === 'active') ||
                      (selectedTab === 'paused' && ad.status === 'paused');
    return matchesSearch && matchesTab;
  });

  const handleSave = () => {
    setAds([{ id: String(ads.length + 1), ...formData, impressions: '0', clicks: '0', ctr: '0%' }, ...ads]);
    setIsModalOpen(false);
  };

  const handleToggleStatus = (ad: any) => {
    setAds(ads.map(a => a.id === ad.id ? { ...a, status: a.status === 'active' ? 'paused' : 'active' } : a));
  };

  const columns = [
    { key: 'title', label: 'Campaign', render: (v: string, item: any) => (
      <div>
        <div style={{ fontWeight: 600 }}>{v}</div>
        <div style={{ fontSize: '12px', color: '#94a3b8' }}>{item.type} • {item.position}</div>
      </div>
    )},
    { key: 'status', label: 'Status', render: (v: string) => (
      <Badge variant={v === 'active' ? 'success' : v === 'paused' ? 'warning' : 'danger'}>{v}</Badge>
    )},
    { key: 'impressions', label: 'Impressions' },
    { key: 'clicks', label: 'Clicks' },
    { key: 'ctr', label: 'CTR' },
    { key: 'startDate', label: 'Start' },
    { key: 'endDate', label: 'End' },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>Ads Manager</h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>Manage advertising campaigns and placements</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>➕ Create Campaign</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatsCard icon="📢" label="Active Campaigns" value={ads.filter(a => a.status === 'active').length} color="#22c55e" />
        <StatsCard icon="👁️" label="Total Impressions" value="282K" color="#3b82f6" />
        <StatsCard icon="🖱️" label="Total Clicks" value="7.7K" color="#8b5cf6" />
        <StatsCard icon="📈" label="Avg CTR" value="2.7%" color="#f59e0b" />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Tabs tabs={[{ id: 'all', label: 'All' }, { id: 'active', label: 'Active' }, { id: 'paused', label: 'Paused' }]} activeTab={selectedTab} onChange={setSelectedTab} />
        <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Search campaigns..." />
      </div>

      <DataTable columns={columns} data={filteredAds} onEdit={() => {}} onDelete={() => {}} />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Campaign">
        <FormInput label="Campaign Name" value={formData.title} onChange={(v) => setFormData({ ...formData, title: v })} required />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <FormSelect label="Type" value={formData.type} onChange={(v) => setFormData({ ...formData, type: v })} options={[
            { value: 'banner', label: 'Banner' },
            { value: 'video', label: 'Video' },
            { value: 'interstitial', label: 'Interstitial' },
            { value: 'native', label: 'Native' },
          ]} />
          <FormSelect label="Position" value={formData.position} onChange={(v) => setFormData({ ...formData, position: v })} options={[
            { value: 'Home Top', label: 'Home Top' },
            { value: 'Player Bottom', label: 'Player Bottom' },
            { value: 'Pre-roll', label: 'Pre-roll' },
            { value: 'Level Up', label: 'Level Up' },
          ]} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <FormInput label="Start Date" type="date" value={formData.startDate} onChange={(v) => setFormData({ ...formData, startDate: v })} />
          <FormInput label="End Date" type="date" value={formData.endDate} onChange={(v) => setFormData({ ...formData, endDate: v })} />
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px', justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
          <Button onClick={handleSave}>Create Campaign</Button>
        </div>
      </Modal>
    </div>
  );
};

export default AdsManager;
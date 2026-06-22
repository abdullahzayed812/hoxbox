/**
 * HOXBOX - Admin Dashboard Dramas/Series Manager
 * Complete Series Management Interface
 */

import React, { useState } from 'react';
import { StatsCard, DataTable, Modal, FormInput, FormSelect, FormTextarea, Button, Tabs, Badge, SearchInput, Pagination, Card } from '../../components/AdminComponents';

const mockSeries = [
  { id: '1', title: 'Solo Leveling', world: 'boy', thumbnail: '🗡️', episodes: 24, views: '2.5M', likes: '180K', rating: 4.8, status: 'published', createdAt: '2024-01-10' },
  { id: '2', title: 'Kawaii Romance', world: 'girl', thumbnail: '💕', episodes: 12, views: '890K', likes: '95K', rating: 4.5, status: 'published', createdAt: '2024-02-15' },
  { id: '3', title: 'Neon Nights', world: 'femboy', thumbnail: '🌃', episodes: 18, views: '1.2M', likes: '120K', rating: 4.6, status: 'draft', createdAt: '2024-03-01' },
  { id: '4', title: 'Attack on Titan', world: 'classic', thumbnail: '⚔️', episodes: 87, views: '15M', likes: '1.2M', rating: 4.9, status: 'published', createdAt: '2023-06-20' },
  { id: '5', title: 'Cyber Warriors', world: 'boy', thumbnail: '🤖', episodes: 16, views: '650K', likes: '45K', rating: 4.2, status: 'published', createdAt: '2024-02-28' },
];

export const SeriesManager: React.FC = () => {
  const [series, setSeries] = useState(mockSeries);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSeries, setEditingSeries] = useState<any>(null);

  const [formData, setFormData] = useState({
    title: '',
    world: 'classic',
    description: '',
    episodes: 12,
    status: 'draft',
  });

  const filteredSeries = series.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = selectedTab === 'all' || 
                      (selectedTab === 'published' && s.status === 'published') ||
                      (selectedTab === 'draft' && s.status === 'draft');
    return matchesSearch && matchesTab;
  });

  const handleEdit = (item: any) => {
    setEditingSeries(item);
    setFormData({
      title: item.title,
      world: item.world,
      description: '',
      episodes: item.episodes,
      status: item.status,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (item: any) => {
    if (confirm(`Delete "${item.title}"?`)) {
      setSeries(series.filter(s => s.id !== item.id));
    }
  };

  const handleSave = () => {
    if (editingSeries) {
      setSeries(series.map(s => s.id === editingSeries.id ? { ...s, ...formData } : s));
    } else {
      setSeries([{ id: String(series.length + 1), ...formData, thumbnail: '🎬', views: '0', likes: '0', rating: 0, createdAt: new Date().toISOString().split('T')[0] }, ...series]);
    }
    setIsModalOpen(false);
    setEditingSeries(null);
  };

  const columns = [
    { key: 'thumbnail', label: '', render: (v: string) => <span style={{ fontSize: '32px' }}>{v}</span> },
    { key: 'title', label: 'Title', render: (v: string) => <div><div style={{ fontWeight: '600' }}>{v}</div></div> },
    { key: 'world', label: 'World', render: (v: string) => <Badge variant={v === 'boy' ? 'info' : v === 'girl' ? 'warning' : 'success'}>{v}</Badge> },
    { key: 'episodes', label: 'Episodes' },
    { key: 'views', label: 'Views' },
    { key: 'rating', label: 'Rating', render: (v: number) => <span>⭐ {v}</span> },
    { key: 'status', label: 'Status', render: (v: string) => <Badge variant={v === 'published' ? 'success' : 'warning'}>{v}</Badge> },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>Series Management</h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>Manage dramas and series content</p>
        </div>
        <Button onClick={() => { setEditingSeries(null); setFormData({ title: '', world: 'classic', description: '', episodes: 12, status: 'draft' }); setIsModalOpen(true); }}>
          ➕ Add Series
        </Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatsCard icon="📚" label="Total Series" value={series.length} color="#3b82f6" />
        <StatsCard icon="✅" label="Published" value={series.filter(s => s.status === 'published').length} color="#22c55e" />
        <StatsCard icon="📝" label="Drafts" value={series.filter(s => s.status === 'draft').length} color="#f59e0b" />
        <StatsCard icon="👁️" label="Total Views" value="19.2M" color="#8b5cf6" />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Tabs tabs={[{ id: 'all', label: 'All Series' }, { id: 'published', label: 'Published' }, { id: 'draft', label: 'Drafts' }]} activeTab={selectedTab} onChange={setSelectedTab} />
        <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Search series..." />
      </div>

      <DataTable columns={columns} data={filteredSeries} onEdit={handleEdit} onDelete={handleDelete} />
      <Pagination currentPage={1} totalPages={3} onPageChange={() => {}} />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingSeries ? 'Edit Series' : 'Add New Series'}>
        <FormInput label="Title" value={formData.title} onChange={(v) => setFormData({ ...formData, title: v })} required />
        <FormSelect label="World" value={formData.world} onChange={(v) => setFormData({ ...formData, world: v })} options={[
          { value: 'classic', label: 'Classic' },
          { value: 'boy', label: 'Boy Universe' },
          { value: 'girl', label: 'Girl Universe' },
          { value: 'femboy', label: 'Femboy Universe' },
        ]} />
        <FormTextarea label="Description" value={formData.description} onChange={(v) => setFormData({ ...formData, description: v })} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <FormInput label="Episodes" type="number" value={String(formData.episodes)} onChange={(v) => setFormData({ ...formData, episodes: parseInt(v) || 0 })} />
          <FormSelect label="Status" value={formData.status} onChange={(v) => setFormData({ ...formData, status: v })} options={[
            { value: 'draft', label: 'Draft' },
            { value: 'published', label: 'Published' },
          ]} />
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px', justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
          <Button onClick={handleSave}>{editingSeries ? 'Update' : 'Create'}</Button>
        </div>
      </Modal>
    </div>
  );
};

export default SeriesManager;
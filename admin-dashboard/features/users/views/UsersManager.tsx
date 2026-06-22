/**
 * HOXBOX - Admin Dashboard Users Manager
 * Complete User Management Interface
 */

import React, { useState, useEffect } from 'react';
import { StatsCard, DataTable, Modal, FormInput, FormSelect, Button, Tabs, Badge, SearchInput, Pagination } from '../../components/AdminComponents';

// Mock Data
const mockUsers = [
  { id: '1', username: 'anime_fan_01', email: 'anime@example.com', world: 'boy', level: 15, coins: 2500, status: 'active', joinedAt: '2024-01-15', lastLogin: '2 hours ago', totalWatch: '45h 30m' },
  { id: '2', username: 'kawaii_girl', email: 'kawaii@example.com', world: 'girl', level: 28, coins: 12000, status: 'active', joinedAt: '2024-02-20', lastLogin: '1 day ago', totalWatch: '120h' },
  { id: '3', username: 'neon_lover', email: 'neon@example.com', world: 'femboy', level: 8, coins: 500, status: 'inactive', joinedAt: '2024-03-10', lastLogin: '1 week ago', totalWatch: '15h' },
  { id: '4', username: 'drama_queen', email: 'drama@example.com', world: 'girl', level: 42, coins: 35000, status: 'active', joinedAt: '2023-11-05', lastLogin: '30 min ago', totalWatch: '450h' },
  { id: '5', username: 'hero_cyber', email: 'hero@example.com', world: 'boy', level: 35, coins: 18000, status: 'active', joinedAt: '2024-01-25', lastLogin: '3 hours ago', totalWatch: '200h' },
];

const mockStats = [
  { icon: '👥', label: 'Total Users', value: '12,847', change: '+12% this month', color: '#3b82f6' },
  { icon: '🟢', label: 'Active Users', value: '8,234', change: '+8% this week', color: '#22c55e' },
  { icon: '⚠️', label: 'Inactive Users', value: '4,613', change: '-5% this week', color: '#f59e0b' },
  { icon: '🚫', label: 'Banned Users', value: '23', change: '-2 this week', color: '#ef4444' },
];

export const UsersManager: React.FC = () => {
  const [users, setUsers] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showBulkModal, setShowBulkModal] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    world: 'classic',
    level: 1,
    coins: 0,
    status: 'active',
  });

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = selectedTab === 'all' || 
                      (selectedTab === 'active' && user.status === 'active') ||
                      (selectedTab === 'inactive' && user.status === 'inactive');
    return matchesSearch && matchesTab;
  });

  const handleEdit = (user: any) => {
    setEditingUser(user);
    setFormData({
      username: user.username,
      email: user.email,
      world: user.world,
      level: user.level,
      coins: user.coins,
      status: user.status,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (user: any) => {
    if (confirm(`Are you sure you want to delete ${user.username}?`)) {
      setUsers(users.filter(u => u.id !== user.id));
    }
  };

  const handleSave = () => {
    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...formData } : u));
    } else {
      setUsers([{ id: String(users.length + 1), ...formData, joinedAt: new Date().toISOString().split('T')[0], lastLogin: 'Just now', totalWatch: '0h' }, ...users]);
    }
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const handleBulkAction = (action: string) => {
    if (selectedUsers.length === 0) return;
    
    switch (action) {
      case 'delete':
        if (confirm(`Delete ${selectedUsers.length} users?`)) {
          setUsers(users.filter(u => !selectedUsers.includes(u.id)));
          setSelectedUsers([]);
        }
        break;
      case 'ban':
        setUsers(users.map(u => selectedUsers.includes(u.id) ? { ...u, status: 'banned' } : u));
        setSelectedUsers([]);
        break;
      case 'activate':
        setUsers(users.map(u => selectedUsers.includes(u.id) ? { ...u, status: 'active' } : u));
        setSelectedUsers([]);
        break;
    }
    setShowBulkModal(false);
  };

  const columns = [
    { key: 'username', label: 'User', render: (value: string, item: any) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: item.world === 'boy' ? '#00BFFF' : item.world === 'girl' ? '#FF69B4' : '#FF69B4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold' }}>
          {value.charAt(0).toUpperCase()}
        </div>
        <div>
          <div style={{ fontWeight: '600' }}>{value}</div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>{item.email}</div>
        </div>
      </div>
    )},
    { key: 'world', label: 'World', render: (value: string) => (
      <Badge variant={value === 'boy' ? 'info' : value === 'girl' ? 'warning' : 'success'}>{value.toUpperCase()}</Badge>
    )},
    { key: 'level', label: 'Level', render: (value: number) => <span style={{ fontWeight: '600' }}>Lv.{value}</span> },
    { key: 'coins', label: 'Coins', render: (value: number) => <span style={{ color: '#fbbf24' }}>💰 {value.toLocaleString()}</span> },
    { key: 'totalWatch', label: 'Watch Time' },
    { key: 'lastLogin', label: 'Last Login' },
    { key: 'status', label: 'Status', render: (value: string) => (
      <Badge variant={value === 'active' ? 'success' : value === 'inactive' ? 'warning' : 'danger'}>{value}</Badge>
    )},
  ];

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>Users Management</h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>Manage and monitor all platform users</p>
        </div>
        <Button onClick={() => { setEditingUser(null); setFormData({ username: '', email: '', world: 'classic', level: 1, coins: 0, status: 'active' }); setIsModalOpen(true); }}>
          ➕ Add User
        </Button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {mockStats.map((stat, idx) => (
          <StatsCard key={idx} {...stat} />
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Tabs tabs={[
          { id: 'all', label: 'All Users' },
          { id: 'active', label: 'Active' },
          { id: 'inactive', label: 'Inactive' },
        ]} activeTab={selectedTab} onChange={setSelectedTab} />
        
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Search users..." />
          {selectedUsers.length > 0 && (
            <Button variant="secondary" onClick={() => setShowBulkModal(true)}>
              Bulk Action ({selectedUsers.length})
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <DataTable columns={columns} data={filteredUsers} onEdit={handleEdit} onDelete={handleDelete} />

      {/* Pagination */}
      <Pagination currentPage={currentPage} totalPages={5} onPageChange={setCurrentPage} />

      {/* Add/Edit Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingUser ? 'Edit User' : 'Add New User'}>
        <FormInput label="Username" value={formData.username} onChange={(v) => setFormData({ ...formData, username: v })} required />
        <FormInput label="Email" type="email" value={formData.email} onChange={(v) => setFormData({ ...formData, email: v })} required />
        <FormSelect label="World" value={formData.world} onChange={(v) => setFormData({ ...formData, world: v })} options={[
          { value: 'classic', label: 'Classic' },
          { value: 'boy', label: 'Boy Universe' },
          { value: 'girl', label: 'Girl Universe' },
          { value: 'femboy', label: 'Femboy Universe' },
        ]} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <FormInput label="Level" type="number" value={String(formData.level)} onChange={(v) => setFormData({ ...formData, level: parseInt(v) || 0 })} />
          <FormInput label="Coins" type="number" value={String(formData.coins)} onChange={(v) => setFormData({ ...formData, coins: parseInt(v) || 0 })} />
        </div>
        <FormSelect label="Status" value={formData.status} onChange={(v) => setFormData({ ...formData, status: v })} options={[
          { value: 'active', label: 'Active' },
          { value: 'inactive', label: 'Inactive' },
          { value: 'banned', label: 'Banned' },
        ]} />
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px', justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
          <Button onClick={handleSave}>{editingUser ? 'Update' : 'Create'}</Button>
        </div>
      </Modal>

      {/* Bulk Action Modal */}
      <Modal isOpen={showBulkModal} onClose={() => setShowBulkModal(false)} title="Bulk Actions">
        <p style={{ marginBottom: '16px' }}>Selected: {selectedUsers.length} users</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Button variant="success" onClick={() => handleBulkAction('activate')}>✓ Activate Users</Button>
          <Button variant="danger" onClick={() => handleBulkAction('ban')}>🚫 Ban Users</Button>
          <Button variant="danger" onClick={() => handleBulkAction('delete')}>🗑️ Delete Users</Button>
        </div>
      </Modal>
    </div>
  );
};

export default UsersManager;
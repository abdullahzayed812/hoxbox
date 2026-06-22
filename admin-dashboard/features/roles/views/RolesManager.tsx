/**
 * HOXBOX - Admin Dashboard Roles Manager
 */

import React, { useState } from 'react';
import { DataTable, Modal, FormInput, Button, Badge, Card } from '../../components/AdminComponents';

const mockRoles = [
  { id: '1', name: 'Super Admin', description: 'Full system access', permissions: 15, users: 2, color: '#ef4444' },
  { id: '2', name: 'Admin', description: 'Manage users and content', permissions: 12, users: 5, color: '#f59e0b' },
  { id: '3', name: 'Editor', description: 'Manage series and episodes', permissions: 8, users: 12, color: '#3b82f6' },
  { id: '4', name: 'Moderator', description: 'Content moderation', permissions: 5, users: 8, color: '#8b5cf6' },
  { id: '5', name: 'Support', description: 'User support only', permissions: 3, users: 15, color: '#22c55e' },
];

export const RolesManager: React.FC = () => {
  const [roles] = useState(mockRoles);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const columns = [
    { key: 'name', label: 'Role', render: (v: string, item: any) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: item.color }} />
        <span style={{ fontWeight: 600 }}>{v}</span>
      </div>
    )},
    { key: 'description', label: 'Description' },
    { key: 'permissions', label: 'Permissions', render: (v: number) => <Badge variant="info">{v} permissions</Badge> },
    { key: 'users', label: 'Users', render: (v: number) => <span style={{ fontWeight: 600 }}>{v}</span> },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>Roles & Permissions</h1>
      <p style={{ color: '#94a3b8', margin: 0, marginBottom: '24px' }}>Manage user roles and access control</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { icon: '👑', label: 'Total Roles', value: roles.length },
          { icon: '👥', label: 'Total Users', value: roles.reduce((acc, r) => acc + r.users, 0) },
          { icon: '🔑', label: 'Total Permissions', value: 32 },
        ].map((stat, idx) => (
          <Card key={idx}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '32px' }}>{stat.icon}</span>
              <div>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stat.value}</div>
                <div style={{ fontSize: '14px', color: '#94a3b8' }}>{stat.label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <DataTable columns={columns} data={roles} />
    </div>
  );
};

export default RolesManager;
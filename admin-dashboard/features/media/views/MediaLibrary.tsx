/**
 * HOXBOX - Admin Dashboard Media Library
 */

import React, { useState } from 'react';
import { StatsCard, Card, Button } from '../../components/AdminComponents';

const mockMedia = [
  { id: '1', name: 'hero-banner.jpg', type: 'image', size: '2.4 MB', dimensions: '1920x1080', uploadedAt: '2024-06-10' },
  { id: '2', name: 'intro-video.mp4', type: 'video', size: '45 MB', dimensions: '1920x1080', uploadedAt: '2024-06-08' },
  { id: '3', name: 'character-kaiser.webp', type: 'image', size: '890 KB', dimensions: '512x512', uploadedAt: '2024-06-05' },
  { id: '4', name: 'thumbnail-1.jpg', type: 'image', size: '1.2 MB', dimensions: '1280x720', uploadedAt: '2024-06-03' },
];

export const MediaLibrary: React.FC = () => {
  const [media] = useState(mockMedia);

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '4px' }}>Media Library</h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>Upload and manage media files</p>
        </div>
        <Button>📤 Upload Media</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatsCard icon="📁" label="Total Files" value={media.length} color="#3b82f6" />
        <StatsCard icon="💾" label="Storage Used" value="89 MB" color="#8b5cf6" />
        <StatsCard icon="🖼️" label="Images" value={media.filter(m => m.type === 'image').length} color="#22c55e" />
        <StatsCard icon="🎬" label="Videos" value={media.filter(m => m.type === 'video').length} color="#f59e0b" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        {media.map((item) => (
          <Card key={item.id}>
            <div style={{ aspectRatio: '16/9', backgroundColor: '#0f172a', borderRadius: '8px', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '48px' }}>{item.type === 'video' ? '🎬' : '🖼️'}</span>
            </div>
            <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>{item.size} • {item.dimensions}</div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MediaLibrary;
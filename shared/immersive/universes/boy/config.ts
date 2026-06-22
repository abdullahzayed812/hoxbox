/**
 * HOXBOX - Boy Universe: Zenless Zone Zero Style
 * 
 * Premium anime experience for Boy World - ZZZ Inspired
 * - Electric Yellow + Cyan Neon
 * - Sharp geometric UI
 * - Fast snappy animations
 * - Agent & Bangboo themes
 */

import React, { useEffect, useState, useMemo } from 'react';

// ============================================
// BOY UNIVERSE CONSTANTS - ZZZ STYLE
// ============================================

export const BOY_UNIVERSE_CONFIG = {
  id: 'boy' as const,
  name: 'Proxy Zone',
  nameAr: 'منطقة الوكيل',
  tagline: 'Execute the Mission',
  taglineAr: 'نفذ المهمة',
  
  colors: {
    primary: '#FFEA00',
    secondary: '#00E5FF',
    accent: '#FF3D00',
    glow: 'rgba(255, 234, 0, 0.6)',
    background: '#0A0A0F',
    surface: '#1A1A24',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0'
  },
  
  mascot: {
    name: 'Proxy Agent',
    title: 'Hollow Diver',
    emoji: '⚡',
    signature: '🤖',
    battleStance: '💥',
    victory: '🏆'
  },
  
  animation: {
    fast: 80,
    normal: 150,
    slow: 300,
    epic: 500
  },
  
  particles: {
    energy: ['#FFEA00', '#00E5FF', '#60A5FA'],
    electric: ['#FF3D00', '#FF9100'],
    aura: ['#1A1A24', '#FFEA00']
  },
  
  elements: {
    frame: 'zzz-frame',
    border: 'sharp-angular',
    glow: 'electric-glow',
    background: 'hex-grid'
  }
};

// ============================================
// ANIME CHARACTER COMPONENTS
// ============================================


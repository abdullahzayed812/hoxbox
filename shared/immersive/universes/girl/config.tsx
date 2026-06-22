/**
 * HOXBOX - Girl Universe: Honkai Star Rail / WuWa Style
 * 
 * Premium anime experience for Girl World - HSR Inspired
 * - Soft Pink + Lavender + Gold
 * - Ethereal celestial animations
 * - Star sparkles and aurora effects
 * - Elegant dreamy aesthetics
 */

import React, { useEffect, useState, useMemo } from 'react';

// ============================================
// GIRL UNIVERSE CONSTANTS - HSR STYLE
// ============================================

export const GIRL_UNIVERSE_CONFIG = {
  id: 'girl' as const,
  name: 'Stellar Zone',
  nameAr: 'المنطقة النجمية',
  tagline: 'Journey Through the Stars',
  taglineAr: 'رحلة عبر النجوم',
  
  colors: {
    primary: '#FF9ECB',
    secondary: '#B794F6',
    accent: '#FFD700',
    glow: 'rgba(255, 158, 203, 0.5)',
    background: '#1A0F1F',
    surface: '#2D1F35',
    text: '#FFFFFF',
    textSecondary: '#E8D5F0'
  },
  
  mascot: {
    name: 'Starlight Guide',
    title: 'Celestial Navigator',
    emoji: '✨',
    signature: '🌟',
    happy: '💫',
    love: '🌙'
  },
  
  animation: {
    fast: 150,
    normal: 300,
    slow: 500,
    epic: 800
  },
  
  particles: {
    sakura: ['#FF9ECB', '#B794F6', '#E8D5F0'],
    hearts: ['#FFD700', '#FF9ECB', '#B794F6'],
    sparkles: ['#FFD700', '#FFF8DC', '#FFEFD5']
  },
  
  elements: {
    frame: 'stellar-frame',
    border: 'soft-glow',
    glow: 'aurora-glow',
    background: 'starfield'
  }
};

// ============================================
// ANIME CHARACTER COMPONENTS
// ============================================


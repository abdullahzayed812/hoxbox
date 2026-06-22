/**
 * HOXBOX - Femboy Universe: Persona 5 / Discord Style
 * 
 * Premium anime experience for Femboy World - P5 Inspired
 * - Rich Crimson Red + Electric Blue
 * - Bold typography with dramatic shadows
 * - Card-based UI with perspective transforms
 * - Mask-off and All Out Attack themes
 */

import React, { useEffect, useState, useMemo } from 'react';

// ============================================
// FEMBOY UNIVERSE CONSTANTS - P5 STYLE
// ============================================

export const FEMBOY_UNIVERSE_CONFIG = {
  id: 'femboy' as const,
  name: 'Persona Zone',
  nameAr: 'منطقة الشخوص',
  tagline: 'Take Your Heart',
  taglineAr: 'خذ قلبك',
  
  colors: {
    primary: '#E53935',
    secondary: '#1E88E5',
    accent: '#FFEB3B',
    glow: 'rgba(229, 57, 53, 0.6)',
    background: '#1A1A2E',
    surface: '#252540',
    text: '#FFFFFF',
    textSecondary: '#B0B0C0'
  },
  
  mascot: {
    name: 'Wildcard',
    title: 'Phantom Thief',
    emoji: '🎭',
    signature: '🔥',
    cute: '💥',
    cool: '👑'
  },
  
  animation: {
    fast: 120,
    normal: 250,
    slow: 450,
    epic: 700
  },
  
  particles: {
    neon: ['#E53935', '#1E88E5', '#FFEB3B'],
    cat: ['#E53935', '#FF6B6B', '#1E88E5'],
    cyber: ['#FFEB3B', '#E53935', '#1E88E5']
  },
  
  elements: {
    frame: 'bold-frame',
    border: 'dramatic-border',
    glow: 'crimson-glow',
    background: 'geometric-grid'
  }
};

// ============================================
// ANIME CHARACTER COMPONENTS
// ============================================


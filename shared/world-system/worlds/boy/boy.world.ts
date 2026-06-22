/**
 * HOXBOX World System - Boy World Definition
 * 
 * WORLD 1: Zenless Zone Zero Inspired - Cyberpunk Action
 * - Electric Yellow + Cyan Neon (ZZZ aesthetic)
 * - Sharp geometric UI with glitch effects
 * - Fast snappy animations with energy bursts
 * - HUD-style overlays with scan lines
 * - Dynamic particle systems with electric sparks
 */

import { World, WorldAssets } from '../types/world.types';

// ============================================
// BOY WORLD - ZZZ CYBERPUNK STYLE
// ============================================

export const BOY_WORLD: World = {
  id: 'boy',
  name: 'boy',
  displayName: 'PROXY ZONE',
  tagline: 'Execute the Mission',
  description: 'A high-octane cyberpunk world inspired by Zenless Zone Zero. Electric energy, sharp geometric UI, and dynamic action sequences. Perfect for those who crave intense, visually striking experiences.',
  
  // Visual Identity - ZZZ Inspired
  visual: {
    colors: {
      primary: '#FFEA00',       // Electric Yellow (ZZZ signature)
      secondary: '#00E5FF',     // Cyan Neon
      accent: '#FF3D00',        // Warning Orange
      background: '#0A0A0F',    // Deep Black
      surface: '#1A1A24',       // Dark Surface
      text: {
        primary: '#FFFFFF',
        secondary: '#B0B0B0',
        muted: '#606060'
      },
      glow: 'rgba(255, 234, 0, 0.6)',
      gradient: 'linear-gradient(135deg, #FFEA00 0%, #00E5FF 50%, #FF3D00 100%)'
    },
    
    typography: {
      heading: "'Orbitron', 'Rajdhani', sans-serif",
      body: "'Rajdhani', 'Inter', sans-serif",
      display: "'Orbitron', 'Black Han Sans', sans-serif",
      emoji: '⚡'
    },
    
    elements: {
      borders: 'sharp-angular',
      shadows: 'neon-glow',
      gradients: 'dynamic',
      particles: true,
      animations: true
    },
    
    background: {
      type: 'animated',
      pattern: 'grid-hex',
      animated: true
    }
  },
  
  // Available Assets - ZZZ Style
  assets: {
    avatars: [
      {
        id: 'boy-default-01',
        worldId: 'boy',
        name: 'Bangboo Runner',
        category: 'proxy',
        rarity: 'common',
        imageUrl: '/assets/boy/avatars/bangboo-runner.png',
        thumbnailUrl: '/assets/boy/avatars/bangboo-runner-thumb.png',
        unlock: { type: 'free' },
        tags: ['starter', 'proxy', 'bangboo']
      },
      {
        id: 'boy-gamer-01',
        worldId: 'boy',
        name: 'Hollow Strike',
        category: 'agent',
        rarity: 'rare',
        imageUrl: '/assets/boy/avatars/hollow-strike.png',
        thumbnailUrl: '/assets/boy/avatars/hollow-strike-thumb.png',
        unlock: { type: 'purchase', price: 400 },
        tags: ['agent', 'hollow', 'strike']
      },
      {
        id: 'boy-gamer-02',
        worldId: 'boy',
        name: 'New Eridu Elite',
        category: 'agent',
        rarity: 'epic',
        imageUrl: '/assets/boy/avatars/new-eridu-elite.png',
        thumbnailUrl: '/assets/boy/avatars/new-eridu-elite-thumb.png',
        unlock: { type: 'achievement', achievementId: 'rank-10' },
        tags: ['elite', 'new-eridu', 'legend']
      },
      {
        id: 'boy-cyber-01',
        worldId: 'boy',
        name: 'Zenless Phantom',
        category: 'agent',
        rarity: 'legendary',
        imageUrl: '/assets/boy/avatars/zenless-phantom.png',
        thumbnailUrl: '/assets/boy/avatars/zenless-phantom-thumb.png',
        unlock: { type: 'achievement', achievementId: 'champion' },
        tags: ['phantom', 'zenless', 'ultimate']
      }
    ],
    
    badges: [
      {
        id: 'boy-badge-01',
        worldId: 'boy',
        name: 'Proxy Activation',
        description: 'Complete your first mission',
        iconUrl: '/assets/boy/badges/proxy-activation.png',
        rarity: 'common',
        requirements: { type: 'achievement', achievementId: 'first-mission' }
      },
      {
        id: 'boy-badge-02',
        worldId: 'boy',
        name: 'Hollow Diver',
        description: 'Explore 50 hollow zones',
        iconUrl: '/assets/boy/badges/hollow-diver.png',
        rarity: 'epic',
        requirements: { type: 'level', levelRequired: 50 }
      },
      {
        id: 'boy-badge-03',
        worldId: 'boy',
        name: 'Zenless Master',
        description: 'Defeat all boss entities',
        iconUrl: '/assets/boy/badges/zenless-master.png',
        rarity: 'legendary',
        requirements: { type: 'achievement', achievementId: 'all-bosses' }
      }
    ],
    
    frames: [
      {
        id: 'boy-frame-01',
        worldId: 'boy',
        name: 'Proxy HUD',
        type: 'border',
        imageUrl: '/assets/boy/frames/proxy-hud.png',
        rarity: 'common',
        unlock: { type: 'free' },
        animated: false
      },
      {
        id: 'boy-frame-02',
        worldId: 'boy',
        name: 'Electric Surge',
        type: 'full',
        imageUrl: '/assets/boy/frames/electric-surge.png',
        rarity: 'rare',
        unlock: { type: 'purchase', price: 600 },
        animated: true
      },
      {
        id: 'boy-frame-03',
        worldId: 'boy',
        name: 'Hollow Core',
        type: 'full',
        imageUrl: '/assets/boy/frames/hollow-core.png',
        rarity: 'epic',
        unlock: { type: 'achievement', achievementId: 'hollow-master' },
        animated: true
      }
    ],
    
    stickers: [
      {
        id: 'boy-sticker-01',
        worldId: 'boy',
        name: 'Agent Ready',
        category: 'action',
        imageUrl: '/assets/boy/stickers/agent-ready.png',
        size: { width: 64, height: 64 },
        animated: true,
        loop: true,
        unlock: { type: 'free' }
      },
      {
        id: 'boy-sticker-02',
        worldId: 'boy',
        name: 'Bangboo Boost',
        category: 'boost',
        imageUrl: '/assets/boy/stickers/bangboo-boost.png',
        size: { width: 80, height: 80 },
        animated: true,
        loop: true,
        unlock: { type: 'purchase', price: 150 }
      },
      {
        id: 'boy-sticker-03',
        worldId: 'boy',
        name: 'Mission Complete',
        category: 'victory',
        imageUrl: '/assets/boy/stickers/mission-complete.png',
        size: { width: 96, height: 96 },
        animated: true,
        loop: false,
        unlock: { type: 'achievement', achievementId: 'mission-complete' }
      }
    ],
    
    effects: [
      {
        id: 'boy-effect-01',
        worldId: 'boy',
        name: 'Electric Surge',
        type: 'particle',
        cssUrl: '/assets/boy/effects/electric-surge.css',
        parameters: { color: '#FFEA00', density: 'high', speed: 'fast' }
      },
      {
        id: 'boy-effect-02',
        worldId: 'boy',
        name: 'Hollow Void',
        type: 'background',
        cssUrl: '/assets/boy/effects/hollow-void.css',
        parameters: { speed: 'slow', opacity: 0.4, pattern: 'void' }
      }
    ],
    
    reactions: [
      { id: 'boy-react-01', worldId: 'boy', name: 'Execute', emoji: '⚡', animation: 'electric-burst' },
      { id: 'boy-react-02', worldId: 'boy', name: 'Bangboo', emoji: '🤖', animation: 'glitch' },
      { id: 'boy-react-03', worldId: 'boy', name: 'Ready', emoji: '✅', animation: 'flash' },
      { id: 'boy-react-04', worldId: 'boy', name: 'Hollow', emoji: '🌀', animation: 'spin' }
    ]
  },
  
  // UI Components - ZZZ Style
  components: {
    card: {} as any,
    button: {} as any,
    input: {} as any,
    progress: {} as any,
    modal: {} as any,
    toast: {} as any,
    avatar: {} as any,
    badge: {} as any,
    frame: {} as any,
    tab: {} as any
  },
  
  // Motion Presets - Fast & Snappy (ZZZ style)
  motion: {
    duration: {
      instant: 30,
      fast: 80,
      normal: 150,
      slow: 300,
      xslow: 450
    },
    
    easing: {
      enter: 'cubic-bezier(0.22, 1, 0.36, 1)',
      exit: 'cubic-bezier(0.22, 1, 0.36, 1)',
      standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
      bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      elastic: 'cubic-bezier(0.5, 1.2, 0.75, 1.25)'
    },
    
    effects: {
      hover: { scale: 1.08, glow: 'electric', skew: 2 },
      press: { scale: 0.92, glitch: true },
      focus: { glow: 'yellow-pulse', border: 'sharp' },
      load: { scale: [0, 1.15, 1], opacity: [0, 1], rotate: [0, 0, 0] }
    },
    
    unique: [
      'electric-surge',
      'scan-line',
      'glitch-effect',
      'energy-pulse',
      'hud-flicker',
      'neon-burst'
    ]
  },
  
  // Micro-interactions - ZZZ Inspired
  interactions: {
    onHover: {
      animation: 'electric-glow',
      haptic: true,
      duration: 100
    },
    
    onPress: {
      animation: 'impact-click',
      haptic: true,
      duration: 80
    },
    
    onSwipe: {
      animation: 'dash-slide',
      haptic: true,
      duration: 150
    },
    
    onLongPress: {
      animation: 'ultimate-charge',
      haptic: true,
      duration: 400
    },
    
    feedback: {
      success: { icon: '✓', animation: 'flash-yellow', color: '#FFEA00' },
      error: { icon: '✗', animation: 'glitch-red', color: '#FF3D00' },
      warning: { icon: '⚠', animation: 'pulse-orange', color: '#FF9100' },
      info: { icon: 'ℹ', animation: 'scan-cyan', color: '#00E5FF' }
    },
    
    gestures: {
      swipeEnabled: true,
      longPressEnabled: true,
      pinchEnabled: true,
      panEnabled: true
    }
  },
  
  // Unlock Requirements
  unlock: {
    type: 'free'
  }
};

export default BOY_WORLD;
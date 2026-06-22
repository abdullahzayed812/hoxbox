/**
 * HOXBOX World System - Femboy World Definition
 * 
 * WORLD 3: Persona 5 / Discord Nitro Inspired - Bold Aesthetic
 * - Rich Crimson Red + Electric Blue (P5 style)
 * - Bold typography with dramatic shadows
 * - Smooth slide transitions with persona flair
 * - Dark backgrounds with vibrant accent glows
 * - Card-based UI with perspective transforms
 */

import { World } from '../types/world.types';

// ============================================
// FEMBOY WORLD - PERSONA 5 / DISCORD STYLE
// ============================================

export const FEMBOY_WORLD: World = {
  id: 'femboy',
  name: 'femboy',
  displayName: 'PERSONA ZONE',
  tagline: 'Take Your Heart',
  description: 'A bold, dramatic world inspired by Persona 5 and Discord Nitro. Crimson energy, sleek card-based UI, and smooth slide transitions. Perfect for those who appreciate striking visuals with anime edge.',
  
  // Visual Identity - Persona 5 / Discord Inspired
  visual: {
    colors: {
      primary: '#E53935',       // Persona Red
      secondary: '#1E88E5',     // Electric Blue
      accent: '#FFEB3B',        // Bold Yellow
      background: '#1A1A2E',    // Deep Night Blue
      surface: '#252540',       // Dark Surface
      text: {
        primary: '#FFFFFF',
        secondary: '#B0B0C0',
        muted: '#707090'
      },
      glow: 'rgba(229, 57, 53, 0.6)',
      gradient: 'linear-gradient(135deg, #E53935 0%, #1E88E5 50%, #FFEB3B 100%)'
    },
    
    typography: {
      heading: "'Poppins', 'Black Han Sans', sans-serif",
      body: "'Inter', 'Noto Sans', sans-serif",
      display: "'Poppins', 'Comfortaa', sans-serif",
      emoji: '🎭'
    },
    
    elements: {
      borders: 'sharp-card',
      shadows: 'dramatic',
      gradients: 'bold-contrast',
      particles: true,
      animations: true
    },
    
    background: {
      type: 'animated',
      pattern: 'geometric-grid',
      animated: true
    }
  },
  
  // Available Assets - Persona 5 Style
  assets: {
    avatars: [
      {
        id: 'femboy-default-01',
        worldId: 'femboy',
        name: 'Wildcard Rookie',
        category: 'phantom',
        rarity: 'common',
        imageUrl: '/assets/femboy/avatars/wildcard-rookie.png',
        thumbnailUrl: '/assets/femboy/avatars/wildcard-rookie-thumb.png',
        unlock: { type: 'free' },
        tags: ['starter', 'wildcard', 'phantom']
      },
      {
        id: 'femboy-neko-01',
        worldId: 'femboy',
        name: 'Masked Phantom',
        category: 'phantom',
        rarity: 'rare',
        imageUrl: '/assets/femboy/avatars/masked-phantom.png',
        thumbnailUrl: '/assets/femboy/avatars/masked-phantom-thumb.png',
        unlock: { type: 'purchase', price: 450 },
        tags: ['masked', 'phantom', 'stealth']
      },
      {
        id: 'femboy-prince-01',
        worldId: 'femboy',
        name: 'Shadow Ruler',
        category: 'phantom',
        rarity: 'epic',
        imageUrl: '/assets/femboy/avatars/shadow-ruler.png',
        thumbnailUrl: '/assets/femboy/avatars/shadow-ruler-thumb.png',
        unlock: { type: 'achievement', achievementId: 'streak-50' },
        tags: ['ruler', 'shadow', 'power']
      },
      {
        id: 'femboy-legend-01',
        worldId: 'femboy',
        name: 'Persona Master',
        category: 'phantom',
        rarity: 'legendary',
        imageUrl: '/assets/femboy/avatars/persona-master.png',
        thumbnailUrl: '/assets/femboy/avatars/persona-master-thumb.png',
        unlock: { type: 'achievement', achievementId: 'celestial' },
        tags: ['master', 'persona', 'ultimate']
      }
    ],
    
    badges: [
      {
        id: 'femboy-badge-01',
        worldId: 'femboy',
        name: 'First Awakening',
        description: 'Unlock your first Persona',
        iconUrl: '/assets/femboy/badges/first-awakening.png',
        rarity: 'common',
        requirements: { type: 'free' }
      },
      {
        id: 'femboy-badge-02',
        worldId: 'femboy',
        name: 'All Out Attack',
        description: 'Win 100 battles with All Out Attacks',
        iconUrl: '/assets/femboy/badges/all-out-attack.png',
        rarity: 'rare',
        requirements: { type: 'achievement', achievementId: 'all-out-100' }
      },
      {
        id: 'femboy-badge-03',
        worldId: 'femboy',
        name: 'Confidant Rank 10',
        description: 'Max out 5 confidants',
        iconUrl: '/assets/femboy/badges/confidant-max.png',
        rarity: 'epic',
        requirements: { type: 'level', levelRequired: 75 }
      }
    ],
    
    frames: [
      {
        id: 'femboy-frame-01',
        worldId: 'femboy',
        name: 'Red Slash',
        type: 'full',
        imageUrl: '/assets/femboy/frames/red-slash.png',
        rarity: 'common',
        unlock: { type: 'free' },
        animated: false
      },
      {
        id: 'femboy-frame-02',
        worldId: 'femboy',
        name: 'Phantom Mask',
        type: 'full',
        imageUrl: '/assets/femboy/frames/phantom-mask.png',
        rarity: 'rare',
        unlock: { type: 'purchase', price: 550 },
        animated: true
      },
      {
        id: 'femboy-frame-03',
        worldId: 'femboy',
        name: 'Wildcard Power',
        type: 'full',
        imageUrl: '/assets/femboy/frames/wildcard-power.png',
        rarity: 'epic',
        unlock: { type: 'achievement', achievementId: 'wildcard-full' },
        animated: true
      }
    ],
    
    stickers: [
      {
        id: 'femboy-sticker-01',
        worldId: 'femboy',
        name: 'Mask Off',
        category: 'action',
        imageUrl: '/assets/femboy/stickers/mask-off.png',
        size: { width: 64, height: 64 },
        animated: true,
        loop: true,
        unlock: { type: 'free' }
      },
      {
        id: 'femboy-sticker-02',
        worldId: 'femboy',
        name: 'All Out',
        category: 'attack',
        imageUrl: '/assets/femboy/stickers/all-out.png',
        size: { width: 80, height: 80 },
        animated: true,
        loop: true,
        unlock: { type: 'purchase', price: 250 }
      },
      {
        id: 'femboy-sticker-03',
        worldId: 'femboy',
        name: 'Persona Summon',
        category: 'summon',
        imageUrl: '/assets/femboy/stickers/persona-summon.png',
        size: { width: 96, height: 96 },
        animated: true,
        loop: false,
        unlock: { type: 'achievement', achievementId: 'persona-unlock' }
      }
    ],
    
    effects: [
      {
        id: 'femboy-effect-01',
        worldId: 'femboy',
        name: 'Crimson Slash',
        type: 'particle',
        cssUrl: '/assets/femboy/effects/crimson-slash.css',
        parameters: { color: '#E53935', density: 'high', speed: 'fast' }
      },
      {
        id: 'femboy-effect-02',
        worldId: 'femboy',
        name: 'Shadow Ambush',
        type: 'background',
        cssUrl: '/assets/femboy/effects/shadow-ambush.css',
        parameters: { speed: 'medium', opacity: 0.4, pattern: 'shadow' }
      }
    ],
    
    reactions: [
      { id: 'femboy-react-01', worldId: 'femboy', name: 'Take Your Heart', emoji: '🎭', animation: 'dramatic-slash' },
      { id: 'femboy-react-02', worldId: 'femboy', name: 'All Out', emoji: '💥', animation: 'explosion' },
      { id: 'femboy-react-03', worldId: 'femboy', name: 'Persona', emoji: '🔥', animation: 'summon-flash' },
      { id: 'femboy-react-04', worldId: 'femboy', name: 'Victory', emoji: '👑', animation: 'crown-appear' }
    ]
  },
  
  // UI Components - Persona 5 / Discord Style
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
  
  // Motion Presets - Bold & Dramatic
  motion: {
    duration: {
      instant: 50,
      fast: 120,
      normal: 250,
      slow: 450,
      xslow: 650
    },
    
    easing: {
      enter: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      exit: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      standard: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      bounce: 'cubic-bezier(0.68, -0.5, 0.32, 1.5)',
      elastic: 'cubic-bezier(0.68, -0.7, 0.32, 1.4)'
    },
    
    effects: {
      hover: { scale: 1.07, skew: 3, rotate: 1 },
      press: { scale: 0.94, glow: 'red' },
      focus: { glow: 'crimson-pulse', border: 'bold' },
      load: { scale: [0, 1.1, 1], opacity: [0, 1], rotate: [-5, 0, 0] }
    },
    
    unique: [
      'crimson-slash',
      'mask-transform',
      'persona-summon',
      'all-out-attack',
      'dramatic-entrance',
      'slide-transition'
    ]
  },
  
  // Micro-interactions - Bold & Snappy
  interactions: {
    onHover: {
      animation: 'card-lift',
      haptic: true,
      duration: 150
    },
    
    onPress: {
      animation: 'mask-off',
      haptic: true,
      duration: 100
    },
    
    onSwipe: {
      animation: 'slide-reveal',
      haptic: true,
      duration: 200
    },
    
    onLongPress: {
      animation: 'persona-summon',
      haptic: true,
      duration: 400
    },
    
    feedback: {
      success: { icon: '✓', animation: 'slash-green', color: '#4CAF50' },
      error: { icon: '✗', animation: 'glitch-red', color: '#E53935' },
      warning: { icon: '⚠', animation: 'pulse-yellow', color: '#FFEB3B' },
      info: { icon: 'ℹ', animation: 'slide-blue', color: '#1E88E5' }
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

export default FEMBOY_WORLD;
/**
 * HOXBOX World System - Girl World Definition
 * 
 * WORLD 2: Honkai Star Rail / WuWa Inspired - Ethereal Elegance
 * - Soft Pink + Lavender + Gold accents (HSR aesthetic)
 * - Elegant celestial animations with particle trails
 * - Dreamy floating elements with star sparkles
 * - Clean minimal UI with gentle gradients
 * - Soft glowing effects and floating animations
 */

import { World } from '../types/world.types';

// ============================================
// GIRL WORLD - HSR/WUWA ETHEREAL STYLE
// ============================================

export const GIRL_WORLD: World = {
  id: 'girl',
  name: 'girl',
  displayName: 'STELLAR ZONE',
  tagline: 'Journey Through the Stars',
  description: 'A celestial world inspired by Honkai Star Rail and Wuthering Waves. Soft pinks, ethereal glows, and elegant celestial animations. Perfect for those who love beautiful, dreamy aesthetics with a touch of anime magic.',
  
  // Visual Identity - HSR/WuWa Inspired
  visual: {
    colors: {
      primary: '#FF9ECB',      // Soft Pink (HSR)
      secondary: '#B794F6',    // Lavender
      accent: '#FFD700',       // Gold Accent
      background: '#1A0F1F',   // Deep Night
      surface: '#2D1F35',      // Soft Purple Surface
      text: {
        primary: '#FFFFFF',
        secondary: '#E8D5F0',
        muted: '#A89BB0'
      },
      glow: 'rgba(255, 158, 203, 0.5)',
      gradient: 'linear-gradient(135deg, #FF9ECB 0%, #B794F6 50%, #FFD700 100%)'
    },
    
    typography: {
      heading: "'Quicksand', 'Nunito', sans-serif",
      body: "'Nunito', 'Inter', sans-serif",
      display: "'Comfortaa', 'Noto Sans', sans-serif",
      emoji: '✨'
    },
    
    elements: {
      borders: 'soft-rounded',
      shadows: 'soft-glow',
      gradients: 'celestial',
      particles: true,
      animations: true
    },
    
    background: {
      type: 'animated',
      pattern: 'starfield',
      animated: true
    }
  },
  
  // Available Assets - HSR/WuWa Style
  assets: {
    avatars: [
      {
        id: 'girl-default-01',
        worldId: 'girl',
        name: 'Starlight Wanderer',
        category: 'trailblazer',
        rarity: 'common',
        imageUrl: '/assets/girl/avatars/starlight-wanderer.png',
        thumbnailUrl: '/assets/girl/avatars/starlight-wanderer-thumb.png',
        unlock: { type: 'free' },
        tags: ['starter', 'starlight', 'trailblazer']
      },
      {
        id: 'girl-kitty-01',
        worldId: 'girl',
        name: 'Aurora Seele',
        category: 'memoria',
        rarity: 'rare',
        imageUrl: '/assets/girl/avatars/aurora-seele.png',
        thumbnailUrl: '/assets/girl/avatars/aurora-seele-thumb.png',
        unlock: { type: 'purchase', price: 400 },
        tags: ['memoria', 'aurora', 'elegant']
      },
      {
        id: 'girl-princess-01',
        worldId: 'girl',
        name: 'Celestial Empress',
        category: 'memoria',
        rarity: 'epic',
        imageUrl: '/assets/girl/avatars/celestial-empress.png',
        thumbnailUrl: '/assets/girl/avatars/celestial-empress-thumb.png',
        unlock: { type: 'achievement', achievementId: 'streak-30' },
        tags: ['empress', 'celestial', 'royal']
      },
      {
        id: 'girl-angel-01',
        worldId: 'girl',
        name: 'Ethereal Sage',
        category: 'memoria',
        rarity: 'legendary',
        imageUrl: '/assets/girl/avatars/ethereal-sage.png',
        thumbnailUrl: '/assets/girl/avatars/ethereal-sage-thumb.png',
        unlock: { type: 'achievement', achievementId: 'angel' },
        tags: ['sage', 'ethereal', 'magical']
      }
    ],
    
    badges: [
      {
        id: 'girl-badge-01',
        worldId: 'girl',
        name: 'First Trail',
        description: 'Begin your stellar journey',
        iconUrl: '/assets/girl/badges/first-trail.png',
        rarity: 'common',
        requirements: { type: 'free' }
      },
      {
        id: 'girl-badge-02',
        worldId: 'girl',
        name: 'Constellation Collector',
        description: 'Collect 100 star fragments',
        iconUrl: '/assets/girl/badges/constellation-collector.png',
        rarity: 'rare',
        requirements: { type: 'achievement', achievementId: 'stars-100' }
      },
      {
        id: 'girl-badge-03',
        worldId: 'girl',
        name: 'Stellar Master',
        description: 'Master all celestial paths',
        iconUrl: '/assets/girl/badges/stellar-master.png',
        rarity: 'epic',
        requirements: { type: 'achievement', achievementId: 'all-paths' }
      }
    ],
    
    frames: [
      {
        id: 'girl-frame-01',
        worldId: 'girl',
        name: 'Soft Glow',
        type: 'full',
        imageUrl: '/assets/girl/frames/soft-glow.png',
        rarity: 'common',
        unlock: { type: 'free' },
        animated: false
      },
      {
        id: 'girl-frame-02',
        worldId: 'girl',
        name: 'Aurora Dream',
        type: 'full',
        imageUrl: '/assets/girl/frames/aurora-dream.png',
        rarity: 'rare',
        unlock: { type: 'purchase', price: 500 },
        animated: true
      },
      {
        id: 'girl-frame-03',
        worldId: 'girl',
        name: 'Celestial Wings',
        type: 'full',
        imageUrl: '/assets/girl/frames/celestial-wings.png',
        rarity: 'epic',
        unlock: { type: 'achievement', achievementId: 'celestial-wings' },
        animated: true
      }
    ],
    
    stickers: [
      {
        id: 'girl-sticker-01',
        worldId: 'girl',
        name: 'Star Sparkle',
        category: 'celestial',
        imageUrl: '/assets/girl/stickers/star-sparkle.png',
        size: { width: 64, height: 64 },
        animated: true,
        loop: true,
        unlock: { type: 'free' }
      },
      {
        id: 'girl-sticker-02',
        worldId: 'girl',
        name: 'Aurora Burst',
        category: 'effects',
        imageUrl: '/assets/girl/stickers/aurora-burst.png',
        size: { width: 80, height: 80 },
        animated: true,
        loop: true,
        unlock: { type: 'purchase', price: 200 }
      },
      {
        id: 'girl-sticker-03',
        worldId: 'girl',
        name: 'Moonlight Petal',
        category: 'celestial',
        imageUrl: '/assets/girl/stickers/moonlight-petal.png',
        size: { width: 96, height: 96 },
        animated: true,
        loop: true,
        unlock: { type: 'achievement', achievementId: 'moon-path' }
      }
    ],
    
    effects: [
      {
        id: 'girl-effect-01',
        worldId: 'girl',
        name: 'Star Trail',
        type: 'particle',
        cssUrl: '/assets/girl/effects/star-trail.css',
        parameters: { color: '#FFD700', density: 'medium', speed: 'slow' }
      },
      {
        id: 'girl-effect-02',
        worldId: 'girl',
        name: 'Aurora Wave',
        type: 'background',
        cssUrl: '/assets/girl/effects/aurora-wave.css',
        parameters: { speed: 'slow', opacity: 0.3, gradient: 'pink-lavender' }
      }
    ],
    
    reactions: [
      { id: 'girl-react-01', worldId: 'girl', name: 'Starlight', emoji: '✨', animation: 'sparkle-burst' },
      { id: 'girl-react-02', worldId: 'girl', name: 'Celestial', emoji: '🌟', animation: 'glow-float' },
      { id: 'girl-react-03', worldId: 'girl', name: 'Dream', emoji: '💫', animation: 'dream-float' },
      { id: 'girl-react-04', worldId: 'girl', name: 'Joy', emoji: '🎀', animation: 'bounce-soft' }
    ]
  },
  
  // UI Components - HSR/WuWa Style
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
  
  // Motion Presets - Smooth & Elegant
  motion: {
    duration: {
      instant: 80,
      fast: 150,
      normal: 300,
      slow: 500,
      xslow: 700
    },
    
    easing: {
      enter: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      exit: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      standard: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)',
      elastic: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)'
    },
    
    effects: {
      hover: { scale: 1.05, glow: 'pink-soft', translate: { x: 0, y: -3 } },
      press: { scale: 0.96 },
      focus: { glow: 'lavender-pulse', border: 'soft' },
      load: { scale: [0.8, 1.05, 1], opacity: [0, 1], rotate: [0, 0, 0] }
    },
    
    unique: [
      'star-sparkle',
      'aurora-glow',
      'soft-bounce',
      'dream-fade',
      'moonbeam-drift',
      'petal-float'
    ]
  },
  
  // Micro-interactions - Elegant & Smooth
  interactions: {
    onHover: {
      animation: 'glow-soft',
      haptic: false,
      duration: 200
    },
    
    onPress: {
      animation: 'gentle-press',
      haptic: false,
      duration: 150
    },
    
    onSwipe: {
      animation: 'drift-slide',
      haptic: false,
      duration: 300
    },
    
    onLongPress: {
      animation: 'aurora-burst',
      haptic: true,
      duration: 500
    },
    
    feedback: {
      success: { icon: '✨', animation: 'sparkle-burst', color: '#FFD700' },
      error: { icon: '💔', animation: 'fade-shrink', color: '#FF6B8A' },
      warning: { icon: '🌸', animation: 'shake-soft', color: '#FF9ECB' },
      info: { icon: '🌟', animation: 'glow', color: '#B794F6' }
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

export default GIRL_WORLD;
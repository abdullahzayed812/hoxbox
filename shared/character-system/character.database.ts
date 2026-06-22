/**
 * HOXBOX CHARACTER DATABASE
 * Complete Character Configurations
 * 
 * NOTE: Emotion images use CSS filters/effects to simulate different
 * expressions. In production, replace with actual emotion sprites
 * for best visual quality.
 */

import { CharacterConfig, UniverseType } from './types/character.types';

// ============================================
// EMOTION CSS FILTERS
// Each emotion uses specific CSS filters to simulate
// different expressions without needing separate images
// ============================================

export const EMOTION_FILTERS = {
  idle: 'none',
  happy: 'brightness(1.1) saturate(1.2)',
  excited: 'brightness(1.2) saturate(1.3) hue-rotate(10deg)',
  curious: 'brightness(1.05) contrast(1.1)',
  proud: 'brightness(1.15) saturate(1.1)',
  shocked: 'brightness(1.3) contrast(1.2)',
  sad: 'brightness(0.9) saturate(0.7) hue-rotate(-10deg)',
  thinking: 'brightness(0.95) contrast(1.05)',
  victory: 'brightness(1.2) saturate(1.2) hue-rotate(20deg)',
  celebration: 'brightness(1.25) saturate(1.4) hue-rotate(-15deg)',
  reward: 'brightness(1.2) saturate(1.3) hue-rotate(30deg)',
  welcome: 'brightness(1.1) saturate(1.15)',
  goodbye: 'brightness(0.85) saturate(0.9)',
  special: 'brightness(1.3) saturate(1.5) hue-rotate(45deg)',
  love: 'brightness(1.15) saturate(1.4) hue-rotate(-20deg)',
};

// ============================================
// CHARACTER DATABASE
// ============================================

export const CHARACTER_DATABASE: Record<UniverseType, CharacterConfig> = {
  boy: {
    id: 'cyber_hero',
    name: 'KAISER',
    universe: 'boy',
    image: '/assets/characters/boy/hero.png',
    // Emotion states - using CSS filters to simulate expressions
    emotions: {
      idle: '/assets/characters/boy/hero.png',
      happy: '/assets/characters/boy/hero.png',
      excited: '/assets/characters/boy/hero.png',
      curious: '/assets/characters/boy/hero.png',
      proud: '/assets/characters/boy/hero.png',
      shocked: '/assets/characters/boy/hero.png',
      sad: '/assets/characters/boy/hero.png',
      thinking: '/assets/characters/boy/hero.png',
      victory: '/assets/characters/boy/hero.png',
      celebration: '/assets/characters/boy/hero.png',
      reward: '/assets/characters/boy/hero.png',
      welcome: '/assets/characters/boy/hero.png',
      goodbye: '/assets/characters/boy/hero.png',
      special: '/assets/characters/boy/hero.png',
      love: '/assets/characters/boy/hero.png',
    },
    // Emotion animations - different animations for each emotion
    emotionAnimations: {
      idle: { type: 'breathing', duration: 2500, scale: 1.0 },
      happy: { type: 'bounce', duration: 800, scale: 1.05 },
      excited: { type: 'shake', duration: 500, scale: 1.1 },
      curious: { type: 'tilt', duration: 1000, scale: 1.02 },
      proud: { type: 'pulse', duration: 600, scale: 1.08 },
      shocked: { type: 'jump', duration: 300, scale: 1.15 },
      sad: { type: 'droop', duration: 2000, scale: 0.95 },
      thinking: { type: 'wiggle', duration: 1500, scale: 1.0 },
      victory: { type: 'spin', duration: 1200, scale: 1.12 },
      celebration: { type: 'firework', duration: 1500, scale: 1.15 },
      reward: { type: 'sparkle', duration: 1000, scale: 1.1 },
      welcome: { type: 'wave', duration: 800, scale: 1.05 },
      goodbye: { type: 'fade', duration: 1500, scale: 0.9 },
      special: { type: 'rainbow', duration: 2000, scale: 1.2 },
      love: { type: 'heartbeat', duration: 600, scale: 1.1 },
    },
    particles: {
      type: 'electric',
      color: '#00D4FF',
      density: 25,
      speed: 3,
    },
    aura: {
      color: '#00D4FF',
      intensity: 0.9,
      type: 'electric',
    },
    animations: {
      idle: { type: 'breathing', duration: 2000 },
      entrance: { type: 'powerSurge', duration: 1000 },
      exit: { type: 'energyFade', duration: 800 },
      celebration: { type: 'lightning', duration: 1500 },
      hover: { type: 'electricPulse', duration: 300 },
      touch: { type: 'powerBurst', duration: 500 },
    },
  },
  girl: {
    id: 'fantasy_princess',
    name: 'SAKURA',
    universe: 'girl',
    image: '/assets/characters/girl/hero.png',
    // Emotion states
    emotions: {
      idle: '/assets/characters/girl/hero.png',
      happy: '/assets/characters/girl/hero.png',
      excited: '/assets/characters/girl/hero.png',
      curious: '/assets/characters/girl/hero.png',
      proud: '/assets/characters/girl/hero.png',
      shocked: '/assets/characters/girl/hero.png',
      sad: '/assets/characters/girl/hero.png',
      thinking: '/assets/characters/girl/hero.png',
      victory: '/assets/characters/girl/hero.png',
      celebration: '/assets/characters/girl/hero.png',
      reward: '/assets/characters/girl/hero.png',
      welcome: '/assets/characters/girl/hero.png',
      goodbye: '/assets/characters/girl/hero.png',
      special: '/assets/characters/girl/hero.png',
      love: '/assets/characters/girl/hero.png',
    },
    emotionAnimations: {
      idle: { type: 'float', duration: 3000, scale: 1.0 },
      happy: { type: 'hop', duration: 700, scale: 1.08 },
      excited: { type: 'spin', duration: 600, scale: 1.12 },
      curious: { type: 'peek', duration: 1000, scale: 1.03 },
      proud: { type: 'pose', duration: 800, scale: 1.1 },
      shocked: { type: 'startle', duration: 400, scale: 1.18 },
      sad: { type: 'sigh', duration: 2500, scale: 0.92 },
      thinking: { type: 'look', duration: 1500, scale: 1.0 },
      victory: { type: 'dance', duration: 1200, scale: 1.15 },
      celebration: { type: 'twirl', duration: 1000, scale: 1.18 },
      reward: { type: 'sparkle', duration: 800, scale: 1.12 },
      welcome: { type: 'greet', duration: 700, scale: 1.08 },
      goodbye: { type: 'wave', duration: 1200, scale: 0.88 },
      special: { type: 'magic', duration: 2000, scale: 1.25 },
      love: { type: 'blush', duration: 600, scale: 1.1 },
    },
    particles: {
      type: 'sakura',
      color: '#FFB7C5',
      density: 20,
      speed: 1.5,
    },
    aura: {
      color: '#FFB7C5',
      intensity: 0.8,
      type: 'magical',
    },
    animations: {
      idle: { type: 'floating', duration: 2500 },
      entrance: { type: 'sakuraStorm', duration: 1200 },
      exit: { type: 'petalFade', duration: 900 },
      celebration: { type: 'magicSparkle', duration: 1800 },
      hover: { type: 'ribbonWave', duration: 400 },
      touch: { type: 'heartBurst', duration: 600 },
    },
  },
  femboy: {
    id: 'neko_cyber',
    name: 'NEON',
    universe: 'femboy',
    image: '/assets/characters/femboy/neko.png',
    // Emotion states
    emotions: {
      idle: '/assets/characters/femboy/neko.png',
      happy: '/assets/characters/femboy/neko.png',
      excited: '/assets/characters/femboy/neko.png',
      curious: '/assets/characters/femboy/neko.png',
      proud: '/assets/characters/femboy/neko.png',
      shocked: '/assets/characters/femboy/neko.png',
      sad: '/assets/characters/femboy/neko.png',
      thinking: '/assets/characters/femboy/neko.png',
      victory: '/assets/characters/femboy/neko.png',
      celebration: '/assets/characters/femboy/neko.png',
      reward: '/assets/characters/femboy/neko.png',
      welcome: '/assets/characters/femboy/neko.png',
      goodbye: '/assets/characters/femboy/neko.png',
      special: '/assets/characters/femboy/neko.png',
      love: '/assets/characters/femboy/neko.png',
    },
    emotionAnimations: {
      idle: { type: 'tailWag', duration: 2000, scale: 1.0 },
      happy: { type: 'earWiggle', duration: 600, scale: 1.06 },
      excited: { type: 'pounce', duration: 500, scale: 1.12 },
      curious: { type: 'headTilt', duration: 800, scale: 1.03 },
      proud: { type: 'strut', duration: 700, scale: 1.08 },
      shocked: { type: 'fluff', duration: 300, scale: 1.2 },
      sad: { type: 'earDroop', duration: 2000, scale: 0.9 },
      thinking: { type: 'ponder', duration: 1500, scale: 1.0 },
      victory: { type: 'victory', duration: 1000, scale: 1.15 },
      celebration: { type: 'party', duration: 1200, scale: 1.18 },
      reward: { type: 'purr', duration: 800, scale: 1.1 },
      welcome: { type: 'meow', duration: 600, scale: 1.08 },
      goodbye: { type: 'sleepy', duration: 1500, scale: 0.85 },
      special: { type: 'nyan', duration: 1500, scale: 1.25 },
      love: { type: 'heartEyes', duration: 500, scale: 1.12 },
    },
    particles: {
      type: 'neon',
      color: '#B388FF',
      density: 22,
      speed: 2,
    },
    aura: {
      color: '#B388FF',
      intensity: 0.85,
      type: 'holographic',
    },
    animations: {
      idle: { type: 'tailWag', duration: 1800 },
      entrance: { type: 'glitchIn', duration: 800 },
      exit: { type: 'glitchOut', duration: 600 },
      celebration: { type: 'neonPaws', duration: 1400 },
      hover: { type: 'pawTap', duration: 350 },
      touch: { type: 'sparkBurst', duration: 450 },
    },
  },
};

export const getCharacterConfig = (universe: UniverseType): CharacterConfig => {
  return CHARACTER_DATABASE[universe];
};

export const UNIVERSE_LORE = {
  boy: {
    title: 'CYBER HERO UNIVERSE',
    tagline: 'Become the legend. Embrace the power.',
    description: 'Enter the electric realm where heroes rise and darkness falls.',
    accentColor: '#00D4FF',
    secondaryColor: '#0066FF',
  },
  girl: {
    title: 'KAWAII FANTASY UNIVERSE',
    tagline: 'Dream. Believe. Achieve.',
    description: 'Step into a world of magic, dreams, and endless possibilities.',
    accentColor: '#FFB7C5',
    secondaryColor: '#FF69B4',
  },
  femboy: {
    title: 'NEKO CYBER UNIVERSE',
    tagline: 'Play. Explore. Purr-fect.',
    description: 'Discover the neon-lit streets of the cyber realm.',
    accentColor: '#B388FF',
    secondaryColor: '#7C4DFF',
  },
};

// ============================================
// STREAMING PLATFORM COMPANION PROFILES
// Personality traits and engagement patterns for each universe
// ============================================

export const STREAMING_COMPANION_PROFILES = {
  boy: {
    name: 'KAISER - Cyber Explorer',
    role: 'Tech-savvy Discovery Guide',
    personality:
      'Dynamic, enthusiastic, and always excited about the latest trending content. KAISER makes every discovery feel like an adventure.',
    specialties: [
      'Trending content recommendations',
      'Excitement for new releases',
      'Rewarding engagement',
      'High-energy celebrations',
    ],
    contentAffinity: [
      'Action anime',
      'Sci-fi series',
      'Gaming content',
      'Tech-forward narratives',
    ],
    engagementBoosts: {
      'episode_completed': 'Power surge celebration',
      'reward_claimed': 'Energy burst animation',
      'trending_discovered': 'Neon highlight effect',
    },
  },
  girl: {
    name: 'SAKURA - Dream Curator',
    role: 'Magical Story Companion',
    personality:
      'Gentle, supportive, and genuinely interested in your viewing journey. SAKURA celebrates your discoveries with warmth and wonder.',
    specialties: [
      'Personalized recommendations',
      'Supportive encouragement',
      'Aesthetic appreciation',
      'Story discussions',
    ],
    contentAffinity: [
      'Romance anime',
      'Fantasy series',
      'Slice-of-life dramas',
      'Emotional narratives',
    ],
    engagementBoosts: {
      'episode_completed': 'Sakura petal celebration',
      'reward_claimed': 'Magical sparkle effect',
      'trending_discovered': 'Enchanted highlight animation',
    },
  },
  femboy: {
    name: 'NEON - Playful Entertainer',
    role: 'Fun-Loving Engagement Partner',
    personality:
      'Playful, witty, and always ready for fun. NEON makes content discovery feel like a game with rewarding surprises.',
    specialties: [
      'Quirky recommendations',
      'Playful interaction',
      'Fun rewards & achievements',
      'Community celebration',
    ],
    contentAffinity: [
      'Comedy anime',
      'Slice-of-life content',
      'Parody & satire',
      'Interactive experiences',
    ],
    engagementBoosts: {
      'episode_completed': 'Neon paw celebration',
      'reward_claimed': 'Glitch burst animation',
      'trending_discovered': 'Cyber highlight effect',
    },
  },
};

// ============================================
// ENGAGEMENT EVENT RESPONSES
// How each companion reacts to streaming events
// ============================================

export const COMPANION_EVENT_RESPONSES = {
  browsing: {
    boy: 'KAISER is ready to help you discover amazing content!',
    girl: 'SAKURA is excited to show you new stories...',
    femboy: 'NEON has found some fun surprises for you!',
  },
  watching: {
    boy: 'KAISER is enjoying this with you!',
    girl: 'SAKURA is immersed in the story...',
    femboy: 'NEON is having so much fun!',
  },
  episode_completed: {
    boy: 'KAISER: Amazing! Ready for the next adventure?',
    girl: 'SAKURA: What a wonderful episode! Take a moment to rest...',
    femboy: 'NEON: You crushed it! Want another? 🎉',
  },
  reward_claimed: {
    boy: 'KAISER: Power unlocked!',
    girl: 'SAKURA: Your reward has arrived!',
    femboy: 'NEON: Jackpot! 🎊',
  },
  subscription_activated: {
    boy: 'KAISER: Premium power activated!',
    girl: 'SAKURA: Welcome to the premium collection!',
    femboy: 'NEON: All premium content unlocked! 🎪',
  },
  trending_discovered: {
    boy: 'KAISER: This is trending right now!',
    girl: 'SAKURA: Everyone is talking about this...',
    femboy: 'NEON: This is HUGE right now! 🔥',
  },
};
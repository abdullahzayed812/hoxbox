/**
 * HOXBOX - ANIME CINEMATIC EXPERIENCE SYSTEM
 * Full cinematic experience with motion, weather, and sound
 */

import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { WorldType } from './types/world.types';

// ============================================
// WORLD TYPES
// ============================================

export interface World {
  id: WorldType;
  name: string;
  theme: WorldTheme;
  cinematic: CinematicConfig;
  motion: MotionConfig;
  weather: WeatherConfig;
  sound: SoundConfig;
  colors: WorldColors;
  particles: ParticleConfig;
}

export interface WorldTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  gradient: string[];
  glass: string;
}

export interface WorldColors {
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  textSecondary: string;
  card: string;
  overlay: string;
}

// ============================================
// CINEMATIC CONFIG
// ============================================

export interface CinematicConfig {
  enabled: boolean;
  vignette: VignetteConfig;
  glow: GlowConfig;
  blur: BlurConfig;
  transition: TransitionConfig;
  scanlines: ScanlineConfig;
  chromatic: ChromaticConfig;
}

export interface VignetteConfig {
  enabled: boolean;
  intensity: number;
  color: string;
  animate: boolean;
}

export interface GlowConfig {
  enabled: boolean;
  intensity: number;
  color: string;
  blur: number;
  animate: boolean;
}

export interface BlurConfig {
  enabled: boolean;
  intensity: number;
  focusOnCenter: boolean;
}

export interface TransitionConfig {
  type: 'fade' | 'slide' | 'zoom' | 'blur' | 'cinematic';
  duration: number;
  easing: string;
}

export interface ScanlineConfig {
  enabled: boolean;
  intensity: number;
  color: string;
  count: number;
}

export interface ChromaticConfig {
  enabled: boolean;
  offset: number;
  animate: boolean;
}

// ============================================
// MOTION CONFIG
// ============================================

export interface MotionConfig {
  enabled: boolean;
  type: 'idle' | 'breathe' | 'float' | 'pulse' | 'wave';
  speed: number;
  intensity: number;
  parallax: ParallaxConfig;
  transitions: TransitionMotionConfig;
}

export interface ParallaxConfig {
  enabled: boolean;
  layers: ParallaxLayer[];
}

export interface ParallaxLayer {
  id: string;
  depth: number;
  speed: number;
  elements: string[];
}

export interface TransitionMotionConfig {
  enter: string;
  exit: string;
  duration: number;
}

// ============================================
// WEATHER CONFIG
// ============================================

export interface WeatherConfig {
  enabled: boolean;
  current: WeatherType;
  intensity: number;
  particles: WeatherParticle[];
  ambient: AmbientEffect[];
  lightning: LightningConfig;
  transitions: WeatherTransition[];
}

export type WeatherType = 'clear' | 'rain' | 'snow' | 'storm' | 'fog' | 'stars' | 'cherry blossoms' | 'neon rain';

export interface WeatherParticle {
  type: 'rain' | 'snow' | 'leaf' | 'petal' | 'dust' | 'sparkle' | 'pixel';
  count: number;
  speed: number;
  size: number;
  color: string;
  wind: number;
  rotation: number;
}

export interface AmbientEffect {
  type: 'glow' | 'fog' | 'mist' | 'vapor';
  color: string;
  opacity: number;
  position: 'top' | 'bottom' | 'center';
}

export interface LightningConfig {
  enabled: boolean;
  frequency: number;
  duration: number;
  color: string;
}

export interface WeatherTransition {
  from: WeatherType;
  to: WeatherType;
  duration: number;
  trigger: string;
}

// ============================================
// SOUND CONFIG
// ============================================

export interface SoundConfig {
  enabled: boolean;
  ambient: AmbientSound;
  ui: UISound;
  transitions: TransitionSound;
  worldMusic: WorldMusic;
}

export interface AmbientSound {
  loop: boolean;
  volume: number;
  fadeIn: number;
  fadeOut: number;
  tracks: SoundTrack[];
}

export interface SoundTrack {
  id: string;
  name: string;
  url: string;
  duration: number;
}

export interface UISound {
  hover: string;
  click: string;
  success: string;
  error: string;
  transition: string;
}

export interface TransitionSound {
  enter: string;
  exit: string;
  worldChange: string;
  cinematic: string;
}

export interface WorldMusic {
  classic: string;
  boy: string;
  girl: string;
  femboy: string;
}

// ============================================
// PARTICLE CONFIG
// ============================================

export interface ParticleConfig {
  enabled: boolean;
  types: ParticleType[];
  density: number;
  interaction: boolean;
}

export interface ParticleType {
  id: string;
  name: string;
  emoji: string;
  count: number;
  behavior: 'float' | 'drift' | 'swirl' | 'fall' | 'rise';
  colors: string[];
}

// ============================================
// WORLD DEFINITIONS
// ============================================

export const WORLDS: Record<WorldType, World> = {
  classic: {
    id: 'classic',
    name: 'Classic World',
    theme: {
      primary: '#E50914',
      secondary: '#B20710',
      accent: '#FF1744',
      background: '#0D0D0D',
      gradient: ['#0D0D0D', '#1A1A1A', '#2D2D2D'],
      glass: 'rgba(229, 9, 20, 0.1)',
    },
    colors: {
      primary: '#E50914',
      secondary: '#B20710',
      accent: '#FF1744',
      text: '#FFFFFF',
      textSecondary: '#B3B3B3',
      card: 'rgba(255, 255, 255, 0.05)',
      overlay: 'rgba(0, 0, 0, 0.7)',
    },
    cinematic: {
      enabled: true,
      vignette: { enabled: true, intensity: 0.4, color: '#000000', animate: true },
      glow: { enabled: true, intensity: 0.3, color: '#E50914', blur: 20, animate: true },
      blur: { enabled: false, intensity: 0, focusOnCenter: true },
      transition: { type: 'cinematic', duration: 800, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
      scanlines: { enabled: false, intensity: 0, color: '#000000', count: 0 },
      chromatic: { enabled: false, offset: 0, animate: false },
    },
    motion: {
      enabled: true,
      type: 'breathe',
      speed: 1,
      intensity: 0.5,
      parallax: {
        enabled: true,
        layers: [
          { id: 'bg', depth: 0.2, speed: 0.5, elements: ['.background-layer'] },
          { id: 'mid', depth: 0.5, speed: 1, elements: ['.content-layer'] },
          { id: 'fg', depth: 0.8, speed: 2, elements: ['.foreground-layer'] },
        ],
      },
      transitions: { enter: 'fadeInUp', exit: 'fadeOutDown', duration: 400 },
    },
    weather: {
      enabled: true,
      current: 'clear',
      intensity: 0.5,
      particles: [],
      ambient: [{ type: 'glow', color: '#E50914', opacity: 0.1, position: 'center' }],
      lightning: { enabled: false, frequency: 0, duration: 0, color: '#FFFFFF' },
      transitions: [
        { from: 'clear', to: 'rain', duration: 5000, trigger: 'time' },
      ],
    },
    sound: {
      enabled: true,
      ambient: {
        loop: true,
        volume: 0.3,
        fadeIn: 2000,
        fadeOut: 2000,
        tracks: [
          { id: 'ambient-1', name: 'Cinematic Ambience', url: '/sounds/classic-ambient.mp3', duration: 60 },
        ],
      },
      ui: {
        hover: 'hover.mp3',
        click: 'click.mp3',
        success: 'success.mp3',
        error: 'error.mp3',
        transition: 'transition.mp3',
      },
      transitions: {
        enter: 'screen-enter.mp3',
        exit: 'screen-exit.mp3',
        worldChange: 'world-change.mp3',
        cinematic: 'cinematic-whoosh.mp3',
      },
      worldMusic: {
        classic: '/music/classic-theme.mp3',
        boy: '/music/boy-theme.mp3',
        girl: '/music/girl-theme.mp3',
        femboy: '/music/femboy-theme.mp3',
      },
    },
    particles: {
      enabled: true,
      types: [
        { id: 'spark', name: 'Sparks', emoji: '✨', count: 20, behavior: 'float', colors: ['#FFD700', '#FFA500'] },
      ],
      density: 0.5,
      interaction: true,
    },
  },

  boy: {
    id: 'boy',
    name: 'Boy World (ZZZ Style)',
    theme: {
      primary: '#00BFFF',
      secondary: '#FFEA00',
      accent: '#00FFFF',
      background: '#0A0A1A',
      gradient: ['#0A0A1A', '#1A1A3A', '#2A2A5A'],
      glass: 'rgba(0, 191, 255, 0.1)',
    },
    colors: {
      primary: '#00BFFF',
      secondary: '#FFEA00',
      accent: '#00FFFF',
      text: '#FFFFFF',
      textSecondary: '#A0A0C0',
      card: 'rgba(0, 191, 255, 0.08)',
      overlay: 'rgba(0, 0, 30, 0.8)',
    },
    cinematic: {
      enabled: true,
      vignette: { enabled: true, intensity: 0.3, color: '#000033', animate: true },
      glow: { enabled: true, intensity: 0.5, color: '#00BFFF', blur: 30, animate: true },
      blur: { enabled: true, intensity: 0.1, focusOnCenter: true },
      transition: { type: 'zoom', duration: 600, easing: 'ease-out' },
      scanlines: { enabled: true, intensity: 0.05, color: '#00BFFF', count: 100 },
      chromatic: { enabled: true, offset: 2, animate: true },
    },
    motion: {
      enabled: true,
      type: 'pulse',
      speed: 1.5,
      intensity: 0.8,
      parallax: {
        enabled: true,
        layers: [
          { id: 'bg', depth: 0.1, speed: 0.3, elements: ['.background'] },
          { id: 'city', depth: 0.4, speed: 0.8, elements: ['.city-layer'] },
          { id: 'chars', depth: 0.7, speed: 1.5, elements: ['.character-layer'] },
          { id: 'fg', depth: 1, speed: 2, elements: ['.foreground'] },
        ],
      },
      transitions: { enter: 'zoomIn', exit: 'zoomOut', duration: 500 },
    },
    weather: {
      enabled: true,
      current: 'neon rain',
      intensity: 0.7,
      particles: [
        { type: 'rain', count: 100, speed: 15, size: 2, color: '#00BFFF', wind: 5, rotation: 0 },
        { type: 'sparkle', count: 30, speed: 3, size: 4, color: '#FFEA00', wind: 0, rotation: 0 },
      ],
      ambient: [
        { type: 'glow', color: '#00BFFF', opacity: 0.15, position: 'center' },
        { type: 'fog', color: '#000033', opacity: 0.3, position: 'bottom' },
      ],
      lightning: { enabled: true, frequency: 0.1, duration: 200, color: '#00FFFF' },
      transitions: [],
    },
    sound: {
      enabled: true,
      ambient: {
        loop: true,
        volume: 0.4,
        fadeIn: 3000,
        fadeOut: 2000,
        tracks: [
          { id: 'neon-1', name: 'Neon City', url: '/sounds/neon-city.mp3', duration: 90 },
          { id: 'neon-2', name: 'Night Vibes', url: '/sounds/night-vibes.mp3', duration: 120 },
        ],
      },
      ui: {
        hover: 'neon-hover.mp3',
        click: 'neon-click.mp3',
        success: 'achievement.mp3',
        error: 'error-buzz.mp3',
        transition: 'glitch.mp3',
      },
      transitions: {
        enter: 'glitch-in.mp3',
        exit: 'glitch-out.mp3',
        worldChange: 'dimension-shift.mp3',
        cinematic: 'whoosh-deep.mp3',
      },
      worldMusic: {
        classic: '/music/classic-theme.mp3',
        boy: '/music/boy-theme.mp3',
        girl: '/music/girl-theme.mp3',
        femboy: '/music/femboy-theme.mp3',
      },
    },
    particles: {
      enabled: true,
      types: [
        { id: 'pixel', name: 'Pixels', emoji: '▦', count: 50, behavior: 'float', colors: ['#00BFFF', '#FFEA00', '#FF00FF'] },
        { id: 'spark', name: 'Electric', emoji: '⚡', count: 30, behavior: 'drift', colors: ['#00FFFF', '#FFFF00'] },
      ],
      density: 0.8,
      interaction: true,
    },
  },

  girl: {
    id: 'girl',
    name: 'Girl World (HSR Style)',
    theme: {
      primary: '#FF9ECB',
      secondary: '#FFD700',
      accent: '#FF69B4',
      background: '#1A0A1A',
      gradient: ['#1A0A1A', '#2A102A', '#3A1535'],
      glass: 'rgba(255, 158, 203, 0.15)',
    },
    colors: {
      primary: '#FF9ECB',
      secondary: '#FFD700',
      accent: '#FF69B4',
      text: '#FFFFFF',
      textSecondary: '#D0A0C0',
      card: 'rgba(255, 158, 203, 0.1)',
      overlay: 'rgba(30, 0, 20, 0.8)',
    },
    cinematic: {
      enabled: true,
      vignette: { enabled: true, intensity: 0.25, color: '#1A0A1A', animate: true },
      glow: { enabled: true, intensity: 0.6, color: '#FF9ECB', blur: 40, animate: true },
      blur: { enabled: false, intensity: 0, focusOnCenter: true },
      transition: { type: 'blur', duration: 1000, easing: 'ease-in-out' },
      scanlines: { enabled: false, intensity: 0, color: '', count: 0 },
      chromatic: { enabled: true, offset: 1, animate: true },
    },
    motion: {
      enabled: true,
      type: 'float',
      speed: 0.8,
      intensity: 0.6,
      parallax: {
        enabled: true,
        layers: [
          { id: 'bg', depth: 0.15, speed: 0.4, elements: ['.stars'] },
          { id: 'clouds', depth: 0.3, speed: 0.6, elements: ['.clouds'] },
          { id: 'mid', depth: 0.6, speed: 1, elements: ['.content'] },
          { id: 'petals', depth: 0.9, speed: 1.5, elements: ['.petals'] },
        ],
      },
      transitions: { enter: 'fadeInScale', exit: 'fadeOutUp', duration: 600 },
    },
    weather: {
      enabled: true,
      current: 'cherry blossoms',
      intensity: 0.8,
      particles: [
        { type: 'petal', count: 80, speed: 2, size: 8, color: '#FFB7C5', wind: 3, rotation: 45 },
        { type: 'sparkle', count: 40, speed: 1, size: 3, color: '#FFD700', wind: 0, rotation: 0 },
      ],
      ambient: [
        { type: 'glow', color: '#FF9ECB', opacity: 0.2, position: 'center' },
        { type: 'mist', color: '#FFB7C5', opacity: 0.2, position: 'bottom' },
      ],
      lightning: { enabled: false, frequency: 0, duration: 0, color: '' },
      transitions: [
        { from: 'cherry blossoms', to: 'stars', duration: 10000, trigger: 'time' },
      ],
    },
    sound: {
      enabled: true,
      ambient: {
        loop: true,
        volume: 0.35,
        fadeIn: 4000,
        fadeOut: 3000,
        tracks: [
          { id: 'romantic-1', name: 'Romantic Night', url: '/sounds/romantic-night.mp3', duration: 180 },
          { id: 'magical-1', name: 'Magical Forest', url: '/sounds/magical-forest.mp3', duration: 150 },
        ],
      },
      ui: {
        hover: 'soft-hover.mp3',
        click: 'soft-click.mp3',
        success: 'chime.mp3',
        error: 'soft-error.mp3',
        transition: 'whoosh-soft.mp3',
      },
      transitions: {
        enter: 'fade-petal.mp3',
        exit: 'drift-away.mp3',
        worldChange: 'magic-wand.mp3',
        cinematic: 'sparkle.mp3',
      },
      worldMusic: {
        classic: '/music/classic-theme.mp3',
        boy: '/music/boy-theme.mp3',
        girl: '/music/girl-theme.mp3',
        femboy: '/music/femboy-theme.mp3',
      },
    },
    particles: {
      enabled: true,
      types: [
        { id: 'petal', name: 'Cherry Petals', emoji: '🌸', count: 60, behavior: 'drift', colors: ['#FFB7C5', '#FF9ECB', '#FFFFFF'] },
        { id: 'star', name: 'Stars', emoji: '⭐', count: 40, behavior: 'float', colors: ['#FFD700', '#FFA500'] },
        { id: 'heart', name: 'Hearts', emoji: '💕', count: 20, behavior: 'rise', colors: ['#FF69B4'] },
      ],
      density: 0.9,
      interaction: true,
    },
  },

  femboy: {
    id: 'femboy',
    name: 'Femboy World (Persona Style)',
    theme: {
      primary: '#E53935',
      secondary: '#FF69B4',
      accent: '#FF1744',
      background: '#1A0A0A',
      gradient: ['#1A0A0A', '#2A1010', '#3A1515'],
      glass: 'rgba(229, 57, 53, 0.15)',
    },
    colors: {
      primary: '#E53935',
      secondary: '#FF69B4',
      accent: '#FF1744',
      text: '#FFFFFF',
      textSecondary: '#D09090',
      card: 'rgba(229, 57, 53, 0.1)',
      overlay: 'rgba(30, 0, 0, 0.85)',
    },
    cinematic: {
      enabled: true,
      vignette: { enabled: true, intensity: 0.35, color: '#0A0000', animate: true },
      glow: { enabled: true, intensity: 0.7, color: '#FF1744', blur: 50, animate: true },
      blur: { enabled: true, intensity: 0.15, focusOnCenter: true },
      transition: { type: 'cinematic', duration: 1200, easing: 'ease-in-out' },
      scanlines: { enabled: true, intensity: 0.03, color: '#E53935', count: 200 },
      chromatic: { enabled: true, offset: 3, animate: true },
    },
    motion: {
      enabled: true,
      type: 'swirl',
      speed: 1.2,
      intensity: 0.9,
      parallax: {
        enabled: true,
        layers: [
          { id: 'bg', depth: 0.1, speed: 0.2, elements: ['.dark-bg'] },
          { id: 'embers', depth: 0.4, speed: 0.8, elements: ['.embers'] },
          { id: 'mid', depth: 0.6, speed: 1.2, elements: ['.content'] },
          { id: 'fire', depth: 0.9, speed: 2, elements: ['.fire-effects'] },
        ],
      },
      transitions: { enter: 'personaIn', exit: 'personaOut', duration: 800 },
    },
    weather: {
      enabled: true,
      current: 'storm',
      intensity: 0.6,
      particles: [
        { type: 'rain', count: 120, speed: 20, size: 3, color: '#E53935', wind: 10, rotation: 15 },
        { type: 'dust', count: 50, speed: 5, size: 5, color: '#FF69B4', wind: 3, rotation: 0 },
      ],
      ambient: [
        { type: 'glow', color: '#FF1744', opacity: 0.25, position: 'center' },
        { type: 'fog', color: '#1A0505', opacity: 0.4, position: 'bottom' },
      ],
      lightning: { enabled: true, frequency: 0.3, duration: 150, color: '#FF69B4' },
      transitions: [
        { from: 'storm', to: 'clear', duration: 8000, trigger: 'manual' },
      ],
    },
    sound: {
      enabled: true,
      ambient: {
        loop: true,
        volume: 0.5,
        fadeIn: 3500,
        fadeOut: 2500,
        tracks: [
          { id: 'epic-1', name: 'Battle Theme', url: '/sounds/battle-theme.mp3', duration: 240 },
          { id: 'dramatic-1', name: 'Dramatic', url: '/sounds/dramatic.mp3', duration: 200 },
        ],
      },
      ui: {
        hover: 'power-hover.mp3',
        click: 'power-click.mp3',
        success: 'victory.mp3',
        error: 'power-down.mp3',
        transition: 'slash.mp3',
      },
      transitions: {
        enter: 'persona-summon.mp3',
        exit: 'persona-dismiss.mp3',
        worldChange: 'all-out.mp3',
        cinematic: 'dramatic-strike.mp3',
      },
      worldMusic: {
        classic: '/music/classic-theme.mp3',
        boy: '/music/boy-theme.mp3',
        girl: '/music/girl-theme.mp3',
        femboy: '/music/femboy-theme.mp3',
      },
    },
    particles: {
      enabled: true,
      types: [
        { id: 'ember', name: 'Embers', emoji: '🔥', count: 70, behavior: 'rise', colors: ['#E53935', '#FF69B4', '#FF1744'] },
        { id: 'swirl', name: 'Energy', emoji: '💫', count: 40, behavior: 'swirl', colors: ['#FF1744', '#FFD700'] },
        { id: 'mask', name: 'Masks', emoji: '🎭', count: 15, behavior: 'float', colors: ['#E53935'] },
      ],
      density: 1.0,
      interaction: true,
    },
  },
};

// ============================================
// WORLD MANAGER STORE
// ============================================

interface WorldState {
  currentWorld: WorldType;
  previousWorld: WorldType | null;
  world: World;
  isTransitioning: boolean;
  cinematicMode: boolean;
  weather: WeatherType;
  soundEnabled: boolean;
  
  // Actions
  setWorld: (world: WorldType) => void;
  toggleCinematicMode: () => void;
  setWeather: (weather: WeatherType) => void;
  toggleSound: () => void;
  startTransition: () => void;
  endTransition: () => void;
}

export const useWorldStore = create<WorldState>()(
  subscribeWithSelector((set, get) => ({
    currentWorld: 'classic',
    previousWorld: null,
    world: WORLDS.classic,
    isTransitioning: false,
    cinematicMode: true,
    weather: 'clear',
    soundEnabled: true,

    setWorld: (worldType: WorldType) => {
      const current = get().currentWorld;
      if (current === worldType) return;
      
      set({
        previousWorld: current,
        isTransitioning: true,
      });

      // Play world change sound
      if (get().soundEnabled) {
        playSound('worldChange');
      }

      // Transition animation
      setTimeout(() => {
        set({
          currentWorld: worldType,
          world: WORLDS[worldType],
          weather: WORLDS[worldType].weather.current,
          isTransitioning: false,
        });
      }, 800);
    },

    toggleCinematicMode: () => {
      set((state) => ({ cinematicMode: !state.cinematicMode }));
    },

    setWeather: (weather: WeatherType) => {
      set({ weather });
    },

    toggleSound: () => {
      set((state) => ({ soundEnabled: !state.soundEnabled }));
    },

    startTransition: () => {
      set({ isTransitioning: true });
    },

    endTransition: () => {
      set({ isTransitioning: false });
    },
  }))
);

// ============================================
// SOUND PLAYER
// ============================================

export const playSound = (soundId: string) => {
  if (typeof window !== 'undefined' && useWorldStore.getState().soundEnabled) {
    const audio = new Audio();
    audio.volume = 0.5;
    // Audio would be loaded from assets
    // audio.src = `/sounds/${soundId}.mp3`;
    // audio.play().catch(() => {});
  }
};

// ============================================
// MOTION HELPERS
// ============================================

export const getMotionClass = (world: WorldType, type: 'enter' | 'exit' | 'idle') => {
  const motions: Record<WorldType, Record<string, string>> = {
    classic: {
      enter: 'animate-fade-in-up',
      exit: 'animate-fade-out-down',
      idle: 'animate-breathe',
    },
    boy: {
      enter: 'animate-zoom-in',
      exit: 'animate-zoom-out',
      idle: 'animate-pulse-neon',
    },
    girl: {
      enter: 'animate-fade-in-scale',
      exit: 'animate-fade-out-up',
      idle: 'animate-float',
    },
    femboy: {
      enter: 'animate-persona-in',
      exit: 'animate-persona-out',
      idle: 'animate-swirl',
    },
  };
  
  return motions[world][type];
};

// ============================================
// EXPORTS
// ============================================

export { WORLDS } from './WorldContext';
export { WorldEffect } from './WorldEffect';
export { WeatherSystem } from './WeatherSystem';
export { ParticleSystem } from './ParticleSystem';
export { NavigationManager } from './NavigationManager';
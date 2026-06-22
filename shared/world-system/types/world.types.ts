/**
 * HOXBOX World System - Core Types
 * 
 * Defines all types for the immersive World-Based Experience system
 */

import React from 'react';

// ============================================
// WORLD TYPES
// ============================================

// Canonical world type contract for all shared systems.
export type WorldType = 'classic' | 'boy' | 'girl' | 'femboy';
export type AnimeWorldType = Exclude<WorldType, 'classic'>;
export type CharacterUniverseType = AnimeWorldType;

export const WORLD_TYPES: WorldType[] = ['classic', 'boy', 'girl', 'femboy'];
export const ANIME_WORLD_TYPES: AnimeWorldType[] = ['boy', 'girl', 'femboy'];

export interface World {
  id: WorldType;
  name: string;
  displayName: string;
  tagline: string;
  description: string;
  
  // Visual Identity
  visual: WorldVisual;
  
  // Available Assets
  assets: WorldAssets;
  
  // UI Components
  components: WorldComponents;
  
  // Motion Presets
  motion: WorldMotion;
  
  // Micro-interactions
  interactions: WorldInteractions;
  
  // Unlock Requirements
  unlock: UnlockRequirement;
}

export interface WorldVisual {
  // Color Palette
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: {
      primary: string;
      secondary: string;
      muted: string;
    };
    glow: string;
    gradient: string;
  };
  
  // Typography
  typography: {
    heading: string;
    body: string;
    display: string;
    emoji: string;
  };
  
  // Visual Elements
  elements: {
    borders: 'sharp' | 'rounded' | 'soft';
    shadows: 'none' | 'sm' | 'md' | 'lg' | 'glow';
    gradients: 'none' | 'linear' | 'radial' | 'mesh';
    particles: boolean;
    animations: boolean;
  };
  
  // Background
  background: {
    type: 'solid' | 'gradient' | 'pattern' | 'animated';
    pattern?: string;
    animated?: boolean;
  };
}

export interface WorldAssets {
  avatars: AvatarAsset[];
  badges: BadgeAsset[];
  frames: FrameAsset[];
  stickers: StickerAsset[];
  effects: EffectAsset[];
  reactions: ReactionAsset[];
}

export interface WorldComponents {
  card: React.ComponentType<WorldCardProps>;
  button: React.ComponentType<WorldButtonProps>;
  input: React.ComponentType<WorldInputProps>;
  progress: React.ComponentType<WorldProgressProps>;
  modal: React.ComponentType<WorldModalProps>;
  toast: React.ComponentType<WorldToastProps>;
  avatar: React.ComponentType<WorldAvatarProps>;
  badge: React.ComponentType<WorldBadgeProps>;
  frame: React.ComponentType<WorldFrameProps>;
  tab: React.ComponentType<WorldTabProps>;
}

export interface WorldMotion {
  // Timing
  duration: {
    instant: number;
    fast: number;
    normal: number;
    slow: number;
    xslow: number;
  };
  
  // Easing
  easing: {
    enter: string;
    exit: string;
    standard: string;
    bounce: string;
    elastic: string;
  };
  
  // Effects
  effects: {
    hover: MotionEffect;
    press: MotionEffect;
    focus: MotionEffect;
    load: MotionEffect;
  };
  
  // Unique Animations
  unique: string[];
}

export interface MotionEffect {
  scale?: number;
  translate?: { x: number; y: number };
  rotate?: number;
  opacity?: number;
  glow?: boolean;
  particles?: boolean;
}

export interface WorldInteractions {
  // Micro-interactions
  onHover: InteractionConfig;
  onPress: InteractionConfig;
  onSwipe: InteractionConfig;
  onLongPress: InteractionConfig;
  
  // Feedback
  feedback: {
    success: FeedbackStyle;
    error: FeedbackStyle;
    warning: FeedbackStyle;
    info: FeedbackStyle;
  };
  
  // Gestures
  gestures: GestureConfig;
}

export interface InteractionConfig {
  animation: string;
  sound?: string;
  haptic?: boolean;
  duration: number;
}

export interface FeedbackStyle {
  icon: string;
  animation: string;
  color: string;
}

export interface GestureConfig {
  swipeEnabled: boolean;
  longPressEnabled: boolean;
  pinchEnabled: boolean;
  panEnabled: boolean;
}

// ============================================
// UNLOCK REQUIREMENTS
// ============================================

export interface UnlockRequirement {
  type: 'free' | 'premium' | 'purchase' | 'achievement' | 'level';
  value?: string | number;
  price?: number;
  achievementId?: string;
  levelRequired?: number;
}

// ============================================
// ASSET TYPES
// ============================================

export interface AvatarAsset {
  id: string;
  worldId: WorldType;
  name: string;
  category: 'default' | 'gamer' | 'kawaii' | 'anime' | 'professional' | 'seasonal';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  imageUrl: string;
  thumbnailUrl: string;
  unlock: UnlockRequirement;
  tags: string[];
  variants?: AvatarVariant[];
}

export interface AvatarVariant {
  id: string;
  name: string;
  colorScheme: string[];
  accessories: string[];
}

export interface BadgeAsset {
  id: string;
  worldId: WorldType;
  name: string;
  description: string;
  iconUrl: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlockedAt?: Date;
  requirements: UnlockRequirement;
  stats?: BadgeStats;
}

export interface BadgeStats {
  progress: number;
  target: number;
  isComplete: boolean;
}

export interface FrameAsset {
  id: string;
  worldId: WorldType;
  name: string;
  type: 'border' | 'corner' | 'full' | 'gradient';
  imageUrl: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlock: UnlockRequirement;
  animated: boolean;
}

export interface StickerAsset {
  id: string;
  worldId: WorldType;
  name: string;
  category: string;
  imageUrl: string;
  size: { width: number; height: number };
  animated: boolean;
  loop: boolean;
  unlock: UnlockRequirement;
  packId?: string;
}

export interface EffectAsset {
  id: string;
  worldId: WorldType;
  name: string;
  type: 'particle' | 'glow' | 'transition' | 'background';
  cssUrl?: string;
  lottieUrl?: string;
  parameters: Record<string, any>;
}

export interface ReactionAsset {
  id: string;
  worldId: WorldType;
  name: string;
  emoji: string;
  animation: string;
  sound?: string;
}

// ============================================
// WORLD CARD PROPS
// ============================================

export interface WorldCardProps {
  children: React.ReactNode;
  worldId: WorldType;
  variant?: 'elevated' | 'outlined' | 'gradient';
  glow?: boolean;
  animated?: boolean;
  onClick?: () => void;
}

// ============================================
// WORLD BUTTON PROPS
// ============================================

export interface WorldButtonProps {
  children: React.ReactNode;
  worldId: WorldType;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
  onClick?: () => void;
}

// ============================================
// WORLD INPUT PROPS
// ============================================

export interface WorldInputProps {
  value: string;
  onChange: (value: string) => void;
  worldId: WorldType;
  type?: 'text' | 'email' | 'password' | 'search';
  placeholder?: string;
  error?: string;
}

// ============================================
// WORLD PROGRESS PROPS
// ============================================

export interface WorldProgressProps {
  value: number;
  worldId: WorldType;
  type?: 'linear' | 'circular' | 'energy' | 'liquid' | 'aura';
  showLabel?: boolean;
}

// ============================================
// WORLD MODAL PROPS
// ============================================

export interface WorldModalProps {
  isOpen: boolean;
  onClose: () => void;
  worldId: WorldType;
  title?: string;
  children: React.ReactNode;
}

// ============================================
// WORLD TOAST PROPS
// ============================================

export interface WorldToastProps {
  message: string;
  worldId: WorldType;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

// ============================================
// WORLD AVATAR PROPS
// ============================================

export interface WorldAvatarProps {
  src?: string;
  worldId: WorldType;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  frame?: string;
  badges?: string[];
  level?: number;
  online?: boolean;
}

// ============================================
// WORLD BADGE PROPS
// ============================================

export interface WorldBadgeProps {
  badgeId: string;
  worldId: WorldType;
  size?: 'sm' | 'md' | 'lg';
  showTooltip?: boolean;
  earned?: boolean;
}

// ============================================
// WORLD FRAME PROPS
// ============================================

export interface WorldFrameProps {
  children: React.ReactNode;
  frameId: string;
  worldId: WorldType;
  animated?: boolean;
}

// ============================================
// WORLD TAB PROPS
// ============================================

export interface WorldTabProps {
  tabs: { id: string; label: string; icon?: string }[];
  activeTab: string;
  onChange: (tabId: string) => void;
  worldId: WorldType;
}

// ============================================
// USER WORLD STATE
// ============================================

export interface UserWorldState {
  currentWorld: WorldType;
  unlockedWorlds: WorldType[];
  selectedAvatar: AvatarAsset | null;
  selectedFrame: FrameAsset | null;
  earnedBadges: BadgeAsset[];
  ownedStickers: StickerAsset[];
  activeEffects: EffectAsset[];
}

export interface UserProfileDecorations {
  avatar: {
    asset: AvatarAsset;
    frame: FrameAsset;
    badges: BadgeAsset[];
    level: number;
    title: string;
  };
  profile: {
    background: EffectAsset | null;
    banner: string;
    bio: string;
    theme: WorldType;
  };
}

// ============================================
// WORLD ENGINE STATE
// ============================================

export interface WorldEngineState {
  currentWorld: World;
  userState: UserWorldState;
  isLoading: boolean;
  error: string | null;
}

export default World;
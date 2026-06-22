/**
 * HOXBOX ANIME CHARACTER CONSTITUTION IMPLEMENTATION
 * AAA Quality Character System - Types
 */

import type { AnimeWorldType } from '../../world-system/types/world.types';

export type CharacterEmotion = 
  | 'idle' 
  | 'happy' 
  | 'excited' 
  | 'curious' 
  | 'proud' 
  | 'shocked' 
  | 'sad' 
  | 'thinking' 
  | 'victory' 
  | 'celebration' 
  | 'reward' 
  | 'welcome' 
  | 'goodbye'
  | 'special';

export type UniverseType = AnimeWorldType;

/**
 * Streaming Platform Character States
 * Interactive companion states for content consumption and engagement
 */
export type CharacterAction =
  | 'idle'
  | 'browsing'
  | 'watching'
  | 'episode_completed'
  | 'reward_claimed'
  | 'subscription_activated'
  | 'trending_discovered'
  | 'welcome'
  | 'recommendation';

export interface CharacterConfig {
  id: string;
  name: string;
  universe: UniverseType;
  image: string;
  emotions: Record<CharacterEmotion, string>;
  particles: ParticleConfig;
  aura: AuraConfig;
  animations: AnimationConfig;
}

export interface ParticleConfig {
  type: 'electric' | 'sakura' | 'neon';
  color: string;
  density: number;
  speed: number;
}

export interface AuraConfig {
  color: string;
  intensity: number;
  type: 'electric' | 'magical' | 'holographic';
}

export interface AnimationConfig {
  idle: AnimationSequence;
  entrance: AnimationSequence;
  exit: AnimationSequence;
  celebration: AnimationSequence;
  hover: AnimationSequence;
  touch: AnimationSequence;
}

export interface AnimationSequence {
  type: string;
  duration: number;
}

export interface CharacterPresenceProps {
  universe: UniverseType;
  emotion?: CharacterEmotion;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  position?: 'floating' | 'fixed' | 'inline';
  showParticles?: boolean;
  showAura?: boolean;
  interactive?: boolean;
  className?: string;
}
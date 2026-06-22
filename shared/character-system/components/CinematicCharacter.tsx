import React, { useEffect, useMemo } from 'react';
import { useSound, SoundType } from '../../immersive/sound-system/SoundSystem';
import { ParticleSystem } from '../../particle-systems';
import { ParticleBurst } from '../../world-system/particles/ParticleEngine';
import { CharacterPresence } from './CharacterPresence';
import { CharacterAnimations } from '../animations/character-animations';
import { CharacterAura } from '../effects/aura-effects';
import {
  CharacterAction,
  CharacterEmotion,
  CharacterPresenceProps,
} from '../types/character.types';

interface CinematicCharacterProps extends CharacterPresenceProps {
  /** Current streaming engagement state */
  action?: CharacterAction;
  /** Intensity of cinematic effects and particle reactions */
  actionIntensity?: 'low' | 'medium' | 'high';
  /** Show world-specific particle background effects */
  showWorldParticles?: boolean;
  /** Optional content metadata for context-aware reactions */
  contentMetadata?: {
    title?: string;
    episodeNumber?: number;
    seriesName?: string;
  };
  /** Callback when animation sequence completes */
  onActionComplete?: () => void;
  className?: string;
}

/**
 * Stream engagement sound cues
 * Each state triggers appropriate audio feedback for content discovery and engagement
 */
const ACTION_SOUND_MAP: Record<CharacterAction, SoundType> = {
  idle: 'hover',
  browsing: 'button-click',
  watching: 'notification',
  episode_completed: 'achievement',
  reward_claimed: 'level-up',
  subscription_activated: 'success',
  trending_discovered: 'coin-reward',
  welcome: 'success',
  recommendation: 'coin-reward',
};

/**
 * Action-to-Emotion mapping for streaming states
 * Maps engagement states to character expressions
 */
const ACTION_EMOTION_MAP: Record<CharacterAction, CharacterEmotion> = {
  idle: 'idle',
  browsing: 'curious',
  watching: 'excited',
  episode_completed: 'victory',
  reward_claimed: 'celebration',
  subscription_activated: 'excited',
  trending_discovered: 'excited',
  welcome: 'welcome',
  recommendation: 'happy',
};

/**
 * Particle intensity mapping for streaming events
 */
const ACTION_PARTICLE_COUNT: Record<CharacterAction, number> = {
  idle: 6,
  browsing: 8,
  watching: 10,
  episode_completed: 20,
  reward_claimed: 24,
  subscription_activated: 16,
  trending_discovered: 18,
  welcome: 12,
  recommendation: 14,
};

export const CinematicCharacter: React.FC<CinematicCharacterProps> = ({
  universe,
  emotion: customEmotion,
  size = 'lg',
  position = 'floating',
  showAura = true,
  showParticles = true,
  interactive = false,
  action = 'idle',
  actionIntensity = 'medium',
  showWorldParticles = true,
  contentMetadata,
  className = '',
  onActionComplete,
}) => {
  const { playSound } = useSound();
  // Use mapped emotion or custom override
  const emotion = customEmotion || ACTION_EMOTION_MAP[action];
  const particleCount = ACTION_PARTICLE_COUNT[action];

  useEffect(() => {
    if (action === 'idle') return;
    const soundType = ACTION_SOUND_MAP[action];
    playSound(soundType);
    const actionDuration = action === 'episode_completed' || action === 'subscription_activated' ? 1200 : 800;
    const timer = window.setTimeout(() => {
      onActionComplete?.();
    }, actionDuration);
    return () => window.clearTimeout(timer);
  }, [action, onActionComplete, playSound]);

  const actionOverlay = useMemo(() => {
    if (action === 'idle') return null;

    return (
      <div
        className="cinematic-action-overlay"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: actionIntensity === 'high' ? 0.9 : 0.6 }}
        data-stream-action={action}
      >
        <CharacterAnimations
          universe={universe}
          emotion={emotion}
          isActive={true}
          className={`cinematic-streaming-${action}`}
        />
        <ParticleBurst world={universe} x={50} y={20} count={particleCount} />
      </div>
    );
  }, [action, emotion, universe, actionIntensity, particleCount]);

  return (
    <div
      className={`cinematic-character cinematic-character-${universe} ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '420px',
        margin: '0 auto',
        pointerEvents: 'none',
      }}
      data-stream-action={action}
      data-stream-content={contentMetadata?.seriesName}
      aria-label={`Character companion in ${action} state while viewing ${contentMetadata?.title || 'content'}`}
    >
      {showWorldParticles && (
        <div className="cinematic-world-particles" style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <ParticleSystem
            world={universe}
            intensity={actionIntensity}
            mode={action === 'idle' ? 'calm' : 'active'}
            density={action === 'idle' ? 'low' : 'high'}
          />
        </div>
      )}

      {showAura && (
        <CharacterAura universe={universe} intensity={0.95} size={size} animated />
      )}

      <div
        className="cinematic-character-root"
        style={{ position: 'relative', zIndex: 10 }}
      >
        <CharacterPresence
          universe={universe}
          emotion={emotion}
          size={size}
          position={position}
          showParticles={showParticles}
          showAura={false}
          interactive={interactive}
        />
        {actionOverlay}
      </div>
    </div>
  );
};

export default CinematicCharacter;

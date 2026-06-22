/**
 * HOXBOX CHARACTER PRESENCE SYSTEM
 * Main Character Component
 */

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { UniverseType, CharacterEmotion, CharacterPresenceProps } from './types/character.types';
import { CHARACTER_DATABASE } from './character.database';
import CharacterParticles from '../effects/particle-effects';
import CharacterAura from '../effects/aura-effects';
import './character-presence.css';

// Size mappings
const SIZE_CLASSES = {
  sm: 'character-sm',
  md: 'character-md',
  lg: 'character-lg',
  xl: 'character-xl',
};

const POSITION_CLASSES = {
  floating: 'character-floating',
  fixed: 'character-fixed',
  inline: 'character-inline',
};

interface CharacterPresenceExtendedProps extends CharacterPresenceProps {
  onEnter?: () => void;
  onExit?: () => void;
  onTouch?: () => void;
  onHover?: () => void;
}

export const CharacterPresence: React.FC<CharacterPresenceExtendedProps> = ({
  universe,
  emotion = 'idle',
  size = 'lg',
  position = 'floating',
  showParticles = true,
  showAura = true,
  interactive = true,
  className = '',
  onEnter,
  onExit,
  onTouch,
  onHover,
}) => {
  const [currentEmotion, setCurrentEmotion] = useState<CharacterEmotion>(emotion);
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [animationState, setAnimationState] = useState<'entering' | 'idle' | 'exiting'>('entering');

  const characterConfig = CHARACTER_DATABASE[universe];

  // Entrance animation
  useEffect(() => {
    setIsVisible(false);
    setAnimationState('entering');
    
    const timer = setTimeout(() => {
      setIsVisible(true);
      setAnimationState('idle');
      onEnter?.();
    }, 100);

    return () => clearTimeout(timer);
  }, [onEnter]);

  // Emotion change handler
  const triggerEmotion = useCallback((newEmotion: CharacterEmotion) => {
    setCurrentEmotion(newEmotion);
  }, []);

  // Handlers
  const handleMouseEnter = () => {
    if (!interactive) return;
    setIsHovered(true);
    onHover?.();
    triggerEmotion('curious');
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setIsHovered(false);
    triggerEmotion('idle');
  };

  const handleMouseDown = () => {
    if (!interactive) return;
    setIsPressed(true);
    triggerEmotion('excited');
  };

  const handleMouseUp = () => {
    if (!interactive) return;
    setIsPressed(false);
    onTouch?.();
    triggerEmotion('happy');
  };

  // Dynamic emotion mapping based on context
  const getEmotionClass = () => {
    if (isPressed) return 'emotion-excited';
    if (isHovered) return 'emotion-curious';
    
    switch (currentEmotion) {
      case 'happy':
      case 'celebration':
      case 'reward':
        return 'emotion-celebration';
      case 'excited':
      case 'victory':
        return 'emotion-victory';
      case 'sad':
      case 'thinking':
        return 'emotion-thoughtful';
      case 'welcome':
        return 'emotion-welcome';
      case 'goodbye':
        return 'emotion-goodbye';
      default:
        return 'emotion-idle';
    }
  };

  const classes = [
    'character-presence',
    `universe-${universe}`,
    SIZE_CLASSES[size],
    POSITION_CLASSES[position],
    getEmotionClass(),
    animationState === 'entering' ? 'entering' : '',
    animationState === 'exiting' ? 'exiting' : '',
    isVisible ? 'visible' : '',
    isHovered ? 'hovered' : '',
    isPressed ? 'pressed' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classes}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      data-universe={universe}
      data-emotion={currentEmotion}
    >
      {/* Aura Layer */}
      {showAura && (
        <div className="character-aura-layer">
          <CharacterAura universe={universe} size={size} animated />
        </div>
      )}

      {/* Particle Layer */}
      {showParticles && (
        <div className="character-particle-layer">
          <CharacterParticles type={universe} count={characterConfig.particles.density} />
        </div>
      )}

      {/* Character Image */}
      <div className="character-image-wrapper">
        <div className="character-shadow" />
        <div className="character-glow-effect" />
        
        <img
          src={characterConfig.image}
          alt={characterConfig.name}
          className="character-image"
          loading="eager"
        />
        
        <div className="character-expression-overlay" />
      </div>

      {/* Name Badge */}
      <div className="character-name-badge">
        <span className="character-name">{characterConfig.name}</span>
      </div>
    </div>
  );
};

// Floating Character Widget
export const FloatingCharacter: React.FC<{
  universe: UniverseType;
  position?: 'left' | 'right';
}> = ({ universe, position = 'right' }) => {
  return (
    <div className={`floating-character-container ${position}`}>
      <CharacterPresence
        universe={universe}
        size="md"
        position="floating"
        showParticles={true}
        showAura={true}
      />
    </div>
  );
};

// Character Reaction Popup
export const CharacterReaction: React.FC<{
  universe: UniverseType;
  emotion: CharacterEmotion;
  message?: string;
  onComplete?: () => void;
}> = ({ universe, emotion, message, onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`character-reaction reaction-${universe} reaction-${emotion}`}>
      <div className="reaction-bubble">
        {message && <span className="reaction-message">{message}</span>}
      </div>
      <CharacterPresence
        universe={universe}
        emotion={emotion}
        size="sm"
        position="inline"
        showParticles={false}
        showAura={false}
        interactive={false}
      />
    </div>
  );
};

export default CharacterPresence;
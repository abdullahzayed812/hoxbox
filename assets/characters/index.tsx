/**
 * HOXBOX - Unified Character System
 * Combines all animated characters into one cohesive system
 */

import React from 'react';

// Import animated character components
import { BoyCharacterAnimated, BoyEmotion, BoyCelebrate, BoyWave, BoyVictory, BoyWelcome } from './boy/BoyCharacterAnimated';
import { GirlCharacterAnimated, GirlEmotion, GirlCelebrate, GirlWave, GirlDance, GirlWelcome } from './girl/GirlCharacterAnimated';
import { FemboyCharacterAnimated, FemboyEmotion, FemboyCelebrate, FemboyWave, FemboyPurr, FemboyWelcome } from './femboy/FemboyCharacterAnimated';

// Import CSS
import './boy/BoyCharacter.css';
import './girl/GirlCharacter.css';
import './femboy/FemboyCharacter.css';

// Types
export type UniverseType = 'boy' | 'girl' | 'femboy';
export type CharacterEmotion = 'idle' | 'walk' | 'jump' | 'celebrate' | 'wave' | 'think' | 'victory' | 'sad' | 'excited' | 'welcome' | 'goodbye';

export interface CharacterProps {
  universe: UniverseType;
  emotion?: CharacterEmotion;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  speed?: 'slow' | 'normal' | 'fast';
  loop?: boolean;
  onAnimationEnd?: () => void;
  className?: string;
}

// Unified Character Component
export const AnimatedCharacter: React.FC<CharacterProps> = ({
  universe,
  emotion = 'idle',
  size = 'md',
  speed = 'normal',
  loop = true,
  onAnimationEnd,
  className = '',
}) => {
  const props = { emotion, size, speed, loop, onAnimationEnd, className };

  switch (universe) {
    case 'boy':
      return <BoyCharacterAnimated {...props} />;
    case 'girl':
      return <GirlCharacterAnimated {...props} />;
    case 'femboy':
      return <FemboyCharacterAnimated {...props} />;
    default:
      return <BoyCharacterAnimated {...props} />;
  }
};

// Quick celebration function
export const CharacterCelebrate = (universe: UniverseType, props?: Omit<CharacterProps, 'universe' | 'emotion'>) => {
  switch (universe) {
    case 'boy':
      return <BoyCelebrate {...props} />;
    case 'girl':
      return <GirlCelebrate {...props} />;
    case 'femboy':
      return <FemboyCelebrate {...props} />;
  }
};

// Quick wave function
export const CharacterWave = (universe: UniverseType, props?: Omit<CharacterProps, 'universe' | 'emotion'>) => {
  switch (universe) {
    case 'boy':
      return <BoyWave {...props} />;
    case 'girl':
      return <GirlWave {...props} />;
    case 'femboy':
      return <FemboyWave {...props} />;
  }
};

// Quick welcome function
export const CharacterWelcome = (universe: UniverseType, props?: Omit<CharacterProps, 'universe' | 'emotion'>) => {
  switch (universe) {
    case 'boy':
      return <BoyWelcome {...props} />;
    case 'girl':
      return <GirlWelcome {...props} />;
    case 'femboy':
      return <FemboyWelcome {...props} />;
  }
};

// Export individual components for direct use
export {
  BoyCharacterAnimated,
  GirlCharacterAnimated,
  FemboyCharacterAnimated,
};

// Emotion type exports
export type { BoyEmotion, GirlEmotion, FemboyEmotion };

export default AnimatedCharacter;
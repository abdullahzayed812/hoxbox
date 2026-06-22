/**
 * HOXBOX - Femboy Character Animation System
 * Generates all animations from base neko.png
 */

import React, { useState, useEffect, useMemo } from 'react';
import './FemboyCharacter.css';

export type FemboyEmotion = 'idle' | 'walk' | 'jump' | 'celebrate' | 'wave' | 'think' | 'victory' | 'sad' | 'excited' | 'welcome' | 'goodbye' | 'purr';

interface FemboyCharacterAnimatedProps {
  emotion?: FemboyEmotion;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  speed?: 'slow' | 'normal' | 'fast';
  loop?: boolean;
  onAnimationEnd?: () => void;
  className?: string;
}

export const FemboyCharacterAnimated: React.FC<FemboyCharacterAnimatedProps> = ({
  emotion = 'idle',
  size = 'md',
  speed = 'normal',
  loop = true,
  onAnimationEnd,
  className = '',
}) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    
    if (!loop) {
      const duration = getAnimationDuration(emotion, speed);
      const timer = setTimeout(() => {
        setIsAnimating(false);
        onAnimationEnd?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [emotion, loop]);

  const animationClass = useMemo(() => {
    const speedClass = speed === 'slow' ? 'speed-slow' : speed === 'fast' ? 'speed-fast' : '';
    return `femboy-animated emotion-${emotion} ${speedClass} ${isAnimating ? 'animating' : ''}`;
  }, [emotion, speed, isAnimating]);

  const sizeConfig = {
    sm: { width: 60, height: 80 },
    md: { width: 100, height: 130 },
    lg: { width: 150, height: 195 },
    xl: { width: 200, height: 260 },
  };

  return (
    <div className={`femboy-character-wrapper ${className}`}>
      <div 
        className={`femboy-character ${animationClass} size-${size}`}
        style={{ width: sizeConfig[size].width, height: sizeConfig[size].height }}
      >
        {/* Holographic Aura */}
        <div className="femboy-aura" />
        
        {/* Character Image */}
        <div className="femboy-image-container">
          <img 
            src="/assets/characters/femboy/neko.png" 
            alt="Femboy Character" 
            className="femboy-image"
          />
          {/* Expression Overlay */}
          <div className={`femboy-expression expression-${emotion}`} />
        </div>
        
        {/* Neon Paws */}
        <div className="neon-paws">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`paw paw-${i + 1}`}>🐾</div>
          ))}
        </div>
        
        {/* Cyber Particles */}
        <div className="cyber-particles">
          {[...Array(10)].map((_, i) => (
            <div key={i} className={`cyber-particle particle-${i + 1}`}>◈</div>
          ))}
        </div>
        
        {/* Glitch Effect */}
        <div className="glitch-lines">
          <div className="glitch glitch-1" />
          <div className="glitch glitch-2" />
          <div className="glitch glitch-3" />
        </div>
        
        {/* Cat Tail */}
        <div className="cat-tail" />
      </div>
    </div>
  );
};

function getAnimationDuration(emotion: FemboyEmotion, speed: string): number {
  const baseDurations: Record<string, number> = {
    idle: 1800,
    walk: 700,
    jump: 550,
    celebrate: 900,
    wave: 700,
    think: 1400,
    victory: 1100,
    sad: 1900,
    excited: 450,
    welcome: 950,
    goodbye: 1400,
    purr: 2000,
  };

  const speedMultipliers = { slow: 1.5, normal: 1, fast: 0.6 };
  return (baseDurations[emotion] || 2000) * speedMultipliers[speed];
}

// Quick emotion triggers
export const FemboyCelebrate = (props: Omit<FemboyCharacterAnimatedProps, 'emotion'>) => (
  <FemboyCharacterAnimated emotion="celebrate" {...props} />
);

export const FemboyWave = (props: Omit<FemboyCharacterAnimatedProps, 'emotion'>) => (
  <FemboyCharacterAnimated emotion="wave" {...props} />
);

export const FemboyPurr = (props: Omit<FemboyCharacterAnimatedProps, 'emotion'>) => (
  <FemboyCharacterAnimated emotion="purr" {...props} />
);

export const FemboyWelcome = (props: Omit<FemboyCharacterAnimatedProps, 'emotion'>) => (
  <FemboyCharacterAnimated emotion="welcome" {...props} />
);

export default FemboyCharacterAnimated;
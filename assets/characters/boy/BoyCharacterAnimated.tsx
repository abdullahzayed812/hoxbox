/**
 * HOXBOX - Boy Character Animation System
 * Generates all animations from base hero.png
 */

import React, { useState, useEffect, useMemo } from 'react';
import './BoyCharacter.css';

export type BoyEmotion = 'idle' | 'walk' | 'jump' | 'celebrate' | 'wave' | 'think' | 'victory' | 'sad' | 'excited' | 'welcome' | 'goodbye';

interface BoyCharacterAnimatedProps {
  emotion?: BoyEmotion;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  speed?: 'slow' | 'normal' | 'fast';
  loop?: boolean;
  onAnimationEnd?: () => void;
  className?: string;
}

export const BoyCharacterAnimated: React.FC<BoyCharacterAnimatedProps> = ({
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
    return `boy-animated emotion-${emotion} ${speedClass} ${isAnimating ? 'animating' : ''}`;
  }, [emotion, speed, isAnimating]);

  const sizeConfig = {
    sm: { width: 60, height: 80 },
    md: { width: 100, height: 130 },
    lg: { width: 150, height: 195 },
    xl: { width: 200, height: 260 },
  };

  return (
    <div className={`boy-character-wrapper ${className}`}>
      <div 
        className={`boy-character ${animationClass} size-${size}`}
        style={{ width: sizeConfig[size].width, height: sizeConfig[size].height }}
      >
        {/* Aura Effect */}
        <div className="boy-aura" />
        
        {/* Character Image */}
        <div className="boy-image-container">
          <img 
            src="/assets/characters/boy/hero.png" 
            alt="Boy Character" 
            className="boy-image"
          />
          {/* Expression Overlay */}
          <div className={`boy-expression expression-${emotion}`} />
        </div>
        
        {/* Particle Effects */}
        <div className="boy-particles">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`particle particle-${i + 1}`}>⚡</div>
          ))}
        </div>
        
        {/* Energy Lines */}
        <div className="energy-lines">
          <div className="line line-1" />
          <div className="line line-2" />
          <div className="line line-3" />
        </div>
      </div>
    </div>
  );
};

// Get animation duration based on emotion and speed
function getAnimationDuration(emotion: BoyEmotion, speed: string): number {
  const baseDurations: Record<string, number> = {
    idle: 2000,
    walk: 800,
    jump: 600,
    celebrate: 1000,
    wave: 800,
    think: 1500,
    victory: 1200,
    sad: 2000,
    excited: 500,
    welcome: 1000,
    goodbye: 1500,
  };

  const speedMultipliers = { slow: 1.5, normal: 1, fast: 0.6 };
  return (baseDurations[emotion] || 2000) * speedMultipliers[speed];
}

// Quick emotion triggers
export const BoyCelebrate = (props: Omit<BoyCharacterAnimatedProps, 'emotion'>) => (
  <BoyCharacterAnimated emotion="celebrate" {...props} />
);

export const BoyWave = (props: Omit<BoyCharacterAnimatedProps, 'emotion'>) => (
  <BoyCharacterAnimated emotion="wave" {...props} />
);

export const BoyVictory = (props: Omit<BoyCharacterAnimatedProps, 'emotion'>) => (
  <BoyCharacterAnimated emotion="victory" {...props} />
);

export const BoyWelcome = (props: Omit<BoyCharacterAnimatedProps, 'emotion'>) => (
  <BoyCharacterAnimated emotion="welcome" {...props} />
);

export default BoyCharacterAnimated;
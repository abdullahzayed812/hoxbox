/**
 * HOXBOX - Girl Character Animation System
 * Generates all animations from base hero.png
 */

import React, { useState, useEffect, useMemo } from 'react';
import './GirlCharacter.css';

export type GirlEmotion = 'idle' | 'walk' | 'jump' | 'celebrate' | 'wave' | 'think' | 'victory' | 'sad' | 'excited' | 'welcome' | 'goodbye' | 'dance';

interface GirlCharacterAnimatedProps {
  emotion?: GirlEmotion;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  speed?: 'slow' | 'normal' | 'fast';
  loop?: boolean;
  onAnimationEnd?: () => void;
  className?: string;
}

export const GirlCharacterAnimated: React.FC<GirlCharacterAnimatedProps> = ({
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
    return `girl-animated emotion-${emotion} ${speedClass} ${isAnimating ? 'animating' : ''}`;
  }, [emotion, speed, isAnimating]);

  const sizeConfig = {
    sm: { width: 60, height: 80 },
    md: { width: 100, height: 130 },
    lg: { width: 150, height: 195 },
    xl: { width: 200, height: 260 },
  };

  return (
    <div className={`girl-character-wrapper ${className}`}>
      <div 
        className={`girl-character ${animationClass} size-${size}`}
        style={{ width: sizeConfig[size].width, height: sizeConfig[size].height }}
      >
        {/* Magical Aura */}
        <div className="girl-aura" />
        
        {/* Character Image */}
        <div className="girl-image-container">
          <img 
            src="/assets/characters/girl/hero.png" 
            alt="Girl Character" 
            className="girl-image"
          />
          {/* Expression Overlay */}
          <div className={`girl-expression expression-${emotion}`} />
        </div>
        
        {/* Sakura Petals */}
        <div className="sakura-petals">
          {[...Array(8)].map((_, i) => (
            <div key={i} className={`sakura-petal petal-${i + 1}`}>🌸</div>
          ))}
        </div>
        
        {/* Floating Hearts */}
        <div className="floating-hearts">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`heart heart-${i + 1}`}>💕</div>
          ))}
        </div>
        
        {/* Magic Sparkles */}
        <div className="magic-sparkles">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`sparkle sparkle-${i + 1}`}>✨</div>
          ))}
        </div>
        
        {/* Ribbon Effect */}
        <div className="ribbon-effect">
          <div className="ribbon ribbon-1" />
          <div className="ribbon ribbon-2" />
        </div>
      </div>
    </div>
  );
};

function getAnimationDuration(emotion: GirlEmotion, speed: string): number {
  const baseDurations: Record<string, number> = {
    idle: 2500,
    walk: 900,
    jump: 700,
    celebrate: 1200,
    wave: 900,
    think: 1800,
    victory: 1400,
    sad: 2200,
    excited: 600,
    welcome: 1100,
    goodbye: 1600,
    dance: 1000,
  };

  const speedMultipliers = { slow: 1.5, normal: 1, fast: 0.6 };
  return (baseDurations[emotion] || 2000) * speedMultipliers[speed];
}

// Quick emotion triggers
export const GirlCelebrate = (props: Omit<GirlCharacterAnimatedProps, 'emotion'>) => (
  <GirlCharacterAnimated emotion="celebrate" {...props} />
);

export const GirlWave = (props: Omit<GirlCharacterAnimatedProps, 'emotion'>) => (
  <GirlCharacterAnimated emotion="wave" {...props} />
);

export const GirlDance = (props: Omit<GirlCharacterAnimatedProps, 'emotion'>) => (
  <GirlCharacterAnimated emotion="dance" {...props} />
);

export const GirlWelcome = (props: Omit<GirlCharacterAnimatedProps, 'emotion'>) => (
  <GirlCharacterAnimated emotion="welcome" {...props} />
);

export default GirlCharacterAnimated;
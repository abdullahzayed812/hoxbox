/**
 * HOXBOX CHARACTER ANIMATIONS
 * AAA Quality Animation System
 */

import React, { useEffect, useState } from 'react';
import { UniverseType, CharacterEmotion } from '../types/character.types';
import './character-animations.css';

interface CharacterAnimationsProps {
  universe: UniverseType;
  emotion: CharacterEmotion;
  isActive?: boolean;
  className?: string;
}

// Boy Universe Animations
const BoyAnimations: React.FC<{ emotion: CharacterEmotion; isActive: boolean }> = ({ emotion, isActive }) => {
  return (
    <div className={`boy-animations emotion-${emotion} ${isActive ? 'active' : ''}`}>
      {/* Electric Arcs */}
      <svg className="electric-arcs" viewBox="0 0 200 200">
        <defs>
          <filter id="electricGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="arc-group">
          <path className="arc arc-1" d="M100,20 L120,60 L100,100 L130,140 L100,180" />
          <path className="arc arc-2" d="M80,30 L70,70 L90,110 L60,150 L80,170" />
          <path className="arc arc-3" d="M120,40 L140,80 L110,120 L150,160 L120,180" />
        </g>
      </svg>

      {/* Energy Pulse */}
      <div className="energy-pulse-container">
        <div className="energy-pulse pulse-1" />
        <div className="energy-pulse pulse-2" />
        <div className="energy-pulse pulse-3" />
      </div>

      {/* Lightning Bolts */}
      <div className="lightning-container">
        <div className="lightning lightning-1" />
        <div className="lightning lightning-2" />
        <div className="lightning lightning-3" />
      </div>
    </div>
  );
};

// Girl Universe Animations
const GirlAnimations: React.FC<{ emotion: CharacterEmotion; isActive: boolean }> = ({ emotion, isActive }) => {
  return (
    <div className={`girl-animations emotion-${emotion} ${isActive ? 'active' : ''}`}>
      {/* Sakura Petals */}
      <div className="sakura-container">
        {[...Array(12)].map((_, i) => (
          <div key={i} className={`sakura-petal petal-${i + 1}`} />
        ))}
      </div>

      {/* Magic Sparkles */}
      <div className="sparkle-container">
        {[...Array(8)].map((_, i) => (
          <div key={i} className={`sparkle sparkle-${i + 1}`}>
            ✨
          </div>
        ))}
      </div>

      {/* Ribbon Waves */}
      <div className="ribbon-container">
        <div className="ribbon ribbon-1" />
        <div className="ribbon ribbon-2" />
        <div className="ribbon ribbon-3" />
      </div>

      {/* Floating Hearts */}
      <div className="heart-container">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`floating-heart heart-${i + 1}`}>
            💕
          </div>
        ))}
      </div>
    </div>
  );
};

// Femboy Universe Animations
const FemboyAnimations: React.FC<{ emotion: CharacterEmotion; isActive: boolean }> = ({ emotion, isActive }) => {
  return (
    <div className={`femboy-animations emotion-${emotion} ${isActive ? 'active' : ''}`}>
      {/* Neon Paws */}
      <div className="paw-container">
        {[...Array(4)].map((_, i) => (
          <div key={i} className={`neon-paw paw-${i + 1}`}>
            🐾
          </div>
        ))}
      </div>

      {/* Cyber Particles */}
      <div className="cyber-particles">
        {[...Array(15)].map((_, i) => (
          <div key={i} className={`cyber-particle particle-${i + 1}`} />
        ))}
      </div>

      {/* Holographic Glitch */}
      <div className="glitch-container">
        <div className="glitch glitch-1" />
        <div className="glitch glitch-2" />
        <div className="glitch glitch-3" />
      </div>

      {/* Cat Tail */}
      <div className="tail-container">
        <div className="cat-tail" />
      </div>

      {/* Neon Symbols */}
      <div className="symbol-container">
        <span className="symbol">◈</span>
        <span className="symbol">◇</span>
        <span className="symbol">◉</span>
      </div>
    </div>
  );
};

export const CharacterAnimations: React.FC<CharacterAnimationsProps> = ({
  universe,
  emotion,
  isActive = true,
  className = '',
}) => {
  const [key, setKey] = useState(0);

  // Reset animation on emotion change
  useEffect(() => {
    setKey(prev => prev + 1);
  }, [emotion]);

  const AnimationComponent = universe === 'boy' ? BoyAnimations :
                             universe === 'girl' ? GirlAnimations :
                             FemboyAnimations;

  return (
    <div className={`character-animations universe-${universe} ${className}`} key={key}>
      <AnimationComponent emotion={emotion} isActive={isActive} />
    </div>
  );
};

export default CharacterAnimations;
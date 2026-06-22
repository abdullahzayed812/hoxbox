/**
 * HOXBOX - Achievement Celebration Component
 * 
 * Premium world-specific achievement celebrations
 * 
 * Features:
 * - Character reactions
 * - Premium particles
 * - Dynamic counters
 * - World-specific visual language
 */

import React, { useState, useEffect } from 'react';

export type WorldType = 'boy' | 'girl' | 'femboy';

interface AchievementCelebrationProps {
  achievement: {
    id: string;
    title: string;
    titleAr?: string;
    description: string;
    icon: string;
    points?: number;
    rarity?: 'common' | 'rare' | 'epic' | 'legendary';
  };
  world?: WorldType;
  isVisible: boolean;
  onComplete?: () => void;
}

export const AchievementCelebration: React.FC<AchievementCelebrationProps> = ({
  achievement,
  world = 'femboy',
  isVisible,
  onComplete
}) => {
  const [showContent, setShowContent] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const [showCounter, setShowCounter] = useState(false);

  useEffect(() => {
    if (isVisible) {
      // Phase 1: Particles burst
      setShowParticles(true);
      
      // Phase 2: Content reveal
      setTimeout(() => setShowContent(true), 300);
      
      // Phase 3: Counter animation
      setTimeout(() => setShowCounter(true), 600);
      
      // Phase 4: Auto dismiss
      setTimeout(() => {
        setShowContent(false);
        setTimeout(() => {
          setShowParticles(false);
          setShowCounter(false);
          onComplete?.();
        }, 300);
      }, 4000);
    } else {
      setShowContent(false);
      setShowParticles(false);
      setShowCounter(false);
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  const worldStyles = {
    boy: {
      primaryColor: '#00D4FF',
      secondaryColor: '#3B82F6',
      accentColor: '#FFD700',
      particleColors: ['#00D4FF', '#3B82F6', '#60A5FA', '#FFD700'],
      characterEmoji: '🏆',
      celebrationText: 'INCREDIBLE!',
      particleShape: 'lightning'
    },
    girl: {
      primaryColor: '#FF69B4',
      secondaryColor: '#EC4899',
      accentColor: '#FFB7C5',
      particleColors: ['#FF69B4', '#EC4899', '#FFB7C5', '#FFD6E7'],
      characterEmoji: '💖',
      celebrationText: 'SO CUTE!',
      particleShape: 'heart'
    },
    femboy: {
      primaryColor: '#8B5CF6',
      secondaryColor: '#A855F7',
      accentColor: '#C084FC',
      particleColors: ['#8B5CF6', '#A855F7', '#EC4899', '#00D4FF'],
      characterEmoji: '✨',
      celebrationText: 'AMAZING!',
      particleShape: 'star'
    }
  };

  const style = worldStyles[world];
  const particleCount = 30;
  const rarityColors = {
    common: '#6B7280',
    rare: '#3B82F6',
    epic: '#8B5CF6',
    legendary: 'linear-gradient(135deg, #FFD700, #FFA500)'
  };

  return (
    <div className={`achievement-celebration ${world} ${showContent ? 'visible' : ''}`}>
      {/* Particle Burst */}
      {showParticles && (
        <div className="particle-container">
          {[...Array(particleCount)].map((_, i) => {
            const angle = (i / particleCount) * 360;
            const velocity = 100 + Math.random() * 150;
            const color = style.particleColors[i % style.particleColors.length];
            const delay = Math.random() * 0.3;
            const size = 8 + Math.random() * 12;
            
            return (
              <div
                key={i}
                className={`celebration-particle ${style.particleShape}`}
                style={{
                  '--angle': `${angle}deg`,
                  '--velocity': `${velocity}px`,
                  '--color': color,
                  '--size': `${size}px`,
                  '--delay': `${delay}s`
                } as React.CSSProperties}
              />
            );
          })}
        </div>
      )}

      {/* Main Card */}
      <div 
        className="achievement-card"
        style={{
          borderColor: achievement.rarity 
            ? (achievement.rarity === 'legendary' ? '#FFD700' : style.primaryColor)
            : style.primaryColor
        }}
      >
        {/* Glow effect */}
        <div 
          className="card-glow"
          style={{
            background: `radial-gradient(circle, ${style.primaryColor}30, transparent 70%)`
          }}
        />

        {/* Rarity Badge */}
        {achievement.rarity && (
          <div 
            className="rarity-badge"
            style={{ 
              background: rarityColors[achievement.rarity]
            }}
          >
            {achievement.rarity.toUpperCase()}
          </div>
        )}

        {/* Character Reaction */}
        <div className="character-reaction">
          <span className="reaction-icon">{style.characterEmoji}</span>
          <div className="reaction-burst" />
        </div>

        {/* Achievement Icon */}
        <div 
          className="achievement-icon"
          style={{
            background: `linear-gradient(135deg, ${style.primaryColor}, ${style.secondaryColor})`
          }}
        >
          <span>{achievement.icon}</span>
        </div>

        {/* Content */}
        <div className="achievement-content">
          <div className="celebration-label" style={{ color: style.primaryColor }}>
            {style.celebrationText}
          </div>
          
          <h2 className="achievement-title">{achievement.title}</h2>
          
          {achievement.description && (
            <p className="achievement-description">{achievement.description}</p>
          )}
        </div>

        {/* Points Counter */}
        {achievement.points && showCounter && (
          <div className="points-counter">
            <div className="points-label">Points Earned</div>
            <div 
              className="points-value"
              style={{ 
                color: style.accentColor,
                textShadow: `0 0 20px ${style.accentColor}`
              }}
            >
              +{achievement.points}
            </div>
          </div>
        )}

        {/* Decorative elements */}
        <div className="decorative-stars">
          {[...Array(5)].map((_, i) => (
            <span 
              key={i} 
              className="star"
              style={{
                color: style.particleColors[i % style.particleColors.length],
                animationDelay: `${i * 0.1}s`
              }}
            >
              ✨
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .achievement-celebration {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .achievement-celebration.visible {
          opacity: 1;
        }
        
        /* Particle Container */
        .particle-container {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        
        .celebration-particle {
          position: absolute;
          width: var(--size);
          height: var(--size);
          background: var(--color);
          border-radius: var(--shape) || 50%;
          top: 50%;
          left: 50%;
          opacity: 0;
          animation: particle-burst 1.5s var(--delay) ease-out forwards;
        }
        
        .celebration-particle.lightning {
          border-radius: 2px;
          transform: rotate(var(--angle));
        }
        
        .celebration-particle.heart {
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
        }
        
        .celebration-particle.star {
          clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
        }
        
        @keyframes particle-burst {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) rotate(var(--angle)) translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) rotate(var(--angle)) translateY(calc(var(--velocity) * -1)) scale(0);
          }
        }
        
        /* Achievement Card */
        .achievement-card {
          position: relative;
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(20px);
          border: 3px solid;
          border-radius: 24px;
          padding: 40px;
          min-width: 350px;
          max-width: 450px;
          text-align: center;
          pointer-events: auto;
          transform: scale(0.8) translateY(20px);
          opacity: 0;
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }
        
        .achievement-celebration.visible .achievement-card {
          transform: scale(1) translateY(0);
          opacity: 1;
        }
        
        .card-glow {
          position: absolute;
          inset: -20px;
          border-radius: 40px;
          z-index: -1;
          animation: glow-pulse 2s ease-in-out infinite;
        }
        
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        
        /* Rarity Badge */
        .rarity-badge {
          position: absolute;
          top: -15px;
          left: 50%;
          transform: translateX(-50%);
          padding: 6px 20px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: bold;
          color: white;
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        
        /* Character Reaction */
        .character-reaction {
          position: relative;
          margin-bottom: 20px;
        }
        
        .reaction-icon {
          font-size: 60px;
          display: block;
          animation: reaction-bounce 0.5s ease-out;
        }
        
        @keyframes reaction-bounce {
          0% { transform: scale(0) rotate(-10deg); }
          50% { transform: scale(1.3) rotate(5deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        
        .reaction-burst {
          position: absolute;
          inset: -20px;
          border-radius: 50%;
          background: radial-gradient(circle, var(--glow-color, rgba(255,255,255,0.3)), transparent 70%);
          animation: burst 0.8s ease-out;
        }
        
        @keyframes burst {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }
        
        /* Achievement Icon */
        .achievement-icon {
          width: 100px;
          height: 100px;
          margin: 0 auto 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 50px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
          animation: icon-appear 0.6s ease-out 0.2s backwards;
        }
        
        @keyframes icon-appear {
          0% { transform: scale(0) rotate(-180deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        
        /* Content */
        .celebration-label {
          font-size: 14px;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 4px;
          margin-bottom: 10px;
          animation: label-slide 0.4s ease-out 0.3s backwards;
        }
        
        @keyframes label-slide {
          0% { transform: translateY(-20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        
        .achievement-title {
          font-size: 28px;
          font-weight: bold;
          color: white;
          margin: 0 0 10px;
          animation: title-appear 0.5s ease-out 0.4s backwards;
        }
        
        @keyframes title-appear {
          0% { transform: translateY(20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        
        .achievement-description {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
          animation: desc-appear 0.5s ease-out 0.5s backwards;
        }
        
        @keyframes desc-appear {
          0% { transform: translateY(20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        
        /* Points Counter */
        .points-counter {
          margin-top: 25px;
          padding-top: 25px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          animation: counter-appear 0.5s ease-out 0.6s backwards;
        }
        
        @keyframes counter-appear {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        
        .points-label {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 5px;
        }
        
        .points-value {
          font-size: 36px;
          font-weight: bold;
          animation: points-pop 0.5s ease-out;
        }
        
        @keyframes points-pop {
          0% { transform: scale(0); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        
        /* Decorative Stars */
        .decorative-stars {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 15px;
        }
        
        .star {
          font-size: 16px;
          animation: star-twinkle 1s ease-in-out infinite;
        }
        
        @keyframes star-twinkle {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
};

export default AchievementCelebration;
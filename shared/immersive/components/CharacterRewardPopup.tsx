/**
 * HOXBOX - Character Reward Popup
 * 
 * Character-driven visual reactions for rewards
 * 
 * Characters react to:
 * - Coins earned
 * - XP gained
 * - Achievement unlocked
 * - Mission completion
 * - Purchase success
 * 
 * Non-intrusive design with world-specific expressions
 */

import React, { useState, useEffect } from 'react';

export type WorldType = 'boy' | 'girl' | 'femboy';
export type RewardType = 'coins' | 'xp' | 'achievement' | 'mission' | 'purchase';

interface CharacterRewardPopupProps {
  world: WorldType;
  rewardType: RewardType;
  amount?: number;
  title?: string;
  isVisible: boolean;
  onComplete?: () => void;
  autoDismiss?: boolean;
  dismissTime?: number;
}

export const CharacterRewardPopup: React.FC<CharacterRewardPopupProps> = ({
  world,
  rewardType,
  amount,
  title,
  isVisible,
  onComplete,
  autoDismiss = true,
  dismissTime = 3000
}) => {
  const [show, setShow] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShow(true);
      setTimeout(() => setAnimate(true), 50);
      
      if (autoDismiss) {
        const timer = setTimeout(() => {
          setAnimate(false);
          setTimeout(() => {
            setShow(false);
            onComplete?.();
          }, 300);
        }, dismissTime);
        return () => clearTimeout(timer);
      }
    } else {
      setAnimate(false);
      setTimeout(() => setShow(false), 300);
    }
  }, [isVisible, autoDismiss, dismissTime, onComplete]);

  if (!show) return null;

  const worldConfigs = {
    boy: {
      primary: '#00D4FF',
      secondary: '#3B82F6',
      accent: '#FFD700',
      characterName: 'Blaze Knight',
      expressions: {
        coins: { emoji: '⚡', text: 'Power Up!' },
        xp: { emoji: '💪', text: 'Level Up!' },
        achievement: { emoji: '🏆', text: 'Victory!' },
        mission: { emoji: '🎯', text: 'Mission Clear!' },
        purchase: { emoji: '🛒', text: 'Acquired!' }
      },
      particleType: 'energy'
    },
    girl: {
      primary: '#FF69B4',
      secondary: '#EC4899',
      accent: '#FFB7C5',
      characterName: 'Sakura Princess',
      expressions: {
        coins: { emoji: '💖', text: 'So Sweet!' },
        xp: { emoji: '✨', text: 'Sparkle!' },
        achievement: { emoji: '💕', text: 'So Cute!' },
        mission: { emoji: '🌸', text: 'Perfect!' },
        purchase: { emoji: '🎀', text: 'Yay!' }
      },
      particleType: 'hearts'
    },
    femboy: {
      primary: '#8B5CF6',
      secondary: '#A855F7',
      accent: '#C084FC',
      characterName: 'Neko Prince',
      expressions: {
        coins: { emoji: '✨', text: 'Nya~!' },
        xp: { emoji: '💜', text: 'UwU!' },
        achievement: { emoji: '⭐', text: 'Amazing!' },
        mission: { emoji: '🌟', text: 'Nyaa~!' },
        purchase: { emoji: '🎁', text: 'Gift!' }
      },
      particleType: 'stars'
    }
  };

  const config = worldConfigs[world];
  const expression = config.expressions[rewardType];

  const renderParticles = () => {
    const count = 12;
    return [...Array(count)].map((_, i) => {
      const angle = (i / count) * 360;
      const delay = (i / count) * 0.5;
      const size = 8 + Math.random() * 8;
      
      return (
        <div
          key={i}
          className={`reward-particle ${config.particleType}`}
          style={{
            '--angle': `${angle}deg`,
            '--delay': `${delay}s`,
            '--size': `${size}px`,
            '--primary': config.primary,
            '--secondary': config.secondary,
            '--accent': config.accent
          } as React.CSSProperties}
        />
      );
    });
  };

  const formatAmount = (value: number | undefined, type: RewardType) => {
    if (!value) return '';
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
    return value.toString();
  };

  return (
    <div className={`character-reward-popup ${world} ${animate ? 'visible' : ''}`}>
      {/* Particle Background */}
      <div className="reward-particles">
        {animate && renderParticles()}
      </div>

      {/* Popup Card */}
      <div 
        className="reward-card"
        style={{
          borderColor: config.primary,
          boxShadow: `0 0 40px ${config.primary}40`
        }}
      >
        {/* Glow Effect */}
        <div 
          className="card-glow"
          style={{ background: `radial-gradient(circle, ${config.primary}30, transparent 70%)` }}
        />

        {/* Character Expression */}
        <div className="character-section">
          <div 
            className="character-avatar"
            style={{ background: `linear-gradient(135deg, ${config.primary}, ${config.secondary})` }}
          >
            <span className="character-emoji">{expression.emoji}</span>
          </div>
          <div className="character-name" style={{ color: config.primary }}>
            {config.characterName}
          </div>
        </div>

        {/* Expression Text */}
        <div className="expression-text" style={{ color: config.primary }}>
          {expression.text}
        </div>

        {/* Reward Amount */}
        {amount && (
          <div className="reward-amount">
            <span className="amount-prefix">+</span>
            <span 
              className="amount-value"
              style={{ color: config.accent }}
            >
              {rewardType === 'coins' && '💰 '}
              {rewardType === 'xp' && '⭐ '}
              {formatAmount(amount, rewardType)}
            </span>
          </div>
        )}

        {/* Title */}
        {title && (
          <div className="reward-title">
            {title}
          </div>
        )}

        {/* Decorative Elements */}
        <div className="decorations">
          {[...Array(3)].map((_, i) => (
            <span 
              key={i}
              className="deco-star"
              style={{
                color: config.particleType === 'energy' ? '#FFD700' : 
                       config.particleType === 'hearts' ? '#FF69B4' : '#8B5CF6',
                animationDelay: `${i * 0.2}s`
              }}
            >
              ✦
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .character-reward-popup {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(0.8);
          z-index: 9999;
          opacity: 0;
          pointer-events: none;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .character-reward-popup.visible {
          transform: translate(-50%, -50%) scale(1);
          opacity: 1;
          pointer-events: auto;
        }
        
        /* Particles */
        .reward-particles {
          position: absolute;
          inset: -100px;
          pointer-events: none;
        }
        
        .reward-particle {
          position: absolute;
          top: 50%;
          left: 50%;
          width: var(--size);
          height: var(--size);
          opacity: 0;
          animation: reward-particle-burst 1.5s var(--delay) ease-out forwards;
        }
        
        .reward-particle.energy {
          background: var(--primary);
          border-radius: 2px;
          transform-origin: center bottom;
          box-shadow: 0 0 10px var(--primary);
        }
        
        .reward-particle.hearts {
          background: var(--primary);
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
        }
        
        .reward-particle.stars {
          background: var(--primary);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--primary), 0 0 20px var(--secondary);
        }
        
        @keyframes reward-particle-burst {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) rotate(var(--angle)) translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) rotate(var(--angle)) translateY(calc(-100px)) scale(0);
          }
        }
        
        /* Card */
        .reward-card {
          position: relative;
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(20px);
          border: 2px solid;
          border-radius: 24px;
          padding: 30px 40px;
          min-width: 280px;
          text-align: center;
        }
        
        .card-glow {
          position: absolute;
          inset: -20px;
          border-radius: 40px;
          z-index: -1;
        }
        
        /* Character */
        .character-section {
          margin-bottom: 15px;
        }
        
        .character-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          margin: 0 auto 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: avatar-bounce 0.6s ease-out;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        
        .character-emoji {
          font-size: 40px;
        }
        
        @keyframes avatar-bounce {
          0% { transform: scale(0) rotate(-20deg); }
          50% { transform: scale(1.2) rotate(10deg); }
          70% { transform: scale(0.9) rotate(-5deg); }
          100% { transform: scale(1) rotate(0); }
        }
        
        .character-name {
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        
        /* Expression */
        .expression-text {
          font-size: 24px;
          font-weight: 800;
          margin-bottom: 10px;
          text-shadow: 0 0 20px currentColor;
        }
        
        /* Amount */
        .reward-amount {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          margin-bottom: 10px;
        }
        
        .amount-prefix {
          font-size: 20px;
          color: white;
          opacity: 0.7;
        }
        
        .amount-value {
          font-size: 32px;
          font-weight: 900;
          animation: amount-pop 0.4s ease-out 0.2s backwards;
        }
        
        @keyframes amount-pop {
          0% { transform: scale(0); opacity: 0; }
          70% { transform: scale(1.2); }
          100% { transform: scale(1); opacity: 1; }
        }
        
        /* Title */
        .reward-title {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
        }
        
        /* Decorations */
        .decorations {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-top: 15px;
        }
        
        .deco-star {
          font-size: 14px;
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

export default CharacterRewardPopup;
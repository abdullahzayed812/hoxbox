/**
 * HOXBOX World-Specific Screen Transitions
 * Law #6: Screen transitions must be world-specific
 * 
 * Boy: Energy Sweep
 * Girl: Sakura Sweep
 * Femboy: Neon Sweep
 */

import React, { useEffect, useState } from 'react';

// ============================================
// BOY WORLD - ENERGY SWEEP TRANSITION
// ============================================

export interface EnergySweepProps {
  isActive: boolean;
  direction?: 'left' | 'right' | 'up' | 'down';
  duration?: number;
  onComplete?: () => void;
}

export const EnergySweep: React.FC<EnergySweepProps> = ({
  isActive,
  direction = 'left',
  duration = 600,
  onComplete
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  
  useEffect(() => {
    if (isActive) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setIsAnimating(false);
        onComplete?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isActive, duration, onComplete]);
  
  if (!isAnimating) return null;
  
  const getGradient = () => {
    switch (direction) {
      case 'left':
        return 'linear-gradient(90deg, rgba(0, 212, 255, 0.9) 0%, rgba(37, 99, 235, 0.6) 50%, transparent 100%)';
      case 'right':
        return 'linear-gradient(-90deg, rgba(0, 212, 255, 0.9) 0%, rgba(37, 99, 235, 0.6) 50%, transparent 100%)';
      case 'up':
        return 'linear-gradient(0deg, rgba(0, 212, 255, 0.9) 0%, rgba(37, 99, 235, 0.6) 50%, transparent 100%)';
      case 'down':
        return 'linear-gradient(180deg, rgba(0, 212, 255, 0.9) 0%, rgba(37, 99, 235, 0.6) 50%, transparent 100%)';
    }
  };
  
  const getAnimation = () => {
    switch (direction) {
      case 'left':
        return 'energySweepLeft 0.6s ease-in-out';
      case 'right':
        return 'energySweepRight 0.6s ease-in-out';
      case 'up':
        return 'energySweepUp 0.6s ease-in-out';
      case 'down':
        return 'energySweepDown 0.6s ease-in-out';
    }
  };
  
  return (
    <>
      <style>{`
        @keyframes energySweepLeft {
          0% { transform: translateX(-100%); opacity: 1; }
          50% { transform: translateX(0%); opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        @keyframes energySweepRight {
          0% { transform: translateX(100%); opacity: 1; }
          50% { transform: translateX(0%); opacity: 1; }
          100% { transform: translateX(-100%); opacity: 0; }
        }
        @keyframes energySweepUp {
          0% { transform: translateY(100%); opacity: 1; }
          50% { transform: translateY(0%); opacity: 1; }
          100% { transform: translateY(-100%); opacity: 0; }
        }
        @keyframes energySweepDown {
          0% { transform: translateY(-100%); opacity: 1; }
          50% { transform: translateY(0%); opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        @keyframes electricFlicker {
          0%, 100% { opacity: 1; }
          10% { opacity: 0.8; }
          20% { opacity: 1; }
          30% { opacity: 0.6; }
          40% { opacity: 1; }
        }
        .energy-sweep-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 9999;
          background: ${getGradient()};
          animation: ${getAnimation()}, electricFlicker 0.1s linear infinite;
          box-shadow: 0 0 100px rgba(0, 212, 255, 0.5);
        }
      `}</style>
      <div className="energy-sweep-overlay" />
    </>
  );
};

// ============================================
// GIRL WORLD - SAKURA SWEEP TRANSITION
// ============================================

export interface SakuraSweepProps {
  isActive: boolean;
  direction?: 'left' | 'right';
  duration?: number;
  onComplete?: () => void;
}

export const SakuraSweep: React.FC<SakuraSweepProps> = ({
  isActive,
  direction = 'left',
  duration = 800,
  onComplete
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [petals, setPetals] = useState<Array<{ id: number; x: number; delay: number }>>([]);
  
  useEffect(() => {
    if (isActive) {
      setIsAnimating(true);
      // Generate falling petals
      const newPetals = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 0.3
      }));
      setPetals(newPetals);
      
      const timer = setTimeout(() => {
        setIsAnimating(false);
        setPetals([]);
        onComplete?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isActive, duration, onComplete]);
  
  if (!isAnimating) return null;
  
  return (
    <>
      <style>{`
        @keyframes sakuraSweepLeft {
          0% { transform: translateX(-100%) rotate(0deg); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(100%) rotate(360deg); opacity: 0; }
        }
        @keyframes sakuraSweepRight {
          0% { transform: translateX(100%) rotate(0deg); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(-100%) rotate(-360deg); opacity: 0; }
        }
        @keyframes petalFall {
          0% { transform: translateY(-100%) rotate(0deg) scale(0.5); opacity: 0; }
          20% { opacity: 1; transform: scale(1); }
          100% { transform: translateY(100vh) rotate(720deg) scale(0.8); opacity: 0; }
        }
        .sakura-sweep-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 9999;
          overflow: hidden;
        }
        .sakura-sweep-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, rgba(236, 72, 153, 0.4) 0%, rgba(244, 114, 182, 0.2) 50%, transparent 100%);
          animation: ${direction === 'left' ? 'sakuraSweepLeft' : 'sakuraSweepRight'} ${duration}ms ease-in-out;
        }
        .sakura-petal {
          position: absolute;
          width: 20px;
          height: 20px;
          background: radial-gradient(circle, #FF69B4 0%, #FECDD3 100%);
          border-radius: 50% 0 50% 50%;
          opacity: 0;
          animation: petalFall 2s ease-in-out forwards;
          box-shadow: 0 0 10px rgba(255, 105, 180, 0.5);
        }
      `}</style>
      <div className="sakura-sweep-overlay">
        <div className="sakura-sweep-bg" />
        {petals.map(petal => (
          <div
            key={petal.id}
            className="sakura-petal"
            style={{
              left: `${petal.x}%`,
              animationDelay: `${petal.delay}s`
            }}
          />
        ))}
      </div>
    </>
  );
};

// ============================================
// FEMBOY WORLD - NEON SWEEP TRANSITION
// ============================================

export interface NeonSweepProps {
  isActive: boolean;
  direction?: 'left' | 'right';
  duration?: number;
  onComplete?: () => void;
}

export const NeonSweep: React.FC<NeonSweepProps> = ({
  isActive,
  direction = 'left',
  duration = 700,
  onComplete
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [glitchLines, setGlitchLines] = useState<Array<{ id: number; y: number; width: number }>>([]);
  
  useEffect(() => {
    if (isActive) {
      setIsAnimating(true);
      // Generate glitch lines
      const lines = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        y: Math.random() * 100,
        width: 50 + Math.random() * 50
      }));
      setGlitchLines(lines);
      
      const timer = setTimeout(() => {
        setIsAnimating(false);
        setGlitchLines([]);
        onComplete?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isActive, duration, onComplete]);
  
  if (!isAnimating) return null;
  
  return (
    <>
      <style>{`
        @keyframes neonSweepLeft {
          0% { 
            transform: translateX(-100%);
            filter: hue-rotate(0deg) blur(0px);
            opacity: 0;
          }
          30% { 
            opacity: 1;
            filter: hue-rotate(0deg) blur(2px);
          }
          50% { 
            filter: hue-rotate(90deg) blur(4px);
          }
          70% { 
            filter: hue-rotate(180deg) blur(2px);
          }
          100% { 
            transform: translateX(100%);
            filter: hue-rotate(270deg) blur(0px);
            opacity: 0;
          }
        }
        @keyframes neonSweepRight {
          0% { 
            transform: translateX(100%);
            filter: hue-rotate(270deg) blur(0px);
            opacity: 0;
          }
          30% { 
            opacity: 1;
            filter: hue-rotate(180deg) blur(2px);
          }
          50% { 
            filter: hue-rotate(90deg) blur(4px);
          }
          70% { 
            filter: hue-rotate(0deg) blur(2px);
          }
          100% { 
            transform: translateX(-100%);
            filter: hue-rotate(0deg) blur(0px);
            opacity: 0;
          }
        }
        @keyframes glitchLine {
          0% { transform: translateX(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateX(200%); opacity: 0; }
        }
        @keyframes holoFlicker {
          0%, 100% { opacity: 0.8; }
          25% { opacity: 1; }
          50% { opacity: 0.6; }
          75% { opacity: 0.9; }
        }
        .neon-sweep-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 9999;
          overflow: hidden;
        }
        .neon-sweep-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, 
            rgba(139, 92, 246, 0.5) 0%, 
            rgba(192, 132, 252, 0.3) 50%, 
            rgba(124, 58, 237, 0.5) 100%
          );
          animation: ${direction === 'left' ? 'neonSweepLeft' : 'neonSweepRight'} ${duration}ms ease-in-out,
                     holoFlicker 0.1s linear infinite;
          box-shadow: 
            0 0 50px rgba(139, 92, 246, 0.8),
            inset 0 0 100px rgba(139, 92, 246, 0.3);
        }
        .glitch-line {
          position: absolute;
          left: 0;
          height: 2px;
          background: linear-gradient(90deg, 
            transparent 0%, 
            #C084FC 20%, 
            #8B5CF6 50%, 
            #C084FC 80%, 
            transparent 100%
          );
          animation: glitchLine 0.5s ease-in-out forwards;
          box-shadow: 0 0 10px #C084FC;
        }
      `}</style>
      <div className="neon-sweep-overlay">
        <div className="neon-sweep-bg" />
        {glitchLines.map(line => (
          <div
            key={line.id}
            className="glitch-line"
            style={{
              top: `${line.y}%`,
              width: `${line.width}%`,
              animationDelay: `${line.id * 0.02}s`
            }}
          />
        ))}
      </div>
    </>
  );
};

// ============================================
// UNIFIED TRANSITION PROVIDER
// ============================================

export type WorldType = 'boy' | 'girl' | 'femboy';

export interface WorldTransitionProps {
  world: WorldType;
  isActive: boolean;
  direction?: 'left' | 'right' | 'up' | 'down';
  duration?: number;
  onComplete?: () => void;
}

export const WorldTransition: React.FC<WorldTransitionProps> = ({
  world,
  isActive,
  direction = 'left',
  duration,
  onComplete
}) => {
  switch (world) {
    case 'boy':
      return <EnergySweep isActive={isActive} direction={direction} duration={duration} onComplete={onComplete} />;
    case 'girl':
      return <SakuraSweep isActive={isActive} direction={direction} duration={duration} onComplete={onComplete} />;
    case 'femboy':
      return <NeonSweep isActive={isActive} direction={direction} duration={duration} onComplete={onComplete} />;
    default:
      return null;
  }
};

export default {
  EnergySweep,
  SakuraSweep,
  NeonSweep,
  WorldTransition
};
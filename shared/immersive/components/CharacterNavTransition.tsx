/**
 * HOXBOX - Character Navigation Transition
 * 
 * World-specific navigation sweeps for character-driven experience
 * 
 * Boy: Energy sweep (electric blue particles)
 * Girl: Sakura sweep (pink petals)
 * Femboy: Neon sweep (purple glow)
 */

import React, { useState, useEffect, useCallback } from 'react';

export type WorldType = 'boy' | 'girl' | 'femboy';

interface NavTransitionProps {
  world: WorldType;
  isNavigating: boolean;
  onTransitionComplete?: () => void;
  children: React.ReactNode;
}

export const CharacterNavTransition: React.FC<NavTransitionProps> = ({
  world,
  isNavigating,
  onTransitionComplete,
  children
}) => {
  const [phase, setPhase] = useState<'idle' | 'entering' | 'active' | 'exiting'>('idle');

  useEffect(() => {
    if (isNavigating) {
      setPhase('entering');
      const timer1 = setTimeout(() => setPhase('active'), 100);
      const timer2 = setTimeout(() => setPhase('exiting'), 600);
      const timer3 = setTimeout(() => {
        setPhase('idle');
        onTransitionComplete?.();
      }, 1000);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [isNavigating, onTransitionComplete]);

  const worldStyles = {
    boy: {
      primary: '#00D4FF',
      secondary: '#3B82F6',
      accent: '#FFD700',
      particleType: 'lightning'
    },
    girl: {
      primary: '#FF69B4',
      secondary: '#EC4899',
      accent: '#FFB7C5',
      particleType: 'petal'
    },
    femboy: {
      primary: '#8B5CF6',
      secondary: '#A855F7',
      accent: '#C084FC',
      particleType: 'neon'
    }
  };

  const style = worldStyles[world];

  const renderParticles = () => {
    const particleCount = 20;
    return [...Array(particleCount)].map((_, i) => {
      const angle = (i / particleCount) * 360;
      const delay = (i / particleCount) * 0.3;
      
      return (
        <div
          key={i}
          className={`transition-particle ${style.particleType}`}
          style={{
            '--angle': `${angle}deg`,
            '--delay': `${delay}s`,
            '--primary': style.primary,
            '--secondary': style.secondary,
            '--accent': style.accent,
            '--velocity': `${150 + Math.random() * 100}px`
          } as React.CSSProperties}
        />
      );
    });
  };

  return (
    <div className={`character-nav-transition ${world} ${phase}`}>
      {/* Transition Overlay */}
      {(phase === 'entering' || phase === 'active' || phase === 'exiting') && (
        <div className="transition-overlay">
          {/* Center Burst */}
          <div className="center-burst" style={{ background: style.primary }} />
          
          {/* Particle Sweep */}
          <div className="particle-sweep">
            {renderParticles()}
          </div>
          
          {/* Sweep Lines */}
          <div className="sweep-lines">
            <div className="sweep-line line-1" style={{ background: style.primary }} />
            <div className="sweep-line line-2" style={{ background: style.secondary }} />
            <div className="sweep-line line-3" style={{ background: style.accent }} />
          </div>
          
          {/* World Logo */}
          <div className="transition-logo" style={{ color: style.primary }}>
            <span className="logo-text">HOXBOX</span>
            <span className="world-indicator">{world.toUpperCase()}</span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className={`transition-content ${phase === 'exiting' ? 'fade-out' : ''}`}>
        {children}
      </div>

      <style>{`
        .character-nav-transition {
          position: relative;
          min-height: 100%;
        }
        
        .transition-overlay {
          position: fixed;
          inset: 0;
          z-index: 10000;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        /* Center Burst */
        .center-burst {
          position: absolute;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          opacity: 0;
          transform: scale(0);
        }
        
        .character-nav-transition.entering .center-burst {
          animation: burst-expand 0.5s ease-out forwards;
        }
        
        .character-nav-transition.active .center-burst {
          animation: burst-pulse 0.3s ease-in-out infinite;
        }
        
        .character-nav-transition.exiting .center-burst {
          animation: burst-collapse 0.4s ease-in forwards;
        }
        
        @keyframes burst-expand {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(10); opacity: 0.8; }
        }
        
        @keyframes burst-pulse {
          0%, 100% { transform: scale(10); opacity: 0.8; }
          50% { transform: scale(12); opacity: 1; }
        }
        
        @keyframes burst-collapse {
          0% { transform: scale(10); opacity: 0.8; }
          100% { transform: scale(0); opacity: 0; }
        }
        
        /* Particle Sweep */
        .particle-sweep {
          position: absolute;
          inset: 0;
        }
        
        .transition-particle {
          position: absolute;
          top: 50%;
          left: 50%;
          opacity: 0;
        }
        
        /* Lightning particles (Boy) */
        .transition-particle.lightning {
          width: 4px;
          height: 20px;
          background: linear-gradient(to bottom, var(--primary), var(--accent));
          border-radius: 2px;
          transform-origin: center bottom;
        }
        
        /* Petal particles (Girl) */
        .transition-particle.petal {
          width: 15px;
          height: 15px;
          background: var(--primary);
          border-radius: 50% 0 50% 50%;
          opacity: 0.8;
        }
        
        /* Neon particles (Femboy) */
        .transition-particle.neon {
          width: 10px;
          height: 10px;
          background: var(--primary);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--primary), 0 0 20px var(--secondary);
        }
        
        .character-nav-transition.entering .transition-particle,
        .character-nav-transition.active .transition-particle {
          animation: particle-burst 0.8s var(--delay) ease-out forwards;
        }
        
        .character-nav-transition.exiting .transition-particle {
          animation: particle-fade 0.3s ease-out forwards;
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
        
        @keyframes particle-fade {
          to { opacity: 0; transform: scale(0); }
        }
        
        /* Sweep Lines */
        .sweep-lines {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        
        .sweep-line {
          position: absolute;
          height: 3px;
          width: 100%;
          opacity: 0;
        }
        
        .character-nav-transition.entering .sweep-line {
          animation: line-sweep 0.4s ease-out forwards;
        }
        
        .character-nav-transition.active .sweep-line {
          opacity: 0.8;
        }
        
        .character-nav-transition.exiting .sweep-line {
          animation: line-fade 0.3s ease-out forwards;
        }
        
        .sweep-line.line-1 { top: 0; animation-delay: 0s; }
        .sweep-line.line-2 { top: 50%; animation-delay: 0.1s; }
        .sweep-line.line-3 { top: 100%; animation-delay: 0.2s; }
        
        @keyframes line-sweep {
          0% { transform: translateX(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        
        @keyframes line-fade {
          to { opacity: 0; }
        }
        
        /* Transition Logo */
        .transition-logo {
          position: relative;
          z-index: 10;
          text-align: center;
          opacity: 0;
          transform: scale(0.5);
        }
        
        .character-nav-transition.active .transition-logo {
          animation: logo-appear 0.3s ease-out forwards;
        }
        
        .character-nav-transition.exiting .transition-logo {
          animation: logo-disappear 0.2s ease-out forwards;
        }
        
        .logo-text {
          display: block;
          font-size: 48px;
          font-weight: 900;
          letter-spacing: 8px;
          text-shadow: 0 0 30px currentColor;
        }
        
        .world-indicator {
          display: block;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 4px;
          margin-top: 10px;
          opacity: 0.7;
        }
        
        @keyframes logo-appear {
          0% { opacity: 0; transform: scale(0.5); }
          100% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes logo-disappear {
          0% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.5); }
        }
        
        /* Content */
        .transition-content {
          transition: opacity 0.3s ease;
        }
        
        .transition-content.fade-out {
          opacity: 0;
        }
        
        /* Boy World Glow */
        .character-nav-transition.boy .center-burst {
          box-shadow: 0 0 100px var(--primary), 0 0 200px var(--accent);
        }
        
        /* Girl World Glow */
        .character-nav-transition.girl .center-burst {
          box-shadow: 0 0 100px var(--primary), 0 0 200px var(--accent);
        }
        
        /* Femboy World Glow */
        .character-nav-transition.femboy .center-burst {
          box-shadow: 0 0 100px var(--primary), 0 0 200px var(--secondary);
        }
      `}</style>
    </div>
  );
};

export default CharacterNavTransition;
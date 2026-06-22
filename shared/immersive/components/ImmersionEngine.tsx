/**
 * HOXBOX - Immersion Engine Core
 * 
 * Premium Visual Immersion System for Character-Driven Experience
 * 
 * Features:
 * - World-specific visual language
 * - GPU-accelerated animations
 * - 60 FPS performance target
 * - Character presence system
 * - Cinematic transitions
 */

import React, { createContext, useContext, useState, useCallback, useMemo, useRef, useEffect } from 'react';

// ============================================
// WORLD TYPES & CONTEXT
// ============================================

export type WorldType = 'boy' | 'girl' | 'femboy';

interface ImmersionContextType {
  world: WorldType;
  setWorld: (world: WorldType) => void;
  isTransitioning: boolean;
  triggerTransition: (type: TransitionType) => void;
  triggerCharacterPresence: (event: CharacterEvent) => void;
}

const ImmersionContext = createContext<ImmersionContextType | null>(null);

export const useImmersion = () => {
  const context = useContext(ImmersionContext);
  if (!context) {
    throw new Error('useImmersion must be used within ImmersionProvider');
  }
  return context;
};

// ============================================
// WORLD VISUAL CONFIGURATIONS
// ============================================

export interface WorldVisualConfig {
  id: WorldType;
  name: string;
  nameAr: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  glowColor: string;
  backgroundGradient: string;
  particleColors: string[];
  animationEasing: string;
  transitionDuration: number;
  ambientSpeed: number;
  characterMascot: string;
  visualLanguage: 'energy' | 'magic' | 'neon';
}

export const WORLD_VISUAL_CONFIGS: Record<WorldType, WorldVisualConfig> = {
  boy: {
    id: 'boy',
    name: 'Boy World',
    nameAr: 'عالم الفتيان',
    primaryColor: '#3B82F6',
    secondaryColor: '#00D4FF',
    accentColor: '#FFD700',
    glowColor: 'rgba(0, 212, 255, 0.6)',
    backgroundGradient: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)',
    particleColors: ['#00D4FF', '#3B82F6', '#FFD700', '#60A5FA'],
    animationEasing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    transitionDuration: 800,
    ambientSpeed: 3000,
    characterMascot: 'Blaze Knight',
    visualLanguage: 'energy'
  },
  girl: {
    id: 'girl',
    name: 'Girl World',
    nameAr: 'عالم الفتيات',
    primaryColor: '#EC4899',
    secondaryColor: '#FF69B4',
    accentColor: '#FFB7C5',
    glowColor: 'rgba(255, 105, 180, 0.6)',
    backgroundGradient: 'linear-gradient(135deg, #FDF2F8 0%, #FBCFE8 50%, #FDF2F8 100%)',
    particleColors: ['#FF69B4', '#EC4899', '#FFB7C5', '#FFD6E7'],
    animationEasing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    transitionDuration: 1000,
    ambientSpeed: 4000,
    characterMascot: 'Sakura Princess',
    visualLanguage: 'magic'
  },
  femboy: {
    id: 'femboy',
    name: 'Femboy World',
    nameAr: 'عالم الفتيان الأنثوي',
    primaryColor: '#8B5CF6',
    secondaryColor: '#A855F7',
    accentColor: '#C084FC',
    glowColor: 'rgba(139, 92, 246, 0.6)',
    backgroundGradient: 'linear-gradient(135deg, #1a1a2e 0%, #2d1b4e 50%, #1a1a2e 100%)',
    particleColors: ['#8B5CF6', '#A855F7', '#EC4899', '#00D4FF'],
    animationEasing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    transitionDuration: 900,
    ambientSpeed: 3500,
    characterMascot: 'Neko Prince',
    visualLanguage: 'neon'
  }
};

// ============================================
// TRANSITION TYPES
// ============================================

export type TransitionType = 
  | 'portal'
  | 'energySweep'
  | 'sakuraSweep'
  | 'neonSweep'
  | 'characterReveal'
  | 'achievementUnlock'
  | 'purchaseComplete'
  | 'episodeComplete';

// ============================================
// CHARACTER EVENTS
// ============================================

export interface CharacterEvent {
  type: 'welcome' | 'achievement' | 'purchase' | 'reward' | 'milestone' | 'episode_complete';
  character: string;
  message?: string;
  duration?: number;
}

// ============================================
// IMMERSION PROVIDER
// ============================================

interface ImmersionProviderProps {
  children: React.ReactNode;
  initialWorld?: WorldType;
}

export const ImmersionProvider: React.FC<ImmersionProviderProps> = ({
  children,
  initialWorld = 'femboy'
}) => {
  const [world, setWorldState] = useState<WorldType>(initialWorld);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activeTransition, setActiveTransition] = useState<TransitionType | null>(null);
  const [characterEvent, setCharacterEvent] = useState<CharacterEvent | null>(null);
  
  // Refs for cleanup
  const transitionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const characterTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
      if (characterTimeoutRef.current) clearTimeout(characterTimeoutRef.current);
    };
  }, []);
  
  const setWorld = useCallback((newWorld: WorldType) => {
    if (newWorld !== world) {
      // Clear any existing timeouts
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
      
      setIsTransitioning(true);
      setActiveTransition('portal');
      
      transitionTimeoutRef.current = setTimeout(() => {
        setWorldState(newWorld);
        
        transitionTimeoutRef.current = setTimeout(() => {
          setActiveTransition('characterReveal');
          
          transitionTimeoutRef.current = setTimeout(() => {
            setIsTransitioning(false);
            setActiveTransition(null);
          }, 500);
        }, WORLD_VISUAL_CONFIGS[newWorld].transitionDuration);
      }, 300);
    }
  }, [world]);

  const triggerTransition = useCallback((type: TransitionType) => {
    // Clear existing timeout
    if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    
    setActiveTransition(type);
    transitionTimeoutRef.current = setTimeout(() => setActiveTransition(null), 1500);
  }, []);

  const triggerCharacterPresence = useCallback((event: CharacterEvent) => {
    // Clear existing timeout
    if (characterTimeoutRef.current) clearTimeout(characterTimeoutRef.current);
    
    setCharacterEvent(event);
    const duration = event.duration || 3000;
    characterTimeoutRef.current = setTimeout(() => setCharacterEvent(null), duration);
  }, []);

  const config = useMemo(() => WORLD_VISUAL_CONFIGS[world], [world]);

  const value = useMemo(() => ({
    world,
    setWorld,
    isTransitioning,
    triggerTransition,
    triggerCharacterPresence
  }), [world, isTransitioning, triggerTransition, triggerCharacterPresence]);

  return (
    <ImmersionContext.Provider value={value}>
      <div 
        className="immersive-root"
        data-world={world}
        style={{
          '--world-primary': config.primaryColor,
          '--world-secondary': config.secondaryColor,
          '--world-accent': config.accentColor,
          '--world-glow': config.glowColor,
          '--world-easing': config.animationEasing,
        } as React.CSSProperties}
      >
        {/* World Transition Overlay */}
        {isTransitioning && activeTransition && (
          <WorldTransitionOverlay 
            type={activeTransition} 
            world={world}
          />
        )}
        
        {/* Character Presence Overlay */}
        {characterEvent && (
          <CharacterPresenceOverlay 
            event={characterEvent}
            world={world}
          />
        )}
        
        {children}
      </div>
    </ImmersionContext.Provider>
  );
};

// ============================================
// WORLD TRANSITION OVERLAY
// ============================================

interface WorldTransitionOverlayProps {
  type: TransitionType;
  world: WorldType;
}

const WorldTransitionOverlay: React.FC<WorldTransitionOverlayProps> = ({ type, world }) => {
  const config = WORLD_VISUAL_CONFIGS[world];
  
  const getTransitionStyle = () => {
    switch (type) {
      case 'portal':
        return (
          <div className="portal-transition">
            <div className="portal-ring ring-1" />
            <div className="portal-ring ring-2" />
            <div className="portal-ring ring-3" />
            <div className="portal-core" />
          </div>
        );
      case 'energySweep':
        return (
          <div className="energy-sweep">
            <div className="sweep-line line-1" style={{ background: config.primaryColor }} />
            <div className="sweep-line line-2" style={{ background: config.secondaryColor }} />
            <div className="sweep-line line-3" style={{ background: config.accentColor }} />
          </div>
        );
      case 'sakuraSweep':
        return (
          <div className="sakura-sweep">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className="sakura-petal"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  background: config.particleColors[i % config.particleColors.length]
                }}
              />
            ))}
          </div>
        );
      case 'neonSweep':
        return (
          <div className="neon-sweep">
            <div className="neon-line horizontal" style={{ 
              background: `linear-gradient(90deg, transparent, ${config.primaryColor}, ${config.secondaryColor}, transparent)` 
            }} />
            <div className="neon-line vertical" style={{ 
              background: `linear-gradient(180deg, transparent, ${config.accentColor}, ${config.primaryColor}, transparent)` 
            }} />
          </div>
        );
      default:
        return (
          <div className="generic-transition" style={{ background: config.primaryColor }} />
        );
    }
  };

  return (
    <div className="world-transition-overlay">
      {getTransitionStyle()}
      
      <style>{`
        .world-transition-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        /* Portal Transition */
        .portal-transition {
          position: relative;
          width: 200px;
          height: 200px;
        }
        .portal-ring {
          position: absolute;
          border-radius: 50%;
          border: 3px solid transparent;
          animation: portal-spin 1.5s linear infinite;
        }
        .portal-ring.ring-1 {
          inset: 0;
          border-top-color: var(--world-primary);
          animation-duration: 1.5s;
        }
        .portal-ring.ring-2 {
          inset: 20px;
          border-bottom-color: var(--world-secondary);
          animation-duration: 1.2s;
          animation-direction: reverse;
        }
        .portal-ring.ring-3 {
          inset: 40px;
          border-left-color: var(--world-accent);
          animation-duration: 1s;
        }
        .portal-core {
          position: absolute;
          inset: 60px;
          background: radial-gradient(circle, var(--world-glow), transparent);
          border-radius: 50%;
          animation: core-pulse 0.5s ease-in-out infinite alternate;
        }
        @keyframes portal-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes core-pulse {
          to { transform: scale(1.2); opacity: 0.5; }
        }
        
        /* Energy Sweep */
        .energy-sweep {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .sweep-line {
          position: absolute;
          height: 4px;
          width: 100%;
          animation: sweep 1s ease-out forwards;
        }
        .line-1 { top: 0; animation-delay: 0s; }
        .line-2 { top: 50%; animation-delay: 0.2s; }
        .line-3 { top: 100%; animation-delay: 0.4s; }
        @keyframes sweep {
          from { transform: translateX(-100%); }
          to { transform: translateX(100%); }
        }
        
        /* Sakura Sweep */
        .sakura-sweep {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .sakura-petal {
          position: absolute;
          width: 15px;
          height: 15px;
          border-radius: 50% 0 50% 50%;
          opacity: 0.8;
          animation: petal-fall 3s linear infinite;
        }
        @keyframes petal-fall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
          10% { opacity: 0.8; }
          90% { opacity: 0.8; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        
        /* Neon Sweep */
        .neon-sweep {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .neon-line {
          position: absolute;
          height: 2px;
          width: 2px;
          animation: neon-sweep 1.5s ease-in-out infinite;
        }
        .neon-line.horizontal {
          width: 100%;
          height: 3px;
          top: 50%;
          transform: scaleX(0);
        }
        .neon-line.vertical {
          width: 3px;
          height: 100%;
          left: 50%;
          transform: scaleY(0);
        }
        @keyframes neon-sweep {
          0%, 100% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

// ============================================
// CHARACTER PRESENCE OVERLAY
// ============================================

interface CharacterPresenceOverlayProps {
  event: CharacterEvent;
  world: WorldType;
}

const CharacterPresenceOverlay: React.FC<CharacterPresenceOverlayProps> = ({ event, world }) => {
  const config = WORLD_VISUAL_CONFIGS[world];
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const getCharacterExpression = () => {
    switch (event.type) {
      case 'welcome': return '👋';
      case 'achievement': return '🎉';
      case 'purchase': return '✨';
      case 'reward': return '💫';
      case 'milestone': return '⭐';
      case 'episode_complete': return '🎬';
      default: return '💖';
    }
  };

  return (
    <div className={`character-presence-overlay ${isVisible ? 'visible' : ''}`}>
      <div className="character-card" style={{ 
        background: `linear-gradient(135deg, ${config.primaryColor}20, ${config.secondaryColor}20)`,
        borderColor: config.primaryColor
      }}>
        <div className="character-avatar" style={{ 
          background: config.backgroundGradient
        }}>
          <span className="character-icon">{getCharacterExpression()}</span>
        </div>
        
        {event.message && (
          <div className="character-message">
            <p className="message-text">{event.message}</p>
          </div>
        )}
        
        <div className="character-name" style={{ color: config.primaryColor }}>
          {event.character}
        </div>
      </div>
      
      <style>{`
        .character-presence-overlay {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 9998;
          opacity: 0;
          transform: translateX(100px);
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .character-presence-overlay.visible {
          opacity: 1;
          transform: translateX(0);
        }
        .character-card {
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(20px);
          border: 2px solid;
          border-radius: 20px;
          padding: 20px;
          min-width: 200px;
          text-align: center;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
        }
        .character-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          margin: 0 auto 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: avatar-bounce 1s ease-in-out infinite;
        }
        .character-icon {
          font-size: 40px;
        }
        @keyframes avatar-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .character-message {
          margin-bottom: 10px;
        }
        .message-text {
          color: white;
          font-size: 14px;
          margin: 0;
        }
        .character-name {
          font-weight: bold;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
      `}</style>
    </div>
  );
};

export default ImmersionProvider;
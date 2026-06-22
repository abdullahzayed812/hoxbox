/**
 * HOXBOX - Ultimate Anime Universe Engine
 * 
 * Central orchestrator for all character-driven universe experiences
 * - Boy Universe (Cyber Hero)
 * - Girl Universe (Kawaii Fantasy)
 * - Femboy Universe (Neko Cyber)
 * 
 * Provides unified API for all platforms
 */

import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';

// ============================================
// IMPORTS - Universe Components (MODULAR)
// ============================================

import {
  BOY_UNIVERSE_CONFIG,
  BoyCharacter,
  BoyParticles,
  BoyEnergySweep,
  BoyRewardCelebration,
  BoyButton,
  BoyStoreExperience,
  BoyProfileSpace,
  BoyEmptyState
} from './boy';

import {
  GIRL_UNIVERSE_CONFIG,
  GirlCharacter,
  SakuraPetals,
  FloatingHearts,
  GirlSakuraTransition,
  GirlRewardCelebration,
  GirlButton,
  GirlStoreExperience,
  GirlProfileSpace,
  GirlEmptyState
} from './girl';

import {
  FEMBOY_UNIVERSE_CONFIG,
  FemboyCharacter,
  NeonParticles,
  CatEmojiRain,
  FemboyNeonTransition,
  FemboyRewardCelebration,
  FemboyButton,
  FemboyStoreExperience,
  FemboyProfileSpace,
  FemboyEmptyState
} from './femboy';

// ============================================
// TYPES
// ============================================

export type WorldType = 'boy' | 'girl' | 'femboy';

export type RewardType = 'coins' | 'xp' | 'achievement' | 'level';
export type EmptyStateType = 'favorites' | 'watchlist' | 'achievements' | 'history';
export type ButtonVariant = 'primary' | 'secondary' | 'hero' | 'magical' | 'cyber';

export interface UniverseConfig {
  id: WorldType;
  name: string;
  nameAr: string;
  tagline: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
  };
  mascot: {
    name: string;
    title: string;
    emoji: string;
  };
  animation: {
    fast: number;
    normal: number;
    slow: number;
    epic: number;
  };
}

export interface CharacterPresenceProps {
  variant?: 'idle' | 'welcome' | 'victory' | 'celebration' | 'reward' | 'neko' | 'cool' | 'sparkle' | 'love';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showName?: boolean;
  animated?: boolean;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  fullWidth?: boolean;
}

export interface RewardCelebrationProps {
  type: RewardType;
  amount?: number;
  onComplete?: () => void;
}

export interface StoreExperienceProps {
  title?: string;
  children: React.ReactNode;
}

export interface ProfileSpaceProps {
  username?: string;
  level?: number;
  children: React.ReactNode;
}

export interface EmptyStateProps {
  type: EmptyStateType;
  onAction?: () => void;
  actionLabel?: string;
}

// ============================================
// CONTEXT
// ============================================

interface UniverseContextType {
  world: WorldType;
  setWorld: (world: WorldType) => void;
  config: UniverseConfig;
  isTransitioning: boolean;
  triggerTransition: (type: 'energy' | 'sakura' | 'neon') => void;
  triggerReward: (type: RewardType, amount?: number) => void;
}

const UniverseContext = createContext<UniverseContextType | null>(null);

export const useUniverse = () => {
  const context = useContext(UniverseContext);
  if (!context) {
    throw new Error('useUniverse must be used within UniverseProvider');
  }
  return context;
};

// ============================================
// CONFIG MAPPING
// ============================================

const WORLD_CONFIGS: Record<WorldType, UniverseConfig> = {
  boy: BOY_UNIVERSE_CONFIG as unknown as UniverseConfig,
  girl: GIRL_UNIVERSE_CONFIG as unknown as UniverseConfig,
  femboy: FEMBOY_UNIVERSE_CONFIG as unknown as UniverseConfig
};

// ============================================
// UNIVERSE PROVIDER
// ============================================

interface UniverseProviderProps {
  children: React.ReactNode;
  initialWorld?: WorldType;
}

export const UniverseProvider: React.FC<UniverseProviderProps> = ({
  children,
  initialWorld = 'femboy'
}) => {
  const [world, setWorldState] = useState<WorldType>(initialWorld);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activeTransition, setActiveTransition] = useState<'energy' | 'sakura' | 'neon' | null>(null);
  const [activeReward, setActiveReward] = useState<{ type: RewardType; amount?: number } | null>(null);

  const config = useMemo(() => WORLD_CONFIGS[world], [world]);

  const setWorld = useCallback((newWorld: WorldType) => {
    if (newWorld !== world) {
      setIsTransitioning(true);
      
      // Set appropriate transition based on target world
      const transitionMap: Record<WorldType, 'energy' | 'sakura' | 'neon'> = {
        boy: 'energy',
        girl: 'sakura',
        femboy: 'neon'
      };
      
      setActiveTransition(transitionMap[newWorld]);
      
      setTimeout(() => {
        setWorldState(newWorld);
        
        setTimeout(() => {
          setIsTransitioning(false);
          setActiveTransition(null);
        }, 500);
      }, 1500);
    }
  }, [world]);

  const triggerTransition = useCallback((type: 'energy' | 'sakura' | 'neon') => {
    setActiveTransition(type);
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveTransition(null);
      setIsTransitioning(false);
    }, 2000);
  }, []);

  const triggerReward = useCallback((type: RewardType, amount?: number) => {
    setActiveReward({ type, amount });
  }, []);

  const handleRewardComplete = useCallback(() => {
    setActiveReward(null);
  }, []);

  const value = useMemo(() => ({
    world,
    setWorld,
    config,
    isTransitioning,
    triggerTransition,
    triggerReward
  }), [world, config, isTransitioning, triggerTransition, triggerReward]);

  return (
    <UniverseContext.Provider value={value}>
      <div 
        className="universe-root"
        data-world={world}
        style={{
          '--world-primary': config.colors.primary,
          '--world-secondary': config.colors.secondary,
          '--world-accent': config.colors.accent,
          '--world-glow': config.colors.glow,
          '--world-bg': config.colors.background
        } as React.CSSProperties}
      >
        {/* World Transition Overlays */}
        {isTransitioning && activeTransition === 'energy' && (
          <BoyEnergySweep active={true} onComplete={() => setIsTransitioning(false)} />
        )}
        {isTransitioning && activeTransition === 'sakura' && (
          <GirlSakuraTransition active={true} onComplete={() => setIsTransitioning(false)} />
        )}
        {isTransitioning && activeTransition === 'neon' && (
          <FemboyNeonTransition active={true} onComplete={() => setIsTransitioning(false)} />
        )}
        
        {/* Reward Celebrations */}
        {activeReward && world === 'boy' && (
          <BoyRewardCelebration 
            type={activeReward.type} 
            amount={activeReward.amount} 
            onComplete={handleRewardComplete}
          />
        )}
        {activeReward && world === 'girl' && (
          <GirlRewardCelebration 
            type={activeReward.type} 
            amount={activeReward.amount} 
            onComplete={handleRewardComplete}
          />
        )}
        {activeReward && world === 'femboy' && (
          <FemboyRewardCelebration 
            type={activeReward.type} 
            amount={activeReward.amount} 
            onComplete={handleRewardComplete}
          />
        )}
        
        {children}
      </div>
    </UniverseContext.Provider>
  );
};

// ============================================
// UNIFIED CHARACTER COMPONENT
// ============================================

interface UnifiedCharacterProps extends CharacterPresenceProps {
  world?: WorldType;
}

export const UniverseCharacter: React.FC<UnifiedCharacterProps> = ({
  world = 'femboy',
  ...props
}) => {
  switch (world) {
    case 'boy':
      return <BoyCharacter {...props} />;
    case 'girl':
      return <GirlCharacter {...props} />;
    case 'femboy':
      return <FemboyCharacter {...props} />;
    default:
      return <FemboyCharacter {...props} />;
  }
};

// ============================================
// UNIFIED BUTTON COMPONENT
// ============================================

interface UnifiedButtonProps extends ButtonProps {
  world?: WorldType;
}

export const UniverseButton: React.FC<UnifiedButtonProps> = ({
  world = 'femboy',
  variant = 'primary',
  ...props
}) => {
  // Map unified variants to world-specific variants
  const getWorldVariant = (): 'primary' | 'secondary' | 'hero' | 'magical' | 'cyber' | 'primary' => {
    switch (world) {
      case 'boy':
        return variant as 'primary' | 'secondary' | 'hero';
      case 'girl':
        return variant as 'primary' | 'secondary' | 'magical';
      case 'femboy':
        return variant as 'primary' | 'secondary' | 'cyber';
      default:
        return 'primary';
    }
  };

  switch (world) {
    case 'boy':
      return <BoyButton variant={getWorldVariant() as 'primary' | 'secondary' | 'hero'} {...props} />;
    case 'girl':
      return <GirlButton variant={getWorldVariant() as 'primary' | 'secondary' | 'magical'} {...props} />;
    case 'femboy':
      return <FemboyButton variant={getWorldVariant() as 'primary' | 'secondary' | 'cyber'} {...props} />;
    default:
      return <FemboyButton {...props} />;
  }
};

// ============================================
// UNIFIED STORE EXPERIENCE
// ============================================

interface UnifiedStoreProps extends StoreExperienceProps {
  world?: WorldType;
}

export const UniverseStore: React.FC<UnifiedStoreProps> = ({
  world = 'femboy',
  ...props
}) => {
  const titles = {
    boy: 'Hero Collection Hall',
    girl: 'Kawaii Boutique',
    femboy: 'Neko Gallery'
  };

  switch (world) {
    case 'boy':
      return <BoyStoreExperience title={props.title || titles.boy} {...props} />;
    case 'girl':
      return <GirlStoreExperience title={props.title || titles.girl} {...props} />;
    case 'femboy':
      return <FemboyStoreExperience title={props.title || titles.femboy} {...props} />;
    default:
      return <FemboyStoreExperience {...props} />;
  }
};

// ============================================
// UNIFIED PROFILE SPACE
// ============================================

interface UnifiedProfileProps extends ProfileSpaceProps {
  world?: WorldType;
}

export const UniverseProfile: React.FC<UnifiedProfileProps> = ({
  world = 'femboy',
  ...props
}) => {
  switch (world) {
    case 'boy':
      return <BoyProfileSpace {...props} />;
    case 'girl':
      return <GirlProfileSpace {...props} />;
    case 'femboy':
      return <FemboyProfileSpace {...props} />;
    default:
      return <FemboyProfileSpace {...props} />;
  }
};

// ============================================
// UNIFIED EMPTY STATE
// ============================================

interface UnifiedEmptyStateProps extends EmptyStateProps {
  world?: WorldType;
}

export const UniverseEmptyState: React.FC<UnifiedEmptyStateProps> = ({
  world = 'femboy',
  ...props
}) => {
  switch (world) {
    case 'boy':
      return <BoyEmptyState {...props} />;
    case 'girl':
      return <GirlEmptyState {...props} />;
    case 'femboy':
      return <FemboyEmptyState {...props} />;
    default:
      return <FemboyEmptyState {...props} />;
  }
};

// ============================================
// UNIFIED PARTICLES
// ============================================

interface UnifiedParticlesProps {
  world?: WorldType;
  count?: number;
  speed?: 'slow' | 'medium' | 'fast';
}

export const UniverseParticles: React.FC<UnifiedParticlesProps> = ({
  world = 'femboy',
  count = 20,
  speed = 'medium'
}) => {
  switch (world) {
    case 'boy':
      return <BoyParticles count={count} speed={speed} />;
    case 'girl':
      return <SakuraPetals count={count} speed={speed} />;
    case 'femboy':
      return <NeonParticles count={count} speed={speed} />;
    default:
      return <NeonParticles count={count} speed={speed} />;
  }
};

// ============================================
// LIVING WORLD BACKGROUND
// ============================================

interface LivingWorldBackgroundProps {
  world?: WorldType;
  intensity?: 'subtle' | 'normal' | 'vibrant';
}

export const LivingWorldBackground: React.FC<LivingWorldBackgroundProps> = ({
  world = 'femboy',
  intensity = 'normal'
}) => {
  const countMap = {
    subtle: 10,
    normal: 20,
    vibrant: 40
  };

  return (
    <div 
      className={`living-world-background ${world}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        background: WORLD_CONFIGS[world].colors.background,
        overflow: 'hidden',
        pointerEvents: 'none'
      }}
    >
      <UniverseParticles world={world} count={countMap[intensity]} speed="slow" />
      
      {world === 'girl' && <FloatingHearts count={5} />}
      {world === 'femboy' && <CatEmojiRain count={3} />}
      
      <style>{`
        .living-world-background::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at 50% 0%,
            ${WORLD_CONFIGS[world].colors.primary}15,
            transparent 70%
          );
        }
      `}</style>
    </div>
  );
};

// ============================================
// REWARD TRIGGER HOOK
// ============================================

export const useRewardTrigger = () => {
  const { triggerReward, world } = useUniverse();

  return {
    triggerCoins: (amount: number) => triggerReward('coins', amount),
    triggerXP: (amount: number) => triggerReward('xp', amount),
    triggerAchievement: () => triggerReward('achievement'),
    triggerLevelUp: (level: number) => triggerReward('level', level),
    world
  };
};

// ============================================
// TRANSITION TRIGGER HOOK
// ============================================

export const useTransitionTrigger = () => {
  const { triggerTransition, world } = useUniverse();

  return {
    triggerEnergySweep: () => triggerTransition('energy'),
    triggerSakuraSweep: () => triggerTransition('sakura'),
    triggerNeonSweep: () => triggerTransition('neon'),
    world
  };
};

// ============================================
// EXPORTS
// ============================================

export {
  // Boy Universe
  BoyCharacter,
  BoyParticles,
  BoyEnergySweep,
  BoyRewardCelebration,
  BoyButton,
  BoyStoreExperience,
  BoyProfileSpace,
  BoyEmptyState,
  BOY_UNIVERSE_CONFIG,
  
  // Girl Universe
  GirlCharacter,
  SakuraPetals,
  FloatingHearts,
  GirlSakuraTransition,
  GirlRewardCelebration,
  GirlButton,
  GirlStoreExperience,
  GirlProfileSpace,
  GirlEmptyState,
  GIRL_UNIVERSE_CONFIG,
  
  // Femboy Universe
  FemboyCharacter,
  NeonParticles,
  CatEmojiRain,
  FemboyNeonTransition,
  FemboyRewardCelebration,
  FemboyButton,
  FemboyStoreExperience,
  FemboyProfileSpace,
  FemboyEmptyState,
  FEMBOY_UNIVERSE_CONFIG
};

// Version
export const UNIVERSE_ENGINE_VERSION = '3.0.0';

export default {
  UniverseProvider,
  useUniverse,
  UniverseCharacter,
  UniverseButton,
  UniverseStore,
  UniverseProfile,
  UniverseEmptyState,
  UniverseParticles,
  LivingWorldBackground,
  useRewardTrigger,
  useTransitionTrigger,
  version: UNIVERSE_ENGINE_VERSION,
  worlds: ['boy', 'girl', 'femboy'] as const
};
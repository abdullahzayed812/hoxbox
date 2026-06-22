/**
 * HOXBOX Motion Design System - Theme Motion Integration
 * 
 * Integrates theme modes with motion animations:
 * - Boy Mode: Strong, Fast, Sharp, Cyber/Gaming, Blue Energy
 * - Girl Mode: Soft, Playful, Cute, Pink Glow, Elastic Bounce
 * - Femboy Mode: Premium, Elegant, Soft Dark, Purple Aura, Luxury
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

// ============================================
// THEME TYPES
// ============================================

export type ThemeMode = 'boy' | 'girl' | 'femboy';

interface ThemeMotionContextType {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  motion: ThemeMotionConfig;
}

interface ThemeMotionConfig {
  // Duration multipliers (relative to base)
  durationMultiplier: number;
  // Easing presets
  easing: string;
  // Scale presets
  scale: {
    press: number;
    hover: number;
    bounce: number;
  };
  // Visual effects
  effects: {
    glowColor: string;
    glowIntensity: number;
    shadowSpread: number;
    particleColors: string[];
  };
}

// ============================================
// THEME MOTION CONFIGS
// ============================================

const BOY_MOTION_CONFIG: ThemeMotionConfig = {
  durationMultiplier: 0.7, // Fastest
  easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  scale: {
    press: 0.92,
    hover: 1.05,
    bounce: 1.15
  },
  effects: {
    glowColor: 'rgba(59, 130, 246, 0.6)',
    glowIntensity: 1.2,
    shadowSpread: 15,
    particleColors: ['#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE']
  }
};

const GIRL_MOTION_CONFIG: ThemeMotionConfig = {
  durationMultiplier: 1.5, // Slowest, more bouncy
  easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  scale: {
    press: 0.95,
    hover: 1.08,
    bounce: 1.25
  },
  effects: {
    glowColor: 'rgba(236, 72, 153, 0.6)',
    glowIntensity: 1.5,
    shadowSpread: 20,
    particleColors: ['#EC4899', '#F472B6', '#FBCFE8', '#FCE7F3']
  }
};

const FEMBOY_MOTION_CONFIG: ThemeMotionConfig = {
  durationMultiplier: 1.0, // Balanced
  easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  scale: {
    press: 0.93,
    hover: 1.06,
    bounce: 1.2
  },
  effects: {
    glowColor: 'rgba(139, 92, 246, 0.6)',
    glowIntensity: 1.3,
    shadowSpread: 18,
    particleColors: ['#8B5CF6', '#A78BFA', '#C4B5FD', '#DDD6FE']
  }
};

// ============================================
// CONTEXT
// ============================================

const ThemeMotionContext = createContext<ThemeMotionContextType>({
  mode: 'femboy',
  setMode: () => {},
  motion: FEMBOY_MOTION_CONFIG
});

// ============================================
// PROVIDER
// ============================================

interface ThemeMotionProviderProps {
  children: React.ReactNode;
  initialMode?: ThemeMode;
  onModeChange?: (mode: ThemeMode) => void;
}

export const ThemeMotionProvider: React.FC<ThemeMotionProviderProps> = ({
  children,
  initialMode = 'femboy',
  onModeChange
}) => {
  const [mode, setModeState] = useState<ThemeMode>(initialMode);

  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
    onModeChange?.(newMode);
    
    // Update CSS custom properties
    document.documentElement.setAttribute('data-theme', newMode);
  };

  const getMotionConfig = (): ThemeMotionConfig => {
    switch (mode) {
      case 'boy': return BOY_MOTION_CONFIG;
      case 'girl': return GIRL_MOTION_CONFIG;
      case 'femboy': return FEMBOY_MOTION_CONFIG;
    }
  };

  // Initialize theme on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', initialMode);
  }, []);

  return (
    <ThemeMotionContext.Provider value={{
      mode,
      setMode,
      motion: getMotionConfig()
    }}>
      <div data-theme={mode} className="theme-root">
        {children}
      </div>
    </ThemeMotionContext.Provider>
  );
};

// ============================================
// HOOK
// ============================================

export const useThemeMotion = () => useContext(ThemeMotionContext);

// ============================================
// UTILITY HOOKS
// ============================================

/**
 * Get duration value adjusted for theme
 */
export const useMotionDuration = (base: number) => {
  const { motion } = useThemeMotion();
  return Math.round(base * motion.durationMultiplier);
};

/**
 * Get scale transform value
 */
export const useMotionScale = (type: 'press' | 'hover' | 'bounce') => {
  const { motion } = useThemeMotion();
  return motion.scale[type];
};

/**
 * Get theme-aware CSS variables
 */
export const useMotionCSS = () => {
  const { mode, motion } = useThemeMotion();

  return {
    // Animation duration
    duration: {
      fast: `${100 * motion.durationMultiplier}ms`,
      normal: `${200 * motion.durationMultiplier}ms`,
      slow: `${300 * motion.durationMultiplier}ms`,
      xslow: `${400 * motion.durationMultiplier}ms`
    },
    // Easing function
    easing: motion.easing,
    // Glow effect
    glow: {
      color: motion.effects.glowColor,
      intensity: motion.effects.glowIntensity
    },
    // Theme info
    theme: mode,
    // Particle colors
    particles: motion.effects.particleColors
  };
};

// ============================================
// COMPONENT WRAPPER HOC
// ============================================

interface WithMotionThemeProps {
  children: React.ReactNode;
}

/**
 * HOC to inject motion theme into any component
 */
export const withMotionTheme = <P extends object>(
  WrappedComponent: React.ComponentType<P>
): React.FC<P & WithMotionThemeProps> => {
  return ({ children, ...props }) => {
    const themeMotion = useThemeMotion();
    
    return (
      <WrappedComponent {...props as P}>
        {children}
      </WrappedComponent>
    );
  };
};

// ============================================
// ANIMATION PRESETS
// ============================================

export const animationPresets = {
  boy: {
    // Fast, sharp animations for gaming feel
    buttonClick: {
      duration: 100,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      scale: { press: 0.92, release: 1.0 }
    },
    cardHover: {
      duration: 150,
      easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      translateY: -4,
      shadow: '0 10px 40px -10px rgba(59, 130, 246, 0.4)'
    },
    likeBurst: {
      duration: 400,
      easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      scale: { start: 0.85, peak: 1.3, end: 1.0 }
    }
  },
  girl: {
    // Soft, bouncy animations for cute feel
    buttonClick: {
      duration: 200,
      easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      scale: { press: 0.95, release: 1.0 }
    },
    cardHover: {
      duration: 300,
      easing: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)',
      translateY: -6,
      shadow: '0 15px 50px -10px rgba(236, 72, 153, 0.4)'
    },
    likeBurst: {
      duration: 600,
      easing: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)',
      scale: { start: 0.9, peak: 1.4, end: 1.0 }
    }
  },
  femboy: {
    // Elegant, smooth animations for premium feel
    buttonClick: {
      duration: 150,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scale: { press: 0.93, release: 1.0 }
    },
    cardHover: {
      duration: 250,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      translateY: -5,
      shadow: '0 12px 45px -10px rgba(139, 92, 246, 0.4)'
    },
    likeBurst: {
      duration: 500,
      easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      scale: { start: 0.88, peak: 1.35, end: 1.0 }
    }
  }
};

// ============================================
// EXPORTS
// ============================================

export {
  ThemeMotionContext,
  BOY_MOTION_CONFIG,
  GIRL_MOTION_CONFIG,
  FEMBOY_MOTION_CONFIG
};

export default {
  ThemeMotionProvider,
  useThemeMotion,
  useMotionDuration,
  useMotionScale,
  useMotionCSS,
  animationPresets
};
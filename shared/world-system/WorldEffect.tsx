/**
 * HOXBOX - WORLD EFFECT COMPONENT
 * Cinematic visual effects for each world
 */

import React, { useEffect, useState } from 'react';
import { useWorldStore, WORLDS, WorldType, WeatherType } from './CinematicExperience';

// ============================================
// VIGNETTE EFFECT
// ============================================

interface VignetteProps {
  intensity?: number;
  color?: string;
  animate?: boolean;
}

export const Vignette: React.FC<VignetteProps> = ({ 
  intensity = 0.4, 
  color = '#000000',
  animate = true 
}) => {
  const [pulse, setPulse] = useState(0);
  
  useEffect(() => {
    if (!animate) return;
    const interval = setInterval(() => {
      setPulse((p) => (p + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, [animate]);
  
  const dynamicIntensity = animate 
    ? intensity + Math.sin(pulse * 0.1) * 0.05 
    : intensity;
  
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        background: `radial-gradient(ellipse at center, transparent 0%, transparent 40%, ${color} 100%)`,
        opacity: dynamicIntensity,
      }}
    />
  );
};

// ============================================
// GLOW EFFECT
// ============================================

interface GlowEffectProps {
  color?: string;
  intensity?: number;
  blur?: number;
  position?: 'top' | 'bottom' | 'center' | 'all';
  animate?: boolean;
}

export const GlowEffect: React.FC<GlowEffectProps> = ({
  color = '#E50914',
  intensity = 0.3,
  blur = 30,
  position = 'center',
  animate = true,
}) => {
  const [glowPulse, setGlowPulse] = useState(0);
  
  useEffect(() => {
    if (!animate) return;
    const interval = setInterval(() => {
      setGlowPulse((p) => (p + 1) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, [animate]);
  
  const positions = {
    top: { top: 0, left: '50%', transform: 'translateX(-50%)' },
    bottom: { bottom: 0, left: '50%', transform: 'translateX(-50%)' },
    center: { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
    all: { top: 0, left: 0, right: 0, bottom: 0 },
  };
  
  const dynamicOpacity = animate
    ? intensity + Math.sin(glowPulse * 0.05) * 0.1
    : intensity;
  
  return (
    <div
      style={{
        position: 'fixed',
        ...positions[position],
        pointerEvents: 'none',
        zIndex: 9998,
        background: `radial-gradient(ellipse at center, ${color} 0%, transparent 70%)`,
        opacity: dynamicOpacity,
        filter: `blur(${blur}px)`,
      }}
    />
  );
};

// ============================================
// SCANLINES EFFECT
// ============================================

interface ScanlinesProps {
  intensity?: number;
  color?: string;
  count?: number;
}

export const Scanlines: React.FC<ScanlinesProps> = ({
  intensity = 0.05,
  color = '#000000',
  count = 100,
}) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
        zIndex: 9997,
        background: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          ${color}10 ${count}px
        )`,
        opacity: intensity,
      }}
    />
  );
};

// ============================================
// CHROMATIC EFFECT
// ============================================

interface ChromaticProps {
  offset?: number;
  animate?: boolean;
}

export const ChromaticAberration: React.FC<ChromaticProps> = ({
  offset = 2,
  animate = true,
}) => {
  const [chromaticOffset, setChromaticOffset] = useState(offset);
  
  useEffect(() => {
    if (!animate) return;
    const interval = setInterval(() => {
      setChromaticOffset(offset + Math.random() * offset);
    }, 100);
    return () => clearInterval(interval);
  }, [animate, offset]);
  
  return (
    <>
      {/* Red channel offset */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: `-${chromaticOffset}px`,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          zIndex: 9996,
          mixBlendMode: 'screen',
          background: 'rgba(255, 0, 0, 0.02)',
        }}
      />
      {/* Cyan channel offset */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          left: `${chromaticOffset}px`,
          pointerEvents: 'none',
          zIndex: 9996,
          mixBlendMode: 'screen',
          background: 'rgba(0, 255, 255, 0.02)',
        }}
      />
    </>
  );
};

// ============================================
// FULL WORLD EFFECT WRAPPER
// ============================================

interface WorldEffectProps {
  world?: WorldType;
  children: React.ReactNode;
}

export const WorldEffect: React.FC<WorldEffectProps> = ({ 
  world: worldProp,
  children 
}) => {
  const { currentWorld, world: storeWorld } = useWorldStore();
  const world = worldProp ? WORLDS[worldProp] : storeWorld;
  const { cinematic } = world;
  
  if (!cinematic.enabled) {
    return <>{children}</>;
  }
  
  return (
    <>
      {children}
      
      {/* Glow Effect */}
      {cinematic.glow.enabled && (
        <GlowEffect
          color={cinematic.glow.color}
          intensity={cinematic.glow.intensity}
          blur={cinematic.glow.blur}
          animate={cinematic.glow.animate}
        />
      )}
      
      {/* Vignette */}
      {cinematic.vignette.enabled && (
        <Vignette
          color={cinematic.vignette.color}
          intensity={cinematic.vignette.intensity}
          animate={cinematic.vignette.animate}
        />
      )}
      
      {/* Scanlines */}
      {cinematic.scanlines.enabled && (
        <Scanlines
          color={cinematic.scanlines.color}
          intensity={cinematic.scanlines.intensity}
          count={cinematic.scanlines.count}
        />
      )}
      
      {/* Chromatic Aberration */}
      {cinematic.chromatic.enabled && (
        <ChromaticAberration
          offset={cinematic.chromatic.offset}
          animate={cinematic.chromatic.animate}
        />
      )}
    </>
  );
};

// ============================================
// ANIME TRANSITION EFFECT
// ============================================

interface AnimeTransitionProps {
  isActive: boolean;
  world?: WorldType;
  onComplete?: () => void;
}

export const AnimeTransition: React.FC<AnimeTransitionProps> = ({
  isActive,
  world: worldProp,
  onComplete,
}) => {
  const { currentWorld, world: storeWorld } = useWorldStore();
  const world = worldProp ? WORLDS[worldProp] : storeWorld;
  
  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => {
        onComplete?.();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isActive, onComplete]);
  
  if (!isActive) return null;
  
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 10000,
        background: world.theme.background,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'cinematic-wipe 0.8s ease-in-out',
      }}
    >
      <div
        style={{
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `conic-gradient(from 0deg, ${world.theme.primary}, ${world.theme.accent})`,
          animation: 'spin 0.8s linear',
          filter: 'blur(10px)',
        }}
      />
    </div>
  );
};

// ============================================
// EPIC ENTER ANIMATION
// ============================================

interface EpicEnterProps {
  children: React.ReactNode;
  world?: WorldType;
  delay?: number;
}

export const EpicEnter: React.FC<EpicEnterProps> = ({
  children,
  world: worldProp,
  delay = 0,
}) => {
  const { currentWorld, world: storeWorld } = useWorldStore();
  const world = worldProp ? WORLDS[worldProp] : storeWorld;
  
  const animations: Record<WorldType, string> = {
    classic: 'epic-enter-classic 0.6s ease-out forwards',
    boy: 'epic-enter-boy 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
    girl: 'epic-enter-girl 0.8s ease-out forwards',
    femboy: 'epic-enter-femboy 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
  };
  
  return (
    <div
      style={{
        animation: animations[currentWorld],
        animationDelay: `${delay}ms`,
        opacity: 0,
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// CSS KEYFRAMES (inject into document)
// ============================================

export const injectWorldStyles = () => {
  if (typeof document === 'undefined') return;
  
  const styleId = 'hoxbox-world-styles';
  if (document.getElementById(styleId)) return;
  
  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = `
    @keyframes epic-enter-classic {
      0% { opacity: 0; transform: scale(0.8); filter: blur(10px); }
      100% { opacity: 1; transform: scale(1); filter: blur(0); }
    }
    
    @keyframes epic-enter-boy {
      0% { opacity: 0; transform: scale(1.5); filter: brightness(3); }
      50% { opacity: 1; transform: scale(0.95); }
      100% { opacity: 1; transform: scale(1); filter: brightness(1); }
    }
    
    @keyframes epic-enter-girl {
      0% { opacity: 0; transform: translateY(50px) scale(0.9); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    
    @keyframes epic-enter-femboy {
      0% { opacity: 0; transform: scale(2) rotate(10deg); filter: brightness(2) hue-rotate(30deg); }
      60% { opacity: 1; transform: scale(0.9) rotate(-2deg); }
      100% { opacity: 1; transform: scale(1) rotate(0); filter: brightness(1) hue-rotate(0deg); }
    }
    
    @keyframes cinematic-wipe {
      0% { clip-path: circle(0% at 50% 50%); }
      50% { clip-path: circle(100% at 50% 50%); }
      100% { clip-path: circle(0% at 50% 50%); }
    }
    
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    
    @keyframes breathe {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.02); }
    }
    
    @keyframes pulse-neon {
      0%, 100% { filter: brightness(1) drop-shadow(0 0 5px currentColor); }
      50% { filter: brightness(1.2) drop-shadow(0 0 20px currentColor); }
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    
    @keyframes swirl {
      0% { transform: rotate(0deg) scale(1); }
      50% { transform: rotate(180deg) scale(1.05); }
      100% { transform: rotate(360deg) scale(1); }
    }
  `;
  
  document.head.appendChild(style);
};
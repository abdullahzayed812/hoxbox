import React, { useState, useEffect } from 'react';

// ============================================
// WORLD TYPES
// ============================================

export type WorldType = 'boy' | 'girl' | 'femboy';

interface WorldColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  textSecondary: string;
  glow: string;
  mascot: string;
}

const WORLD_COLORS: Record<WorldType, WorldColors> = {
  boy: {
    primary: '#3B82F6',
    secondary: '#00D4FF',
    accent: '#FFD700',
    background: '#0f172a',
    surface: '#1e3a5f',
    textSecondary: '#94a3b8',
    glow: 'rgba(0, 212, 255, 0.6)',
    mascot: '⚡🦸'
  },
  girl: {
    primary: '#EC4899',
    secondary: '#FF69B4',
    accent: '#FFB7C5',
    background: '#FDF2F8',
    surface: '#FBCFE8',
    textSecondary: '#9D174D',
    glow: 'rgba(255, 105, 180, 0.6)',
    mascot: '🌸👑'
  },
  femboy: {
    primary: '#8B5CF6',
    secondary: '#A855F7',
    accent: '#C084FC',
    background: '#1a1a2e',
    surface: '#2d1b4e',
    textSecondary: '#A78BFA',
    glow: 'rgba(139, 92, 246, 0.6)',
    mascot: '😺💜'
  }
};

// ============================================
// BOY UNIVERSE COMPONENTS
// ============================================

export const BoyUniverseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div data-universe="boy" style={{ 
      '--universe-primary': WORLD_COLORS.boy.primary,
      '--universe-secondary': WORLD_COLORS.boy.secondary,
      '--universe-accent': WORLD_COLORS.boy.accent,
      '--universe-background': WORLD_COLORS.boy.background,
      '--universe-surface': WORLD_COLORS.boy.surface,
      '--universe-glow': WORLD_COLORS.boy.glow
    } as React.CSSProperties}>
      {children}
    </div>
  );
};

export const BoySplash: React.FC = () => {
  const [scale, setScale] = useState(1);
  const [glowOpacity, setGlowOpacity] = useState(0.5);

  useEffect(() => {
    const interval = setInterval(() => {
      setScale(prev => prev === 1 ? 1.15 : 1);
    }, 800);
    const glowInterval = setInterval(() => {
      setGlowOpacity(prev => prev === 0.5 ? 1 : 0.5);
    }, 1500);
    return () => {
      clearInterval(interval);
      clearInterval(glowInterval);
    };
  }, []);

  return (
    <div className="boy-splash" style={{
      minHeight: '100vh',
      background: `linear-gradient(180deg, ${WORLD_COLORS.boy.background} 0%, ${WORLD_COLORS.boy.surface} 50%, ${WORLD_COLORS.boy.primary}88 100%)`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px'
    }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          width: '140px',
          height: '140px',
          borderRadius: '50%',
          background: WORLD_COLORS.boy.glow,
          opacity: glowOpacity,
          position: 'absolute'
        }} />
        <span style={{ fontSize: '80px', transform: `scale(${scale})`, transition: 'transform 0.8s ease' }}>
          {WORLD_COLORS.boy.mascot}
        </span>
      </div>
      <h1 style={{
        fontSize: '42px',
        fontWeight: '800',
        color: WORLD_COLORS.boy.secondary,
        marginTop: '30px',
        textShadow: `0 0 20px ${WORLD_COLORS.boy.glow}`,
        letterSpacing: '4px'
      }}>HOXBOX</h1>
      <p style={{ color: WORLD_COLORS.boy.accent, fontSize: '18px', fontWeight: 'bold', marginTop: '12px' }}>Cyber Hero Awakening</p>
      <p style={{ color: WORLD_COLORS.boy.textSecondary, fontSize: '14px', marginTop: '8px' }}>بطل سيبراني</p>
      <div style={{ display: 'flex', gap: '8px', marginTop: '40px' }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: WORLD_COLORS.boy.secondary,
            opacity: 0.3 + (i === 1 ? 0.7 : 0),
            animation: 'pulse 0.8s ease-in-out infinite'
          }} />
        ))}
      </div>
    </div>
  );
};

// ============================================
// GIRL UNIVERSE COMPONENTS
// ============================================

export const GirlUniverseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div data-universe="girl" style={{
      '--universe-primary': WORLD_COLORS.girl.primary,
      '--universe-secondary': WORLD_COLORS.girl.secondary,
      '--universe-accent': WORLD_COLORS.girl.accent,
      '--universe-background': WORLD_COLORS.girl.background,
      '--universe-surface': WORLD_COLORS.girl.surface,
      '--universe-glow': WORLD_COLORS.girl.glow
    } as React.CSSProperties}>
      {children}
    </div>
  );
};

export const GirlSplash: React.FC = () => {
  const [bounce, setBounce] = useState(0);
  const [pulse, setPulse] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setBounce(prev => prev === 0 ? 10 : 0);
    }, 2000);
    const pulseInterval = setInterval(() => {
      setPulse(prev => prev === 1 ? 1.1 : 1);
    }, 1200);
    return () => {
      clearInterval(interval);
      clearInterval(pulseInterval);
    };
  }, []);

  return (
    <div className="girl-splash" style={{
      minHeight: '100vh',
      background: `linear-gradient(180deg, ${WORLD_COLORS.girl.background} 0%, ${WORLD_COLORS.girl.surface} 100%)`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px'
    }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          width: '130px',
          height: '130px',
          borderRadius: '50%',
          background: WORLD_COLORS.girl.glow,
          opacity: 0.2,
          position: 'absolute'
        }} />
        <span style={{ 
          fontSize: '75px', 
          transform: `scale(${pulse}) translateY(${-bounce}px)`,
          transition: 'all 0.5s ease'
        }}>
          {WORLD_COLORS.girl.mascot}
        </span>
      </div>
      <h1 style={{
        fontSize: '40px',
        fontWeight: 'bold',
        color: WORLD_COLORS.girl.primary,
        marginTop: '25px',
        letterSpacing: '3px'
      }}>HOXBOX</h1>
      <p style={{ color: WORLD_COLORS.girl.secondary, fontSize: '18px', fontWeight: '600', marginTop: '12px' }}>Magical Kawaii Dreams</p>
      <p style={{ color: WORLD_COLORS.girl.textSecondary, fontSize: '14px', marginTop: '8px' }}>أميرة كاواي</p>
      <div style={{ display: 'flex', gap: '12px', marginTop: '35px', alignItems: 'center' }}>
        {['💕', '💖', '💕'].map((heart, i) => (
          <span key={i} style={{ fontSize: `${20 + i * 2}px`, transform: i === 1 ? `scale(${pulse})` : 'scale(1)' }}>
            {heart}
          </span>
        ))}
      </div>
    </div>
  );
};

// ============================================
// FEMBOY UNIVERSE COMPONENTS
// ============================================

export const FemboyUniverseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div data-universe="femboy" style={{
      '--universe-primary': WORLD_COLORS.femboy.primary,
      '--universe-secondary': WORLD_COLORS.femboy.secondary,
      '--universe-accent': WORLD_COLORS.femboy.accent,
      '--universe-background': WORLD_COLORS.femboy.background,
      '--universe-surface': WORLD_COLORS.femboy.surface,
      '--universe-glow': WORLD_COLORS.femboy.glow
    } as React.CSSProperties}>
      {children}
    </div>
  );
};

export const FemboySplash: React.FC = () => {
  const [glitch, setGlitch] = useState(0);
  const [scale, setScale] = useState(1);
  const [glow, setGlow] = useState(0.5);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitch(prev => prev === 0 ? 2 : 0);
    }, 3000);
    const scaleInterval = setInterval(() => {
      setScale(prev => prev === 1 ? 1.08 : 1);
    }, 900);
    const glowInterval = setInterval(() => {
      setGlow(prev => prev === 0.5 ? 1 : 0.5);
    }, 500);
    return () => {
      clearInterval(glitchInterval);
      clearInterval(scaleInterval);
      clearInterval(glowInterval);
    };
  }, []);

  return (
    <div className="femboy-splash" style={{
      minHeight: '100vh',
      background: `linear-gradient(180deg, ${WORLD_COLORS.femboy.background} 0%, ${WORLD_COLORS.femboy.surface} 50%, ${WORLD_COLORS.femboy.primary}88 100%)`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px'
    }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: WORLD_COLORS.femboy.glow,
          opacity: 0.25,
          filter: 'blur(20px)',
          position: 'absolute'
        }} />
        <div style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: WORLD_COLORS.femboy.secondary,
          opacity: 0.15,
          position: 'absolute'
        }} />
        <span style={{ 
          fontSize: '75px', 
          transform: `scale(${scale}) translateX(${glitch}px)`,
          transition: 'all 0.3s ease'
        }}>
          {WORLD_COLORS.femboy.mascot}
        </span>
      </div>
      <h1 style={{
        fontSize: '40px',
        fontWeight: 'bold',
        color: WORLD_COLORS.femboy.secondary,
        marginTop: '28px',
        textShadow: `0 0 20px ${WORLD_COLORS.femboy.glow}`,
        letterSpacing: '4px'
      }}>HOXBOX</h1>
      <p style={{ color: WORLD_COLORS.femboy.accent, fontSize: '18px', fontWeight: 'bold', marginTop: '12px' }}>Neko Cyber Dreams</p>
      <p style={{ color: WORLD_COLORS.femboy.textSecondary, fontSize: '14px', marginTop: '8px' }}>أمير النيكو</p>
      <div style={{ display: 'flex', gap: '10px', marginTop: '35px' }}>
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            fontSize: '24px',
            padding: '8px',
            borderRadius: '50%',
            background: WORLD_COLORS.femboy.secondary,
            opacity: glow
          }}>😺</span>
        ))}
      </div>
    </div>
  );
};

// ============================================
// UNIFIED COMPONENTS
// ============================================

interface UniverseSplashProps {
  world: WorldType;
}

export const UniverseSplash: React.FC<UniverseSplashProps> = ({ world }) => {
  switch (world) {
    case 'boy': return <BoySplash />;
    case 'girl': return <GirlSplash />;
    case 'femboy': return <FemboySplash />;
    default: return <FemboySplash />;
  }
};

export const getWorldColors = (world: WorldType): WorldColors => WORLD_COLORS[world];

export const useWorldAnimation = (world: WorldType) => {
  const [state, setState] = useState({ scale: 1, offset: 0, opacity: 1 });
  
  useEffect(() => {
    const config = {
      boy: { scaleInterval: 800, offsetInterval: 0, opacityInterval: 1500 },
      girl: { scaleInterval: 1200, offsetInterval: 2000, opacityInterval: 0 },
      femboy: { scaleInterval: 900, offsetInterval: 3000, opacityInterval: 500 }
    }[world];
    
    const scaleTimer = setInterval(() => {
      setState(prev => ({ ...prev, scale: prev.scale === 1 ? 1.1 : 1 }));
    }, config.scaleInterval);
    
    const offsetTimer = config.offsetInterval ? setInterval(() => {
      setState(prev => ({ ...prev, offset: prev.offset === 0 ? 5 : 0 }));
    }, config.offsetInterval) : null;
    
    return () => {
      clearInterval(scaleTimer);
      if (offsetTimer) clearInterval(offsetTimer);
    };
  }, [world]);
  
  return state;
};

export default {
  BoyUniverseProvider,
  GirlUniverseProvider,
  FemboyUniverseProvider,
  BoySplash,
  GirlSplash,
  FemboySplash,
  UniverseSplash,
  getWorldColors,
  WORLD_COLORS
};
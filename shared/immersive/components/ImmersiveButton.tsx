/**
 * HOXBOX - Immersive Button Component
 * 
 * World-specific animated buttons with unique motion language
 * 
 * Boy World: Energy pulse motion
 * Girl World: Soft magical motion  
 * Femboy World: Neon pulse motion
 */

import React, { useState, useRef, useCallback } from 'react';

export type WorldType = 'boy' | 'girl' | 'femboy';

interface ImmersiveButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  world?: WorldType;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const ImmersiveButton: React.FC<ImmersiveButtonProps> = ({
  children,
  onClick,
  world = 'femboy',
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  className = '',
  icon,
  iconPosition = 'left'
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const worldStyles = {
    boy: {
      primary: {
        bg: 'linear-gradient(135deg, #3B82F6 0%, #00D4FF 100%)',
        hoverBg: 'linear-gradient(135deg, #00D4FF 0%, #3B82F6 100%)',
        shadow: '0 0 30px rgba(0, 212, 255, 0.5)',
        border: '#00D4FF',
        glowColor: 'rgba(0, 212, 255, 0.6)'
      },
      secondary: {
        bg: 'linear-gradient(135deg, #1e3a5f 0%, #3B82F6 100%)',
        hoverBg: 'linear-gradient(135deg, #3B82F6 0%, #00D4FF 100%)',
        shadow: '0 0 20px rgba(59, 130, 246, 0.3)',
        border: '#3B82F6',
        glowColor: 'rgba(59, 130, 246, 0.4)'
      },
      outline: {
        bg: 'transparent',
        hoverBg: 'rgba(0, 212, 255, 0.1)',
        shadow: '0 0 15px rgba(0, 212, 255, 0.3)',
        border: '#00D4FF',
        glowColor: 'rgba(0, 212, 255, 0.4)'
      },
      ghost: {
        bg: 'transparent',
        hoverBg: 'rgba(0, 212, 255, 0.05)',
        shadow: 'none',
        border: 'transparent',
        glowColor: 'transparent'
      }
    },
    girl: {
      primary: {
        bg: 'linear-gradient(135deg, #FF69B4 0%, #EC4899 100%)',
        hoverBg: 'linear-gradient(135deg, #EC4899 0%, #FF69B4 100%)',
        shadow: '0 0 30px rgba(255, 105, 180, 0.5)',
        border: '#FF69B4',
        glowColor: 'rgba(255, 105, 180, 0.6)'
      },
      secondary: {
        bg: 'linear-gradient(135deg, #FDF2F8 0%, #FBCFE8 100%)',
        hoverBg: 'linear-gradient(135deg, #FBCFE8 0%, #FF69B4 100%)',
        shadow: '0 0 20px rgba(255, 105, 180, 0.3)',
        border: '#EC4899',
        glowColor: 'rgba(255, 105, 180, 0.4)'
      },
      outline: {
        bg: 'transparent',
        hoverBg: 'rgba(255, 105, 180, 0.1)',
        shadow: '0 0 15px rgba(255, 105, 180, 0.3)',
        border: '#FF69B4',
        glowColor: 'rgba(255, 105, 180, 0.4)'
      },
      ghost: {
        bg: 'transparent',
        hoverBg: 'rgba(255, 105, 180, 0.05)',
        shadow: 'none',
        border: 'transparent',
        glowColor: 'transparent'
      }
    },
    femboy: {
      primary: {
        bg: 'linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%)',
        hoverBg: 'linear-gradient(135deg, #A855F7 0%, #8B5CF6 100%)',
        shadow: '0 0 30px rgba(139, 92, 246, 0.5)',
        border: '#A855F7',
        glowColor: 'rgba(139, 92, 246, 0.6)'
      },
      secondary: {
        bg: 'linear-gradient(135deg, #1a1a2e 0%, #2d1b4e 100%)',
        hoverBg: 'linear-gradient(135deg, #2d1b4e 0%, #8B5CF6 100%)',
        shadow: '0 0 20px rgba(139, 92, 246, 0.3)',
        border: '#8B5CF6',
        glowColor: 'rgba(139, 92, 246, 0.4)'
      },
      outline: {
        bg: 'transparent',
        hoverBg: 'rgba(139, 92, 246, 0.1)',
        shadow: '0 0 15px rgba(139, 92, 246, 0.3)',
        border: '#8B5CF6',
        glowColor: 'rgba(139, 92, 246, 0.4)'
      },
      ghost: {
        bg: 'transparent',
        hoverBg: 'rgba(139, 92, 246, 0.05)',
        shadow: 'none',
        border: 'transparent',
        glowColor: 'transparent'
      }
    }
  };

  const sizeStyles = {
    sm: { padding: '8px 16px', fontSize: '12px', iconSize: 14 },
    md: { padding: '12px 24px', fontSize: '14px', iconSize: 18 },
    lg: { padding: '16px 32px', fontSize: '16px', iconSize: 22 }
  };

  const styles = worldStyles[world][variant];
  const sizes = sizeStyles[size];

  const handleClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    
    const button = buttonRef.current;
    if (button) {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = Date.now();
      
      setRipples(prev => [...prev, { id, x, y }]);
      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== id));
      }, 600);
    }
    
    onClick?.();
  }, [disabled, loading, onClick]);

  const getAnimationClass = () => {
    if (isPressed) return 'pressed';
    if (isHovered) {
      switch (world) {
        case 'boy': return 'energy-pulse';
        case 'girl': return 'magic-shimmer';
        case 'femboy': return 'neon-glow';
        default: return 'energy-pulse';
      }
    }
    return 'idle';
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setIsPressed(false); }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      disabled={disabled || loading}
      className={`immersive-button ${world} ${variant} ${size} ${getAnimationClass()} ${fullWidth ? 'full-width' : ''} ${className}`}
      style={{
        '--button-bg': isHovered ? styles.hoverBg : styles.bg,
        '--button-shadow': styles.shadow,
        '--button-border': styles.border,
        '--button-glow': styles.glowColor,
        '--button-padding': sizes.padding,
        '--button-font-size': sizes.fontSize,
      } as React.CSSProperties}
    >
      {/* World-specific background particles */}
      <div className="button-particles">
        {[...Array(3)].map((_, i) => (
          <span key={i} className={`particle particle-${i + 1}`} />
        ))}
      </div>
      
      {/* Content */}
      <span className="button-content">
        {loading ? (
          <span className="loading-spinner" />
        ) : (
          <>
            {icon && iconPosition === 'left' && (
              <span className="button-icon" style={{ fontSize: sizes.iconSize }}>
                {icon}
              </span>
            )}
            <span className="button-text">{children}</span>
            {icon && iconPosition === 'right' && (
              <span className="button-icon" style={{ fontSize: sizes.iconSize }}>
                {icon}
              </span>
            )}
          </>
        )}
      </span>
      
      {/* Ripple effect */}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="button-ripple"
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
      
      <style>{`
        .immersive-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: var(--button-padding);
          font-size: var(--button-font-size);
          font-weight: 600;
          color: white;
          background: var(--button-bg);
          border: 2px solid var(--button-border);
          border-radius: 12px;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: var(--button-shadow);
        }
        
        .immersive-button.full-width {
          width: 100%;
        }
        
        .immersive-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .immersive-button:not(:disabled):hover {
          transform: translateY(-2px) scale(1.02);
        }
        
        .immersive-button:not(:disabled):active {
          transform: translateY(0) scale(0.98);
        }
        
        /* Boy World - Energy Pulse */
        .immersive-button.boy.energy-pulse {
          animation: energy-pulse 0.6s ease-out;
        }
        @keyframes energy-pulse {
          0% { box-shadow: 0 0 5px var(--button-glow); }
          50% { box-shadow: 0 0 40px var(--button-glow), 0 0 60px var(--button-glow); }
          100% { box-shadow: var(--button-shadow); }
        }
        
        /* Girl World - Magic Shimmer */
        .immersive-button.girl.magic-shimmer {
          animation: magic-shimmer 0.8s ease-out;
        }
        @keyframes magic-shimmer {
          0% { box-shadow: 0 0 5px var(--button-glow); }
          30% { box-shadow: 0 0 30px var(--button-glow), 0 0 50px var(--button-glow); }
          100% { box-shadow: var(--button-shadow); }
        }
        
        /* Femboy World - Neon Glow */
        .immersive-button.femboy.neon-glow {
          animation: neon-glow 0.7s ease-out;
        }
        @keyframes neon-glow {
          0% { box-shadow: 0 0 5px var(--button-glow), inset 0 0 5px var(--button-glow); }
          50% { box-shadow: 0 0 50px var(--button-glow), 0 0 80px var(--button-glow), inset 0 0 20px var(--button-glow); }
          100% { box-shadow: var(--button-shadow); }
        }
        
        /* Particles */
        .button-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        
        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          opacity: 0;
        }
        
        .immersive-button.boy .particle {
          background: #00D4FF;
          box-shadow: 0 0 6px #00D4FF;
        }
        
        .immersive-button.girl .particle {
          background: #FF69B4;
          box-shadow: 0 0 6px #FF69B4;
        }
        
        .immersive-button.femboy .particle {
          background: #8B5CF6;
          box-shadow: 0 0 6px #8B5CF6;
        }
        
        .immersive-button:hover .particle {
          animation: particle-float 2s ease-in-out infinite;
        }
        
        .particle-1 { left: 10%; top: 50%; animation-delay: 0s; }
        .particle-2 { left: 50%; top: 20%; animation-delay: 0.3s; }
        .particle-3 { left: 80%; top: 60%; animation-delay: 0.6s; }
        
        @keyframes particle-float {
          0%, 100% { opacity: 0; transform: translateY(0) scale(0); }
          20% { opacity: 1; transform: translateY(-10px) scale(1); }
          80% { opacity: 1; transform: translateY(-20px) scale(1); }
          100% { opacity: 0; transform: translateY(-30px) scale(0); }
        }
        
        /* Content */
        .button-content {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .button-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        /* Ripple */
        .button-ripple {
          position: absolute;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.4);
          transform: translate(-50%, -50%) scale(0);
          animation: ripple-expand 0.6s ease-out forwards;
          pointer-events: none;
        }
        
        @keyframes ripple-expand {
          to { transform: translate(-50%, -50%) scale(20); opacity: 0; }
        }
        
        /* Loading Spinner */
        .loading-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        /* Idle Animation */
        .immersive-button.idle {
          animation: idle-breathe 3s ease-in-out infinite;
        }
        
        @keyframes idle-breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.01); }
        }
      `}</style>
    </button>
  );
};

export default ImmersiveButton;
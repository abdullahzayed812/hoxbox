interface GirlButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'magical';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  fullWidth?: boolean;
}

export const GirlButton: React.FC<GirlButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const variantStyles = {
    primary: {
      bg: `linear-gradient(135deg, ${GIRL_UNIVERSE_CONFIG.colors.primary} 0%, ${GIRL_UNIVERSE_CONFIG.colors.secondary} 100%)`,
      shadow: `0 0 30px ${GIRL_UNIVERSE_CONFIG.colors.glow}`,
      border: GIRL_UNIVERSE_CONFIG.colors.secondary
    },
    secondary: {
      bg: `linear-gradient(135deg, ${GIRL_UNIVERSE_CONFIG.colors.surface} 0%, ${GIRL_UNIVERSE_CONFIG.colors.accent} 100%)`,
      shadow: '0 0 20px rgba(255, 105, 180, 0.3)',
      border: GIRL_UNIVERSE_CONFIG.colors.accent
    },
    magical: {
      bg: `linear-gradient(135deg, ${GIRL_UNIVERSE_CONFIG.colors.secondary} 0%, #F472B6 100%)`,
      shadow: `0 0 40px ${GIRL_UNIVERSE_CONFIG.colors.glow}`,
      border: '#F472B6'
    }
  };

  const sizeStyles = {
    sm: { padding: '8px 16px', fontSize: '12px' },
    md: { padding: '12px 24px', fontSize: '14px' },
    lg: { padding: '16px 32px', fontSize: '16px' }
  };

  const styles = variantStyles[variant];
  const sizes = sizeStyles[size];

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`girl-kawaii-button ${variant} ${isHovered ? 'hovered' : ''} ${fullWidth ? 'full-width' : ''}`}
      style={{
        '--btn-bg': styles.bg,
        '--btn-shadow': styles.shadow,
        '--btn-border': styles.border,
        padding: sizes.padding,
        fontSize: sizes.fontSize
      } as React.CSSProperties}
    >
      <span className="btn-sparkle sparkle-1">✨</span>
      <span className="btn-sparkle sparkle-2">💕</span>
      <span className="btn-content">
        {children}
        <span className="btn-icon">🌸</span>
      </span>
      
      <style>{`
        .girl-kawaii-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-weight: bold;
          color: white;
          background: var(--btn-bg);
          border: 2px solid var(--btn-border);
          border-radius: 25px;
          cursor: pointer;
          overflow: visible;
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          box-shadow: var(--btn-shadow);
        }
        
        .girl-kawaii-button.full-width {
          width: 100%;
        }
        
        .girl-kawaii-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .girl-kawaii-button:not(:disabled):hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 0 50px var(--btn-shadow);
        }
        
        .girl-kawaii-button:not(:disabled):active {
          transform: translateY(0) scale(0.98);
        }
        
        .btn-sparkle {
          position: absolute;
          font-size: 16px;
          animation: sparkle-float 2s ease-in-out infinite;
          pointer-events: none;
        }
        
        .sparkle-1 {
          top: -5px;
          left: -10px;
          animation-delay: 0s;
        }
        
        .sparkle-2 {
          bottom: -5px;
          right: -10px;
          animation-delay: 0.5s;
        }
        
        .girl-kawaii-button:hover .btn-sparkle {
          animation-duration: 1s;
        }
        
        @keyframes sparkle-float {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.8; }
          50% { transform: translateY(-5px) scale(1.2); opacity: 1; }
        }
        
        .btn-content {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .btn-icon {
          font-size: 1.1em;
          animation: icon-sway 2s ease-in-out infinite;
        }
        
        @keyframes icon-sway {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
      `}</style>
    </button>
  );
};

// ============================================
// GIRL UNIVERSE STORE EXPERIENCE
// ============================================


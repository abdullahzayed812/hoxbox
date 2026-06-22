interface BoyButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'hero';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  fullWidth?: boolean;
}

export const BoyButton: React.FC<BoyButtonProps> = ({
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
      bg: `linear-gradient(135deg, ${BOY_UNIVERSE_CONFIG.colors.primary} 0%, ${BOY_UNIVERSE_CONFIG.colors.secondary} 100%)`,
      shadow: `0 0 30px ${BOY_UNIVERSE_CONFIG.colors.glow}`,
      border: BOY_UNIVERSE_CONFIG.colors.secondary
    },
    secondary: {
      bg: `linear-gradient(135deg, ${BOY_UNIVERSE_CONFIG.colors.surface} 0%, ${BOY_UNIVERSE_CONFIG.colors.primary} 100%)`,
      shadow: '0 0 20px rgba(59, 130, 246, 0.3)',
      border: BOY_UNIVERSE_CONFIG.colors.primary
    },
    hero: {
      bg: `linear-gradient(135deg, ${BOY_UNIVERSE_CONFIG.colors.accent} 0%, ${BOY_UNIVERSE_CONFIG.colors.secondary} 100%)`,
      shadow: `0 0 40px ${BOY_UNIVERSE_CONFIG.colors.accent}`,
      border: BOY_UNIVERSE_CONFIG.colors.accent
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
      className={`boy-hero-button ${variant} ${isHovered ? 'hovered' : ''} ${fullWidth ? 'full-width' : ''}`}
      style={{
        '--btn-bg': styles.bg,
        '--btn-shadow': styles.shadow,
        '--btn-border': styles.border,
        padding: sizes.padding,
        fontSize: sizes.fontSize
      } as React.CSSProperties}
    >
      <span className="btn-energy-line" />
      <span className="btn-content">
        <span className="btn-icon">⚡</span>
        {children}
      </span>
      
      <style>{`
        .boy-hero-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-weight: bold;
          color: white;
          background: var(--btn-bg);
          border: 2px solid var(--btn-border);
          border-radius: 12px;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: var(--btn-shadow);
        }
        
        .boy-hero-button.full-width {
          width: 100%;
        }
        
        .boy-hero-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .boy-hero-button:not(:disabled):hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 0 50px var(--btn-shadow);
        }
        
        .boy-hero-button:not(:disabled):active {
          transform: translateY(0) scale(0.98);
        }
        
        .btn-energy-line {
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          animation: energy-sweep 2s ease-in-out infinite;
        }
        
        .boy-hero-button:hover .btn-energy-line {
          animation-duration: 1s;
        }
        
        @keyframes energy-sweep {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        
        .btn-content {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .btn-icon {
          font-size: 1.2em;
          animation: icon-pulse 1s ease-in-out infinite;
        }
        
        @keyframes icon-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
      `}</style>
    </button>
  );
};

// ============================================
// BOY UNIVERSE STORE EXPERIENCE
// ============================================


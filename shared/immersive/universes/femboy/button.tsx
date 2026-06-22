
  const variantStyles = {
    primary: {
      bg: `linear-gradient(135deg, ${FEMBOY_UNIVERSE_CONFIG.colors.primary} 0%, ${FEMBOY_UNIVERSE_CONFIG.colors.secondary} 100%)`,
      shadow: `0 0 30px ${FEMBOY_UNIVERSE_CONFIG.colors.glow}`,
      border: FEMBOY_UNIVERSE_CONFIG.colors.secondary
    },
    secondary: {
      bg: `linear-gradient(135deg, ${FEMBOY_UNIVERSE_CONFIG.colors.surface} 0%, ${FEMBOY_UNIVERSE_CONFIG.colors.primary} 100%)`,
      shadow: '0 0 20px rgba(139, 92, 246, 0.3)',
      border: FEMBOY_UNIVERSE_CONFIG.colors.primary
    },
    cyber: {
      bg: `linear-gradient(135deg, ${FEMBOY_UNIVERSE_CONFIG.colors.secondary} 0%, #EC4899 100%)`,
      shadow: `0 0 40px ${FEMBOY_UNIVERSE_CONFIG.colors.glow}`,
      border: '#EC4899'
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
      className={`femboy-cyber-button ${variant} ${isHovered ? 'hovered' : ''} ${fullWidth ? 'full-width' : ''}`}
      style={{
        '--btn-bg': styles.bg,
        '--btn-shadow': styles.shadow,
        '--btn-border': styles.border,
        padding: sizes.padding,
        fontSize: sizes.fontSize
      } as React.CSSProperties}
    >
      <span className="btn-glitch-line" />
      <span className="btn-content">
        {children}
        <span className="btn-icon">😺</span>
      </span>
      
      <style>{`
        .femboy-cyber-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-weight: bold;
          color: white;
          background: var(--btn-bg);
          border: 2px solid var(--btn-border);
          border-radius: 8px;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.2s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          box-shadow: var(--btn-shadow);
        }
        
        .femboy-cyber-button.full-width {
          width: 100%;
        }
        
        .femboy-cyber-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .femboy-cyber-button:not(:disabled):hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 0 60px var(--btn-shadow);
          animation: button-glitch 0.3s ease-out;
        }
        
        @keyframes button-glitch {
          0%, 100% { transform: translateY(-3px) scale(1.03); }
          25% { transform: translateY(-3px) scale(1.03) translateX(-2px); }
          75% { transform: translateY(-3px) scale(1.03) translateX(2px); }
        }
        
        .femboy-cyber-button:not(:disabled):active {
          transform: translateY(0) scale(0.98);
        }
        
        .btn-glitch-line {
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, ${FEMBOY_UNIVERSE_CONFIG.colors.accent}, transparent);
          animation: glitch-scan 1.5s ease-in-out infinite;
        }
        
        .femboy-cyber-button:hover .btn-glitch-line {
          animation-duration: 0.8s;
        }
        
        @keyframes glitch-scan {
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
          font-size: 1.1em;
          animation: icon-pulse 1.5s ease-in-out infinite;
        }
        
        @keyframes icon-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
      `}</style>
    </button>
  );
};

// ============================================
// FEMBOY UNIVERSE STORE EXPERIENCE
// ============================================

interface FemboyStoreExperienceProps {
  title?: string;
  children: React.ReactNode;
}

export const FemboyStoreExperience: React.FC<FemboyStoreExperienceProps> = ({
  title = 'Neko Gallery',
  children
}) => {
  return (
    <div className="femboy-store-experience">
      <div className="store-header">
        <FemboyCharacter variant="idle" size="md" showName />
        <h2 className="store-title">{title}</h2>
        <div className="store-subtitle">😺 Premium Collection Await 😺</div>
      </div>
      
      <div className="store-content">
        {children}
      </div>
      
      <div className="store-background">
        <div className="cyber-grid" />
        <NeonParticles count={25} speed="medium" />
        <CatEmojiRain count={8} />
      </div>
      
      <style>{`
        .femboy-store-experience {
          position: relative;
          padding: 40px 20px;
          background: linear-gradient(180deg, ${FEMBOY_UNIVERSE_CONFIG.colors.background} 0%, ${FEMBOY_UNIVERSE_CONFIG.colors.surface} 100%);
          border-radius: 15px;

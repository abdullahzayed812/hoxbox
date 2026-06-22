  }, [onComplete]);

  const getEmoji = () => {
    switch (type) {
      case 'coins': return '💰😺';
      case 'xp': return '⭐💜';
      case 'achievement': return '🏆😸';
      case 'level': return '🌟😻';
      default: return '🎉😽';
    }
  };

  return (
    <div className={`femboy-reward-celebration ${visible ? 'visible' : ''}`}>
      <div className="celebration-content">
        <FemboyCharacter variant="reward" size="xl" />
        
        <div className="reward-neon-burst">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="neon-burst-particle"
              style={{
                left: '50%',
                top: '50%',
                animationDelay: `${Math.random() * 0.5}s`,
                background: FEMBOY_UNIVERSE_CONFIG.particles.neon[i % 3],
                '--tx': `${(Math.random() - 0.5) * 250}px`,
                '--ty': `${(Math.random() - 0.5) * 250}px`
              } as React.CSSProperties}
            />
          ))}
        </div>
        
        <div className="reward-info">
          <span className="reward-type">{type.toUpperCase()}</span>
          {amount && <span className="reward-amount">+{amount.toLocaleString()}</span>}
        </div>
        
        <NeonParticles count={20} speed="fast" />
        <CatEmojiRain count={10} />
      </div>
      
      <style>{`
        .femboy-reward-celebration {
          position: fixed;
          inset: 0;
          z-index: 9998;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${FEMBOY_UNIVERSE_CONFIG.colors.background}dd;
          opacity: 0;
          transform: scale(0.8);
          transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          pointer-events: none;
        }
        
        .femboy-reward-celebration.visible {
          opacity: 1;
          transform: scale(1);
        }
        
        .celebration-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          position: relative;
        }
        
        .reward-neon-burst {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        
        .neon-burst-particle {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          animation: neon-burst 1.5s ease-out forwards;
          box-shadow: 0 0 10px currentColor;
        }
        
        @keyframes neon-burst {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
          }
        }
        
        .reward-info {
          text-align: center;
        }
        
        .reward-type {
          display: block;
          font-size: 14px;
          color: ${FEMBOY_UNIVERSE_CONFIG.colors.textSecondary};
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        
        .reward-amount {
          display: block;
          font-size: 48px;
          font-weight: bold;
          color: ${FEMBOY_UNIVERSE_CONFIG.colors.accent};
          text-shadow: 0 0 20px ${FEMBOY_UNIVERSE_CONFIG.colors.glow};
          animation: amount-glitch 0.5s ease-out;
        }
        
        @keyframes amount-glitch {
          0% { transform: scale(0) skewX(20deg); }
          50% { transform: scale(1.2) skewX(-10deg); }
          100% { transform: scale(1) skewX(0deg); }
        }
      `}</style>
    </div>
  );
};

// ============================================
// FEMBOY UNIVERSE BUTTON
// ============================================

interface FemboyButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'cyber';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  fullWidth?: boolean;
}

export const FemboyButton: React.FC<FemboyButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false
}) => {
  const [isHovered, setIsHovered] = useState(false);

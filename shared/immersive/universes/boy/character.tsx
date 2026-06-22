interface BoyCharacterProps {
  variant?: 'idle' | 'welcome' | 'victory' | 'celebration' | 'reward';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showName?: boolean;
  animated?: boolean;
}

export const BoyCharacter: React.FC<BoyCharacterProps> = ({
  variant = 'idle',
  size = 'md',
  showName = false,
  animated = true
}) => {
  const getEmoji = () => {
    switch (variant) {
      case 'welcome': return '👋⚡';
      case 'victory': return '🏆⚡';
      case 'celebration': return '🎉💫';
      case 'reward': return '✨⚡';
      default: return '⚡🦸';
    }
  };

  const sizeConfig = {
    sm: { fontSize: '24px', padding: '8px' },
    md: { fontSize: '40px', padding: '12px' },
    lg: { fontSize: '60px', padding: '20px' },
    xl: { fontSize: '80px', padding: '30px' }
  };

  const config = sizeConfig[size];

  return (
    <div className={`boy-character ${variant} ${animated ? 'animated' : ''}`}>
      <div 
        className="character-avatar"
        style={{
          width: config.fontSize,
          height: config.fontSize,
          padding: config.padding
        }}
      >
        <span className="character-emoji">{getEmoji()}</span>
        <div className="character-aura" />
        <div className="character-energy" />
      </div>
      
      {showName && (
        <div className="character-info">
          <span className="character-name">{BOY_UNIVERSE_CONFIG.mascot.name}</span>
          <span className="character-title">{BOY_UNIVERSE_CONFIG.mascot.title}</span>
        </div>
      )}
      
      <style>{`
        .boy-character {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        
        .boy-character .character-avatar {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, ${BOY_UNIVERSE_CONFIG.colors.primary}30, ${BOY_UNIVERSE_CONFIG.colors.secondary}30);
          border: 2px solid ${BOY_UNIVERSE_CONFIG.colors.secondary};
          border-radius: 50%;
          box-shadow: 0 0 20px ${BOY_UNIVERSE_CONFIG.colors.glow};
        }
        
        .boy-character.animated .character-avatar {
          animation: boy-idle-pulse 2s ease-in-out infinite;
        }
        
        @keyframes boy-idle-pulse {
          0%, 100% { 
            transform: scale(1);
            box-shadow: 0 0 20px ${BOY_UNIVERSE_CONFIG.colors.glow};
          }
          50% { 
            transform: scale(1.05);
            box-shadow: 0 0 40px ${BOY_UNIVERSE_CONFIG.colors.glow}, 0 0 60px ${BOY_UNIVERSE_CONFIG.colors.glow};
          }
        }
        
        .character-emoji {
          font-size: inherit;
          filter: drop-shadow(0 0 10px ${BOY_UNIVERSE_CONFIG.colors.secondary});
        }
        
        .character-aura {
          position: absolute;
          inset: -5px;
          border-radius: 50%;
          border: 2px solid ${BOY_UNIVERSE_CONFIG.colors.secondary};
          opacity: 0;
          animation: aura-expand 2s ease-out infinite;
        }
        
        .boy-character.animated .character-aura {
          opacity: 1;
        }
        
        @keyframes aura-expand {
          0% { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        
        .character-energy {
          position: absolute;
          inset: -10px;
          border-radius: 50%;
          background: radial-gradient(circle, ${BOY_UNIVERSE_CONFIG.colors.secondary}20, transparent);
          animation: energy-pulse 1.5s ease-in-out infinite;
        }
        
        @keyframes energy-pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0.8; }
        }
        
        .character-info {
          text-align: center;
        }
        
        .character-name {
          display: block;
          font-weight: bold;
          color: ${BOY_UNIVERSE_CONFIG.colors.secondary};
          font-size: 14px;
          text-shadow: 0 0 10px ${BOY_UNIVERSE_CONFIG.colors.glow};
        }
        
        .character-title {
          display: block;
          font-size: 10px;
          color: ${BOY_UNIVERSE_CONFIG.colors.textSecondary};
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .boy-character.welcome .character-avatar {
          animation: welcome-bounce 0.6s ease-out;
        }
        
        @keyframes welcome-bounce {
          0% { transform: scale(0); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        
        .boy-character.victory .character-avatar {
          border-color: ${BOY_UNIVERSE_CONFIG.colors.accent};
          box-shadow: 0 0 30px rgba(255, 215, 0, 0.6);
        }
        
        .boy-character.celebration .character-emoji {
          animation: celebration-spin 0.5s ease-out;
        }
        
        @keyframes celebration-spin {
          0% { transform: rotate(0deg) scale(0); }
          100% { transform: rotate(360deg) scale(1); }
        }
        
        .boy-character.reward .character-avatar {
          animation: reward-glow 1s ease-in-out infinite;
        }
        
        @keyframes reward-glow {
          0%, 100% { box-shadow: 0 0 20px ${BOY_UNIVERSE_CONFIG.colors.glow}; }
          50% { box-shadow: 0 0 50px ${BOY_UNIVERSE_CONFIG.colors.glow}, 0 0 80px ${BOY_UNIVERSE_CONFIG.colors.accent}; }
        }
      `}</style>
    </div>
  );
};

// ============================================
// BOY UNIVERSE ENERGY PARTICLES
// ============================================


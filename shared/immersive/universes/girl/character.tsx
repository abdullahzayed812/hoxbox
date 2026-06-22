interface GirlCharacterProps {
  variant?: 'idle' | 'welcome' | 'love' | 'sparkle' | 'reward';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showName?: boolean;
  animated?: boolean;
}

export const GirlCharacter: React.FC<GirlCharacterProps> = ({
  variant = 'idle',
  size = 'md',
  showName = false,
  animated = true
}) => {
  const getEmoji = () => {
    switch (variant) {
      case 'welcome': return '👋🌸';
      case 'love': return '💕🌸';
      case 'sparkle': return '✨💖';
      case 'reward': return '🎁💖';
      default: return '🌸👑';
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
    <div className={`girl-character ${variant} ${animated ? 'animated' : ''}`}>
      <div 
        className="character-avatar"
        style={{
          width: config.fontSize,
          height: config.fontSize,
          padding: config.padding
        }}
      >
        <span className="character-emoji">{getEmoji()}</span>
        <div className="character-hearts" />
        <div className="character-sparkles" />
      </div>
      
      {showName && (
        <div className="character-info">
          <span className="character-name">{GIRL_UNIVERSE_CONFIG.mascot.name}</span>
          <span className="character-title">{GIRL_UNIVERSE_CONFIG.mascot.title}</span>
        </div>
      )}
      
      <style>{`
        .girl-character {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        
        .girl-character .character-avatar {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, ${GIRL_UNIVERSE_CONFIG.colors.primary}30, ${GIRL_UNIVERSE_CONFIG.colors.secondary}30);
          border: 3px solid ${GIRL_UNIVERSE_CONFIG.colors.secondary};
          border-radius: 50%;
          box-shadow: 0 0 25px ${GIRL_UNIVERSE_CONFIG.colors.glow};
        }
        
        .girl-character.animated .character-avatar {
          animation: girl-float 3s ease-in-out infinite;
        }
        
        @keyframes girl-float {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-8px) rotate(2deg); }
        }
        
        .character-emoji {
          font-size: inherit;
          filter: drop-shadow(0 0 10px ${GIRL_UNIVERSE_CONFIG.colors.secondary});
          animation: emoji-bounce 2s ease-in-out infinite;
        }
        
        @keyframes emoji-bounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        .character-hearts {
          position: absolute;
          inset: -5px;
          border-radius: 50%;
          border: 2px dashed ${GIRL_UNIVERSE_CONFIG.colors.accent};
          animation: hearts-rotate 8s linear infinite;
        }
        
        .girl-character.animated .character-hearts {
          opacity: 0.6;
        }
        
        @keyframes hearts-rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .character-sparkles {
          position: absolute;
          inset: -15px;
          border-radius: 50%;
          background: radial-gradient(circle, ${GIRL_UNIVERSE_CONFIG.colors.secondary}20, transparent);
          animation: sparkle-pulse 2s ease-in-out infinite;
        }
        
        @keyframes sparkle-pulse {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.15); opacity: 0.7; }
        }
        
        .character-info {
          text-align: center;
        }
        
        .character-name {
          display: block;
          font-weight: bold;
          color: ${GIRL_UNIVERSE_CONFIG.colors.primary};
          font-size: 14px;
          text-shadow: 0 0 10px ${GIRL_UNIVERSE_CONFIG.colors.glow};
        }
        
        .character-title {
          display: block;
          font-size: 10px;
          color: ${GIRL_UNIVERSE_CONFIG.colors.textSecondary};
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .girl-character.welcome .character-avatar {
          animation: welcome-dance 0.8s ease-out;
        }
        
        @keyframes welcome-dance {
          0% { transform: scale(0) rotate(-180deg); }
          60% { transform: scale(1.2) rotate(10deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        
        .girl-character.love .character-emoji {
          animation: love-pulse 0.5s ease-in-out infinite;
        }
        
        @keyframes love-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.3); }
        }
        
        .girl-character.sparkle .character-avatar {
          animation: sparkle-shine 0.8s ease-out;
        }
        
        @keyframes sparkle-shine {
          0%, 100% { box-shadow: 0 0 25px ${GIRL_UNIVERSE_CONFIG.colors.glow}; }
          50% { box-shadow: 0 0 50px ${GIRL_UNIVERSE_CONFIG.colors.glow}, 0 0 80px ${GIRL_UNIVERSE_CONFIG.colors.sparkles[0]}; }
        }
        
        .girl-character.reward .character-avatar {
          animation: reward-magic 1.5s ease-in-out infinite;
        }
        
        @keyframes reward-magic {
          0%, 100% { transform: scale(1) rotate(0deg); }
          25% { transform: scale(1.05) rotate(-3deg); }
          75% { transform: scale(1.05) rotate(3deg); }
        }
      `}</style>
    </div>
  );
};

// ============================================
// SAKURA PETALS PARTICLES
// ============================================


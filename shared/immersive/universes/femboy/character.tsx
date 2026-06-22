interface FemboyCharacterProps {
  variant?: 'idle' | 'welcome' | 'neko' | 'cool' | 'reward';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showName?: boolean;
  animated?: boolean;
}

export const FemboyCharacter: React.FC<FemboyCharacterProps> = ({
  variant = 'idle',
  size = 'md',
  showName = false,
  animated = true
}) => {
  const getEmoji = () => {
    switch (variant) {
      case 'welcome': return '👋🐱';
      case 'neko': return '😺💜';
      case 'cool': return '😎✨';
      case 'reward': return '🎁💜';
      default: return '😺👑';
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
    <div className={`femboy-character ${variant} ${animated ? 'animated' : ''}`}>
      <div 
        className="character-avatar"
        style={{
          width: config.fontSize,
          height: config.fontSize,
          padding: config.padding
        }}
      >
        <span className="character-emoji">{getEmoji()}</span>
        <div className="character-neon-ring" />
        <div className="character-cat-ears" />
      </div>
      
      {showName && (
        <div className="character-info">
          <span className="character-name">{FEMBOY_UNIVERSE_CONFIG.mascot.name}</span>
          <span className="character-title">{FEMBOY_UNIVERSE_CONFIG.mascot.title}</span>
        </div>
      )}
      
      <style>{`
        .femboy-character {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        
        .femboy-character .character-avatar {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, ${FEMBOY_UNIVERSE_CONFIG.colors.primary}30, ${FEMBOY_UNIVERSE_CONFIG.colors.secondary}30);
          border: 2px solid ${FEMBOY_UNIVERSE_CONFIG.colors.secondary};
          border-radius: 50%;
          box-shadow: 0 0 25px ${FEMBOY_UNIVERSE_CONFIG.colors.glow};
        }
        
        .femboy-character.animated .character-avatar {
          animation: femboy-glitch 3s ease-in-out infinite;
        }
        
        @keyframes femboy-glitch {
          0%, 100% { 
            transform: translate(0, 0);
            box-shadow: 0 0 25px ${FEMBOY_UNIVERSE_CONFIG.colors.glow};
          }
          2% { 
            transform: translate(-2px, 0);
            box-shadow: 0 0 35px ${FEMBOY_UNIVERSE_CONFIG.colors.glow}, 2px 0 0 #00D4FF;
          }
          4% { 
            transform: translate(2px, 0);
          }
          6% { 
            transform: translate(0, 0);
          }
          50% { 
            transform: scale(1.02);
            box-shadow: 0 0 40px ${FEMBOY_UNIVERSE_CONFIG.colors.glow};
          }
        }
        
        .character-emoji {
          font-size: inherit;
          filter: drop-shadow(0 0 10px ${FEMBOY_UNIVERSE_CONFIG.colors.secondary});
        }
        
        .character-neon-ring {
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          border: 2px solid ${FEMBOY_UNIVERSE_CONFIG.colors.accent};
          animation: neon-pulse 1.5s ease-in-out infinite;
        }
        
        .femboy-character.animated .character-neon-ring {
          opacity: 0.7;
        }
        
        @keyframes neon-pulse {
          0%, 100% { 
            transform: scale(1);
            opacity: 0.5;
            box-shadow: 0 0 10px ${FEMBOY_UNIVERSE_CONFIG.colors.glow};
          }
          50% { 
            transform: scale(1.1);
            opacity: 0.8;
            box-shadow: 0 0 20px ${FEMBOY_UNIVERSE_CONFIG.colors.glow};
          }
        }
        
        .character-cat-ears {
          position: absolute;
          top: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 60%;
          height: 15px;
          display: flex;
          justify-content: space-between;
        }
        
        .character-cat-ears::before,
        .character-cat-ears::after {
          content: '▲';
          font-size: 10px;
          color: ${FEMBOY_UNIVERSE_CONFIG.colors.secondary};
          text-shadow: 0 0 5px ${FEMBOY_UNIVERSE_CONFIG.colors.glow};
        }
        
        .femboy-character.animated .character-cat-ears::before,
        .femboy-character.animated .character-cat-ears::after {
          animation: ear-flick 2s ease-in-out infinite;
        }
        
        @keyframes ear-flick {
          0%, 90%, 100% { transform: rotate(0deg); }
          95% { transform: rotate(-10deg); }
        }
        
        .character-info {
          text-align: center;
        }
        
        .character-name {
          display: block;
          font-weight: bold;
          color: ${FEMBOY_UNIVERSE_CONFIG.colors.secondary};
          font-size: 14px;
          text-shadow: 0 0 10px ${FEMBOY_UNIVERSE_CONFIG.colors.glow};
        }
        
        .character-title {
          display: block;
          font-size: 10px;
          color: ${FEMBOY_UNIVERSE_CONFIG.colors.textSecondary};
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .femboy-character.welcome .character-avatar {
          animation: welcome-glitch 0.5s ease-out;
        }
        
        @keyframes welcome-glitch {
          0% { transform: scale(0) skewX(20deg); }
          50% { transform: scale(1.2) skewX(-10deg); }
          100% { transform: scale(1) skewX(0deg); }
        }
        
        .femboy-character.neko .character-emoji {
          animation: neko-tilt 1s ease-in-out infinite;
        }
        
        @keyframes neko-tilt {

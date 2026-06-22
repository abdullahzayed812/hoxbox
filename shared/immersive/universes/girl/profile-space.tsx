interface GirlProfileSpaceProps {
  username?: string;
  level?: number;
  children: React.ReactNode;
}

export const GirlProfileSpace: React.FC<GirlProfileSpaceProps> = ({
  username = 'Princess',
  level = 1,
  children
}) => {
  return (
    <div className="girl-profile-space">
      <div className="profile-header">
        <GirlCharacter variant="idle" size="lg" showName />
        <div className="profile-info">
          <span className="profile-username">{username}</span>
          <span className="profile-level">Level {level}</span>
        </div>
        <div className="profile-badge">👑</div>
      </div>
      
      <div className="profile-content">
        {children}
      </div>
      
      <div className="profile-decorations">
        <span className="deco-heart heart-1">💕</span>
        <span className="deco-heart heart-2">💖</span>
        <span className="deco-sparkle sparkle-1">✨</span>
        <span className="deco-sparkle sparkle-2">✨</span>
      </div>
      
      <SakuraPetals count={10} speed="slow" />
      
      <style>{`
        .girl-profile-space {
          position: relative;
          padding: 30px;
          background: linear-gradient(135deg, ${GIRL_UNIVERSE_CONFIG.colors.background} 0%, ${GIRL_UNIVERSE_CONFIG.colors.surface} 100%);
          border: 3px solid ${GIRL_UNIVERSE_CONFIG.colors.secondary};
          border-radius: 30px;
          overflow: hidden;
        }
        
        .profile-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }
        
        .profile-info {
          flex: 1;
        }
        
        .profile-username {
          display: block;
          font-size: 20px;
          font-weight: bold;
          color: ${GIRL_UNIVERSE_CONFIG.colors.text};
        }
        
        .profile-level {
          display: block;
          font-size: 12px;
          color: ${GIRL_UNIVERSE_CONFIG.colors.primary};
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .profile-badge {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${GIRL_UNIVERSE_CONFIG.colors.secondary};
          border-radius: 50%;
          font-size: 20px;
          box-shadow: 0 0 15px ${GIRL_UNIVERSE_CONFIG.colors.glow};
        }
        
        .profile-decorations {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        
        .deco-heart, .deco-sparkle {
          position: absolute;
          font-size: 20px;
          animation: deco-float 3s ease-in-out infinite;
        }
        
        .heart-1 { top: 20px; right: 20px; animation-delay: 0s; }
        .heart-2 { bottom: 20px; left: 20px; animation-delay: 1s; }
        .sparkle-1 { top: 50%; left: 10px; animation-delay: 0.5s; }
        .sparkle-2 { top: 50%; right: 10px; animation-delay: 1.5s; }
        
        @keyframes deco-float {
          0%, 100% { transform: translateY(0) rotate(-5deg); opacity: 0.7; }
          50% { transform: translateY(-10px) rotate(5deg); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

// ============================================
// GIRL UNIVERSE EMPTY STATE
// ============================================


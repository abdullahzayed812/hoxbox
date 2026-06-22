          border: 2px solid ${FEMBOY_UNIVERSE_CONFIG.colors.primary}40;
          overflow: hidden;
        }
        
        .store-header {
          text-align: center;
          margin-bottom: 30px;
          position: relative;
          z-index: 1;
        }
        
        .store-title {
          font-size: 28px;
          font-weight: bold;
          color: ${FEMBOY_UNIVERSE_CONFIG.colors.secondary};
          text-shadow: 0 0 20px ${FEMBOY_UNIVERSE_CONFIG.colors.glow};
          margin: 15px 0 5px;
        }
        
        .store-subtitle {
          font-size: 14px;
          color: ${FEMBOY_UNIVERSE_CONFIG.colors.textSecondary};
        }
        
        .store-content {
          position: relative;
          z-index: 1;
        }
        
        .store-background {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        
        .cyber-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(${FEMBOY_UNIVERSE_CONFIG.colors.primary}10 1px, transparent 1px),
            linear-gradient(90deg, ${FEMBOY_UNIVERSE_CONFIG.colors.primary}10 1px, transparent 1px);
          background-size: 40px 40px;
          opacity: 0.6;
        }
      `}</style>
    </div>
  );
};

// ============================================
// FEMBOY UNIVERSE PROFILE SPACE
// ============================================

interface FemboyProfileSpaceProps {
  username?: string;
  level?: number;
  children: React.ReactNode;
}

export const FemboyProfileSpace: React.FC<FemboyProfileSpaceProps> = ({
  username = 'Neko',
  level = 1,
  children
}) => {
  return (
    <div className="femboy-profile-space">
      <div className="profile-header">
        <FemboyCharacter variant="idle" size="lg" showName />
        <div className="profile-info">
          <span className="profile-username">{username}</span>
          <span className="profile-level">Level {level}</span>
        </div>
        <div className="profile-badge">😺</div>
      </div>
      
      <div className="profile-content">
        {children}
      </div>
      
      <div className="profile-neon-border" />
      
      <NeonParticles count={15} speed="slow" />
      
      <style>{`
        .femboy-profile-space {
          position: relative;
          padding: 30px;
          background: linear-gradient(135deg, ${FEMBOY_UNIVERSE_CONFIG.colors.background} 0%, ${FEMBOY_UNIVERSE_CONFIG.colors.surface} 100%);
          border: 2px solid ${FEMBOY_UNIVERSE_CONFIG.colors.primary};
          border-radius: 15px;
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
          color: ${FEMBOY_UNIVERSE_CONFIG.colors.text};
        }

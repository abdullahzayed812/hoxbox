interface BoyProfileSpaceProps {
  username?: string;
  level?: number;
  children: React.ReactNode;
}

export const BoyProfileSpace: React.FC<BoyProfileSpaceProps> = ({
  username = 'Hero',
  level = 1,
  children
}) => {
  return (
    <div className="boy-profile-space">
      <div className="profile-header">
        <BoyCharacter variant="idle" size="lg" showName />
        <div className="profile-info">
          <span className="profile-username">{username}</span>
          <span className="profile-level">Level {level}</span>
        </div>
        <div className="profile-badge">⚔️</div>
      </div>
      
      <div className="profile-content">
        {children}
      </div>
      
      <div className="profile-frame">
        <div className="frame-corner top-left" />
        <div className="frame-corner top-right" />
        <div className="frame-corner bottom-left" />
        <div className="frame-corner bottom-right" />
      </div>
      
      <style>{`
        .boy-profile-space {
          position: relative;
          padding: 30px;
          background: linear-gradient(135deg, ${BOY_UNIVERSE_CONFIG.colors.background} 0%, ${BOY_UNIVERSE_CONFIG.colors.surface} 100%);
          border: 2px solid ${BOY_UNIVERSE_CONFIG.colors.secondary};
          border-radius: 20px;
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
          color: white;
        }
        
        .profile-level {
          display: block;
          font-size: 12px;
          color: ${BOY_UNIVERSE_CONFIG.colors.secondary};
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .profile-badge {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${BOY_UNIVERSE_CONFIG.colors.accent};
          border-radius: 50%;
          font-size: 20px;
          box-shadow: 0 0 15px ${BOY_UNIVERSE_CONFIG.colors.accent};
        }
        
        .profile-frame {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        
        .frame-corner {
          position: absolute;
          width: 30px;
          height: 30px;
          border: 3px solid ${BOY_UNIVERSE_CONFIG.colors.secondary};
        }
        
        .frame-corner.top-left {
          top: 10px;
          left: 10px;
          border-right: none;
          border-bottom: none;
        }
        
        .frame-corner.top-right {
          top: 10px;
          right: 10px;
          border-left: none;
          border-bottom: none;
        }
        
        .frame-corner.bottom-left {
          bottom: 10px;
          left: 10px;
          border-right: none;
          border-top: none;
        }
        
        .frame-corner.bottom-right {
          bottom: 10px;
          right: 10px;
          border-left: none;
          border-top: none;
        }
      `}</style>
    </div>
  );
};

// ============================================
// BOY UNIVERSE EMPTY STATE
// ============================================


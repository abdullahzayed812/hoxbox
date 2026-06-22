interface BoyStoreExperienceProps {
  title?: string;
  children: React.ReactNode;
}

export const BoyStoreExperience: React.FC<BoyStoreExperienceProps> = ({
  title = 'Hero Collection Hall',
  children
}) => {
  return (
    <div className="boy-store-experience">
      <div className="store-header">
        <BoyCharacter variant="idle" size="md" showName />
        <h2 className="store-title">{title}</h2>
        <div className="store-subtitle">⚔️ Premium Equipment Await ⚔️</div>
      </div>
      
      <div className="store-content">
        {children}
      </div>
      
      <div className="store-background">
        <div className="grid-overlay" />
        <BoyParticles count={30} speed="slow" />
      </div>
      
      <style>{`
        .boy-store-experience {
          position: relative;
          padding: 40px 20px;
          background: linear-gradient(180deg, ${BOY_UNIVERSE_CONFIG.colors.background} 0%, ${BOY_UNIVERSE_CONFIG.colors.surface} 100%);
          border-radius: 20px;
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
          color: ${BOY_UNIVERSE_CONFIG.colors.secondary};
          text-shadow: 0 0 20px ${BOY_UNIVERSE_CONFIG.colors.glow};
          margin: 15px 0 5px;
        }
        
        .store-subtitle {
          font-size: 14px;
          color: ${BOY_UNIVERSE_CONFIG.colors.textSecondary};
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
        
        .grid-overlay {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(${BOY_UNIVERSE_CONFIG.colors.secondary}10 1px, transparent 1px),
            linear-gradient(90deg, ${BOY_UNIVERSE_CONFIG.colors.secondary}10 1px, transparent 1px);
          background-size: 50px 50px;
          opacity: 0.5;
        }
      `}</style>
    </div>
  );
};

// ============================================
// BOY UNIVERSE PROFILE SPACE
// ============================================


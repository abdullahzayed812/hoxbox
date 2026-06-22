interface GirlStoreExperienceProps {
  title?: string;
  children: React.ReactNode;
}

export const GirlStoreExperience: React.FC<GirlStoreExperienceProps> = ({
  title = 'Kawaii Boutique',
  children
}) => {
  return (
    <div className="girl-store-experience">
      <div className="store-header">
        <GirlCharacter variant="idle" size="md" showName />
        <h2 className="store-title">{title}</h2>
        <div className="store-subtitle">💖 Magical Items Await 💖</div>
      </div>
      
      <div className="store-content">
        {children}
      </div>
      
      <div className="store-background">
        <div className="heart-pattern" />
        <SakuraPetals count={20} speed="slow" />
        <FloatingHearts count={8} />
      </div>
      
      <style>{`
        .girl-store-experience {
          position: relative;
          padding: 40px 20px;
          background: linear-gradient(180deg, ${GIRL_UNIVERSE_CONFIG.colors.background} 0%, ${GIRL_UNIVERSE_CONFIG.colors.surface} 100%);
          border-radius: 30px;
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
          color: ${GIRL_UNIVERSE_CONFIG.colors.primary};
          text-shadow: 0 0 20px ${GIRL_UNIVERSE_CONFIG.colors.glow};
          margin: 15px 0 5px;
        }
        
        .store-subtitle {
          font-size: 14px;
          color: ${GIRL_UNIVERSE_CONFIG.colors.textSecondary};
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
        
        .heart-pattern {
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(${GIRL_UNIVERSE_CONFIG.colors.secondary}20 2px, transparent 2px);
          background-size: 30px 30px;
          opacity: 0.5;
        }
      `}</style>
    </div>
  );
};

// ============================================
// GIRL UNIVERSE PROFILE SPACE
// ============================================


        
        .profile-level {
          display: block;
          font-size: 12px;
          color: ${FEMBOY_UNIVERSE_CONFIG.colors.secondary};
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .profile-badge {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${FEMBOY_UNIVERSE_CONFIG.colors.secondary};
          border-radius: 50%;
          font-size: 20px;
          box-shadow: 0 0 15px ${FEMBOY_UNIVERSE_CONFIG.colors.glow};
        }
        
        .profile-neon-border {
          position: absolute;
          inset: 0;
          border: 2px solid transparent;
          border-radius: 15px;
          pointer-events: none;
          animation: border-glow 2s ease-in-out infinite;
        }
        
        @keyframes border-glow {
          0%, 100% { 
            border-color: ${FEMBOY_UNIVERSE_CONFIG.colors.primary}40;
            box-shadow: inset 0 0 20px ${FEMBOY_UNIVERSE_CONFIG.colors.primary}20;
          }
          50% { 
            border-color: ${FEMBOY_UNIVERSE_CONFIG.colors.secondary};
            box-shadow: inset 0 0 30px ${FEMBOY_UNIVERSE_CONFIG.colors.secondary}30;
          }
        }
      `}</style>
    </div>
  );
};

// ============================================
// FEMBOY UNIVERSE EMPTY STATE
// ============================================

interface FemboyEmptyStateProps {
  type: 'favorites' | 'watchlist' | 'achievements' | 'history';
  onAction?: () => void;
  actionLabel?: string;
}

export const FemboyEmptyState: React.FC<FemboyEmptyStateProps> = ({
  type,
  onAction,
  actionLabel = 'Start Adventure'
}) => {
  const content = {
    favorites: { title: 'No Favorites Yet', message: 'Your neko adventure awaits! Add dramas to your favorites.' },
    watchlist: { title: 'Empty Queue', message: 'Complete missions to unlock more episodes.' },
    achievements: { title: 'No Achievements', message: 'Defeat challenges to earn cool rewards.' },
    history: { title: 'Fresh Start', message: 'Your anime adventure is about to begin!' }
  };

  const { title, message } = content[type];

  return (
    <div className="femboy-empty-state">
      <FemboyCharacter variant="idle" size="lg" />
      
      <div className="empty-content">
        <h3 className="empty-title">{title}</h3>
        <p className="empty-message">{message}</p>
        
        {onAction && (
          <FemboyButton variant="cyber" onClick={onAction}>
            {actionLabel} 😺
          </FemboyButton>
        )}
      </div>
      
      <NeonParticles count={15} speed="medium" />
      <CatEmojiRain count={5} />
      
      <style>{`
        .femboy-empty-state {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 30px;
          text-align: center;
          overflow: hidden;
        }
        
        .empty-content {
          margin-top: 20px;
        }
        
        .empty-title {
          font-size: 24px;
          font-weight: bold;
          color: ${FEMBOY_UNIVERSE_CONFIG.colors.secondary};
          margin-bottom: 10px;
        }
        
        .empty-message {
          font-size: 14px;
          color: ${FEMBOY_UNIVERSE_CONFIG.colors.textSecondary};
          max-width: 300px;
          margin-bottom: 20px;
        }
      `}</style>
    </div>
  );
};

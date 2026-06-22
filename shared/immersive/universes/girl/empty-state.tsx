interface GirlEmptyStateProps {
  type: 'favorites' | 'watchlist' | 'achievements' | 'history';
  onAction?: () => void;
  actionLabel?: string;
}

export const GirlEmptyState: React.FC<GirlEmptyStateProps> = ({
  type,
  onAction,
  actionLabel = 'Start Adventure'
}) => {
  const content = {
    favorites: { title: 'No Favorites Yet', message: 'Your magical journey awaits! Add dramas to your favorites.' },
    watchlist: { title: 'Empty Wishlist', message: 'Complete quests to unlock more episodes.' },
    achievements: { title: 'No Achievements', message: 'Complete challenges to earn magical rewards.' },
    history: { title: 'Clean Canvas', message: 'Your anime adventure story is waiting to begin!' }
  };

  const { title, message } = content[type];

  return (
    <div className="girl-empty-state">
      <GirlCharacter variant="idle" size="lg" />
      
      <div className="empty-content">
        <h3 className="empty-title">{title}</h3>
        <p className="empty-message">{message}</p>
        
        {onAction && (
          <GirlButton variant="magical" onClick={onAction}>
            {actionLabel} 🌸
          </GirlButton>
        )}
      </div>
      
      <SakuraPetals count={15} speed="slow" />
      <FloatingHearts count={8} />
      
      <style>{`
        .girl-empty-state {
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
          color: ${GIRL_UNIVERSE_CONFIG.colors.primary};
          margin-bottom: 10px;
        }
        
        .empty-message {
          font-size: 14px;
          color: ${GIRL_UNIVERSE_CONFIG.colors.textSecondary};
          max-width: 300px;
          margin-bottom: 20px;
        }
      `}</style>
    </div>
  );
};

// ============================================
// EXPORTS
// ============================================


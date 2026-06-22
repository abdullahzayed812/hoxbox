interface BoyEmptyStateProps {
  type: 'favorites' | 'watchlist' | 'achievements' | 'history';
  onAction?: () => void;
  actionLabel?: string;
}

export const BoyEmptyState: React.FC<BoyEmptyStateProps> = ({
  type,
  onAction,
  actionLabel = 'Start Adventure'
}) => {
  const content = {
    favorites: { title: 'No Favorites Yet', message: 'Your hero journey awaits! Add dramas to your favorites.' },
    watchlist: { title: 'Empty Watchlist', message: 'Complete missions to unlock more episodes.' },
    achievements: { title: 'No Achievements', message: 'Defeat challenges to earn legendary rewards.' },
    history: { title: 'Clean Slate', message: 'Your anime adventure history is empty.' }
  };

  const { title, message } = content[type];

  return (
    <div className="boy-empty-state">
      <BoyCharacter variant="idle" size="lg" />
      
      <div className="empty-content">
        <h3 className="empty-title">{title}</h3>
        <p className="empty-message">{message}</p>
        
        {onAction && (
          <BoyButton variant="hero" onClick={onAction}>
            {actionLabel} ⚡
          </BoyButton>
        )}
      </div>
      
      <BoyParticles count={15} speed="slow" />
      
      <style>{`
        .boy-empty-state {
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
          color: ${BOY_UNIVERSE_CONFIG.colors.secondary};
          margin-bottom: 10px;
        }
        
        .empty-message {
          font-size: 14px;
          color: ${BOY_UNIVERSE_CONFIG.colors.textSecondary};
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


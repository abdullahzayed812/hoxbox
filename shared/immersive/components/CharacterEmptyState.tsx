/**
 * HOXBOX - Character Empty State
 * 
 * World-specific illustrations for empty states
 * 
 * Each world has:
 * - Custom character illustration
 * - World-specific message
 * - Unique visual atmosphere
 * 
 * Non-intrusive, premium design
 */

import React from 'react';

export type WorldType = 'boy' | 'girl' | 'femboy';

interface CharacterEmptyStateProps {
  world?: WorldType;
  type: 'search' | 'favorites' | 'history' | 'watchlist' | 'notifications' | 'episodes' | 'purchases' | 'general';
  title?: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export const CharacterEmptyState: React.FC<CharacterEmptyStateProps> = ({
  world = 'femboy',
  type,
  title,
  message,
  action,
  className = ''
}) => {
  const worldConfigs = {
    boy: {
      primary: '#00D4FF',
      secondary: '#3B82F6',
      accent: '#FFD700',
      characterName: 'Blaze Knight',
      mood: 'determined'
    },
    girl: {
      primary: '#FF69B4',
      secondary: '#EC4899',
      accent: '#FFB7C5',
      characterName: 'Sakura Princess',
      mood: 'thinking'
    },
    femboy: {
      primary: '#8B5CF6',
      secondary: '#A855F7',
      accent: '#C084FC',
      characterName: 'Neko Prince',
      mood: 'curious'
    }
  };

  const typeConfigs = {
    search: {
      boy: { title: 'No Results Found', message: 'The digital grid has no matches for your search. Try different keywords.' },
      girl: { title: 'Nothing Found~', message: 'No magical results appeared! Try searching for something else.' },
      femboy: { title: 'Empty Search', message: 'No nya-results found! Try a different search term.' }
    },
    favorites: {
      boy: { title: 'No Favorites Yet', message: 'Your hero collection is empty. Start adding favorites!' },
      girl: { title: 'No Favorites~', message: 'Your kawaii collection awaits! Start adding favorites.' },
      femboy: { title: 'No Favorites', message: 'Your collection is empty nya~ Start exploring!' }
    },
    history: {
      boy: { title: 'Clean Slate', message: 'No history recorded. Begin your hero journey now!' },
      girl: { title: 'Fresh Start~', message: 'Your watch history is empty. Start watching magical content!' },
      femboy: { title: 'No History', message: 'Your journey begins here nya~ Start watching!' }
    },
    watchlist: {
      boy: { title: 'Empty Watchlist', message: 'Your mission queue is clear. Add episodes to your watchlist!' },
      girl: { title: 'No Watchlist~', message: 'Your magical watchlist awaits! Start adding episodes.' },
      femboy: { title: 'Empty Watchlist', message: 'Nothing in your watchlist nya~ Add some episodes!' }
    },
    notifications: {
      boy: { title: 'All Clear', message: 'No alerts or notifications. Your mission status is quiet.' },
      girl: { title: 'All Quiet~', message: 'No notifications! Your inbox is as peaceful as sakura.' },
      femboy: { title: 'No Notifications', message: 'Nothing here nya~ Check back later!' }
    },
    episodes: {
      boy: { title: 'No Episodes', message: 'The episode archives are empty. Check back for updates.' },
      girl: { title: 'No Episodes~', message: 'No magical episodes yet! New content coming soon.' },
      femboy: { title: 'No Episodes', message: 'Empty nya~ Episodes will appear soon!' }
    },
    purchases: {
      boy: { title: 'No Purchases', message: 'No hero gear acquired yet. Visit the collection hall!' },
      girl: { title: 'No Purchases~', message: 'Your kawaii treasures await! Browse the boutique.' },
      femboy: { title: 'No Purchases', message: 'No purchases nya~ Check out the gallery!' }
    },
    general: {
      boy: { title: 'Nothing Here', message: 'This area is under construction. Check back soon, hero.' },
      girl: { title: 'Nothing Here~', message: 'So empty! New content will appear soon.' },
      femboy: { title: 'Empty', message: 'Nothing here nya~' }
    }
  };

  const config = worldConfigs[world];
  const emptyConfig = typeConfigs[type]?.[world] || typeConfigs.general[world];

  const getCharacterExpression = () => {
    switch (config.mood) {
      case 'determined':
        return { emoji: '💪', pose: 'thinking' };
      case 'thinking':
        return { emoji: '🤔', pose: 'wondering' };
      case 'curious':
        return { emoji: '😺', pose: 'curious' };
      default:
        return { emoji: '✨', pose: 'neutral' };
    }
  };

  const expression = getCharacterExpression();

  return (
    <div 
      className={`character-empty-state ${world} ${className}`}
      style={{
        '--primary': config.primary,
        '--secondary': config.secondary,
        '--accent': config.accent
      } as React.CSSProperties}
    >
      {/* Background Effects */}
      <div className="empty-background">
        <div className="bg-gradient" />
        <div className="bg-particles">
          {[...Array(8)].map((_, i) => (
            <span 
              key={i} 
              className="particle"
              style={{
                left: `${10 + i * 12}%`,
                animationDelay: `${i * 0.5}s`,
                fontSize: `${10 + i * 2}px`
              }}
            >
              {world === 'boy' ? '⚡' : world === 'girl' ? '💕' : '✨'}
            </span>
          ))}
        </div>
      </div>

      {/* Character Illustration */}
      <div className="character-illustration">
        <div className="character-circle">
          <span className="character-emoji">{expression.emoji}</span>
        </div>
        <div className="character-glow" />
      </div>

      {/* Content */}
      <div className="empty-content">
        <h3 className="empty-title" style={{ color: config.primary }}>
          {title || emptyConfig.title}
        </h3>
        <p className="empty-message">
          {message || emptyConfig.message}
        </p>
        <div className="character-name" style={{ color: config.primary }}>
          — {config.characterName}
        </div>
      </div>

      {/* Action Button */}
      {action && (
        <button 
          className="empty-action-btn"
          onClick={action.onClick}
          style={{
            background: `linear-gradient(135deg, ${config.primary}, ${config.secondary})`,
            boxShadow: `0 0 20px ${config.primary}40`
          }}
        >
          {action.label}
        </button>
      )}

      <style>{`
        .character-empty-state {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 30px;
          text-align: center;
          min-height: 400px;
          overflow: hidden;
        }
        
        /* Background */
        .empty-background {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        
        .bg-gradient {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 30%, var(--primary), transparent 50%);
          opacity: 0.1;
        }
        
        .bg-particles {
          position: absolute;
          inset: 0;
        }
        
        .bg-particles .particle {
          position: absolute;
          opacity: 0.3;
          animation: float-particle 4s ease-in-out infinite;
        }
        
        @keyframes float-particle {
          0%, 100% { transform: translateY(0); opacity: 0.3; }
          50% { transform: translateY(-20px); opacity: 0.6; }
        }
        
        /* Character Illustration */
        .character-illustration {
          position: relative;
          margin-bottom: 30px;
        }
        
        .character-circle {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          animation: character-idle 3s ease-in-out infinite;
          box-shadow: 0 10px 40px var(--primary);
        }
        
        @keyframes character-idle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        
        .character-emoji {
          font-size: 60px;
        }
        
        .character-glow {
          position: absolute;
          inset: -20px;
          border-radius: 50%;
          background: radial-gradient(circle, var(--primary), transparent 70%);
          opacity: 0.3;
          animation: glow-pulse 2s ease-in-out infinite;
        }
        
        @keyframes glow-pulse {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.5; }
        }
        
        /* Content */
        .empty-content {
          max-width: 400px;
        }
        
        .empty-title {
          font-size: 24px;
          font-weight: 700;
          margin: 0 0 12px;
        }
        
        .empty-message {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.6);
          margin: 0 0 20px;
          line-height: 1.6;
        }
        
        .character-name {
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
          opacity: 0.7;
        }
        
        /* Action Button */
        .empty-action-btn {
          margin-top: 30px;
          padding: 14px 32px;
          border: none;
          border-radius: 12px;
          color: white;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .empty-action-btn:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 15px 30px var(--primary);
        }
        
        .empty-action-btn:active {
          transform: translateY(0) scale(0.98);
        }
        
        /* Boy World Specific */
        .character-empty-state.boy .character-circle {
          border: 3px solid var(--accent);
        }
        
        /* Girl World Specific */
        .character-empty-state.girl .character-circle {
          border: 3px solid var(--accent);
        }
        
        /* Femboy World Specific */
        .character-empty-state.femboy .character-circle {
          border: 3px solid var(--accent);
        }
      `}</style>
    </div>
  );
};

export default CharacterEmptyState;
/**
 * HOXBOX - WORLD SCREEN INTEGRATION
 * Complete integration of all screens with world system
 */

import React from 'react';
import { useWorldStore, WORLDS, WorldType } from './CinematicExperience';
import { 
  NavigationProvider, 
  useNavigation, 
  ScreenWrapper,
  TabBar,
  Screen,
} from './NavigationManager';
import { WorldEffect } from './WorldEffect';
import { WeatherSystem } from './WeatherSystem';

// ============================================
// WORLD WRAPPER
// ============================================

interface WorldWrapperProps {
  children: React.ReactNode;
}

export const WorldWrapper: React.FC<WorldWrapperProps> = ({ children }) => {
  const { currentWorld, world, isTransitioning } = useWorldStore();
  
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: world.theme.background,
        color: world.colors.text,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Weather & Particles */}
      <WeatherSystem />
      
      {/* World Cinematic Effects */}
      <WorldEffect>
        {children}
      </WorldEffect>
      
      {/* Transition Overlay */}
      {isTransitioning && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: world.theme.background,
            zIndex: 99999,
            animation: 'fadeIn 0.3s ease-out',
          }}
        />
      )}
    </div>
  );
};

// ============================================
// WORLD SELECTOR COMPONENT
// ============================================

interface WorldSelectorProps {
  onSelect: (world: WorldType) => void;
}

export const WorldSelector: React.FC<WorldSelectorProps> = ({ onSelect }) => {
  const { currentWorld, setWorld } = useWorldStore();
  
  return (
    <div
      style={{
        display: 'flex',
        gap: '16px',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      {Object.values(WORLDS).map((world) => (
        <button
          key={world.id}
          onClick={() => {
            setWorld(world.id);
            onSelect(world.id);
          }}
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '16px',
            background: `linear-gradient(135deg, ${world.theme.primary}, ${world.theme.secondary})`,
            border: currentWorld === world.id 
              ? `3px solid ${world.theme.accent}` 
              : '3px solid transparent',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
            transform: currentWorld === world.id ? 'scale(1.1)' : 'scale(1)',
            boxShadow: currentWorld === world.id 
              ? `0 0 20px ${world.theme.primary}` 
              : 'none',
          }}
        >
          <span style={{ fontSize: '32px' }}>
            {world.id === 'classic' && '📺'}
            {world.id === 'boy' && '⚡'}
            {world.id === 'girl' && '💕'}
            {world.id === 'femboy' && '🎭'}
          </span>
          <span style={{ fontSize: '10px', color: '#fff', marginTop: '4px' }}>
            {world.name.split(' ')[0]}
          </span>
        </button>
      ))}
    </div>
  );
};

// ============================================
// WORLD THEMED CARD
// ============================================

interface WorldCardProps {
  children: React.ReactNode;
  onClick?: () => void;
  highlighted?: boolean;
}

export const WorldCard: React.FC<WorldCardProps> = ({ children, onClick, highlighted }) => {
  const { currentWorld, world } = useWorldStore();
  
  return (
    <div
      onClick={onClick}
      style={{
        background: world.colors.card,
        borderRadius: '16px',
        padding: '16px',
        border: highlighted 
          ? `1px solid ${world.theme.primary}` 
          : '1px solid transparent',
        boxShadow: highlighted 
          ? `0 0 20px ${world.theme.glass}` 
          : 'none',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        backdropFilter: 'blur(10px)',
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// WORLD THEMED BUTTON
// ============================================

interface WorldButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

export const WorldButton: React.FC<WorldButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
}) => {
  const { currentWorld, world } = useWorldStore();
  
  const sizes = {
    small: { padding: '8px 16px', fontSize: '12px' },
    medium: { padding: '12px 24px', fontSize: '14px' },
    large: { padding: '16px 32px', fontSize: '16px' },
  };
  
  const variants = {
    primary: {
      background: `linear-gradient(135deg, ${world.theme.primary}, ${world.theme.secondary})`,
      color: '#fff',
      border: 'none',
    },
    secondary: {
      background: world.colors.card,
      color: world.colors.text,
      border: `1px solid ${world.theme.primary}`,
    },
    outline: {
      background: 'transparent',
      color: world.theme.primary,
      border: `1px solid ${world.theme.primary}`,
    },
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...sizes[size],
        ...variants[variant],
        borderRadius: '12px',
        fontWeight: 'bold',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'all 0.2s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
      }}
    >
      {children}
    </button>
  );
};

// ============================================
// WORLD HEADER
// ============================================

interface WorldHeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  rightContent?: React.ReactNode;
}

export const WorldHeader: React.FC<WorldHeaderProps> = ({
  title,
  showBack = false,
  onBack,
  rightContent,
}) => {
  const { currentWorld, world } = useWorldStore();
  
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px',
        background: world.theme.background,
        borderBottom: `1px solid ${world.theme.glass}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {showBack && (
          <button
            onClick={onBack}
            style={{
              background: 'none',
              border: 'none',
              color: world.colors.text,
              fontSize: '24px',
              cursor: 'pointer',
            }}
          >
            ←
          </button>
        )}
        <h1
          style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: world.colors.text,
            margin: 0,
          }}
        >
          {title}
        </h1>
      </div>
      
      {rightContent && <div>{rightContent}</div>}
    </div>
  );
};

// ============================================
// COIN DISPLAY
// ============================================

interface CoinDisplayProps {
  amount: number;
  showIcon?: boolean;
}

export const CoinDisplay: React.FC<CoinDisplayProps> = ({ 
  amount, 
  showIcon = true 
}) => {
  const { currentWorld, world } = useWorldStore();
  
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 12px',
        background: world.colors.card,
        borderRadius: '20px',
        border: `1px solid ${world.theme.primary}30`,
      }}
    >
      {showIcon && (
        <span style={{ fontSize: '16px' }}>🪙</span>
      )}
      <span
        style={{
          fontWeight: 'bold',
          color: '#FFD700',
          fontSize: '14px',
        }}
      >
        {amount.toLocaleString()}
      </span>
    </div>
  );
};

// ============================================
// SERIES CARD
// ============================================

interface SeriesCardProps {
  id: string;
  title: string;
  thumbnail?: string;
  rating: number;
  episodes: number;
  onClick?: () => void;
}

export const SeriesCard: React.FC<SeriesCardProps> = ({
  id,
  title,
  thumbnail,
  rating,
  episodes,
  onClick,
}) => {
  const { currentWorld, world } = useWorldStore();
  
  return (
    <div
      onClick={onClick}
      style={{
        width: '140px',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.2s ease',
      }}
    >
      <div
        style={{
          width: '140px',
          height: '200px',
          borderRadius: '12px',
          background: `linear-gradient(135deg, ${world.theme.primary}40, ${world.theme.secondary}40)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '8px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {thumbnail ? (
          <img 
            src={thumbnail} 
            alt={title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <span style={{ fontSize: '48px' }}>🎬</span>
        )}
        
        {/* Rating badge */}
        <div
          style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            background: 'rgba(0,0,0,0.7)',
            padding: '4px 8px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          <span style={{ color: '#FFD700' }}>⭐</span>
          <span style={{ color: '#fff', fontSize: '12px' }}>{rating}</span>
        </div>
      </div>
      
      <h3
        style={{
          fontSize: '13px',
          fontWeight: '600',
          color: world.colors.text,
          margin: 0,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {title}
      </h3>
      
      <p
        style={{
          fontSize: '11px',
          color: world.colors.textSecondary,
          margin: 0,
        }}
      >
        {episodes} episodes
      </p>
    </div>
  );
};

// ============================================
// EPISODE ROW
// ============================================

interface EpisodeRowProps {
  number: number;
  title: string;
  duration: string;
  isWatched?: boolean;
  progress?: number;
  onClick?: () => void;
}

export const EpisodeRow: React.FC<EpisodeRowProps> = ({
  number,
  title,
  duration,
  isWatched = false,
  progress = 0,
  onClick,
}) => {
  const { currentWorld, world } = useWorldStore();
  
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px',
        background: world.colors.card,
        borderRadius: '12px',
        cursor: onClick ? 'pointer' : 'default',
        marginBottom: '8px',
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          width: '100px',
          height: '56px',
          borderRadius: '8px',
          background: `linear-gradient(135deg, ${world.theme.primary}40, ${world.theme.secondary}40)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {isWatched ? (
          <span style={{ fontSize: '20px' }}>✓</span>
        ) : (
          <span style={{ fontSize: '24px' }}>▶</span>
        )}
        
        {/* Progress bar */}
        {progress > 0 && (
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              height: '3px',
              width: `${progress * 100}%`,
              background: world.theme.primary,
            }}
          />
        )}
      </div>
      
      {/* Info */}
      <div style={{ flex: 1 }}>
        <h4
          style={{
            fontSize: '14px',
            fontWeight: '600',
            color: isWatched ? world.colors.textSecondary : world.colors.text,
            margin: 0,
          }}
        >
          {title}
        </h4>
        <p
          style={{
            fontSize: '12px',
            color: world.colors.textSecondary,
            margin: 0,
          }}
        >
          {duration}
        </p>
      </div>
      
      {/* Play button */}
      <div
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: world.theme.primary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: '16px',
        }}
      >
        ▶
      </div>
    </div>
  );
};

// ============================================
// EXPORTS
// ============================================

export {
  WorldWrapper,
  WorldSelector,
  WorldCard,
  WorldButton,
  WorldHeader,
  CoinDisplay,
  SeriesCard,
  EpisodeRow,
};
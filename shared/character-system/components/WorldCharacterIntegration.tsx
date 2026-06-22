/**
 * HOXBOX WORLD CHARACTER INTEGRATION
 * Character appears throughout the entire application
 */

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { UniverseType, CharacterEmotion } from '../types/character.types';
import { CharacterPresence, CharacterReaction } from '../components/CharacterPresence';
import { CinematicCharacter } from './CinematicCharacter';
import './world-integration.css';

// Context
interface CharacterContextType {
  universe: UniverseType;
  setUniverse: (universe: UniverseType) => void;
  triggerReaction: (emotion: CharacterEmotion, message?: string) => void;
  showCharacter: boolean;
  setShowCharacter: (show: boolean) => void;
}

const CharacterContext = createContext<CharacterContextType | null>(null);

// Provider
export const CharacterProvider: React.FC<{ 
  children: ReactNode; 
  initialUniverse?: UniverseType;
}> = ({ children, initialUniverse = 'boy' }) => {
  const [universe, setUniverse] = useState<UniverseType>(initialUniverse);
  const [showCharacter, setShowCharacter] = useState(true);
  const [reaction, setReaction] = useState<{
    emotion: CharacterEmotion;
    message?: string;
  } | null>(null);

  const triggerReaction = useCallback((emotion: CharacterEmotion, message?: string) => {
    setReaction({ emotion, message });
  }, []);

  return (
    <CharacterContext.Provider value={{
      universe,
      setUniverse,
      triggerReaction,
      showCharacter,
      setShowCharacter,
    }}>
      {children}
      
      {/* Global Character Reaction */}
      {reaction && (
        <CharacterReaction
          universe={universe}
          emotion={reaction.emotion}
          message={reaction.message}
          onComplete={() => setReaction(null)}
        />
      )}
    </CharacterContext.Provider>
  );
};

// Hook
export const useCharacterContext = () => {
  const context = useContext(CharacterContext);
  if (!context) {
    throw new Error('useCharacterContext must be used within CharacterProvider');
  }
  return context;
};

// Floating Character Component (shows on all pages)
export const WorldFloatingCharacter: React.FC = () => {
  const { universe, showCharacter } = useCharacterContext();

  if (!showCharacter) return null;

  return (
    <div className="world-floating-character">
      <CinematicCharacter
        universe={universe}
        emotion="idle"
        size="md"
        position="floating"
        showParticles={true}
        showAura={true}
        interactive={true}
        action="idle"
      />
    </div>
  );
};

// Character Button
interface CharacterButtonProps {
  children: ReactNode;
  universe: UniverseType;
  emotion?: CharacterEmotion;
  onClick?: () => void;
  className?: string;
}

export const CharacterButton: React.FC<CharacterButtonProps> = ({
  children,
  universe,
  emotion = 'idle',
  onClick,
  className = '',
}) => {
  const buttonText = typeof children === 'string' ? children : 'Character button';
  return (
    <button 
      className={`character-button universe-${universe} ${className}`} 
      onClick={onClick}
      aria-label={buttonText}
    >
      <div className="button-character">
        <CharacterPresence
          universe={universe}
          emotion={emotion}
          size="sm"
          position="inline"
          showParticles={false}
          showAura={false}
          interactive={false}
        />
      </div>
      <span className="button-text">{children}</span>
    </button>
  );
};

// Character Card
interface CharacterCardProps {
  universe: UniverseType;
  title: string;
  description?: string;
  onClick?: () => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({
  universe,
  title,
  description,
  onClick,
}) => {
  return (
    <div className={`character-card universe-${universe}`} onClick={onClick}>
      <div className="card-character-wrapper">
        <CharacterPresence
          universe={universe}
          emotion="welcome"
          size="md"
          position="inline"
          showParticles={true}
          showAura={true}
        />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        {description && <p className="card-description">{description}</p>}
      </div>
    </div>
  );
};

// Character Empty State
interface CharacterEmptyStateProps {
  universe: UniverseType;
  title: string;
  message: string;
}

export const CharacterEmptyState: React.FC<CharacterEmptyStateProps> = ({
  universe,
  title,
  message,
}) => {
  return (
    <div className={`character-empty-state universe-${universe}`}>
      <CharacterPresence
        universe={universe}
        emotion="thinking"
        size="lg"
        position="inline"
        showParticles={true}
        showAura={true}
      />
      <h3 className="empty-title">{title}</h3>
      <p className="empty-message">{message}</p>
    </div>
  );
};

// Character Success State
interface CharacterSuccessStateProps {
  universe: UniverseType;
  title: string;
  message: string;
}

export const CharacterSuccessState: React.FC<CharacterSuccessStateProps> = ({
  universe,
  title,
  message,
}) => {
  return (
    <div className={`character-success-state universe-${universe}`}>
      <CharacterPresence
        universe={universe}
        emotion="victory"
        size="lg"
        position="inline"
        showParticles={true}
        showAura={true}
      />
      <h3 className="success-title">{title}</h3>
      <p className="success-message">{message}</p>
    </div>
  );
};

// Character Error State
interface CharacterErrorStateProps {
  universe: UniverseType;
  title: string;
  message: string;
  onRetry?: () => void;
}

export const CharacterErrorState: React.FC<CharacterErrorStateProps> = ({
  universe,
  title,
  message,
  onRetry,
}) => {
  return (
    <div className={`character-error-state universe-${universe}`} role="alert" aria-live="polite">
      <CharacterPresence
        universe={universe}
        emotion="sad"
        size="lg"
        position="inline"
        showParticles={true}
        showAura={true}
      />
      <h3 className="error-title">{title}</h3>
      <p className="error-message">{message}</p>
      {onRetry && (
        <button className="retry-button" onClick={onRetry} aria-label="Retry action">
          Try Again
        </button>
      )}
    </div>
  );
};

// Universe Selector with Character Preview
interface UniverseSelectorProps {
  currentUniverse: UniverseType;
  onSelect: (universe: UniverseType) => void;
}

export const UniverseSelector: React.FC<UniverseSelectorProps> = ({
  currentUniverse,
  onSelect,
}) => {
  const universes: UniverseType[] = ['boy', 'girl', 'femboy'];

  return (
    <div className="universe-selector">
      {universes.map((universe) => (
        <div
          key={universe}
          className={`universe-option ${currentUniverse === universe ? 'active' : ''}`}
          onClick={() => onSelect(universe)}
        >
          <CharacterPresence
            universe={universe}
            emotion={currentUniverse === universe ? 'excited' : 'idle'}
            size="md"
            position="inline"
            showParticles={currentUniverse === universe}
            showAura={currentUniverse === universe}
          />
          <span className="universe-label">
            {universe === 'boy' ? 'CYBER HERO' : universe === 'girl' ? 'KAWAII FANTASY' : 'NEKO CYBER'}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CharacterProvider;
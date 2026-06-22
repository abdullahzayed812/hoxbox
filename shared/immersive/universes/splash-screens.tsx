/**
 * HOXBOX UNIVERSE SPLASH SCREENS
 * Character-powered splash screens for each universe
 */

import React, { useEffect, useState } from 'react';
import { UniverseType } from '../character-system/types/character.types';
import { CharacterPresence } from '../character-system/components/CharacterPresence';
import { UNIVERSE_LORE } from '../character-system/character.database';
import './splash-screens.css';

interface SplashScreenProps {
  universe: UniverseType;
  onComplete?: () => void;
  duration?: number;
}

export const UniverseSplashScreen: React.FC<SplashScreenProps> = ({
  universe,
  onComplete,
  duration = 3000,
}) => {
  const [phase, setPhase] = useState<'logo' | 'character' | 'tagline'>('logo');
  const lore = UNIVERSE_LORE[universe];

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase('character'), 800),
      setTimeout(() => setPhase('tagline'), 1800),
      setTimeout(() => onComplete?.(), duration),
    ];

    return () => timers.forEach(clearTimeout);
  }, [duration, onComplete]);

  return (
    <div className={`splash-screen universe-${universe}`}>
      {/* Background Effects */}
      <div className="splash-bg-effects">
        <div className="splash-orb orb-1" />
        <div className="splash-orb orb-2" />
        <div className="splash-orb orb-3" />
      </div>

      {/* Logo Phase */}
      <div className={`splash-phase logo-phase ${phase === 'logo' ? 'active' : ''}`}>
        <h1 className="splash-logo">HOXBOX</h1>
        <div className="splash-logo-glow" />
      </div>

      {/* Character Phase */}
      <div className={`splash-phase character-phase ${phase === 'character' ? 'active' : ''}`}>
        <CharacterPresence
          universe={universe}
          emotion="excited"
          size="xl"
          position="inline"
          showParticles={true}
          showAura={true}
          interactive={false}
        />
      </div>

      {/* Tagline Phase */}
      <div className={`splash-phase tagline-phase ${phase === 'tagline' ? 'active' : ''}`}>
        <h2 className="splash-title">{lore.title}</h2>
        <p className="splash-tagline">{lore.tagline}</p>
        <p className="splash-description">{lore.description}</p>
        
        <div className="splash-loading">
          <div className="loading-bar" />
        </div>
      </div>
    </div>
  );
};

// Boy Splash Screen
export const BoySplashScreen: React.FC<Omit<SplashScreenProps, 'universe'>> = (props) => (
  <UniverseSplashScreen universe="boy" {...props} />
);

// Girl Splash Screen
export const GirlSplashScreen: React.FC<Omit<SplashScreenProps, 'universe'>> = (props) => (
  <UniverseSplashScreen universe="girl" {...props} />
);

// Femboy Splash Screen
export const FemboySplashScreen: React.FC<Omit<SplashScreenProps, 'universe'>> = (props) => (
  <UniverseSplashScreen universe="femboy" {...props} />
);

// Universe Transition Screen
interface UniverseTransitionProps {
  fromUniverse: UniverseType;
  toUniverse: UniverseType;
  onComplete?: () => void;
}

export const UniverseTransition: React.FC<UniverseTransitionProps> = ({
  fromUniverse,
  toUniverse,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'exit' | 'transition' | 'enter'>('exit');

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase('transition'), 500),
      setTimeout(() => setPhase('enter'), 1000),
      setTimeout(() => onComplete?.(), 2000),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className={`universe-transition ${phase}`}>
      <div className={`transition-character exit-character ${phase !== 'exit' ? 'hidden' : ''}`}>
        <CharacterPresence
          universe={fromUniverse}
          emotion="goodbye"
          size="lg"
          position="inline"
          showParticles={true}
          showAura={true}
        />
      </div>

      <div className={`transition-effect ${phase}`} />

      <div className={`transition-character enter-character ${phase !== 'enter' ? 'hidden' : ''}`}>
        <CharacterPresence
          universe={toUniverse}
          emotion="welcome"
          size="lg"
          position="inline"
          showParticles={true}
          showAura={true}
        />
      </div>
    </div>
  );
};

export default UniverseSplashScreen;
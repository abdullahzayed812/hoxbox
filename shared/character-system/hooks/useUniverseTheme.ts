/**
 * useUniverseTheme Hook
 * Theme management for each universe
 */

import { useMemo } from 'react';
import { UniverseType } from '../types/character.types';
import { UNIVERSE_LORE } from '../character.database';

interface UniverseTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  gradient: string;
  particleColor: string;
  auraColor: string;
  title: string;
  tagline: string;
  description: string;
}

const THEME_MAP: Record<UniverseType, UniverseTheme> = {
  boy: {
    primary: '#00D4FF',
    secondary: '#0088FF',
    accent: '#00FFFF',
    background: 'linear-gradient(135deg, #0a1628 0%, #1a237e 50%, #0d47a1 100%)',
    text: '#FFFFFF',
    gradient: 'linear-gradient(135deg, #00D4FF 0%, #0088FF 100%)',
    particleColor: '#00D4FF',
    auraColor: 'rgba(0, 212, 255, 0.6)',
    title: 'CYBER HERO UNIVERSE',
    tagline: 'Become the legend. Embrace the power.',
    description: 'Enter the electric realm where heroes rise and darkness falls.',
  },
  girl: {
    primary: '#FFB7C5',
    secondary: '#FF69B4',
    accent: '#FF85A2',
    background: 'linear-gradient(135deg, #ffe4ec 0%, #ffb6c1 50%, #ff91a4 100%)',
    text: '#4a2040',
    gradient: 'linear-gradient(135deg, #FFB7C5 0%, #FF69B4 100%)',
    particleColor: '#FFB7C5',
    auraColor: 'rgba(255, 183, 197, 0.6)',
    title: 'KAWAII FANTASY UNIVERSE',
    tagline: 'Dream. Believe. Achieve.',
    description: 'Step into a world of magic, dreams, and endless possibilities.',
  },
  femboy: {
    primary: '#B388FF',
    secondary: '#7C4DFF',
    accent: '#E040FB',
    background: 'linear-gradient(135deg, #1a0033 0%, #4a148c 50%, #311b92 100%)',
    text: '#FFFFFF',
    gradient: 'linear-gradient(135deg, #B388FF 0%, #7C4DFF 100%)',
    particleColor: '#B388FF',
    auraColor: 'rgba(179, 136, 255, 0.6)',
    title: 'NEKO CYBER UNIVERSE',
    tagline: 'Play. Explore. Purr-fect.',
    description: 'Discover the neon-lit streets of the cyber realm.',
  },
};

export const useUniverseTheme = (universe: UniverseType) => {
  const theme = useMemo(() => THEME_MAP[universe], [universe]);
  
  const lore = useMemo(() => UNIVERSE_LORE[universe], [universe]);

  const applyTheme = () => {
    document.documentElement.style.setProperty('--universe-primary', theme.primary);
    document.documentElement.style.setProperty('--universe-secondary', theme.secondary);
    document.documentElement.style.setProperty('--universe-accent', theme.accent);
    document.documentElement.style.setProperty('--universe-background', theme.background);
    document.documentElement.style.setProperty('--universe-text', theme.text);
    document.documentElement.style.setProperty('--universe-gradient', theme.gradient);
    document.documentElement.style.setProperty('--universe-particle', theme.particleColor);
    document.documentElement.style.setProperty('--universe-aura', theme.auraColor);
    document.body.style.background = theme.background;
  };

  return {
    theme,
    lore,
    applyTheme,
    colors: {
      primary: theme.primary,
      secondary: theme.secondary,
      accent: theme.accent,
      particle: theme.particleColor,
      aura: theme.auraColor,
    },
  };
};
/**
 * HOXBOX - Base Universe System
 * 
 * Abstract base for all universe implementations
 * Provides common interfaces and shared utilities
 */

import React from 'react';

// ============================================
// TYPES
// ============================================

export type WorldType = 'boy' | 'girl' | 'femboy';
export type RewardType = 'coins' | 'xp' | 'achievement' | 'level';
export type EmptyStateType = 'favorites' | 'watchlist' | 'achievements' | 'history';
export type ButtonVariant = 'primary' | 'secondary' | 'hero' | 'magical' | 'cyber';

export interface UniverseColors {
  primary: string;
  secondary: string;
  accent: string;
  glow: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
}

export interface CharacterConfig {
  name: string;
  title: string;
  emoji: string;
  signature: string;
}

export interface UniverseConfig {
  id: WorldType;
  name: string;
  nameAr: string;
  tagline: string;
  colors: UniverseColors;
  mascot: CharacterConfig;
  animation: {
    fast: number;
    normal: number;
    slow: number;
    epic: number;
  };
}

// ============================================
// BASE UNIVERSE CLASS
// ============================================

export abstract class BaseUniverse<P = {}, C = {}> {
  abstract get config(): UniverseConfig;
  abstract get colors(): UniverseColors;
  abstract get mascot(): CharacterConfig;

  // Common animation utilities
  protected animationDuration(fast = 150, normal = 300, slow = 500): { fast: number; normal: number; slow: number } {
    return { fast, normal, slow };
  }

  // Common color utilities
  protected colorWithOpacity(color: string, opacity: number): string {
    // Convert hex to rgba
    const hex = color.replace(#, ');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }

  // Common particle utilities
  protected generateParticles(count: number, colors: string[]): Array<{ id: number; color: string; size: number }> {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      color: colors[i % colors.length],
      size: 4 + Math.random() * 8
    }));
  }
}

// ============================================
// SHARED COMPONENTS
// ============================================

export const UniverseButton: React.FC<{
  variant: ButtonVariant;
  onClick?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}> = ({ variant, onClick, children, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`universe-btn universe-btn-${variant} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
  >
    {children}
  </button>
);

export const UniverseCard: React.FC<{
  children: React.ReactNode;
  glow?: boolean;
}> = ({ children, glow = false }) => (
  <div className={`universe-card ${glow ? 'universe-card-glow' : '\}`}>
    {children}
  </div>
);

export const UniverseLoader: React.FC<{ text?: string }> = ({ text = "جارٍ التحميل..." }) => (
  <div className="flex flex-col items-center justify-center p-8">
    <div className="animate-spin w-12 h-12 rounded-full border-4 border-t-transparent" style={{ borderColor: "var(--primary)" }} />
    <p className="mt-4 text-text-secondary">{text}</p>
  </div>
);

// ============================================
// EXPORTS
// ============================================

export { BaseUniverse };
export type { UniverseColors, CharacterConfig, UniverseConfig };


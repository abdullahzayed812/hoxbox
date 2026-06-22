/**
 * HOXBOX - Boy Universe Colors
 * Extracted from BoyUniverse.tsx (1000+ lines → split)
 */

export const BoyUniverseColors = {
  primary: '#3B82F6',
  secondary: '#00D4FF',
  accent: '#FFD700',
  glow: 'rgba(0, 212, 255, 0.6)',
  background: '#0f172a',
  surface: '#1e3a5f',
  text: '#ffffff',
  textSecondary: '#94a3b8'
};

export const BoyMascot = {
  name: 'Blaze Knight',
  title: 'Elite Cyber Hero',
  emoji: '⚡',
  signature: '⚔️',
  battleStance: '💪',
  victory: '🏆'
};

export const BoyParticles = {
  energy: ['#00D4FF', '#3B82F6', '#60A5FA'],
  electric: ['#FFD700', '#F59E0B'],
  aura: ['#1E40AF', '#3B82F6']
};

export const BoyConfig = {
  id: 'boy' as const,
  name: 'Boy Universe',
  nameAr: 'عالم البطل',
  tagline: 'Cyber Hero Awakening',
  colors: BoyUniverseColors,
  mascot: BoyMascot,
  animation: { fast: 150, normal: 300, slow: 500, epic: 800 }
};


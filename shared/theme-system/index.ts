/**
 * HOXBOX Unified Theme System
 * Centralized theme management for all platforms
 */

// Theme Types
export type HoxTheme = 'boy' | 'girl' | 'femboy';

export interface ThemeConfig {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  gradient: string;
  shadow: string;
  icon: string;
}

// Theme Presets
export const THEME_PRESETS: Record<HoxTheme, ThemeConfig> = {
  boy: {
    name: 'Boy Mode',
    primary: '#2563EB',
    secondary: '#1E40AF',
    accent: '#3B82F6',
    background: '#0F172A',
    surface: '#1E293B',
    textPrimary: '#FFFFFF',
    textSecondary: '#94A3B8',
    gradient: 'linear-gradient(135deg, #2563EB, #1E40AF)',
    shadow: '0 0 20px rgba(37, 99, 235, 0.2)',
    icon: '👔',
  },
  girl: {
    name: 'Girl Mode',
    primary: '#EC4899',
    secondary: '#DB2777',
    accent: '#F472B6',
    background: '#831843',
    surface: '#BE185D',
    textPrimary: '#FFFFFF',
    textSecondary: '#FBCFE8',
    gradient: 'linear-gradient(135deg, #EC4899, #DB2777)',
    shadow: '0 0 20px rgba(236, 72, 153, 0.2)',
    icon: '👗',
  },
  femboy: {
    name: 'Femboy Mode',
    primary: '#8B5CF6',
    secondary: '#7C3AED',
    accent: '#A78BFA',
    background: '#1E1B4B',
    surface: '#312E81',
    textPrimary: '#FFFFFF',
    textSecondary: '#C4B5FD',
    gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)',
    shadow: '0 0 20px rgba(139, 92, 246, 0.2)',
    icon: '🌸',
  },
};

// CSS Variables Export
export const THEME_CSS = `
[data-theme="boy"] {
  --theme-primary: #2563EB;
  --theme-secondary: #1E40AF;
  --theme-accent: #3B82F6;
  --theme-background: #0F172A;
  --theme-surface: #1E293B;
  --theme-text-primary: #FFFFFF;
  --theme-text-secondary: #94A3B8;
  --theme-gradient: linear-gradient(135deg, #2563EB, #1E40AF);
  --theme-shadow: 0 0 20px rgba(37, 99, 235, 0.2);
}

[data-theme="girl"] {
  --theme-primary: #EC4899;
  --theme-secondary: #DB2777;
  --theme-accent: #F472B6;
  --theme-background: #831843;
  --theme-surface: #BE185D;
  --theme-text-primary: #FFFFFF;
  --theme-text-secondary: #FBCFE8;
  --theme-gradient: linear-gradient(135deg, #EC4899, #DB2777);
  --theme-shadow: 0 0 20px rgba(236, 72, 153, 0.2);
}

[data-theme="femboy"] {
  --theme-primary: #8B5CF6;
  --theme-secondary: #7C3AED;
  --theme-accent: #A78BFA;
  --theme-background: #1E1B4B;
  --theme-surface: #312E81;
  --theme-text-primary: #FFFFFF;
  --theme-text-secondary: #C4B5FD;
  --theme-gradient: linear-gradient(135deg, #8B5CF6, #A78BFA);
  --theme-shadow: 0 0 20px rgba(139, 92, 246, 0.2);
}
`;

// Initialize theme on load
export function initTheme(theme: HoxTheme = 'femboy') {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
  }
}

// Get theme from storage
export function getStoredTheme(): HoxTheme {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('hoxbox_theme_mode');
    if (stored && (stored === 'boy' || stored === 'girl' || stored === 'femboy')) {
      return stored as HoxTheme;
    }
  }
  return 'femboy';
}

export default { THEME_PRESETS, THEME_CSS, initTheme, getStoredTheme };
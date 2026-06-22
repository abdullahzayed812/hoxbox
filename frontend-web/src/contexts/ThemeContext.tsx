/**
 * HOXBOX Frontend Web - Theme Context Provider
 * Unified theme system for Boy, Girl, and Femboy modes
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Theme Types
export type ThemeMode = 'boy' | 'girl' | 'femboy';

interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  success: string;
  warning: string;
  error: string;
  info: string;
}

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  colors: ThemeColors;
}

// Theme Configurations
const themes: Record<ThemeMode, ThemeColors> = {
  boy: {
    primary: '#2563EB',
    secondary: '#1E40AF',
    accent: '#3B82F6',
    background: '#0F172A',
    surface: '#1E293B',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#94A3B8',
    border: 'rgba(37, 99, 235, 0.2)',
    success: '#22C55E',
    warning: '#EAB308',
    error: '#EF4444',
    info: '#3B82F6',
  },
  girl: {
    primary: '#EC4899',
    secondary: '#DB2777',
    accent: '#F472B6',
    background: '#4A0519',
    surface: '#831843',
    textPrimary: '#FDF2F8',
    textSecondary: '#FBCFE8',
    textMuted: '#F9A8D4',
    border: 'rgba(236, 72, 153, 0.2)',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#F87171',
    info: '#F472B6',
  },
  femboy: {
    primary: '#8B5CF6',
    secondary: '#7C3AED',
    accent: '#A78BFA',
    background: '#1E1B4B',
    surface: '#312E81',
    textPrimary: '#F5F3FF',
    textSecondary: '#DDD6FE',
    textMuted: '#C4B5FD',
    border: 'rgba(139, 92, 246, 0.2)',
    success: '#4ADE80',
    warning: '#FBBF24',
    error: '#FB7185',
    info: '#A78BFA',
  },
};

// Create Context
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Provider Component
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('hoxbox_theme_mode');
      if (stored && (stored === 'boy' || stored === 'girl' || stored === 'femboy')) {
        return stored as ThemeMode;
      }
    }
    return 'femboy';
  });

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem('hoxbox_theme_mode', newTheme);
      document.documentElement.setAttribute('data-theme', newTheme);
    }
  };

  const toggleTheme = () => {
    const themeOrder: ThemeMode[] = ['boy', 'girl', 'femboy'];
    const currentIndex = themeOrder.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themeOrder.length;
    setTheme(themeOrder[nextIndex]);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const value: ThemeContextType = {
    theme,
    setTheme,
    toggleTheme,
    colors: themes[theme],
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// Hook
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

// Theme Selector Component
export function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  
  const themeList: { id: ThemeMode; name: string; icon: string }[] = [
    { id: 'boy', name: 'Boy', icon: '👔' },
    { id: 'girl', name: 'Girl', icon: '👗' },
    { id: 'femboy', name: 'Femboy', icon: '🌸' },
  ];

  return (
    <div className="flex items-center gap-2 p-2 rounded-lg" style={{ backgroundColor: 'var(--color-surface)' }}>
      {themeList.map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
            theme === t.id ? 'text-white font-medium' : 'hover:opacity-80'
          }`}
          style={{
            backgroundColor: theme === t.id ? 'var(--color-primary)' : 'transparent',
            opacity: theme === t.id ? 1 : 0.7,
          }}
        >
          <span>{t.icon}</span>
          <span className="text-sm">{t.name}</span>
        </button>
      ))}
    </div>
  );
}

// CSS Variables Injector
export function ThemeCSS() {
  return (
    <style>{`
      [data-theme="boy"] {
        --color-primary: #2563EB;
        --color-secondary: #1E40AF;
        --color-accent: #3B82F6;
        --color-background: #0F172A;
        --color-surface: #1E293B;
        --color-text-primary: #F8FAFC;
        --color-text-secondary: #CBD5E1;
        --color-text-muted: #94A3B8;
        --color-border: rgba(37, 99, 235, 0.2);
      }
      [data-theme="girl"] {
        --color-primary: #EC4899;
        --color-secondary: #DB2777;
        --color-accent: #F472B6;
        --color-background: #4A0519;
        --color-surface: #831843;
        --color-text-primary: #FDF2F8;
        --color-text-secondary: #FBCFE8;
        --color-text-muted: #F9A8D4;
        --color-border: rgba(236, 72, 153, 0.2);
      }
      [data-theme="femboy"] {
        --color-primary: #8B5CF6;
        --color-secondary: #7C3AED;
        --color-accent: #A78BFA;
        --color-background: #1E1B4B;
        --color-surface: #312E81;
        --color-text-primary: #F5F3FF;
        --color-text-secondary: #DDD6FE;
        --color-text-muted: #C4B5FD;
        --color-border: rgba(139, 92, 246, 0.2);
      }
    `}</style>
  );
}

// Theme-aware Card Component
export function ThemeCard({ children, className = '', hover = false, onClick }: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}) {
  const { colors } = useTheme();
  
  const baseClasses = [
    'rounded-xl border transition-all duration-200',
    className,
  ].filter(Boolean).join(' ');
  
  const style: React.CSSProperties = {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  };
  
  if (hover || onClick) {
    style.cursor = 'pointer';
  }

  const Component = onClick ? 'button' : 'div';
  
  return (
    <Component
      className={baseClasses}
      style={style}
      onClick={onClick}
    >
      {children}
    </Component>
  );
}

// Theme-aware Button Component
export function ThemeButton({ 
  children, 
  variant = 'primary', 
  className = '',
  onClick,
  disabled = false,
  type = 'button'
}: {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}) {
  const { colors } = useTheme();
  
  const variantStyles: Record<string, React.CSSProperties> = {
    primary: { backgroundColor: colors.primary, color: '#FFFFFF' },
    secondary: { backgroundColor: colors.secondary, color: '#FFFFFF' },
    outline: { backgroundColor: 'transparent', color: colors.primary, border: `2px solid ${colors.primary}` },
    ghost: { backgroundColor: 'transparent', color: colors.primary },
    danger: { backgroundColor: '#EF4444', color: '#FFFFFF' },
  };
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 ${className}`}
      style={{
        ...variantStyles[variant],
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    >
      {children}
    </button>
  );
}

export default { ThemeProvider, useTheme, ThemeSelector, ThemeCSS, ThemeCard, ThemeButton };

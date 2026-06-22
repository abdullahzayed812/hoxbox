/**
 * HOXBOX Motion Design System - Core Motion Utilities
 * Shared types and utilities for all motion components
 */

// ============================================
// THEME TYPES
// ============================================

export type ThemeMode = 'boy' | 'girl' | 'femboy';

export interface ThemeContextType {
    mode: ThemeMode;
    setMode?: (mode: ThemeMode) => void;
}

export interface MotionThemeContextType extends ThemeContextType {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
}

// ============================================
// MOTION TYPES
// ============================================

export interface MotionConfig {
    duration: {
        fast: number;
        normal: number;
        slow: number;
    };
    easing: {
        default: string;
        spring: string;
        smooth: string;
        bounce: string;
    };
    scale: {
        hover: number;
        press: number;
    };
}

export interface AnimationVariant {
    initial: Record<string, any>;
    animate: Record<string, any>;
    transition?: Record<string, any>;
}

// ============================================
// THEME MOTION CONFIGS
// ============================================

export const MOTION_CONFIGS: Record<ThemeMode, MotionConfig> = {
    boy: {
        duration: { fast: 150, normal: 300, slow: 500 },
        easing: {
            default: 'cubic-bezier(0.4, 0, 0.2, 1)',
            spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            smooth: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
            bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
        },
        scale: { hover: 1.02, press: 0.98 }
    },
    girl: {
        duration: { fast: 200, normal: 400, slow: 600 },
        easing: {
            default: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            spring: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)',
            smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
            bounce: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)'
        },
        scale: { hover: 1.05, press: 0.95 }
    },
    femboy: {
        duration: { fast: 250, normal: 450, slow: 700 },
        easing: {
            default: 'cubic-bezier(0.16, 1, 0.3, 1)',
            spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
            bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
        },
        scale: { hover: 1.03, press: 0.97 }
    }
};

// ============================================
// MOTION HOOKS
// ============================================

export function useMotionConfig(mode: ThemeMode = 'femboy'): MotionConfig {
    return MOTION_CONFIGS[mode];
}

export function useThemeColors(mode: ThemeMode) {
    const colorSets: Record<ThemeMode, { primary: string; secondary: string; accent: string }> = {
        boy: { primary: '#2563EB', secondary: '#1E40AF', accent: '#3B82F6' },
        girl: { primary: '#EC4899', secondary: '#DB2777', accent: '#F472B6' },
        femboy: { primary: '#8B5CF6', secondary: '#7C3AED', accent: '#A78BFA' }
    };
    return colorSets[mode];
}

// ============================================
// ANIMATION VARIANTS
// ============================================

export const fadeVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
};

export const slideUpVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
    exit: { y: -20, opacity: 0 }
};

export const scaleVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: { scale: 1, opacity: 1 },
    exit: { scale: 1.1, opacity: 0 }
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

// ============================================
// REDUCED MOTION
// ============================================

export function useReducedMotion(): boolean {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default {
    MOTION_CONFIGS,
    useMotionConfig,
    useThemeColors,
    fadeVariants,
    slideUpVariants,
    scaleVariants,
    staggerContainer,
    useReducedMotion
};
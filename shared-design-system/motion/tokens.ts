/**
 * HOXBOX Motion Design System - Token Definitions
 * 
 * Enterprise-grade motion tokens for:
 * - Boy Mode (Strong, Fast, Sharp, Cyber/Gaming)
 * - Girl Mode (Soft, Playful, Cute, Elastic)
 * - Femboy Mode (Premium, Elegant, Soft Dark, Luxury)
 * 
 * Usage:
 * import { motionTokens } from './tokens';
 * import { boyTokens, girlTokens, femboyTokens } from './tokens';
 */

import React from 'react';

// ============================================
// CORE MOTION TOKENS
// ============================================

export interface MotionDuration {
  instant: string;
  fast: string;
  normal: string;
  slow: string;
  xslow: string;
}

export interface MotionEasing {
  default: string;
  smooth: string;
  sharp: string;
  bounce: string;
  spring: string;
  premium: string;
  elastic: string;
}

export interface MotionTokens {
  duration: MotionDuration;
  easing: MotionEasing;
  scale: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  translate: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  rotate: {
    cw: string;
    ccw: string;
    pulse: string;
  };
}

// ============================================
// BOY MODE - Strong, Fast, Sharp, Cyber/Gaming
// ============================================

export const BOY_MOTION_TOKENS: MotionTokens = {
  duration: {
    instant: '50ms',
    fast: '100ms',
    normal: '200ms',
    slow: '350ms',
    xslow: '500ms'
  },
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    smooth: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
    sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
    bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    premium: 'cubic-bezier(0.16, 1, 0.3, 1)',
    elastic: 'cubic-bezier(0.5, 1.5, 0.75, 1.25)'
  },
  scale: {
    xs: '0.95',
    sm: '0.9',
    md: '0.85',
    lg: '0.8',
    xl: '0.75'
  },
  translate: {
    xs: '2px',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px'
  },
  rotate: {
    cw: '90deg',
    ccw: '-90deg',
    pulse: '15deg'
  }
};

// ============================================
// GIRL MODE - Soft, Playful, Cute, Elastic
// ============================================

export const GIRL_MOTION_TOKENS: MotionTokens = {
  duration: {
    instant: '100ms',
    fast: '200ms',
    normal: '400ms',
    slow: '600ms',
    xslow: '800ms'
  },
  easing: {
    default: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
    sharp: 'cubic-bezier(0.5, 0, 0.75, 0)',
    bounce: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)',
    spring: 'cubic-bezier(0.68, -0.75, 0.32, 1.5)',
    premium: 'cubic-bezier(0.34, 1.3, 0.64, 1)',
    elastic: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)'
  },
  scale: {
    xs: '0.98',
    sm: '0.95',
    md: '0.9',
    lg: '0.85',
    xl: '0.8'
  },
  translate: {
    xs: '3px',
    sm: '6px',
    md: '12px',
    lg: '18px',
    xl: '24px'
  },
  rotate: {
    cw: '180deg',
    ccw: '-180deg',
    pulse: '20deg'
  }
};

// ============================================
// FEMBOY MODE - Premium, Elegant, Soft Dark, Luxury
// ============================================

export const FEMBOY_MOTION_TOKENS: MotionTokens = {
  duration: {
    instant: '75ms',
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    xslow: '700ms'
  },
  easing: {
    default: 'cubic-bezier(0.16, 1, 0.3, 1)',
    smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
    sharp: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
    bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    spring: 'cubic-bezier(0.34, 1.2, 0.64, 1)',
    premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
    elastic: 'cubic-bezier(0.4, 1.4, 0.6, 1)'
  },
  scale: {
    xs: '0.97',
    sm: '0.93',
    md: '0.88',
    lg: '0.82',
    xl: '0.76'
  },
  translate: {
    xs: '2px',
    sm: '5px',
    md: '10px',
    lg: '15px',
    xl: '20px'
  },
  rotate: {
    cw: '120deg',
    ccw: '-120deg',
    pulse: '18deg'
  }
};

// ============================================
// UNIFORM MOTION TOKENS
// ============================================

export const motionTokens = {
  boy: BOY_MOTION_TOKENS,
  girl: GIRL_MOTION_TOKENS,
  femboy: FEMBOY_MOTION_TOKENS
};

// ============================================
// CSS VARIABLE GENERATORS
// ============================================

export const generateCSSVariables = (mode: 'boy' | 'girl' | 'femboy') => {
  const tokens = motionTokens[mode];
  
  return `
    /* ${mode.toUpperCase()} MODE MOTION TOKENS */
    --motion-duration-instant: ${tokens.duration.instant};
    --motion-duration-fast: ${tokens.duration.fast};
    --motion-duration-normal: ${tokens.duration.normal};
    --motion-duration-slow: ${tokens.duration.slow};
    --motion-duration-xslow: ${tokens.duration.xslow};
    
    --motion-easing-default: ${tokens.easing.default};
    --motion-easing-smooth: ${tokens.easing.smooth};
    --motion-easing-sharp: ${tokens.easing.sharp};
    --motion-easing-bounce: ${tokens.easing.bounce};
    --motion-easing-spring: ${tokens.easing.spring};
    --motion-easing-premium: ${tokens.easing.premium};
    --motion-easing-elastic: ${tokens.easing.elastic};
    
    --motion-scale-xs: ${tokens.scale.xs};
    --motion-scale-sm: ${tokens.scale.sm};
    --motion-scale-md: ${tokens.scale.md};
    --motion-scale-lg: ${tokens.scale.lg};
    --motion-scale-xl: ${tokens.scale.xl};
    
    --motion-translate-xs: ${tokens.translate.xs};
    --motion-translate-sm: ${tokens.translate.sm};
    --motion-translate-md: ${tokens.translate.md};
    --motion-translate-lg: ${tokens.translate.lg};
    --motion-translate-xl: ${tokens.translate.xl};
    
    --motion-rotate-cw: ${tokens.rotate.cw};
    --motion-rotate-ccw: ${tokens.rotate.ccw};
    --motion-rotate-pulse: ${tokens.rotate.pulse};
  `;
};

// ============================================
// TAILWIND UTILITY CLASSES
// ============================================

export const motionClasses = {
  boy: {
    duration: {
      instant: 'duration-[50ms]',
      fast: 'duration-100',
      normal: 'duration-200',
      slow: 'duration-350',
      xslow: 'duration-500'
    },
    easing: {
      default: 'ease-[cubic-bezier(0.4,0,0.2,1)]',
      sharp: 'ease-[cubic-bezier(0.4,0,0.6,1)]',
      bounce: 'ease-[cubic-bezier(0.34,1.56,0.64,1)]',
      spring: 'ease-[cubic-bezier(0.68,-0.55,0.265,1.55)]',
      premium: 'ease-[cubic-bezier(0.16,1,0.3,1)]'
    },
    scale: {
      xs: 'scale-[0.95]',
      sm: 'scale-[0.9]',
      md: 'scale-[0.85]',
      lg: 'scale-[0.8]'
    }
  },
  girl: {
    duration: {
      instant: 'duration-100',
      fast: 'duration-200',
      normal: 'duration-400',
      slow: 'duration-600',
      xslow: 'duration-800'
    },
    easing: {
      default: 'ease-[cubic-bezier(0.34,1.56,0.64,1)]',
      elastic: 'ease-[cubic-bezier(0.68,-0.6,0.32,1.6)]',
      bounce: 'ease-[cubic-bezier(0.68,-0.6,0.32,1.6)]',
      spring: 'ease-[cubic-bezier(0.68,-0.75,0.32,1.5)]'
    },
    scale: {
      xs: 'scale-[0.98]',
      sm: 'scale-[0.95]',
      md: 'scale-[0.9]',
      lg: 'scale-[0.85]'
    }
  },
  femboy: {
    duration: {
      instant: 'duration-75',
      fast: 'duration-150',
      normal: 'duration-300',
      slow: 'duration-500',
      xslow: 'duration-700'
    },
    easing: {
      default: 'ease-[cubic-bezier(0.16,1,0.3,1)]',
      premium: 'ease-[cubic-bezier(0.22,1,0.36,1)]',
      bounce: 'ease-[cubic-bezier(0.34,1.56,0.64,1)]',
      spring: 'ease-[cubic-bezier(0.34,1.2,0.64,1)]'
    },
    scale: {
      xs: 'scale-[0.97]',
      sm: 'scale-[0.93]',
      md: 'scale-[0.88]',
      lg: 'scale-[0.82]'
    }
  }
};

export default motionTokens;
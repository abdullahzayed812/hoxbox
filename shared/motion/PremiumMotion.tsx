/**
 * HOXBOX Premium Motion System - CSS Variables
 * Unified motion language for all platforms
 */

/* ============================================
   TRANSITION TOKENS
   ============================================ */

export const TRANSITION_TOKENS = {
    /* Duration */
    instant: '0ms',
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    xslow: '800ms',
    dramatic: '1200ms',

    /* Easing */
    easing: {
        linear: 'linear',
        ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
        easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
        easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
        easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        elastic: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
        spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    }
};

/* ============================================
   CSS VARIABLES
   ============================================ */

export const CSS_VARIABLES = `
:root {
    --transition-instant: 0ms;
    --transition-fast: 150ms;
    --transition-normal: 300ms;
    --transition-slow: 500ms;
    --transition-xslow: 800ms;
    --transition-dramatic: 1200ms;

    --ease-premium: cubic-bezier(0.22, 1, 0.36, 1);
    --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
    --ease-smooth: cubic-bezier(0.16, 1, 0.3, 1);

    --boy-primary: #00D4FF;
    --girl-primary: #FF69B4;
    --femboy-primary: #C084FC;
}

.transition-premium {
    transition-duration: var(--transition-normal);
    transition-timing-function: var(--ease-premium);
}

.hover-lift {
    transition: transform var(--transition-normal) var(--ease-smooth),
                box-shadow var(--transition-normal) var(--ease-smooth);
}

.hover-lift:hover {
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.btn-press {
    transition: transform var(--transition-instant) var(--ease-bounce),
                box-shadow var(--transition-fast) var(--ease-smooth);
}

.btn-press:active {
    transform: scale(0.95);
}

@keyframes float-up {
    0%, 100% { transform: translateY(0); opacity: 0.8; }
    50% { transform: translateY(-20px); opacity: 1; }
}

@keyframes pulse-glow {
    0%, 100% { opacity: 0.5; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.1); }
}

.animate-float-up { animation: float-up 2s ease-in-out infinite; }
.animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
`;

/* ============================================
   MOTION BUTTON COMPONENT
   ============================================ */

import React, { useState } from 'react';

interface MotionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    world?: 'boy' | 'girl' | 'femboy';
    variant?: 'primary' | 'secondary' | 'ghost';
}

export const MotionButton: React.FC<MotionButtonProps> = ({
    world = 'femboy',
    variant = 'primary',
    className = '',
    children,
    ...props
}) => {
    const [isPressed, setIsPressed] = useState(false);

    const worldStyles = {
        boy: { primary: '#00D4FF', glow: 'rgba(0, 212, 255, 0.5)' },
        girl: { primary: '#FF69B4', glow: 'rgba(255, 105, 180, 0.5)' },
        femboy: { primary: '#C084FC', glow: 'rgba(192, 132, 252, 0.5)' }
    }[world];

    return (
        <button
            className={`relative overflow-hidden rounded-xl font-semibold transition-all duration-150 ${className}`}
            style={{
                background: variant === 'primary' ? worldStyles.primary : 'transparent',
                color: variant === 'primary' ? 'white' : worldStyles.primary,
                border: variant === 'secondary' ? `2px solid ${worldStyles.primary}` : 'none',
                transform: isPressed ? 'scale(0.95)' : 'scale(1)',
                boxShadow: variant === 'primary' ? `0 4px 20px ${worldStyles.glow}` : 'none',
                transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseLeave={() => setIsPressed(false)}
            {...props}
        >
            {children}
        </button>
    );
};

export default {
    TRANSITION_TOKENS,
    CSS_VARIABLES,
    MotionButton
};
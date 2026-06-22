/**
 * HOXBOX World Immersion System V2 - Motion Design System
 * Premium animation tokens and components
 */

import React, { useState, useEffect, useRef } from 'react';

// ============================================
// MOTION TOKENS
// ============================================

export const MOTION_TOKENS = {
    duration: {
        instant: 0,
        fast: 150,
        normal: 300,
        slow: 500,
        xslow: 800,
        dramatic: 1200
    },
    easing: {
        // Standard
        ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
        easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
        easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
        easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
        
        // Premium
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        elastic: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
        
        // World-specific
        world: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        liquid: 'cubic-bezier(0.4, 0, 0.2, 1)',
        spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    },
    effects: {
        glow: '0 0 20px rgba(192, 132, 252, 0.5)',
        shadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
        blur: 'blur(10px)',
        scale: 1.05,
        lift: -10
    }
};

// ============================================
// ANIMATED BUTTON SYSTEM
// ============================================

interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'premium';
    world?: 'boy' | 'girl' | 'femboy';
    size?: 'sm' | 'md' | 'lg';
    animated?: boolean;
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
    variant = 'primary',
    world = 'femboy',
    size = 'md',
    animated = true,
    className = '',
    children,
    ...props
}) => {
    const [isPressed, setIsPressed] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

    const worldColors = {
        boy: { primary: '#00D4FF', glow: 'rgba(0, 212, 255, 0.5)' },
        girl: { primary: '#FF69B4', glow: 'rgba(255, 105, 180, 0.5)' },
        femboy: { primary: '#C084FC', glow: 'rgba(192, 132, 252, 0.5)' }
    }[world];

    const sizeStyles = {
        sm: { padding: '8px 16px', fontSize: '0.875rem' },
        md: { padding: '12px 24px', fontSize: '1rem' },
        lg: { padding: '16px 32px', fontSize: '1.125rem' }
    };

    // Ripple effect
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!animated) return;
        
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now();

        setRipples(prev => [...prev, { x, y, id }]);
        
        setTimeout(() => {
            setRipples(prev => prev.filter(r => r.id !== id));
        }, 600);
    };

    const variantStyles = {
        primary: {
            background: `linear-gradient(135deg, ${worldColors.primary}, ${worldColors.primary}CC)`,
            color: 'white',
            border: 'none'
        },
        secondary: {
            background: 'transparent',
            color: worldColors.primary,
            border: `2px solid ${worldColors.primary}`
        },
        ghost: {
            background: 'transparent',
            color: '#888',
            border: 'none'
        },
        premium: {
            background: `linear-gradient(135deg, ${worldColors.primary}, ${worldColors.primary}80)`,
            color: 'white',
            border: `1px solid ${worldColors.primary}`,
            boxShadow: `0 0 30px ${worldColors.glow}`
        }
    };

    return (
        <button
            className={`relative overflow-hidden ${className}`}
            onClick={handleClick}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsHovered(false); setIsPressed(false); }}
            style={{
                ...sizeStyles[size],
                ...variantStyles[variant],
                borderRadius: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                transform: animated 
                    ? isPressed 
                        ? 'scale(0.95)' 
                        : isHovered 
                            ? 'scale(1.02)' 
                            : 'scale(1)'
                    : 'scale(1)',
                transition: animated 
                    ? `transform ${MOTION_TOKENS.duration.fast}ms ${MOTION_TOKENS.easing.bounce}`
                    : 'none',
                boxShadow: isHovered && variant !== 'ghost' 
                    ? `0 10px 30px ${worldColors.glow}` 
                    : variantStyles[variant].boxShadow || 'none'
            }}
            {...props}
        >
            {/* Ripple effects */}
            {ripples.map(ripple => (
                <span
                    key={ripple.id}
                    className="absolute rounded-full"
                    style={{
                        left: ripple.x,
                        top: ripple.y,
                        width: 0,
                        height: 0,
                        background: 'rgba(255, 255, 255, 0.5)',
                        transform: 'translate(-50%, -50%)',
                        animation: 'ripple-expand 0.6s ease-out forwards'
                    }}
                />
            ))}

            {/* Glow sweep for premium buttons */}
            {variant === 'premium' && isHovered && (
                <div 
                    className="absolute inset-0 overflow-hidden rounded-xl"
                    style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                        animation: 'glow-sweep 1.5s ease-in-out infinite'
                    }}
                />
            )}

            <span className="relative z-10">{children}</span>

            <style>{`
                @keyframes ripple-expand {
                    to {
                        width: 300px;
                        height: 300px;
                        opacity: 0;
                    }
                }
                @keyframes glow-sweep {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </button>
    );
};

// ============================================
// ANIMATED CARD SYSTEM
// ============================================

interface AnimatedCardProps {
    children: React.ReactNode;
    world?: 'boy' | 'girl' | 'femboy';
    variant?: 'default' | 'dramatic' | 'glow';
    tilt?: boolean;
    className?: string;
    onClick?: () => void;
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
    children,
    world = 'femboy',
    variant = 'default',
    tilt = true,
    className = '',
    onClick
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [transform, setTransform] = useState('');
    const [isHovered, setIsHovered] = useState(false);

    const worldColors = {
        boy: { glow: 'rgba(0, 212, 255, 0.3)', accent: '#00D4FF' },
        girl: { glow: 'rgba(255, 105, 180, 0.3)', accent: '#FF69B4' },
        femboy: { glow: 'rgba(192, 132, 252, 0.3)', accent: '#C084FC' }
    }[world];

    // Tilt effect on mouse move
    const handleMouseMove = (e: React.MouseEvent) => {
        if (!tilt || !cardRef.current) return;
        
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    };

    const handleMouseLeave = () => {
        setTransform('');
        setIsHovered(false);
    };

    return (
        <div
            ref={cardRef}
            className={`relative ${className}`}
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
                transform,
                transition: transform ? 'none' : `transform ${MOTION_TOKENS.duration.normal}ms ${MOTION_TOKENS.easing.smooth}`,
                borderRadius: '16px',
                padding: '20px',
                background: variant === 'glow' 
                    ? `linear-gradient(135deg, rgba(30, 20, 48, 0.9), rgba(15, 10, 26, 0.9))`
                    : 'rgba(30, 20, 48, 0.8)',
                border: `1px solid ${isHovered ? worldColors.accent + '40' : 'transparent'}`,
                boxShadow: isHovered 
                    ? `0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px ${worldColors.glow}`
                    : '0 10px 30px rgba(0, 0, 0, 0.3)',
                cursor: onClick ? 'pointer' : 'default'
            }}
        >
            {/* World-specific decoration */}
            <WorldDecoration world={world} isActive={isHovered} />
            
            {children}
        </div>
    );
};

// ============================================
// WORLD DECORATION
// ============================================

interface WorldDecorationProps {
    world: 'boy' | 'girl' | 'femboy';
    isActive: boolean;
}

const WorldDecoration: React.FC<WorldDecorationProps> = ({ world, isActive }) => {
    const decorations = {
        boy: { emoji: '⚡', text: 'ENERGY' },
        girl: { emoji: '💖', text: 'CUTE' },
        femboy: { emoji: '💎', text: 'DREAM' }
    };

    return (
        <div 
            className="absolute top-2 right-2 text-xs px-2 py-1 rounded-full"
            style={{
                background: isActive ? 'rgba(192, 132, 252, 0.2)' : 'transparent',
                color: isActive ? '#C084FC' : '#666',
                transition: `all ${MOTION_TOKENS.duration.fast}ms ${MOTION_TOKENS.easing.easeOut}`,
                opacity: isActive ? 1 : 0.5
            }}
        >
            {decorations[world].emoji} {decorations[world].text}
        </div>
    );
};

// ============================================
// MICRO INTERACTION HOOK
// ============================================

interface MicroInteractionOptions {
    scale?: number;
    glow?: boolean;
    color?: string;
}

export function useMicroInteraction(options: MicroInteractionOptions = {}) {
    const [state, setState] = useState<'idle' | 'hover' | 'pressed' | 'disabled'>('idle');
    const { scale = 1.05, glow = false, color = '#C084FC' } = options;

    const handlers = {
        onMouseEnter: () => setState('hover'),
        onMouseLeave: () => setState('idle'),
        onMouseDown: () => setState('pressed'),
        onMouseUp: () => setState('hover'),
        onFocus: () => setState('hover'),
        onBlur: () => setState('idle')
    };

    const getStyles = (): React.CSSProperties => {
        switch (state) {
            case 'hover':
                return {
                    transform: `scale(${scale})`,
                    boxShadow: glow ? `0 0 30px ${color}50` : 'none',
                    transition: `all ${MOTION_TOKENS.duration.fast}ms ${MOTION_TOKENS.easing.bounce}`
                };
            case 'pressed':
                return {
                    transform: 'scale(0.95)',
                    transition: `all ${MOTION_TOKENS.duration.instant}ms`
                };
            case 'disabled':
                return {
                    opacity: 0.5,
                    cursor: 'not-allowed'
                };
            default:
                return {
                    transform: 'scale(1)',
                    transition: `all ${MOTION_TOKENS.duration.normal}ms ${MOTION_TOKENS.easing.smooth}`
                };
        }
    };

    return { state, handlers, getStyles };
}

// ============================================
// ANIMATED STICKER
// ============================================

interface AnimatedStickerProps {
    emoji: string;
    animation?: 'float' | 'breathe' | 'twinkle' | 'wave' | 'pulse';
    speed?: number;
    className?: string;
}

export const AnimatedSticker: React.FC<AnimatedStickerProps> = ({
    emoji,
    animation = 'float',
    speed = 1,
    className = ''
}) => {
    const animations = {
        float: {
            transform: 'translateY(0)',
            keyframes: {
                '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
                '50%': { transform: 'translateY(-10px) rotate(5deg)' }
            }
        },
        breathe: {
            transform: 'scale(1)',
            keyframes: {
                '0%, 100%': { transform: 'scale(1)', opacity: 0.8 },
                '50%': { transform: 'scale(1.1)', opacity: 1 }
            }
        },
        twinkle: {
            transform: 'scale(1)',
            keyframes: {
                '0%, 100%': { opacity: 0.5, transform: 'scale(0.8)' },
                '50%': { opacity: 1, transform: 'scale(1.2)' }
            }
        },
        wave: {
            transform: 'rotate(0deg)',
            keyframes: {
                '0%, 100%': { transform: 'rotate(0deg)' },
                '25%': { transform: 'rotate(10deg)' },
                '75%': { transform: 'rotate(-10deg)' }
            }
        },
        pulse: {
            transform: 'scale(1)',
            keyframes: {
                '0%, 100%': { transform: 'scale(1)', boxShadow: 'none' },
                '50%': { transform: 'scale(1.15)', boxShadow: '0 0 30px rgba(192, 132, 252, 0.5)' }
            }
        }
    };

    const anim = animations[animation];
    const duration = (2 / speed).toFixed(1);

    return (
        <span 
            className={`inline-block ${className}`}
            style={{
                animation: `${animation}-${Date.now()} ${duration}s ease-in-out infinite`
            }}
        >
            <style>{`
                @keyframes ${animation}-${Date.now()} {
                    0%, 100% { ${anim.keyframes['0%, 100%'] ? Object.entries(anim.keyframes['0%, 100%']).map(([k,v]) => `${k}:${v}`).join(';') : '' } }
                    50% { ${Object.entries(anim.keyframes['50%']).map(([k,v]) => `${k}:${v}`).join(';')} }
                }
            `}</style>
            {emoji}
        </span>
    );
};

export default {
    MOTION_TOKENS,
    AnimatedButton,
    AnimatedCard,
    AnimatedSticker,
    WorldDecoration,
    useMicroInteraction
};
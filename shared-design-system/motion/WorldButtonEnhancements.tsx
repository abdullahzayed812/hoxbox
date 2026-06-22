/**
 * HOXBOX Enhanced Living Buttons V3
 * Advanced buttons with Ripple, Glow, Scale, Spring Physics, and Character Reactions
 * 
 * Features:
 * - 3D Layered buttons
 * - Spring physics animations
 * - Character reactions (emoji pop)
 * - Particle burst effects
 * - World-specific glow colors
 * - Electric spark effects for BOY world
 * - Heart/Sparkle effects for GIRL world
 * - Crystal/Neon effects for FEMBOY world
 */

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { WorldType } from './WorldAnimationEngine';

// ============================================
// TYPES
// ============================================

interface EnhancedButtonProps {
    children: React.ReactNode;
    onClick?: (e: React.MouseEvent) => void;
    variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
    size?: 'small' | 'medium' | 'large' | 'xlarge';
    disabled?: boolean;
    world?: WorldType;
    showRipple?: boolean;
    showGlow?: boolean;
    showCharacterReaction?: boolean;
    showParticleBurst?: boolean;
    className?: string;
    id?: string;
}

interface ButtonState {
    isPressed: boolean;
    isHovered: boolean;
    rippleX: number;
    rippleY: number;
    showRipple: boolean;
    showReaction: boolean;
    reactionType: string;
}

// ============================================
// WORLD COLORS CONFIG
// ============================================

const WORLD_BUTTON_COLORS: Record<WorldType, {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    gradient: string;
    shadow: string;
    particleColor: string;
    reactionEmoji: string;
}> = {
    classic: {
        primary: '#6366F1',
        secondary: '#8B5CF6',
        accent: '#10B981',
        glow: 'rgba(99, 102, 241, 0.5)',
        gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
        shadow: 'rgba(99, 102, 241, 0.3)',
        particleColor: '#6366F1',
        reactionEmoji: '✨'
    },
    boy: {
        primary: '#FF3D00',
        secondary: '#FFEA00',
        accent: '#00E5FF',
        glow: 'rgba(255, 58, 0, 0.8)',
        gradient: 'linear-gradient(135deg, #FF3D00 0%, #FFEA00 100%)',
        shadow: 'rgba(255, 58, 0, 0.5)',
        particleColor: '#FFEA00',
        reactionEmoji: '⚡'
    },
    girl: {
        primary: '#FF69B4',
        secondary: '#FF9ECB',
        accent: '#FF1493',
        glow: 'rgba(255, 105, 180, 0.8)',
        gradient: 'linear-gradient(135deg, #FF69B4 0%, #FF9ECB 100%)',
        shadow: 'rgba(255, 105, 180, 0.5)',
        particleColor: '#FF1493',
        reactionEmoji: '💖'
    },
    femboy: {
        primary: '#9B59B6',
        secondary: '#00D4FF',
        accent: '#E91E63',
        glow: 'rgba(155, 89, 182, 0.8)',
        gradient: 'linear-gradient(135deg, #9B59B6 0%, #00D4FF 100%)',
        shadow: 'rgba(155, 89, 182, 0.5)',
        particleColor: '#00D4FF',
        reactionEmoji: '💎'
    }
};

// ============================================
// SPRING ANIMATION HOOK
// ============================================

const useSpringAnimation = (
    target: number,
    stiffness: number = 300,
    damping: number = 20
) => {
    const [value, setValue] = useState(target);
    const velocityRef = useRef(0);
    const animationRef = useRef<number>();

    useEffect(() => {
        const animate = () => {
            setValue(current => {
                const springForce = stiffness * (target - current);
                const dampingForce = -damping * velocityRef.current;
                const newVelocity = (springForce + dampingForce) * 0.016 + velocityRef.current;
                const newValue = current + newVelocity * 0.016;

                if (Math.abs(target - newValue) < 0.001 && Math.abs(newVelocity) < 0.001) {
                    cancelAnimationFrame(animationRef.current!);
                    return target;
                }

                velocityRef.current = newVelocity;
                return newValue;
            });
            animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationRef.current!);
    }, [target, stiffness, damping]);

    return value;
};

// ============================================
// PARTICLE BURST HOOK
// ============================================

interface Particle {
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    opacity: number;
}

const useParticleBurst = (count: number = 12) => {
    const [particles, setParticles] = useState<Particle[]>([]);
    const idRef = useRef(0);

    const triggerBurst = useCallback((x: number, y: number, color: string) => {
        const newParticles: Particle[] = [];
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const speed = 2 + Math.random() * 3;
            newParticles.push({
                id: ++idRef.current,
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 4 + Math.random() * 6,
                opacity: 1
            });
        }
        setParticles(prev => [...prev, ...newParticles]);
        
        // Animate particles
        const animation = setInterval(() => {
            setParticles(prev => {
                const updated = prev.map(p => ({
                    ...p,
                    x: p.x + p.vx,
                    y: p.y + p.vy,
                    vy: p.vy + 0.1, // gravity
                    opacity: p.opacity - 0.02
                })).filter(p => p.opacity > 0);
                return updated;
            });
        }, 16);

        setTimeout(() => {
            clearInterval(animation);
            setParticles([]);
        }, 1000);
    }, [count]);

    return { particles, triggerBurst };
};

// ============================================
// ENHANCED LIVING BUTTON
// ============================================

export const EnhancedLivingButton: React.FC<EnhancedButtonProps> = ({
    children,
    onClick,
    variant = 'primary',
    size = 'medium',
    disabled = false,
    world = 'classic',
    showRipple = true,
    showGlow = true,
    showCharacterReaction = true,
    showParticleBurst = true,
    className = '',
    id
}) => {
    const [state, setState] = useState<ButtonState>({
        isPressed: false,
        isHovered: false,
        rippleX: 0,
        rippleY: 0,
        showRipple: false,
        showReaction: false,
        reactionType: ''
    });
    const buttonRef = useRef<HTMLButtonElement>(null);
    const rippleTimeoutRef = useRef<number>();
    
    const colors = WORLD_BUTTON_COLORS[world];
    const { particles, triggerBurst } = useParticleBurst(12);
    
    // Spring animation for scale
    const targetScale = state.isPressed ? 0.95 : state.isHovered ? 1.05 : 1;
    const scale = useSpringAnimation(targetScale, 300, 20);

    const handleMouseDown = useCallback((e: React.MouseEvent) => {
        if (disabled) return;
        setState(prev => ({ ...prev, isPressed: true }));
        
        // Trigger ripple
        if (showRipple && buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            setState(prev => ({
                ...prev,
                rippleX: x,
                rippleY: y,
                showRipple: true
            }));
            
            // Clear ripple after animation
            if (rippleTimeoutRef.current) {
                clearTimeout(rippleTimeoutRef.current);
            }
            rippleTimeoutRef.current = setTimeout(() => {
                setState(prev => ({ ...prev, showRipple: false }));
            }, 600) as unknown as number;
        }
        
        // Trigger particle burst
        if (showParticleBurst && buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            triggerBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, colors.particleColor);
        }
        
        // Trigger character reaction
        if (showCharacterReaction) {
            setState(prev => ({ ...prev, showReaction: true, reactionType: 'pop' }));
            setTimeout(() => {
                setState(prev => ({ ...prev, showReaction: false }));
            }, 800);
        }
    }, [disabled, showRipple, showCharacterReaction, showParticleBurst, triggerBurst, colors.particleColor]);

    const handleMouseUp = useCallback(() => {
        setState(prev => ({ ...prev, isPressed: false }));
    }, []);

    const handleMouseEnter = useCallback(() => {
        setState(prev => ({ ...prev, isHovered: true }));
    }, []);

    const handleMouseLeave = useCallback(() => {
        setState(prev => ({ ...prev, isPressed: false, isHovered: false }));
    }, []);

    const handleClick = (e: React.MouseEvent) => {
        if (disabled) return;
        onClick?.(e);
    };

    // Size configuration
    const sizeConfig = {
        small: { padding: '8px 16px', fontSize: '12px', borderRadius: '8px' },
        medium: { padding: '12px 24px', fontSize: '14px', borderRadius: '12px' },
        large: { padding: '16px 32px', fontSize: '16px', borderRadius: '16px' },
        xlarge: { padding: '20px 40px', fontSize: '18px', borderRadius: '20px' }
    }[size];

    // Variant styles
    const variantStyles = {
        primary: {
            background: colors.gradient,
            color: '#FFFFFF',
            border: 'none'
        },
        secondary: {
            background: 'transparent',
            color: colors.primary,
            border: `2px solid ${colors.primary}`
        },
        ghost: {
            background: 'transparent',
            color: colors.primary,
            border: 'none'
        },
        outline: {
            background: `${colors.primary}20`,
            color: colors.primary,
            border: `1px solid ${colors.primary}50`
        }
    };

    const currentVariant = variantStyles[variant];

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <button
                ref={buttonRef}
                id={id}
                onClick={handleClick}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className={`enhanced-button world-${world} ${className}`}
                style={{
                    // Size
                    padding: sizeConfig.padding,
                    fontSize: sizeConfig.fontSize,
                    borderRadius: sizeConfig.borderRadius,
                    
                    // Variant
                    background: currentVariant.background,
                    color: currentVariant.color,
                    border: currentVariant.border,
                    
                    // Animation
                    transform: `scale(${scale})`,
                    
                    // Effects
                    boxShadow: state.isHovered && showGlow
                        ? `0 8px 30px ${colors.shadow}, 0 0 20px ${colors.glow}`
                        : `0 4px 15px ${colors.shadow}`,
                    
                    // States
                    opacity: disabled ? 0.5 : 1,
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    
                    // Font
                    fontWeight: 600,
                    fontFamily: 'inherit, -apple-system, sans-serif',
                    
                    // Layout
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    
                    // Transition
                    transition: 'background 0.2s ease, box-shadow 0.2s ease',
                    
                    // 3D Effect
                    transformStyle: 'preserve-3d',
                    perspective: 1000,
                    
                    // Border
                    border: currentVariant.border || 'none',
                    
                    // Position
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                {/* Ripple Effect */}
                {state.showRipple && (
                    <span
                        style={{
                            position: 'absolute',
                            borderRadius: '50%',
                            background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)`,
                            left: state.rippleX,
                            top: state.rippleY,
                            transform: 'translate(-50%, -50%)',
                            width: '200%',
                            height: '200%',
                            animation: 'ripple-expand 0.6s ease-out forwards',
                            pointerEvents: 'none'
                        }}
                    />
                )}
                
                {/* Glow Effect on Hover */}
                {state.isHovered && showGlow && (
                    <span
                        style={{
                            position: 'absolute',
                            inset: '-2px',
                            borderRadius: sizeConfig.borderRadius,
                            background: `radial-gradient(circle at center, ${colors.glow}40 0%, transparent 70%)`,
                            pointerEvents: 'none',
                            animation: 'glow-pulse 1.5s ease-in-out infinite'
                        }}
                    />
                )}
                
                {/* Button Content */}
                <span style={{ position: 'relative', zIndex: 1 }}>
                    {children}
                </span>
            </button>
            
            {/* Character Reaction Popup */}
            {state.showReaction && (
                <div
                    style={{
                        position: 'absolute',
                        top: '-40px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontSize: '32px',
                        animation: 'reaction-pop 0.8s ease-out forwards',
                        pointerEvents: 'none',
                        filter: `drop-shadow(0 0 10px ${colors.glow})`
                    }}
                >
                    {colors.reactionEmoji}
                </div>
            )}
            
            {/* Particle Burst */}
            {particles.map(particle => (
                <div
                    key={particle.id}
                    style={{
                        position: 'fixed',
                        left: particle.x,
                        top: particle.y,
                        width: particle.size,
                        height: particle.size,
                        background: colors.particleColor,
                        borderRadius: '50%',
                        opacity: particle.opacity,
                        pointerEvents: 'none',
                        transform: 'translate(-50%, -50%)',
                        boxShadow: `0 0 ${particle.size}px ${colors.glow}`
                    }}
                />
            ))}
            
            {/* CSS Animations */}
            <style>{`
                .enhanced-button {
                    user-select: none;
                    -webkit-tap-highlight-color: transparent;
                }
                
                .enhanced-button:active {
                    transform: scale(0.95) !important;
                }
                
                @keyframes ripple-expand {
                    0% {
                        transform: translate(-50%, -50%) scale(0);
                        opacity: 0.8;
                    }
                    100% {
                        transform: translate(-50%, -50%) scale(2);
                        opacity: 0;
                    }
                }
                
                @keyframes glow-pulse {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                }
                
                @keyframes reaction-pop {
                    0% {
                        transform: translateX(-50%) scale(0) translateY(0);
                        opacity: 0;
                    }
                    30% {
                        transform: translateX(-50%) scale(1.3) translateY(-10px);
                        opacity: 1;
                    }
                    100% {
                        transform: translateX(-50%) scale(0.8) translateY(-40px);
                        opacity: 0;
                    }
                }
                
                /* BOY WORLD - Electric Effects */
                .world-boy.enhanced-button:hover {
                    animation: electric-flicker 0.3s ease-in-out;
                }
                
                @keyframes electric-flicker {
                    0%, 100% { filter: brightness(1); }
                    25% { filter: brightness(1.2); }
                    50% { filter: brightness(0.9); }
                    75% { filter: brightness(1.1); }
                }
                
                /* GIRL WORLD - Sparkle Effects */
                .world-girl.enhanced-button:hover {
                    animation: sparkle-shine 0.5s ease-in-out;
                }
                
                @keyframes sparkle-shine {
                    0%, 100% { filter: brightness(1) hue-rotate(0deg); }
                    50% { filter: brightness(1.1) hue-rotate(10deg); }
                }
                
                /* FEMBOY WORLD - Crystal Effects */
                .world-femboy.enhanced-button:hover {
                    animation: crystal-glow 0.5s ease-in-out;
                }
                
                @keyframes crystal-glow {
                    0%, 100% { filter: brightness(1) saturate(1); }
                    50% { filter: brightness(1.15) saturate(1.2); }
                }
                
                /* CLASSIC WORLD - Smooth Effects */
                .world-classic.enhanced-button:hover {
                    box-shadow: 0 8px 30px rgba(99, 102, 241, 0.4);
                }
            `}</style>
        </div>
    );
};

// ============================================
// ENHANCED ICON BUTTON
// ============================================

interface EnhancedIconButtonProps {
    icon: React.ReactNode;
    onClick?: (e: React.MouseEvent) => void;
    size?: 'small' | 'medium' | 'large';
    world?: WorldType;
    badge?: number;
    disabled?: boolean;
    showGlow?: boolean;
}

export const EnhancedIconButton: React.FC<EnhancedIconButtonProps> = ({
    icon,
    onClick,
    size = 'medium',
    world = 'classic',
    badge,
    disabled = false,
    showGlow = true
}) => {
    const [isPressed, setIsPressed] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    
    const colors = WORLD_BUTTON_COLORS[world];
    
    const sizeConfig = {
        small: { dimension: 32, iconSize: 16 },
        medium: { dimension: 44, iconSize: 20 },
        large: { dimension: 56, iconSize: 24 }
    }[size];

    const scale = useSpringAnimation(
        isPressed ? 0.9 : isHovered ? 1.1 : 1,
        300, 20
    );

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsPressed(false); setIsHovered(false); }}
            style={{
                position: 'relative',
                width: sizeConfig.dimension,
                height: sizeConfig.dimension,
                borderRadius: '50%',
                background: isHovered ? `${colors.primary}20` : 'transparent',
                color: colors.primary,
                border: 'none',
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.5 : 1,
                transform: `scale(${scale})`,
                transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: isHovered && showGlow ? `0 0 15px ${colors.glow}` : 'none'
            }}
        >
            <span style={{ fontSize: sizeConfig.iconSize, display: 'flex', alignItems: 'center' }}>
                {icon}
            </span>
            
            {badge !== undefined && badge > 0 && (
                <span
                    style={{
                        position: 'absolute',
                        top: '-4px',
                        right: '-4px',
                        minWidth: '18px',
                        height: '18px',
                        borderRadius: '9px',
                        background: colors.primary,
                        color: '#FFFFFF',
                        fontSize: '10px',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0 4px',
                        boxShadow: `0 2px 8px ${colors.shadow}`
                    }}
                >
                    {badge > 99 ? '99+' : badge}
                </span>
            )}
        </button>
    );
};

// ============================================
// SOCIAL LOGIN BUTTONS
// ============================================

interface SocialLoginButtonProps {
    type: 'google' | 'apple' | 'facebook' | 'phone';
    onClick?: () => void;
    world?: WorldType;
    fullWidth?: boolean;
}

export const SocialLoginButton: React.FC<SocialLoginButtonProps> = ({
    type,
    onClick,
    world = 'classic',
    fullWidth = false
}) => {
    const colors = WORLD_BUTTON_COLORS[world];
    
    const buttonConfig = {
        google: { icon: '🔍', text: 'المتابعة مع Google' },
        apple: { icon: '🍎', text: 'المتابعة مع Apple' },
        facebook: { icon: '📘', text: 'المتابعة مع Facebook' },
        phone: { icon: '📱', text: 'المتابعة برقم الهاتف' }
    };

    return (
        <EnhancedLivingButton
            onClick={onClick}
            variant="outline"
            size="large"
            world={world}
            className={fullWidth ? 'w-full' : ''}
            style={{
                width: fullWidth ? '100%' : 'auto',
                justifyContent: 'flex-start',
                paddingLeft: '24px'
            }}
        >
            <span style={{ fontSize: '20px' }}>{buttonConfig[type].icon}</span>
            <span>{buttonConfig[type].text}</span>
        </EnhancedLivingButton>
    );
};

// ============================================
// EXPORTS
// ============================================

export default {
    EnhancedLivingButton,
    EnhancedIconButton,
    SocialLoginButton,
    WORLD_BUTTON_COLORS
};
/**
 * HOXBOX Living Buttons System V2
 * 3D Layered Buttons with Character Reactions
 * 
 * Each button is a living entity that:
 * - Responds to user interaction with physics-based animations
 * - Triggers character reactions based on world
 * - Shows particle effects on click
 * - Has unique glow and shadow effects per world
 */

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { WorldType } from './WorldAnimationEngine';

// ============================================
// TYPES
// ============================================

interface LivingButtonProps {
    children: React.ReactNode;
    onClick?: (e: React.MouseEvent) => void;
    variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
    size?: 'small' | 'medium' | 'large' | 'xlarge';
    disabled?: boolean;
    world?: WorldType;
    showRipple?: boolean;
    showGlow?: boolean;
    className?: string;
    id?: string;
}

interface IconButtonProps {
    icon: React.ReactNode;
    onClick?: (e: React.MouseEvent) => void;
    size?: 'small' | 'medium' | 'large';
    world?: WorldType;
    badge?: number;
    disabled?: boolean;
}

interface CharacterReactionButtonProps extends LivingButtonProps {
    characterReaction?: 'happy' | 'excited' | 'surprised' | 'celebrate';
    onReactionTrigger?: () => void;
}

// ============================================
// WORLD COLORS CONFIG
// ============================================

const WORLD_COLORS: Record<WorldType, {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    gradient: string;
    shadow: string;
}> = {
    boy: {
        primary: '#2563EB',
        secondary: '#3B82F6',
        accent: '#00D4FF',
        glow: 'rgba(37, 99, 235, 0.8)',
        gradient: 'linear-gradient(135deg, #2563EB 0%, #00D4FF 100%)',
        shadow: 'rgba(37, 99, 235, 0.4)'
    },
    girl: {
        primary: '#EC4899',
        secondary: '#F472B6',
        accent: '#FF69B4',
        glow: 'rgba(236, 72, 153, 0.8)',
        gradient: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
        shadow: 'rgba(236, 72, 153, 0.4)'
    },
    femboy: {
        primary: '#8B5CF6',
        secondary: '#A78BFA',
        accent: '#C084FC',
        glow: 'rgba(139, 92, 246, 0.8)',
        gradient: 'linear-gradient(135deg, #8B5CF6 0%, #C084FC 100%)',
        shadow: 'rgba(139, 92, 246, 0.4)'
    }
};

// ============================================
// SIZE CONFIGURATIONS
// ============================================

const SIZE_CONFIG = {
    small: {
        padding: '8px 16px',
        fontSize: '12px',
        borderRadius: '8px',
        iconSize: 16
    },
    medium: {
        padding: '12px 24px',
        fontSize: '14px',
        borderRadius: '12px',
        iconSize: 20
    },
    large: {
        padding: '16px 32px',
        fontSize: '16px',
        borderRadius: '16px',
        iconSize: 24
    },
    xlarge: {
        padding: '20px 40px',
        fontSize: '18px',
        borderRadius: '20px',
        iconSize: 28
    }
};

// ============================================
// RIPPLE EFFECT HOOK
// ============================================

interface RippleState {
    x: number;
    y: number;
    id: number;
}

const useRipple = (color: string, duration: number = 600) => {
    const [ripples, setRipples] = useState<RippleState[]>([]);
    const rippleIdRef = useRef(0);

    const addRipple = useCallback((x: number, y: number) => {
        const id = ++rippleIdRef.current;
        setRipples(prev => [...prev, { x, y, id }]);
        
        setTimeout(() => {
            setRipples(prev => prev.filter(r => r.id !== id));
        }, duration);
    }, [duration]);

    return { ripples, addRipple, color };
};

// ============================================
// SPRING ANIMATION HOOK
// ============================================

const useSpringScale = (targetScale: number, stiffness: number = 300, damping: number = 20) => {
    const [scale, setScale] = useState(1);
    const [velocity, setVelocity] = useState(0);
    const animationRef = useRef<number>();
    const targetRef = useRef(targetScale);

    useEffect(() => {
        targetRef.current = targetScale;
    }, [targetScale]);

    useEffect(() => {
        const animate = () => {
            setScale(current => {
                const springForce = 300 * (targetRef.current - current);
                const dampingForce = -20 * velocity;
                const newVelocity = (springForce + dampingForce) * 0.016 + velocity;
                const newScale = current + newVelocity * 0.016;

                if (Math.abs(targetRef.current - newScale) < 0.01 && Math.abs(newVelocity) < 0.01) {
                    cancelAnimationFrame(animationRef.current!);
                    return targetRef.current;
                }

                setVelocity(newVelocity);
                return newScale;
            });
            animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationRef.current!);
    }, []);

    return scale;
};

// ============================================
// LIVING BUTTON BASE COMPONENT
// ============================================

export const LivingButton: React.FC<LivingButtonProps> = ({
    children,
    onClick,
    variant = 'primary',
    size = 'medium',
    disabled = false,
    world = 'femboy',
    showRipple = true,
    showGlow = true,
    className = '',
    id
}) => {
    const [isPressed, setIsPressed] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);
    
    const colors = WORLD_COLORS[world];
    const sizeConfig = SIZE_CONFIG[size];
    
    // Spring animation for scale
    const targetScale = isPressed ? 0.95 : isHovered ? 1.05 : 1;
    const scale = useSpringScale(targetScale);

    const { ripples, addRipple } = useRipple(colors.glow);

    const handleClick = (e: React.MouseEvent) => {
        if (disabled) return;
        
        if (showRipple && buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            addRipple(x, y);
        }
        
        onClick?.(e);
    };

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
        <button
            ref={buttonRef}
            id={id}
            onClick={handleClick}
            disabled={disabled}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsPressed(false); setIsHovered(false); }}
            className={`living-button living-button-${world} ${className}`}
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
                boxShadow: isHovered && showGlow
                    ? `0 8px 30px ${colors.shadow}, 0 0 20px ${colors.glow}`
                    : `0 4px 15px ${colors.shadow}`,
                
                // States
                opacity: disabled ? 0.5 : 1,
                cursor: disabled ? 'not-allowed' : 'pointer',
                
                // Font
                fontWeight: 600,
                fontFamily: 'inherit',
                
                // Layout
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                
                // Transition
                transition: `all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)`,
                
                // 3D Effect
                transformStyle: 'preserve-3d',
                perspective: 1000
            }}
        >
            {/* Ripple Effects */}
            {showRipple && ripples.map(ripple => (
                <span
                    key={ripple.id}
                    className="ripple"
                    style={{
                        position: 'absolute',
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)`,
                        left: ripple.x,
                        top: ripple.y,
                        transform: 'translate(-50%, -50%)',
                        width: '200%',
                        height: '200%',
                        animation: 'ripple-expand 0.6s ease-out forwards',
                        pointerEvents: 'none'
                    }}
                />
            ))}
            
            {/* Button Content */}
            <span className="button-content" style={{ position: 'relative', zIndex: 1 }}>
                {children}
            </span>
            
            {/* Glow Effect on Hover */}
            {isHovered && showGlow && (
                <span
                    className="glow-effect"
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
            
            {/* CSS Animations */}
            <style>{`
                .living-button {
                    position: relative;
                    overflow: hidden;
                    user-select: none;
                    -webkit-tap-highlight-color: transparent;
                }
                
                .living-button:active {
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
                
                /* Boy World - Sharp & Strong */
                .living-button-boy {
                    --world-ease: cubic-bezier(0.4, 0, 0.2, 1);
                }
                
                /* Girl World - Soft & Bouncy */
                .living-button-girl {
                    --world-ease: cubic-bezier(0.34, 1.56, 0.64, 1);
                }
                
                /* Femboy World - Elegant & Smooth */
                .living-button-femboy {
                    --world-ease: cubic-bezier(0.16, 1, 0.3, 1);
                }
            `}</style>
        </button>
    );
};

// ============================================
// ICON BUTTON COMPONENT
// ============================================

export const IconButton: React.FC<IconButtonProps> = ({
    icon,
    onClick,
    size = 'medium',
    world = 'femboy',
    badge,
    disabled = false
}) => {
    const [isPressed, setIsPressed] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    
    const colors = WORLD_COLORS[world];
    const sizeConfig = SIZE_CONFIG[size];
    
    const iconSizes = {
        small: 16,
        medium: 20,
        large: 24
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsPressed(false); setIsHovered(false); }}
            className={`icon-button icon-button-${world}`}
            style={{
                position: 'relative',
                width: sizeConfig.iconSize + 24,
                height: sizeConfig.iconSize + 24,
                borderRadius: '50%',
                background: isHovered ? `${colors.primary}20` : 'transparent',
                color: colors.primary,
                border: 'none',
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.5 : 1,
                transform: isPressed ? 'scale(0.9)' : isHovered ? 'scale(1.1)' : 'scale(1)',
                transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: isHovered ? `0 0 15px ${colors.glow}` : 'none'
            }}
        >
            {/* Icon */}
            <span style={{ fontSize: iconSizes[size], display: 'flex', alignItems: 'center' }}>
                {icon}
            </span>
            
            {/* Badge */}
            {badge !== undefined && badge > 0 && (
                <span
                    className="badge"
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
            
            <style>{`
                .icon-button {
                    -webkit-tap-highlight-color: transparent;
                }
            `}</style>
        </button>
    );
};

// ============================================
// CHARACTER REACTION BUTTON
// ============================================

export const CharacterReactionButton: React.FC<CharacterReactionButtonProps> = ({
    children,
    onClick,
    variant = 'primary',
    size = 'medium',
    disabled = false,
    world = 'femboy',
    characterReaction = 'happy',
    onReactionTrigger,
    ...props
}) => {
    const [showReaction, setShowReaction] = useState(false);
    const [reactionType, setReactionType] = useState<string>('');
    
    const handleClick = (e: React.MouseEvent) => {
        // Trigger character reaction
        setShowReaction(true);
        setReactionType(characterReaction);
        onReactionTrigger?.();
        
        setTimeout(() => setShowReaction(false), 1000);
        onClick?.(e);
    };

    const reactionEmojis = {
        happy: world === 'boy' ? '⚡' : world === 'girl' ? '💖' : '✨',
        excited: world === 'boy' ? '🔥' : world === 'girl' ? '💫' : '💎',
        surprised: world === 'boy' ? '❗' : world === 'girl' ? '❣️' : '💫',
        celebrate: world === 'boy' ? '🏆' : world === 'girl' ? '🎉' : '🌟'
    };

    return (
        <div style={{ position: 'relative' }}>
            <LivingButton
                onClick={handleClick}
                variant={variant}
                size={size}
                disabled={disabled}
                world={world}
                {...props}
            >
                {children}
            </LivingButton>
            
            {/* Character Reaction Popup */}
            {showReaction && (
                <div
                    className={`character-reaction character-reaction-${reactionType}`}
                    style={{
                        position: 'absolute',
                        top: '-30px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontSize: '24px',
                        animation: 'reaction-pop 1s ease-out forwards',
                        pointerEvents: 'none'
                    }}
                >
                    {reactionEmojis[characterReaction]}
                </div>
            )}
            
            <style>{`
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
            `}</style>
        </div>
    );
};

// ============================================
// SOCIAL BUTTONS
// ============================================

export const SocialButton: React.FC<{
    type: 'google' | 'apple' | 'facebook' | 'phone';
    onClick?: () => void;
    world?: WorldType;
    fullWidth?: boolean;
}> = ({ type, onClick, world = 'femboy', fullWidth = false }) => {
    const colors = WORLD_COLORS[world];
    
    const buttonConfig = {
        google: {
            icon: '🔍',
            text: type === 'google' ? 'المتابعة مع Google' : ''
        },
        apple: {
            icon: '🍎',
            text: type === 'apple' ? 'المتابعة مع Apple' : ''
        },
        facebook: {
            icon: '📘',
            text: type === 'facebook' ? 'المتابعة مع Facebook' : ''
        },
        phone: {
            icon: '📱',
            text: 'المتابعة برقم الهاتف'
        }
    };

    return (
        <LivingButton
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
        </LivingButton>
    );
};

// ============================================
// EXPORTS
// ============================================

export default {
    LivingButton,
    IconButton,
    CharacterReactionButton,
    SocialButton
};
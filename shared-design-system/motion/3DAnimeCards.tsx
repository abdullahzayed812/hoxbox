/**
 * HOXBOX 3D Anime Cards System V2
 * Cards with Character Exit Animation & Parallax Effects
 * 
 * Features:
 * - 3D perspective transforms
 * - Character emergence on hover
 * - Parallax background movement
 * - Glow and shadow effects
 * - Tilt based on mouse position
 */

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { WorldType } from './WorldAnimationEngine';

// ============================================
// TYPES
// ============================================

interface AnimeCardProps {
    children?: React.ReactNode;
    title?: string;
    subtitle?: string;
    image?: string;
    imageAlt?: string;
    onClick?: () => void;
    world?: WorldType;
    variant?: 'default' | 'featured' | 'compact' | 'wide';
    showCharacter?: boolean;
    characterEmoji?: string;
    characterPosition?: 'left' | 'right' | 'center' | 'floating';
    className?: string;
    id?: string;
}

interface CardContentProps {
    title: string;
    subtitle?: string;
    badge?: string;
    badgeColor?: string;
}

interface FlipCardProps {
    front: React.ReactNode;
    back: React.ReactNode;
    world?: WorldType;
    flipDirection?: 'horizontal' | 'vertical';
}

// ============================================
// WORLD CONFIGURATIONS
// ============================================

const WORLD_CARD_CONFIG: Record<WorldType, {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    gradient: string;
    shadow: string;
    background: string;
    border: string;
    characterEmoji: string;
}> = {
    boy: {
        primary: '#2563EB',
        secondary: '#3B82F6',
        accent: '#00D4FF',
        glow: 'rgba(37, 99, 235, 0.8)',
        gradient: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
        shadow: 'rgba(37, 99, 235, 0.4)',
        background: '#0F172A',
        border: 'rgba(37, 99, 235, 0.3)',
        characterEmoji: '⚡'
    },
    girl: {
        primary: '#EC4899',
        secondary: '#F472B6',
        accent: '#FF69B4',
        glow: 'rgba(236, 72, 153, 0.8)',
        gradient: 'linear-gradient(135deg, #831843 0%, #4A0519 100%)',
        shadow: 'rgba(236, 72, 153, 0.4)',
        background: '#4A0519',
        border: 'rgba(236, 72, 153, 0.3)',
        characterEmoji: '💖'
    },
    femboy: {
        primary: '#8B5CF6',
        secondary: '#A78BFA',
        accent: '#C084FC',
        glow: 'rgba(139, 92, 246, 0.8)',
        gradient: 'linear-gradient(135deg, #1E1B4B 0%, #0F0A1F 100%)',
        shadow: 'rgba(139, 92, 246, 0.4)',
        background: '#0F0A1F',
        border: 'rgba(139, 92, 246, 0.3)',
        characterEmoji: '💎'
    }
};

// ============================================
// VARIANT CONFIGURATIONS
// ============================================

const VARIANT_CONFIG = {
    default: {
        padding: '16px',
        borderRadius: '16px',
        minHeight: '200px',
        aspectRatio: 'auto'
    },
    featured: {
        padding: '24px',
        borderRadius: '24px',
        minHeight: '300px',
        aspectRatio: 'auto'
    },
    compact: {
        padding: '12px',
        borderRadius: '12px',
        minHeight: '150px',
        aspectRatio: '1/1'
    },
    wide: {
        padding: '20px',
        borderRadius: '20px',
        minHeight: '180px',
        aspectRatio: '16/9'
    }
};

// ============================================
// 3D TILT HOOK
// ============================================

interface TiltState {
    rotateX: number;
    rotateY: number;
    translateX: number;
    translateY: number;
    scale: number;
}

const use3DTilt = (maxTilt: number = 15, maxTranslate: number = 10) => {
    const [tilt, setTilt] = useState<TiltState>({
        rotateX: 0,
        rotateY: 0,
        translateX: 0,
        translateY: 0,
        scale: 1
    });
    const [isHovered, setIsHovered] = useState(false);
    const [isPressed, setIsPressed] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (!cardRef.current || !isHovered) return;

        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        const rotateY = (mouseX / (rect.width / 2)) * maxTilt;
        const rotateX = -(mouseY / (rect.height / 2)) * maxTilt;
        
        const translateX = (mouseX / rect.width) * maxTranslate;
        const translateY = (mouseY / rect.height) * maxTranslate;

        setTilt({
            rotateX,
            rotateY,
            translateX,
            translateY,
            scale: isPressed ? 0.98 : 1.02
        });
    }, [isHovered, isPressed, maxTilt, maxTranslate]);

    const handleMouseEnter = useCallback(() => {
        setIsHovered(true);
    }, []);

    const handleMouseLeave = useCallback(() => {
        setIsHovered(false);
        setIsPressed(false);
        setTilt({
            rotateX: 0,
            rotateY: 0,
            translateX: 0,
            translateY: 0,
            scale: 1
        });
    }, []);

    const handleMouseDown = useCallback(() => {
        setIsPressed(true);
    }, []);

    const handleMouseUp = useCallback(() => {
        setIsPressed(false);
    }, []);

    return {
        ref: cardRef,
        tilt,
        isHovered,
        handlers: {
            onMouseMove: handleMouseMove,
            onMouseEnter: handleMouseEnter,
            onMouseLeave: handleMouseLeave,
            onMouseDown: handleMouseDown,
            onMouseUp: handleMouseUp
        }
    };
};

// ============================================
// CHARACTER EMERGENCE HOOK
// ============================================

const useCharacterEmergence = (enabled: boolean, position: string = 'floating') => {
    const [characterState, setCharacterState] = useState({
        translateY: 50,
        scale: 0.5,
        opacity: 0,
        rotate: 0
    });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (enabled && isVisible) {
            // Animate character emergence
            setTimeout(() => {
                setCharacterState({
                    translateY: -20,
                    scale: 1,
                    opacity: 1,
                    rotate: 0
                });
            }, 100);
        } else {
            setCharacterState({
                translateY: 50,
                scale: 0.5,
                opacity: 0,
                rotate: 0
            });
        }
    }, [enabled, isVisible]);

    return {
        characterState,
        setIsVisible,
        triggerEmerge: () => {
            setIsVisible(true);
            setTimeout(() => {
                setIsVisible(false);
            }, 2000);
        }
    };
};

// ============================================
// MAIN ANIME CARD COMPONENT
// ============================================

export const AnimeCard: React.FC<AnimeCardProps> = ({
    children,
    title,
    subtitle,
    image,
    imageAlt = '',
    onClick,
    world = 'femboy',
    variant = 'default',
    showCharacter = true,
    characterEmoji,
    characterPosition = 'floating',
    className = '',
    id
}) => {
    const { ref, tilt, isHovered, handlers } = use3DTilt();
    const { characterState, setIsVisible, triggerEmerge } = useCharacterEmergence(
        showCharacter,
        characterPosition
    );
    
    const config = WORLD_CARD_CONFIG[world];
    const variantConfig = VARIANT_CONFIG[variant];
    const emoji = characterEmoji || config.characterEmoji;

    const handleMouseEnter = (e: React.MouseEvent) => {
        handlers.onMouseEnter(e);
        setIsVisible(true);
    };

    const handleMouseLeave = (e: React.MouseEvent) => {
        handlers.onMouseLeave(e);
    };

    return (
        <div
            ref={ref}
            id={id}
            onClick={onClick}
            {...handlers}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={`anime-card anime-card-${world} anime-card-${variant} ${className}`}
            style={{
                // Base Styles
                padding: variantConfig.padding,
                borderRadius: variantConfig.borderRadius,
                minHeight: variantConfig.minHeight,
                background: config.gradient,
                border: `1px solid ${config.border}`,
                
                // 3D Transform
                transform: `
                    perspective(1000px)
                    rotateX(${tilt.rotateX}deg)
                    rotateY(${tilt.rotateY}deg)
                    translateX(${tilt.translateX}px)
                    translateY(${tilt.translateY}px)
                    scale(${tilt.scale})
                `,
                transformStyle: 'preserve-3d',
                
                // Effects
                boxShadow: isHovered
                    ? `0 25px 50px -12px ${config.shadow}, 0 0 30px ${config.glow}`
                    : `0 10px 25px -5px ${config.shadow}`,
                
                // Cursor
                cursor: onClick ? 'pointer' : 'default',
                
                // Overflow
                overflow: 'hidden',
                position: 'relative',
                
                // Transition
                transition: isHovered 
                    ? 'box-shadow 0.3s ease' 
                    : 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease'
            }}
        >
            {/* Background Glow Effect */}
            {isHovered && (
                <div
                    className="card-glow"
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `radial-gradient(circle at 50% 50%, ${config.glow}30 0%, transparent 60%)`,
                        pointerEvents: 'none',
                        animation: 'glow-pulse 2s ease-in-out infinite'
                    }}
                />
            )}

            {/* Image Section */}
            {image && (
                <div
                    className="card-image-container"
                    style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        borderRadius: variantConfig.borderRadius,
                        overflow: 'hidden',
                        transform: `translateZ(20px) translateX(${tilt.translateX * 0.5}px) translateY(${tilt.translateY * 0.5}px)`,
                        transition: 'transform 0.1s ease-out'
                    }}
                >
                    <img
                        src={image}
                        alt={imageAlt}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transform: `scale(${isHovered ? 1.05 : 1})`,
                            transition: 'transform 0.5s ease'
                        }}
                    />
                    
                    {/* Overlay Gradient */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '50%',
                            background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)'
                        }}
                    />
                </div>
            )}

            {/* Content Section */}
            <div
                className="card-content"
                style={{
                    position: 'relative',
                    zIndex: 2,
                    transform: `translateZ(30px)`,
                    marginTop: image ? '-60px' : 0
                }}
            >
                {title && (
                    <h3
                        className="card-title"
                        style={{
                            color: '#FFFFFF',
                            fontSize: '18px',
                            fontWeight: 700,
                            marginBottom: subtitle ? '4px' : 0,
                            textShadow: isHovered ? `0 0 20px ${config.glow}` : 'none',
                            transition: 'text-shadow 0.3s ease'
                        }}
                    >
                        {title}
                    </h3>
                )}
                
                {subtitle && (
                    <p
                        className="card-subtitle"
                        style={{
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: '14px',
                            fontWeight: 400
                        }}
                    >
                        {subtitle}
                    </p>
                )}
                
                {children}
            </div>

            {/* Character Emergence */}
            {showCharacter && (
                <div
                    className={`character-emerge character-${characterPosition}`}
                    style={{
                        position: 'absolute',
                        fontSize: characterPosition === 'floating' ? '48px' : '32px',
                        ...(characterPosition === 'left' && { left: '10px', bottom: '10px' }),
                        ...(characterPosition === 'right' && { right: '10px', bottom: '10px' }),
                        ...(characterPosition === 'center' && { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }),
                        ...(characterPosition === 'floating' && { right: '10px', top: '10px' }),
                        
                        transform: `
                            translateY(${characterState.translateY}px)
                            scale(${characterState.scale})
                            rotate(${characterState.rotate}deg)
                        `,
                        opacity: characterState.opacity,
                        filter: `drop-shadow(0 0 20px ${config.glow})`,
                        transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                        pointerEvents: 'none',
                        zIndex: 3
                    }}
                >
                    {emoji}
                </div>
            )}

            {/* Corner Accent */}
            <div
                className="corner-accent"
                style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '60px',
                    height: '60px',
                    background: `linear-gradient(135deg, ${config.primary}40 0%, transparent 50%)`,
                    borderRadius: `0 ${variantConfig.borderRadius} 0 0`,
                    pointerEvents: 'none'
                }}
            />

            {/* CSS Animations */}
            <style>{`
                .anime-card {
                    -webkit-tap-highlight-color: transparent;
                }
                
                .anime-card:active {
                    transform: 
                        perspective(1000px)
                        rotateX(${tilt.rotateX * 0.5}deg)
                        rotateY(${tilt.rotateY * 0.5}deg)
                        scale(0.98) !important;
                }
                
                @keyframes glow-pulse {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 0.6; }
                }
                
                /* Character floating animation */
                .character-floating {
                    animation: float-bounce 3s ease-in-out infinite;
                }
                
                @keyframes float-bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// CARD GRID COMPONENT
// ============================================

export const CardGrid: React.FC<{
    children: React.ReactNode;
    columns?: 1 | 2 | 3 | 4;
    gap?: 'small' | 'medium' | 'large';
    world?: WorldType;
}> = ({ children, columns = 2, gap = 'medium', world = 'femboy' }) => {
    const gapConfig = {
        small: '12px',
        medium: '20px',
        large: '32px'
    };

    return (
        <div
            className={`card-grid card-grid-${world}`}
            style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${columns}, 1fr)`,
                gap: gapConfig[gap],
                padding: '16px'
            }}
        >
            {children}
        </div>
    );
};

// ============================================
// FLIP CARD COMPONENT
// ============================================

export const FlipCard: React.FC<FlipCardProps> = ({
    front,
    back,
    world = 'femboy',
    flipDirection = 'horizontal'
}) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const config = WORLD_CARD_CONFIG[world];

    return (
        <div
            className="flip-card-container"
            onClick={() => setIsFlipped(!isFlipped)}
            style={{
                perspective: '1000px',
                cursor: 'pointer',
                width: '100%',
                height: '250px'
            }}
        >
            <div
                style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transform: isFlipped
                        ? flipDirection === 'horizontal'
                            ? 'rotateY(180deg)'
                            : 'rotateX(180deg)'
                        : 'rotateY(0deg)'
                }}
            >
                {/* Front */}
                <div
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        backfaceVisibility: 'hidden',
                        background: config.gradient,
                        borderRadius: '20px',
                        border: `1px solid ${config.border}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '24px'
                    }}
                >
                    {front}
                </div>

                {/* Back */}
                <div
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        backfaceVisibility: 'hidden',
                        background: config.primary,
                        borderRadius: '20px',
                        transform: flipDirection === 'horizontal' ? 'rotateY(180deg)' : 'rotateX(180deg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '24px',
                        boxShadow: `0 10px 30px ${config.shadow}`
                    }}
                >
                    {back}
                </div>
            </div>
        </div>
    );
};

// ============================================
// EXPORTS
// ============================================

export default {
    AnimeCard,
    CardGrid,
    FlipCard
};
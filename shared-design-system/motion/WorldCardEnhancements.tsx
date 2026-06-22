/**
 * HOXBOX Enhanced 3D Anime Cards V3
 * Advanced cards with 3D Tilt, Parallax, Character Emergence, Glow Effects
 * 
 * Features:
 * - 3D perspective transforms
 * - Mouse position-based tilt
 * - Parallax background movement
 * - Character emergence on hover
 * - World-specific glow and particle effects
 * - Electric/Crystal/Sparkle effects per world
 */

import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { WorldType } from './WorldAnimationEngine';

// ============================================
// TYPES
// ============================================

interface EnhancedAnimeCardProps {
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

interface CardState {
    rotateX: number;
    rotateY: number;
    translateX: number;
    translateY: number;
    scale: number;
    isHovered: boolean;
    isPressed: boolean;
    characterVisible: boolean;
}

// ============================================
// WORLD CARD COLORS CONFIG
// ============================================

const WORLD_CARD_COLORS: Record<WorldType, {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    gradient: string;
    shadow: string;
    background: string;
    border: string;
    characterEmoji: string;
    particleType: 'electric' | 'sparkle' | 'crystal' | 'none';
}> = {
    classic: {
        primary: '#6366F1',
        secondary: '#8B5CF6',
        accent: '#10B981',
        glow: 'rgba(99, 102, 241, 0.5)',
        gradient: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
        shadow: 'rgba(99, 102, 241, 0.3)',
        background: '#0F172A',
        border: 'rgba(99, 102, 241, 0.3)',
        characterEmoji: '✨',
        particleType: 'none'
    },
    boy: {
        primary: '#FF3D00',
        secondary: '#FFEA00',
        accent: '#00E5FF',
        glow: 'rgba(255, 58, 0, 0.8)',
        gradient: 'linear-gradient(135deg, #1A0A0A 0%, #0A0A0F 100%)',
        shadow: 'rgba(255, 58, 0, 0.4)',
        background: '#0A0A0F',
        border: 'rgba(255, 58, 0, 0.4)',
        characterEmoji: '⚡',
        particleType: 'electric'
    },
    girl: {
        primary: '#FF69B4',
        secondary: '#FF9ECB',
        accent: '#FF1493',
        glow: 'rgba(255, 105, 180, 0.8)',
        gradient: 'linear-gradient(135deg, #831843 0%, #4A0519 100%)',
        shadow: 'rgba(255, 105, 180, 0.4)',
        background: '#4A0519',
        border: 'rgba(255, 105, 180, 0.4)',
        characterEmoji: '💖',
        particleType: 'sparkle'
    },
    femboy: {
        primary: '#9B59B6',
        secondary: '#00D4FF',
        accent: '#E91E63',
        glow: 'rgba(155, 89, 182, 0.8)',
        gradient: 'linear-gradient(135deg, #1E1B4B 0%, #0F0A1F 100%)',
        shadow: 'rgba(155, 89, 182, 0.4)',
        background: '#0F0A1F',
        border: 'rgba(155, 89, 182, 0.4)',
        characterEmoji: '💎',
        particleType: 'crystal'
    }
};

// ============================================
// 3D TILT HOOK
// ============================================

const use3DTilt = (maxTilt: number = 15, maxTranslate: number = 10) => {
    const [state, setState] = useState<CardState>({
        rotateX: 0,
        rotateY: 0,
        translateX: 0,
        translateY: 0,
        scale: 1,
        isHovered: false,
        isPressed: false,
        characterVisible: false
    });
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (!cardRef.current || !state.isHovered) return;

        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        const rotateY = (mouseX / (rect.width / 2)) * maxTilt;
        const rotateX = -(mouseY / (rect.height / 2)) * maxTilt;
        
        const translateX = (mouseX / rect.width) * maxTranslate;
        const translateY = (mouseY / rect.height) * maxTranslate;

        setState(prev => ({
            ...prev,
            rotateX,
            rotateY,
            translateX,
            translateY,
            scale: prev.isPressed ? 0.98 : 1.02
        }));
    }, [state.isHovered, state.isPressed, maxTilt, maxTranslate]);

    const handleMouseEnter = useCallback(() => {
        setState(prev => ({ ...prev, isHovered: true, characterVisible: true }));
    }, []);

    const handleMouseLeave = useCallback(() => {
        setState(prev => ({
            ...prev,
            rotateX: 0,
            rotateY: 0,
            translateX: 0,
            translateY: 0,
            scale: 1,
            isHovered: false,
            isPressed: false,
            characterVisible: false
        }));
    }, []);

    const handleMouseDown = useCallback(() => {
        setState(prev => ({ ...prev, isPressed: true }));
    }, []);

    const handleMouseUp = useCallback(() => {
        setState(prev => ({ ...prev, isPressed: false }));
    }, []);

    return {
        ref: cardRef,
        state,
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
// PARTICLE SYSTEM
// ============================================

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    opacity: number;
    rotation: number;
}

const useCardParticles = (world: WorldType, count: number = 20) => {
    const [particles, setParticles] = useState<Particle[]>([]);
    const [showParticles, setShowParticles] = useState(false);

    const config = WORLD_CARD_COLORS[world];

    useEffect(() => {
        if (showParticles) {
            const newParticles = Array.from({ length: count }, (_, i) => ({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: 4 + Math.random() * 8,
                opacity: 0.3 + Math.random() * 0.4,
                rotation: Math.random() * 360
            }));
            setParticles(newParticles);
        } else {
            setParticles([]);
        }
    }, [showParticles, count]);

    const getParticleStyle = (particle: Particle) => {
        const particleConfig = {
            electric: {
                background: config.secondary,
                borderRadius: '2px',
                animation: 'electric-float 2s ease-in-out infinite'
            },
            sparkle: {
                background: config.accent,
                borderRadius: '50%',
                animation: 'sparkle-float 2.5s ease-in-out infinite'
            },
            crystal: {
                background: config.secondary,
                borderRadius: '2px',
                transform: 'rotate(45deg)',
                animation: 'crystal-float 3s ease-in-out infinite'
            },
            none: {
                background: config.primary,
                borderRadius: '50%',
                animation: 'float 3s ease-in-out infinite'
            }
        }[config.particleType];

        return {
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity,
            transform: `rotate(${particle.rotation}deg)`,
            ...particleConfig
        };
    };

    return { particles, showParticles: () => setShowParticles(true), hideParticles: () => setShowParticles(false), getParticleStyle };
};

// ============================================
// ENHANCED ANIME CARD
// ============================================

export const EnhancedAnimeCard: React.FC<EnhancedAnimeCardProps> = ({
    children,
    title,
    subtitle,
    image,
    imageAlt = '',
    onClick,
    world = 'classic',
    variant = 'default',
    showCharacter = true,
    characterEmoji,
    characterPosition = 'floating',
    className = '',
    id
}) => {
    const { ref, state, handlers } = use3DTilt();
    const { particles, showParticles, getParticleStyle } = useCardParticles(world);
    const config = WORLD_CARD_COLORS[world];
    const emoji = characterEmoji || config.characterEmoji;

    // Variant configuration
    const variantConfig = {
        default: { padding: '16px', borderRadius: '16px', minHeight: '200px' },
        featured: { padding: '24px', borderRadius: '24px', minHeight: '300px' },
        compact: { padding: '12px', borderRadius: '12px', minHeight: '150px' },
        wide: { padding: '20px', borderRadius: '20px', minHeight: '180px' }
    }[variant];

    return (
        <div
            ref={ref}
            id={id}
            onClick={onClick}
            {...handlers}
            onMouseEnter={() => {
                handlers.onMouseEnter();
                showParticles();
            }}
            className={`enhanced-anime-card anime-card-${world} anime-card-${variant} ${className}`}
            style={{
                // Base Styles
                padding: variantConfig.padding,
                borderRadius: variantConfig.borderRadius,
                minHeight: variantConfig.minHeight,
                background: config.gradient,
                border: `1px solid ${state.isHovered ? config.glow : config.border}`,
                
                // 3D Transform
                transform: `
                    perspective(1000px)
                    rotateX(${state.rotateX}deg)
                    rotateY(${state.rotateY}deg)
                    translateX(${state.translateX}px)
                    translateY(${state.translateY}px)
                    scale(${state.scale})
                `,
                transformStyle: 'preserve-3d',
                
                // Effects
                boxShadow: state.isHovered
                    ? `0 25px 50px -12px ${config.shadow}, 0 0 30px ${config.glow}`
                    : `0 10px 25px -5px ${config.shadow}`,
                
                // Cursor
                cursor: onClick ? 'pointer' : 'default',
                
                // Overflow
                overflow: 'hidden',
                position: 'relative',
                
                // Transition
                transition: state.isHovered 
                    ? 'box-shadow 0.3s ease, border-color 0.3s ease' 
                    : 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease'
            }}
        >
            {/* Background Glow Effect */}
            {state.isHovered && (
                <div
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

            {/* Particle Effects */}
            {state.isHovered && particles.map(particle => (
                <div
                    key={particle.id}
                    className={`card-particle particle-${config.particleType}`}
                    style={{
                        position: 'absolute',
                        ...getParticleStyle(particle)
                    }}
                />
            ))}

            {/* Image Section */}
            {image && (
                <div
                    style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        borderRadius: variantConfig.borderRadius,
                        overflow: 'hidden',
                        transform: `translateZ(20px) translateX(${state.translateX * 0.5}px) translateY(${state.translateY * 0.5}px)`,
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
                            transform: `scale(${state.isHovered ? 1.05 : 1})`,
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
                style={{
                    position: 'relative',
                    zIndex: 2,
                    transform: `translateZ(30px)`,
                    marginTop: image ? '-60px' : 0
                }}
            >
                {title && (
                    <h3
                        style={{
                            color: '#FFFFFF',
                            fontSize: '18px',
                            fontWeight: 700,
                            marginBottom: subtitle ? '4px' : 0,
                            textShadow: state.isHovered ? `0 0 20px ${config.glow}` : 'none',
                            transition: 'text-shadow 0.3s ease'
                        }}
                    >
                        {title}
                    </h3>
                )}
                
                {subtitle && (
                    <p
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
            {showCharacter && state.characterVisible && (
                <div
                    style={{
                        position: 'absolute',
                        fontSize: characterPosition === 'floating' ? '48px' : '32px',
                        ...(characterPosition === 'left' && { left: '10px', bottom: '10px' }),
                        ...(characterPosition === 'right' && { right: '10px', bottom: '10px' }),
                        ...(characterPosition === 'center' && { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }),
                        ...(characterPosition === 'floating' && { right: '10px', top: '10px' }),
                        
                        transform: state.characterVisible
                            ? 'translateY(-20px) scale(1)'
                            : 'translateY(50px) scale(0.5)',
                        opacity: state.characterVisible ? 1 : 0,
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
                .enhanced-anime-card {
                    -webkit-tap-highlight-color: transparent;
                }
                
                .enhanced-anime-card:active {
                    transform: 
                        perspective(1000px)
                        rotateX(${state.rotateX * 0.5}deg)
                        rotateY(${state.rotateY * 0.5}deg)
                        scale(0.98) !important;
                }
                
                @keyframes glow-pulse {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 0.6; }
                }
                
                @keyframes electric-float {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    50% { transform: translateY(-15px) rotate(90deg); }
                }
                
                @keyframes sparkle-float {
                    0%, 100% { transform: translateY(0) scale(1); }
                    50% { transform: translateY(-20px) scale(1.2); }
                }
                
                @keyframes crystal-float {
                    0%, 100% { transform: translate(0, 0) rotate(45deg); }
                    50% { transform: translate(10px, -15px) rotate(45deg); }
                }
                
                @keyframes float {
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

interface CardGridProps {
    children: React.ReactNode;
    columns?: 1 | 2 | 3 | 4;
    gap?: 'small' | 'medium' | 'large';
    world?: WorldType;
}

export const CardGrid: React.FC<CardGridProps> = ({ children, columns = 2, gap = 'medium', world = 'classic' }) => {
    const gapConfig = {
        small: '12px',
        medium: '20px',
        large: '32px'
    };

    return (
        <div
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

interface FlipCardProps {
    front: React.ReactNode;
    back: React.ReactNode;
    world?: WorldType;
    flipDirection?: 'horizontal' | 'vertical';
}

export const FlipCard: React.FC<FlipCardProps> = ({
    front,
    back,
    world = 'classic',
    flipDirection = 'horizontal'
}) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const config = WORLD_CARD_COLORS[world];

    return (
        <div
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
    EnhancedAnimeCard,
    CardGrid,
    FlipCard,
    WORLD_CARD_COLORS
};
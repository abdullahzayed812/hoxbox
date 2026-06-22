/**
 * HOXBOX World Animation Engine V2
 * Centralized Animation System for All Three Worlds
 * 
 * Features:
 * - World-specific animations
 * - Character reaction triggers
 * - Particle effects
 * - Spring physics
 * - 3D transformations
 */

import React, { createContext, useContext, useState, useCallback, useRef, ReactNode } from 'react';
import type { WorldType as SharedWorldType, AnimeWorldType } from '../../shared/world-system/types/world.types';

// ============================================
// TYPES & INTERFACES
// ============================================

// Anime-only motion world types are a subset of the canonical WorldType definition.
export type WorldType = AnimeWorldType;

export interface AnimationConfig {
    duration: number;
    easing: string;
    delay?: number;
}

export interface CharacterReaction {
    emotion: 'happy' | 'excited' | 'neutral' | 'surprised' | 'celebrate';
    animation: 'bounce' | 'wave' | 'jump' | 'spin' | 'glow';
}

export interface WorldAnimationTokens {
    // Timing
    instant: number;
    fast: number;
    normal: number;
    slow: number;
    xslow: number;
    
    // Easings
    default: string;
    bounce: string;
    elastic: string;
    smooth: string;
    sharp: string;
    
    // Colors
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    background: string;
    surface: string;
    
    // Effects
    shadowBlur: number;
    glowIntensity: number;
    particleCount: number;
}

// ============================================
// WORLD ANIMATION TOKENS
// ============================================

export const WORLD_ANIMATION_TOKENS: Record<SharedWorldType, WorldAnimationTokens> = {
    // ============================================
    // CLASSIC WORLD - Minimal animations for normal watching
    // ============================================
    classic: {
        // Classic World: Clean, Flat, Minimal animations
        instant: 50,
        fast: 100,
        normal: 150,
        slow: 200,
        xslow: 300,
        
        default: 'ease-out',
        bounce: 'ease-out',
        elastic: 'ease-out',
        smooth: 'ease-in-out',
        sharp: 'ease-in-out',
        
        primary: '#6366F1',
        secondary: '#8B5CF6',
        accent: '#10B981',
        glow: 'none', // No glow in classic
        background: '#0F172A',
        surface: '#1E293B',
        
        shadowBlur: 10,
        glowIntensity: 0, // No glow
        particleCount: 0 // No particles
    },
    
    // ============================================
    // BOY WORLD - Strong, Fast, Cyber, Gaming
    // ============================================
    boy: {
        // Boy World: Strong, Fast, Cyber, Gaming
        instant: 50,
        fast: 100,
        normal: 200,
        slow: 350,
        xslow: 500,
        
        default: 'cubic-bezier(0.4, 0, 0.2, 1)',
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        elastic: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        smooth: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
        
        primary: '#2563EB',
        secondary: '#3B82F6',
        accent: '#00D4FF',
        glow: 'rgba(37, 99, 235, 0.6)',
        background: '#0F172A',
        surface: '#1E293B',
        
        shadowBlur: 20,
        glowIntensity: 0.8,
        particleCount: 15
    },
    girl: {
        // Girl World: Soft, Playful, Cute, Elastic
        instant: 100,
        fast: 200,
        normal: 400,
        slow: 600,
        xslow: 800,
        
        default: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        bounce: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)',
        elastic: 'cubic-bezier(0.68, -0.75, 0.32, 1.5)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
        sharp: 'cubic-bezier(0.5, 0, 0.75, 0)',
        
        primary: '#EC4899',
        secondary: '#F472B6',
        accent: '#FF69B4',
        glow: 'rgba(236, 72, 153, 0.6)',
        background: '#4A0519',
        surface: '#831843',
        
        shadowBlur: 25,
        glowIntensity: 0.9,
        particleCount: 20
    },
    femboy: {
        // Femboy World: Premium, Elegant, Soft Dark, Luxury
        instant: 75,
        fast: 150,
        normal: 300,
        slow: 500,
        xslow: 700,
        
        default: 'cubic-bezier(0.16, 1, 0.3, 1)',
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        elastic: 'cubic-bezier(0.4, 1.4, 0.6, 1)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
        sharp: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        
        primary: '#8B5CF6',
        secondary: '#A78BFA',
        accent: '#C084FC',
        glow: 'rgba(139, 92, 246, 0.6)',
        background: '#0F0A1F',
        surface: '#1E1B4B',
        
        shadowBlur: 30,
        glowIntensity: 1,
        particleCount: 25
    }
};

// ============================================
// ANIMATION PRESETS
// ============================================

export const ANIMATION_PRESETS = {
    // Button Animations
    button: {
        hover: {
            scale: 1.05,
            translateY: -2,
            shadow: true
        },
        press: {
            scale: 0.95,
            translateY: 0,
            shadow: false
        },
        release: {
            scale: 1,
            transition: 'spring'
        }
    },
    
    // Card Animations
    card: {
        hover: {
            scale: 1.02,
            translateY: -4,
            rotateX: 2,
            rotateY: -2,
            shadow: true
        },
        tilt: {
            maxRotateX: 15,
            maxRotateY: 15,
            perspective: 1000
        }
    },
    
    // Character Exit Animation
    characterExit: {
        duration: 600,
        easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        steps: ['scale', 'opacity', 'translateY', 'rotate']
    },
    
    // Character Enter Animation
    characterEnter: {
        duration: 800,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        steps: ['opacity', 'translateY', 'scale', 'glow']
    },
    
    // Page Transition
    pageTransition: {
        enter: {
            duration: 500,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            translateX: 50,
            opacity: 0
        },
        exit: {
            duration: 300,
            easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
            translateX: -50,
            opacity: 0
        }
    }
};

// ============================================
// CONTEXT & PROVIDER
// ============================================

interface WorldAnimationContextType {
    world: WorldType;
    tokens: WorldAnimationTokens;
    triggerCharacterReaction: (reaction: CharacterReaction) => void;
    playParticleBurst: (x: number, y: number) => void;
    getAnimationStyle: (type: keyof typeof ANIMATION_PRESETS) => React.CSSProperties;
}

const WorldAnimationContext = createContext<WorldAnimationContextType | null>(null);

interface WorldAnimationProviderProps {
    world: WorldType;
    children: ReactNode;
}

// ============================================
// SPRING PHYSICS HOOK
// ============================================

interface SpringState {
    position: number;
    velocity: number;
}

const useSpringAnimation = (
    target: number,
    stiffness: number = 300,
    damping: number = 25
) => {
    const [state, setState] = useState<SpringState>({ position: target, velocity: 0 });
    const animationRef = useRef<number>();
    const startTimeRef = useRef<number>();
    
    const animate = useCallback((timestamp: number) => {
        if (!startTimeRef.current) startTimeRef.current = timestamp;
        
        const elapsed = (timestamp - startTimeRef.current) / 1000;
        const deltaTime = 0.016; // 60fps
        
        const springForce = stiffness * (target - state.position);
        const dampingForce = -damping * state.velocity;
        const acceleration = springForce + dampingForce;
        
        const newVelocity = state.velocity + acceleration * deltaTime;
        const newPosition = state.position + newVelocity * deltaTime;
        
        if (Math.abs(target - newPosition) < 0.001 && Math.abs(newVelocity) < 0.001) {
            cancelAnimationFrame(animationRef.current!);
            setState({ position: target, velocity: 0 });
            return;
        }
        
        setState({ position: newPosition, velocity: newVelocity });
        animationRef.current = requestAnimationFrame(animate);
    }, [target, stiffness, damping, state.position, state.velocity]);
    
    React.useEffect(() => {
        startTimeRef.current = undefined;
        animationRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationRef.current!);
    }, [animate]);
    
    return state.position;
};

// ============================================
// MAIN PROVIDER
// ============================================

export const WorldAnimationProvider: React.FC<WorldAnimationProviderProps> = ({
    world,
    children
}) => {
    const [reaction, setReaction] = useState<CharacterReaction | null>(null);
    const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
    const particleIdRef = useRef(0);
    
    const tokens = WORLD_ANIMATION_TOKENS[world];
    
    const triggerCharacterReaction = useCallback((newReaction: CharacterReaction) => {
        setReaction(newReaction);
        setTimeout(() => setReaction(null), 1000);
    }, []);
    
    const playParticleBurst = useCallback((x: number, y: number) => {
        const newParticles = Array.from({ length: tokens.particleCount }, (_, i) => ({
            id: ++particleIdRef.current,
            x: x + (Math.random() - 0.5) * 50,
            y: y + (Math.random() - 0.5) * 50
        }));
        setParticles(prev => [...prev, ...newParticles]);
        setTimeout(() => {
            setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
        }, 1000);
    }, [tokens.particleCount]);
    
    const getAnimationStyle = useCallback((type: keyof typeof ANIMATION_PRESETS) => {
        const preset = ANIMATION_PRESETS[type];
        return {
            transition: `all ${tokens.normal}ms ${tokens.default}`
        };
    }, [tokens]);
    
    return (
        <WorldAnimationContext.Provider
            value={{
                world,
                tokens,
                triggerCharacterReaction,
                playParticleBurst,
                getAnimationStyle
            }}
        >
            <div data-world={world} className="world-animation-provider">
                {children}
                
                {/* Global Particle Container */}
                <div className="particle-container pointer-events-none">
                    {particles.map(p => (
                        <div
                            key={p.id}
                            className="particle-burst"
                            style={{
                                left: p.x,
                                top: p.y,
                                background: tokens.primary,
                                boxShadow: `0 0 10px ${tokens.glow}`,
                                animation: `particle-fly ${tokens.slow}ms ${tokens.bounce} forwards`
                            }}
                        />
                    ))}
                </div>
                
                {/* Global Animation Styles */}
                <style>{`
                    .world-animation-provider {
                        --world-primary: ${tokens.primary};
                        --world-secondary: ${tokens.secondary};
                        --world-accent: ${tokens.accent};
                        --world-glow: ${tokens.glow};
                        --world-bg: ${tokens.background};
                        --world-surface: ${tokens.surface};
                        --world-duration-instant: ${tokens.instant}ms;
                        --world-duration-fast: ${tokens.fast}ms;
                        --world-duration-normal: ${tokens.normal}ms;
                        --world-duration-slow: ${tokens.slow}ms;
                        --world-easing-default: ${tokens.default};
                        --world-easing-bounce: ${tokens.bounce};
                        --world-easing-elastic: ${tokens.elastic};
                    }
                    
                    @keyframes particle-fly {
                        0% {
                            transform: translate(0, 0) scale(1);
                            opacity: 1;
                        }
                        100% {
                            transform: translate(
                                ${(Math.random() - 0.5) * 100}px,
                                ${-100 - Math.random() * 50}px
                            ) scale(0);
                            opacity: 0;
                        }
                    }
                `}</style>
            </div>
        </WorldAnimationContext.Provider>
    );
};

// ============================================
// HOOK
// ============================================

export const useWorldAnimation = () => {
    const context = useContext(WorldAnimationContext);
    if (!context) {
        throw new Error('useWorldAnimation must be used within WorldAnimationProvider');
    }
    return context;
};

// ============================================
// EXPORTS
// ============================================

export default {
    WorldAnimationProvider,
    useWorldAnimation,
    WORLD_ANIMATION_TOKENS,
    ANIMATION_PRESETS,
    useSpringAnimation
};
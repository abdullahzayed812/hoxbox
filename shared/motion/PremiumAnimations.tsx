/**
 * HOXBOX Premium Animation System
 * Shared Element Transitions, Morphing, Particle Systems
 */

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

// ============================================
// TRANSITION TYPES
// ============================================

export type TransitionType = 
    | 'shared-element'
    | 'morph'
    | 'scale'
    | 'slide'
    | 'fade'
    | 'flip';

export interface TransitionConfig {
    type: TransitionType;
    duration: number;
    easing: string;
    stagger?: number;
}

// ============================================
// MOTION TOKENS
// ============================================

export const MOTION_TOKENS = {
    // Durations
    instant: 0,
    fast: 150,
    normal: 300,
    slow: 500,
    xslow: 800,
    dramatic: 1200,
    
    // Easing
    easing: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
        elastic: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        liquid: 'cubic-bezier(0.4, 0, 0.2, 1)',
        world: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    }
};

// ============================================
// SHARED ELEMENT CONTEXT
// ============================================

interface SharedElementContextValue {
    registerElement: (id: string, element: HTMLElement) => void;
    unregisterElement: (id: string) => void;
    getElement: (id: string) => HTMLElement | null;
    transition: (fromId: string, toId: string, children: React.ReactNode) => React.ReactNode;
    isTransitioning: boolean;
}

const SharedElementContext = createContext<SharedElementContextValue>({
    registerElement: () => {},
    unregisterElement: () => {},
    getElement: () => null,
    transition: (_, __, children) => children,
    isTransitioning: false
});

export const useSharedElement = () => useContext(SharedElementContext);

// ============================================
// SHARED ELEMENT PROVIDER
// ============================================

export const SharedElementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [elements, setElements] = useState<Map<string, HTMLElement>>(new Map());
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [transitionState, setTransitionState] = useState<{
        from: HTMLElement | null;
        to: HTMLElement | null;
    }>({ from: null, to: null });

    const registerElement = useCallback((id: string, element: HTMLElement) => {
        setElements(prev => new Map(prev).set(id, element));
    }, []);

    const unregisterElement = useCallback((id: string) => {
        setElements(prev => {
            const next = new Map(prev);
            next.delete(id);
            return next;
        });
    }, []);

    const getElement = useCallback((id: string) => {
        return elements.get(id) || null;
    }, [elements]);

    const transition = useCallback((
        fromId: string, 
        toId: string, 
        children: React.ReactNode
    ): React.ReactNode => {
        const from = elements.get(fromId);
        const to = elements.get(toId);
        
        if (!from || !to) return children;

        setIsTransitioning(true);
        setTransitionState({ from, to });

        // Animate from element bounds to target
        const fromRect = from.getBoundingClientRect();
        const toRect = to.getBoundingClientRect();

        // After animation completes
        setTimeout(() => {
            setIsTransitioning(false);
            setTransitionState({ from: null, to: null });
        }, 400);

        return children;
    }, [elements]);

    return (
        <SharedElementContext.Provider
            value={{ registerElement, unregisterElement, getElement, transition, isTransitioning }}
        >
            {children}
        </SharedElementContext.Provider>
    );
};

// ============================================
// ANIMATED CARD COMPONENT
// ============================================

interface AnimatedCardProps {
    id: string;
    children: React.ReactNode;
    world?: 'boy' | 'girl' | 'femboy';
    onClick?: () => void;
    className?: string;
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
    id,
    children,
    world = 'femboy',
    onClick,
    className = ''
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const { registerElement, unregisterElement } = useSharedElement();

    React.useEffect(() => {
        if (cardRef.current) {
            registerElement(id, cardRef.current);
        }
        return () => unregisterElement(id);
    }, [id, registerElement, unregisterElement]);

    const worldStyles = {
        boy: { glow: '#00D4FF', gradient: 'linear-gradient(135deg, #00D4FF, #0099CC)' },
        girl: { glow: '#FF69B4', gradient: 'linear-gradient(135deg, #FF69B4, #FFB6C1)' },
        femboy: { glow: '#C084FC', gradient: 'linear-gradient(135deg, #C084FC, #A855F7)' }
    }[world];

    return (
        <div
            ref={cardRef}
            className={`relative overflow-hidden rounded-2xl cursor-pointer ${className}`}
            onClick={onClick}
            style={{
                background: 'rgba(30, 20, 48, 0.9)',
                border: '1px solid rgba(255,255,255,0.1)',
                transition: `all ${MOTION_TOKENS.normal}ms ${MOTION_TOKENS.easing.smooth}`
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${worldStyles.glow}30`;
                e.currentTarget.style.borderColor = `${worldStyles.glow}40`;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
            }}
        >
            {children}
            
            {/* Glow effect on hover */}
            <div 
                className="absolute inset-0 opacity-0 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(circle at 50% 0%, ${worldStyles.glow}20, transparent 60%)`
                }}
            />
        </div>
    );
};

// ============================================
// PAGE MORPH TRANSITION
// ============================================

interface MorphTransitionProps {
    isActive: boolean;
    children: React.ReactNode;
}

export const MorphTransition: React.FC<MorphTransitionProps> = ({ isActive, children }) => {
    return (
        <div
            className="transition-all duration-500"
            style={{
                transform: isActive ? 'scale(1.02)' : 'scale(1)',
                opacity: isActive ? 0.95 : 1,
                filter: isActive ? 'blur(0.5px)' : 'blur(0)',
                transitionTimingFunction: MOTION_TOKENS.easing.smooth
            }}
        >
            {children}
        </div>
    );
};

// ============================================
// PARTICLE SYSTEM
// ============================================

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    speed: number;
    opacity: number;
    color: string;
}

interface ParticleSystemProps {
    world?: 'boy' | 'girl' | 'femboy';
    count?: number;
    children?: React.ReactNode;
}

export const DynamicParticleBackground: React.FC<ParticleSystemProps> = ({
    world = 'femboy',
    count = 30,
    children
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const animationRef = useRef<number>();

    const worldColors = {
        boy: ['#00D4FF', '#0099CC', '#FFD700'],
        girl: ['#FF69B4', '#FFB6C1', '#FF1493'],
        femboy: ['#C084FC', '#A855F7', '#E879F9']
    }[world];

    React.useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Initialize particles
        particlesRef.current = Array.from({ length: count }, (_, i) => ({
            id: i,
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: 2 + Math.random() * 4,
            speed: 0.2 + Math.random() * 0.5,
            opacity: 0.3 + Math.random() * 0.5,
            color: worldColors[i % worldColors.length]
        }));

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particlesRef.current.forEach(p => {
                // Move particle
                p.y -= p.speed;
                p.x += Math.sin(p.y / 50) * 0.3;

                // Reset if out of bounds
                if (p.y < -p.size) {
                    p.y = canvas.height + p.size;
                    p.x = Math.random() * canvas.width;
                }

                // Draw
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.opacity;
                ctx.fill();

                // Glow
                ctx.shadowColor = p.color;
                ctx.shadowBlur = 10;
            });

            ctx.globalAlpha = 1;
            animationRef.current = requestAnimationFrame(animate);
        };

        // Handle resize
        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        handleResize();
        window.addEventListener('resize', handleResize);

        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [world, count, worldColors]);

    return (
        <div className="relative">
            <canvas
                ref={canvasRef}
                className="absolute inset-0 pointer-events-none"
                style={{ zIndex: -1 }}
            />
            {children}
        </div>
    );
};

// ============================================
// WORLD BACKGROUND SYSTEM
// ============================================

interface WorldBackgroundProps {
    world?: 'boy' | 'girl' | 'femboy';
    children?: React.ReactNode;
}

export const DynamicWorldBackground: React.FC<WorldBackgroundProps> = ({
    world = 'femboy',
    children
}) => {
    const worldStyles = {
        boy: {
            background: 'linear-gradient(135deg, #0A1628 0%, #0D1F35 50%, #0A1628 100%)',
            accent: '#00D4FF',
            pattern: 'energy-grid'
        },
        girl: {
            background: 'linear-gradient(135deg, #1A0A18 0%, #2D1528 50%, #1A0A18 100%)',
            accent: '#FF69B4',
            pattern: 'hearts-sparkle'
        },
        femboy: {
            background: 'linear-gradient(135deg, #0F0A1A 0%, #1E1430 50%, #0F0A1A 100%)',
            accent: '#C084FC',
            pattern: 'aurora-neon'
        }
    }[world];

    return (
        <div 
            className="relative min-h-screen"
            style={{ background: worldStyles.background }}
        >
            {/* Dynamic grid pattern */}
            <div 
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: `
                        linear-gradient(${worldStyles.accent}20 1px, transparent 1px),
                        linear-gradient(90deg, ${worldStyles.accent}20 1px, transparent 1px)
                    `,
                    backgroundSize: '60px 60px',
                    animation: world === 'boy' ? 'grid-pulse 3s ease-in-out infinite' : 'none'
                }}
            />

            {/* Aurora effect for Femboy */}
            {world === 'femboy' && (
                <div 
                    className="absolute inset-0 opacity-30"
                    style={{
                        background: `
                            radial-gradient(ellipse at 20% 50%, rgba(192, 132, 252, 0.3) 0%, transparent 50%),
                            radial-gradient(ellipse at 80% 50%, rgba(168, 85, 247, 0.3) 0%, transparent 50%),
                            radial-gradient(ellipse at 50% 80%, rgba(232, 121, 249, 0.2) 0%, transparent 50%)
                        `,
                        animation: 'aurora-flow 8s ease-in-out infinite'
                    }}
                />
            )}

            {/* Floating particles for Girl */}
            {world === 'girl' && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(15)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute text-2xl"
                            style={{
                                left: `${10 + (i * 6) % 80}%`,
                                top: `${10 + (i * 7) % 80}%`,
                                animation: `float-particle ${3 + (i % 3)}s ease-in-out infinite`,
                                animationDelay: `${i * 0.2}s`
                            }}
                        >
                            {['💖', '✨', '⭐', '💕'][i % 4]}
                        </div>
                    ))}
                </div>
            )}

            {/* Energy streaks for Boy */}
            {world === 'boy' && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(5)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute h-px"
                            style={{
                                width: '200px',
                                left: `${-200 + (i * 250)}px`,
                                top: `${20 + (i * 150)}px`,
                                background: `linear-gradient(90deg, transparent, #00D4FF, transparent)`,
                                animation: `energy-streak ${2 + (i * 0.3)}s linear infinite`,
                                animationDelay: `${i * 0.5}s`
                            }}
                        />
                    ))}
                </div>
            )}

            <div className="relative z-10">{children}</div>

            <style>{`
                @keyframes aurora-flow {
                    0%, 100% { transform: translateY(0) scale(1); }
                    50% { transform: translateY(-20px) scale(1.02); }
                }
                @keyframes float-particle {
                    0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
                    50% { transform: translateY(-30px) rotate(10deg); opacity: 1; }
                }
                @keyframes energy-streak {
                    0% { transform: translateX(0); opacity: 0; }
                    50% { opacity: 0.8; }
                    100% { transform: translateX(calc(100vw + 400px)); opacity: 0; }
                }
                @keyframes grid-pulse {
                    0%, 100% { opacity: 0.1; }
                    50% { opacity: 0.2; }
                }
            `}</style>
        </div>
    );
};

export default {
    SharedElementProvider,
    SharedElementProvider,
    useSharedElement,
    AnimatedCard,
    MorphTransition,
    DynamicParticleBackground,
    DynamicWorldBackground,
    MOTION_TOKENS
};
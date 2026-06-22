/**
 * HOXBOX World Immersion System V2 - Original Splash Screen
 * Cinematic logo assembly animation
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useWorld, WORLDS, WorldType } from './WorldContext';

// ============================================
// SPLASH LETTER COMPONENT
// ============================================

interface SplashLetterProps {
    letter: string;
    delay: number;
    onComplete?: () => void;
}

const SplashLetter: React.FC<SplashLetterProps> = ({ letter, delay, onComplete }) => {
    const [position, setPosition] = useState({
        x: (Math.random() - 0.5) * 2000,
        y: (Math.random() - 0.5) * 2000,
        rotation: Math.random() * 360,
        scale: Math.random() * 0.5 + 0.5,
        opacity: 0
    });
    const [isAssembled, setIsAssembled] = useState(false);

    useEffect(() => {
        // Start animation after delay
        const timer = setTimeout(() => {
            setPosition(prev => ({ ...prev, opacity: 1 }));
            
            // Animate to final position
            setTimeout(() => {
                setIsAssembled(true);
                onComplete?.();
            }, 800);
        }, delay);

        return () => clearTimeout(timer);
    }, [delay, onComplete]);

    return (
        <div
            className="absolute font-black tracking-wider"
            style={{
                // Initial scattered position
                transform: `translate(${position.x}px, ${position.y}px) rotate(${position.rotation}deg) scale(${position.scale})`,
                opacity: position.opacity,
                fontSize: 'clamp(3rem, 12vw, 6rem)',
                transition: isAssembled 
                    ? 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease-out'
                    : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                color: '#FFFFFF',
                textShadow: isAssembled 
                    ? '0 0 40px rgba(192, 132, 252, 0.8), 0 0 80px rgba(192, 132, 252, 0.4)'
                    : 'none',
                letterSpacing: '0.1em'
            }}
        >
            {letter}
        </div>
    );
};

// ============================================
// SLOGAN ANIMATOR
// ============================================

interface SloganAnimatorProps {
    text: string;
    delay: number;
    onComplete?: () => void;
}

const SloganAnimator: React.FC<SloganAnimatorProps> = ({ text, delay, onComplete }) => {
    const [visible, setVisible] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const showTimer = setTimeout(() => setVisible(true), delay);
        return () => clearTimeout(showTimer);
    }, [delay]);

    useEffect(() => {
        if (!visible) return;

        // Animate letter by letter
        let current = 0;
        const interval = setInterval(() => {
            current++;
            setProgress(current);
            if (current >= text.length) {
                clearInterval(interval);
                onComplete?.();
            }
        }, 80);

        return () => clearInterval(interval);
    }, [visible, text, onComplete]);

    return (
        <div 
            className="flex gap-2 mt-4"
            style={{ 
                opacity: visible ? 1 : 0,
                transition: 'opacity 0.5s ease-out'
            }}
        >
            {text.split('').map((char, i) => (
                <span
                    key={i}
                    className="text-xl md:text-2xl font-semibold tracking-widest"
                    style={{
                        opacity: i < progress ? 1 : 0,
                        transform: i < progress ? 'translateY(0)' : 'translateY(20px)',
                        transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                        color: '#E0E0E0',
                        textShadow: '0 0 20px rgba(192, 132, 252, 0.5)'
                    }}
                >
                    {char}
                </span>
            ))}
        </div>
    );
};

// ============================================
// GLOW EFFECTS
// ============================================

const GlowEffect: React.FC = () => (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        {/* Central glow */}
        <div 
            className="absolute w-96 h-96 rounded-full"
            style={{
                background: 'radial-gradient(circle, rgba(192, 132, 252, 0.3) 0%, transparent 70%)',
                animation: 'pulse-glow 2s ease-in-out infinite'
            }}
        />
        
        {/* Orbiting particles */}
        {[...Array(6)].map((_, i) => (
            <div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-white"
                style={{
                    background: 'rgba(192, 132, 252, 0.8)',
                    animation: `orbit ${3 + i * 0.5}s linear infinite`,
                    animationDelay: `${i * 0.3}s`,
                    transform: `rotate(${i * 60}deg)`
                }}
            />
        ))}

        <style>{`
            @keyframes pulse-glow {
                0%, 100% { transform: scale(1); opacity: 0.5; }
                50% { transform: scale(1.2); opacity: 0.8; }
            }
            @keyframes orbit {
                from { transform: rotate(0deg) translateX(150px) rotate(0deg); }
                to { transform: rotate(360deg) translateX(150px) rotate(-360deg); }
            }
        `}</style>
    </div>
);

// ============================================
// MAIN ORIGINAL SPLASH
// ============================================

interface OriginalSplashProps {
    onComplete: () => void;
}

export const OriginalSplash: React.FC<OriginalSplashProps> = ({ onComplete }) => {
    const [logoComplete, setLogoComplete] = useState(false);
    const [sloganComplete, setSloganComplete] = useState(false);
    const [showSlogan, setShowSlogan] = useState(false);
    const [fadeOut, setFadeOut] = useState(false);

    const letters = 'HOXBOX'.split('');
    const slogan = 'FREE WATCHING';
    
    const completedCount = useRef(0);

    const handleLetterComplete = useCallback(() => {
        completedCount.current++;
        if (completedCount.current >= letters.length) {
            setLogoComplete(true);
            setShowSlogan(true);
        }
    }, []);

    const handleSloganComplete = useCallback(() => {
        setSloganComplete(true);
        
        // Wait then fade out
        setTimeout(() => {
            setFadeOut(true);
            setTimeout(onComplete, 500);
        }, 1500);
    }, [onComplete]);

    return (
        <div 
            className="fixed inset-0 flex flex-col items-center justify-center z-50 overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #0A0A1A 0%, #1A0A2E 50%, #0A0A1A 100%)',
                opacity: fadeOut ? 0 : 1,
                transition: 'opacity 0.5s ease-out'
            }}
        >
            {/* Background effects */}
            <div className="absolute inset-0">
                {/* Grid pattern */}
                <div 
                    className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: `
                            linear-gradient(rgba(192, 132, 252, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(192, 132, 252, 0.1) 1px, transparent 1px)
                        `,
                        backgroundSize: '50px 50px'
                    }}
                />
                
                {/* Glow effect */}
                <GlowEffect />
            </div>

            {/* Logo container */}
            <div className="relative flex items-center justify-center">
                {letters.map((letter, index) => (
                    <SplashLetter
                        key={index}
                        letter={letter}
                        delay={index * 150}
                        onComplete={handleLetterComplete}
                    />
                ))}
            </div>

            {/* Slogan */}
            {showSlogan && (
                <SloganAnimator 
                    text={slogan}
                    delay={0}
                    onComplete={handleSloganComplete}
                />
            )}

            {/* Loading indicator */}
            {logoComplete && !sloganComplete && (
                <div className="mt-8">
                    <div className="w-32 h-1 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                            style={{
                                width: '100%',
                                animation: 'loading-sweep 1s ease-in-out infinite'
                            }}
                        />
                    </div>
                </div>
            )}

            <style>{`
                @keyframes loading-sweep {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// WORLD SPLASH COMPONENT
// ============================================

interface WorldSplashProps {
    world: WorldType;
    onComplete: () => void;
}

export const WorldSplash: React.FC<WorldSplashProps> = ({ world, onComplete }) => {
    const config = WORLDS[world];
    const [phase, setPhase] = useState<'enter' | 'hold' | 'exit'>('enter');
    const [glowIntensity, setGlowIntensity] = useState(0);

    useEffect(() => {
        // Glow up animation
        const glowTimer = setInterval(() => {
            setGlowIntensity(prev => Math.min(1, prev + 0.1));
        }, 100);

        // Hold then exit
        setTimeout(() => {
            clearInterval(glowTimer);
            setPhase('hold');
            
            setTimeout(() => {
                setPhase('exit');
                setTimeout(onComplete, 800);
            }, 1500);
        }, 1200);

        return () => clearInterval(glowTimer);
    }, [onComplete]);

    const worldEmojis = {
        boy: '⚡',
        girl: '💖',
        femboy: '💎'
    };

    return (
        <div 
            className="fixed inset-0 flex flex-col items-center justify-center z-50"
            style={{
                background: `linear-gradient(135deg, ${config.colors.background} 0%, ${config.colors.surface} 50%, ${config.colors.background} 100%)`,
                opacity: phase === 'exit' ? 0 : 1,
                transform: phase === 'exit' ? 'scale(1.1)' : 'scale(1)',
                transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
        >
            {/* World particles */}
            <WorldParticles world={world} />

            {/* Logo */}
            <div 
                className="relative"
                style={{
                    transform: phase === 'enter' ? 'scale(0.5) rotate(-10deg)' : 'scale(1) rotate(0deg)',
                    opacity: phase === 'enter' ? 0 : 1,
                    transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
            >
                <h1 
                    className="text-6xl md:text-8xl font-black tracking-wider"
                    style={{
                        color: config.colors.primary,
                        textShadow: `0 0 ${30 + glowIntensity * 50}px ${config.colors.primary}`,
                        letterSpacing: '0.15em'
                    }}
                >
                    HOXBOX
                </h1>

                {/* World badge */}
                <div 
                    className="absolute -top-4 -right-4 text-4xl animate-bounce"
                    style={{ animationDuration: '2s' }}
                >
                    {worldEmojis[world]}
                </div>
            </div>

            {/* Slogan */}
            <div 
                className="mt-6 text-2xl md:text-3xl font-semibold tracking-widest"
                style={{
                    color: config.colors.accent,
                    opacity: glowIntensity,
                    transform: `translateY(${20 - glowIntensity * 20}px)`,
                    transition: 'all 0.5s ease-out'
                }}
            >
                FREE WATCHING
            </div>

            {/* World name */}
            <div 
                className="mt-8 px-6 py-2 rounded-full text-lg font-bold"
                style={{
                    background: `${config.colors.primary}30`,
                    color: config.colors.primary,
                    border: `2px solid ${config.colors.primary}`,
                    opacity: glowIntensity
                }}
            >
                {config.name}
            </div>
        </div>
    );
};

// ============================================
// WORLD PARTICLES
// ============================================

interface WorldParticlesProps {
    world: WorldType;
    count?: number;
}

const WorldParticles: React.FC<WorldParticlesProps> = ({ world, count = 20 }) => {
    const particles = useMemo(() => {
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 10 + 5,
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 2
        }));
    }, [count]);

    const config = WORLDS[world];
    const particleStyles = {
        boy: {
            background: config.colors.primary,
            shape: 'rounded-sm',
            animation: 'energy-float'
        },
        girl: {
            background: config.colors.primary,
            shape: 'rounded-full',
            animation: 'heart-float'
        },
        femboy: {
            background: config.colors.primary,
            shape: 'rounded-full',
            animation: 'neon-float'
        }
    }[world];

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map(p => (
                <div
                    key={p.id}
                    className="absolute"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size,
                        background: particleStyles.background,
                        borderRadius: particleStyles.shape === 'rounded-full' ? '50%' : '2px',
                        opacity: 0.6,
                        animation: `${particleStyles.animation} ${p.duration}s ease-in-out infinite`,
                        animationDelay: `${p.delay}s`,
                        boxShadow: `0 0 10px ${config.colors.primary}`
                    }}
                />
            ))}

            <style>{`
                @keyframes energy-float {
                    0%, 100% { transform: translateY(0) translateX(0); opacity: 0.6; }
                    50% { transform: translateY(-30px) translateX(10px); opacity: 1; }
                }
                @keyframes heart-float {
                    0%, 100% { transform: translateY(0) scale(1); opacity: 0.6; }
                    50% { transform: translateY(-20px) scale(1.1); opacity: 1; }
                }
                @keyframes neon-float {
                    0%, 100% { transform: translateY(0) translateX(0); opacity: 0.4; }
                    50% { transform: translateY(-40px) translateX(5px); opacity: 0.8; }
                }
            `}</style>
        </div>
    );
};

export default {
    OriginalSplash,
    WorldSplash,
    WorldParticles,
    SplashLetter,
    SloganAnimator,
    GlowEffect
};
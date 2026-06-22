/**
 * HOXBOX World Splash Screens V2
 * Cinematic Animated Splash Screens for Each World
 * 
 * Features:
 * - World-specific animations
 * - Character emergence animations
 * - Logo assembly animations
 * - Particle effects
 * - Sound-ready hooks
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { WorldType } from './WorldAnimationEngine';

// ============================================
// TYPES
// ============================================

interface SplashScreenProps {
    onComplete?: () => void;
    duration?: number;
    showLogo?: boolean;
    showCharacter?: boolean;
    world?: WorldType;
}

interface LogoAssemblyProps {
    world: WorldType;
    onComplete?: () => void;
}

// ============================================
// WORLD CONFIGURATIONS
// ============================================

const WORLD_SPLASH_CONFIG: Record<WorldType, {
    name: string;
    tagline: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        glow: string;
        background: string;
        gradient: string;
    };
    characterEmoji: string;
    particleShape: 'circle' | 'square' | 'diamond';
    animationStyle: 'cyber' | 'soft' | 'elegant';
    soundEffect?: string;
}> = {
    boy: {
        name: 'BOY WORLD',
        tagline: '⚡ قوة · شغف · انتصار',
        colors: {
            primary: '#2563EB',
            secondary: '#3B82F6',
            accent: '#00D4FF',
            glow: 'rgba(0, 212, 255, 0.8)',
            background: '#0A0F1A',
            gradient: 'linear-gradient(135deg, #0A0F1A 0%, #1E3A5F 50%, #0A0F1A 100%)'
        },
        characterEmoji: '⚡',
        particleShape: 'square',
        animationStyle: 'cyber',
        soundEffect: 'electric.mp3'
    },
    girl: {
        name: 'GIRL WORLD',
        tagline: '💖 جمال · حلم · سحر',
        colors: {
            primary: '#EC4899',
            secondary: '#F472B6',
            accent: '#FF69B4',
            glow: 'rgba(255, 105, 180, 0.8)',
            background: '#1A0512',
            gradient: 'linear-gradient(135deg, #1A0512 0%, #4A1025 50%, #1A0512 100%)'
        },
        characterEmoji: '💖',
        particleShape: 'circle',
        animationStyle: 'soft',
        soundEffect: 'sparkle.mp3'
    },
    femboy: {
        name: 'FEMBOY WORLD',
        tagline: '💎 فخامة · تميز · أناقة',
        colors: {
            primary: '#8B5CF6',
            secondary: '#A78BFA',
            accent: '#C084FC',
            glow: 'rgba(192, 132, 252, 0.8)',
            background: '#0A0514',
            gradient: 'linear-gradient(135deg, #0A0514 0%, #1E1B4B 50%, #0A0514 100%)'
        },
        characterEmoji: '💎',
        particleShape: 'diamond',
        animationStyle: 'elegant',
        soundEffect: 'crystal.mp3'
    }
};

// ============================================
// LOGO LETTER COMPONENT
// ============================================

interface LogoLetterProps {
    letter: string;
    delay: number;
    world: WorldType;
    onComplete?: () => void;
}

const LogoLetter: React.FC<LogoLetterProps> = ({ letter, delay, world, onComplete }) => {
    const [state, setState] = useState<'initial' | 'scatter' | 'moving' | 'assembled'>('initial');
    const config = WORLD_SPLASH_CONFIG[world];

    useEffect(() => {
        const timer = setTimeout(() => {
            setState('scatter');
            
            setTimeout(() => {
                setState('moving');
                
                setTimeout(() => {
                    setState('assembled');
                    onComplete?.();
                }, 800);
            }, 500);
        }, delay);

        return () => clearTimeout(timer);
    }, [delay, onComplete]);

    const getInitialTransform = () => {
        if (state === 'initial') {
            return {
                x: (Math.random() - 0.5) * 1500,
                y: (Math.random() - 0.5) * 1500,
                rotation: Math.random() * 720 - 360,
                scale: Math.random() * 0.5 + 0.5
            };
        }
        return { x: 0, y: 0, rotation: 0, scale: 1 };
    };

    const initialTransform = getInitialTransform();

    return (
        <div
            className={`logo-letter logo-letter-${world}`}
            style={{
                fontSize: 'clamp(3rem, 15vw, 7rem)',
                fontWeight: 900,
                color: state === 'assembled' ? config.colors.primary : 'rgba(255,255,255,0.3)',
                textShadow: state === 'assembled'
                    ? `0 0 40px ${config.colors.glow}, 0 0 80px ${config.colors.glow}`
                    : 'none',
                transform: `
                    translate(${initialTransform.x}px, ${initialTransform.y}px)
                    rotate(${initialTransform.rotation}deg)
                    scale(${initialTransform.scale})
                `,
                opacity: state === 'initial' ? 0 : 1,
                transition: state === 'moving'
                    ? `transform 1s ${config.colors.primary === '#2563EB' ? 'cubic-bezier(0.4, 0, 0.2, 1)' : config.colors.primary === '#EC4899' ? 'cubic-bezier(0.34, 1.56, 0.64, 1)' : 'cubic-bezier(0.16, 1, 0.3, 1)'}, opacity 0.3s ease`
                    : state === 'assembled'
                    ? 'text-shadow 0.5s ease'
                    : 'none',
                letterSpacing: '0.1em',
                userSelect: 'none'
            }}
        >
            {letter}
        </div>
    );
};

// ============================================
// PARTICLE SYSTEM COMPONENT
// ============================================

interface ParticleProps {
    index: number;
    world: WorldType;
}

const Particle: React.FC<ParticleProps> = ({ index, world }) => {
    const config = WORLD_SPLASH_CONFIG[world];
    const size = Math.random() * 15 + 5;
    const duration = Math.random() * 3 + 2;
    const delay = Math.random() * 2;

    return (
        <div
            className={`particle particle-${world}`}
            style={{
                position: 'absolute',
                width: `${size}px`,
                height: `${size}px`,
                background: config.colors.primary,
                borderRadius: config.particleShape === 'circle' ? '50%' : config.particleShape === 'diamond' ? '2px' : '0',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.6,
                animation: `particle-float-${world} ${duration}s ease-in-out infinite`,
                animationDelay: `${delay}s`,
                boxShadow: `0 0 ${size}px ${config.colors.glow}`,
                transform: config.particleShape === 'diamond' ? 'rotate(45deg)' : 'none'
            }}
        />
    );
};

// ============================================
// CHARACTER EMERGENCE COMPONENT
// ============================================

interface CharacterEmergenceProps {
    world: WorldType;
    size?: 'small' | 'medium' | 'large' | 'xlarge';
}

const CharacterEmergence: React.FC<CharacterEmergenceProps> = ({ world, size = 'large' }) => {
    const config = WORLD_SPLASH_CONFIG[world];
    const [phase, setPhase] = useState<'hidden' | 'emerging' | 'visible' | 'celebrating'>('hidden');

    useEffect(() => {
        setTimeout(() => setPhase('emerging'), 500);
        setTimeout(() => setPhase('visible'), 800);
        setTimeout(() => setPhase('celebrating'), 1500);
    }, []);

    const sizes = {
        small: '40px',
        medium: '60px',
        large: '80px',
        xlarge: '120px'
    };

    return (
        <div
            className={`character-emergence character-${world}`}
            style={{
                fontSize: sizes[size],
                transform: `
                    scale(${phase === 'hidden' ? 0 : phase === 'emerging' ? 0.5 : 1})
                    translateY(${phase === 'hidden' ? 50 : 0}px)
                `,
                opacity: phase === 'hidden' ? 0 : 1,
                transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                filter: phase === 'celebrating'
                    ? `drop-shadow(0 0 30px ${config.colors.glow})`
                    : 'none',
                animation: phase === 'celebrating' ? 'character-pulse 0.5s ease-in-out infinite' : 'none'
            }}
        >
            {config.characterEmoji}
        </div>
    );
};

// ============================================
// BOY WORLD SPLASH
// ============================================

const BoySplashContent: React.FC<SplashScreenProps> = ({ onComplete, showCharacter = true }) => {
    const [phase, setPhase] = useState<'logo' | 'tagline' | 'complete'>('logo');
    const completedRef = useRef(0);
    const config = WORLD_SPLASH_CONFIG.boy;

    const letters = 'HOXBOX'.split('');

    const handleLetterComplete = useCallback(() => {
        completedRef.current++;
        if (completedRef.current >= letters.length) {
            setPhase('tagline');
            setTimeout(() => {
                setPhase('complete');
                onComplete?.();
            }, 1500);
        }
    }, [letters.length, onComplete]);

    return (
        <div
            className="boy-splash"
            style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%'
            }}
        >
            {/* Logo */}
            <div
                className="logo-container"
                style={{
                    display: 'flex',
                    gap: '4px',
                    marginBottom: '32px'
                }}
            >
                {letters.map((letter, index) => (
                    <LogoLetter
                        key={index}
                        letter={letter}
                        delay={index * 100}
                        world="boy"
                        onComplete={handleLetterComplete}
                    />
                ))}
            </div>

            {/* Tagline */}
            {phase !== 'logo' && (
                <div
                    className="tagline"
                    style={{
                        color: config.colors.accent,
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        opacity: phase === 'complete' ? 1 : 0,
                        transform: phase === 'complete' ? 'translateY(0)' : 'translateY(20px)',
                        transition: 'all 0.5s ease'
                    }}
                >
                    {config.tagline}
                </div>
            )}

            {/* Character */}
            {showCharacter && phase === 'complete' && (
                <div style={{ marginTop: '48px' }}>
                    <CharacterEmergence world="boy" size="xlarge" />
                </div>
            )}
        </div>
    );
};

// ============================================
// GIRL WORLD SPLASH
// ============================================

const GirlSplashContent: React.FC<SplashScreenProps> = ({ onComplete, showCharacter = true }) => {
    const [phase, setPhase] = useState<'logo' | 'tagline' | 'complete'>('logo');
    const config = WORLD_SPLASH_CONFIG.girl;

    useEffect(() => {
        const timer1 = setTimeout(() => setPhase('tagline'), 2000);
        const timer2 = setTimeout(() => {
            setPhase('complete');
            onComplete?.();
        }, 3500);
        return () => { clearTimeout(timer1); clearTimeout(timer2); };
    }, [onComplete]);

    return (
        <div
            className="girl-splash"
            style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%'
            }}
        >
            {/* Animated Heart Background */}
            <div
                className="heart-bg"
                style={{
                    position: 'absolute',
                    width: '300px',
                    height: '300px',
                    background: `radial-gradient(circle, ${config.colors.primary}30 0%, transparent 70%)`,
                    borderRadius: '50%',
                    animation: 'heart-pulse 2s ease-in-out infinite'
                }}
            />

            {/* Logo with Sakura Effect */}
            <h1
                className="logo-text"
                style={{
                    fontSize: 'clamp(3rem, 15vw, 7rem)',
                    fontWeight: 900,
                    background: `linear-gradient(135deg, ${config.colors.primary} 0%, ${config.colors.accent} 100%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    textShadow: 'none',
                    opacity: phase === 'logo' ? 0 : 1,
                    transform: phase === 'logo' ? 'scale(0.8)' : 'scale(1)',
                    transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    letterSpacing: '0.15em'
                }}
            >
                HOXBOX
            </h1>

            {/* Tagline */}
            {phase !== 'logo' && (
                <p
                    className="tagline"
                    style={{
                        color: config.colors.accent,
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        marginTop: '24px',
                        opacity: phase === 'complete' ? 1 : 0,
                        transform: phase === 'complete' ? 'translateY(0)' : 'translateY(20px)',
                        transition: 'all 0.5s ease 0.3s'
                    }}
                >
                    {config.tagline}
                </p>
            )}

            {/* Character with Flower Effect */}
            {showCharacter && phase === 'complete' && (
                <div
                    className="character-container"
                    style={{
                        marginTop: '48px',
                        animation: 'flower-bloom 1s ease-out forwards'
                    }}
                >
                    <CharacterEmergence world="girl" size="xlarge" />
                </div>
            )}

            {/* Sakura Petals */}
            {phase !== 'logo' && (
                <div className="sakura-container">
                    {[...Array(15)].map((_, i) => (
                        <div
                            key={i}
                            className="sakura-petal"
                            style={{
                                position: 'absolute',
                                fontSize: '20px',
                                left: `${10 + Math.random() * 80}%`,
                                top: '-20px',
                                animation: `sakura-fall ${5 + Math.random() * 3}s linear infinite`,
                                animationDelay: `${Math.random() * 3}s`,
                                opacity: 0.7
                            }}
                        >
                            🌸
                        </div>
                    ))}
                </div>
            )}

            <style>{`
                @keyframes heart-pulse {
                    0%, 100% { transform: scale(1); opacity: 0.3; }
                    50% { transform: scale(1.2); opacity: 0.5; }
                }
                
                @keyframes flower-bloom {
                    0% { transform: scale(0) rotate(-180deg); opacity: 0; }
                    100% { transform: scale(1) rotate(0deg); opacity: 1; }
                }
                
                @keyframes sakura-fall {
                    0% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
                    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
                }
            `}</style>
        </div>
    );
};

// ============================================
// FEMBOY WORLD SPLASH
// ============================================

const FemboySplashContent: React.FC<SplashScreenProps> = ({ onComplete, showCharacter = true }) => {
    const [phase, setPhase] = useState<'logo' | 'tagline' | 'complete'>('logo');
    const config = WORLD_SPLASH_CONFIG.femboy;

    useEffect(() => {
        const timer1 = setTimeout(() => setPhase('tagline'), 1800);
        const timer2 = setTimeout(() => {
            setPhase('complete');
            onComplete?.();
        }, 3000);
        return () => { clearTimeout(timer1); clearTimeout(timer2); };
    }, [onComplete]);

    return (
        <div
            className="femboy-splash"
            style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%'
            }}
        >
            {/* Glowing Ring */}
            <div
                className="glow-ring"
                style={{
                    position: 'absolute',
                    width: '400px',
                    height: '400px',
                    border: `2px solid ${config.colors.primary}40`,
                    borderRadius: '50%',
                    animation: 'ring-expand 3s ease-in-out infinite'
                }}
            />

            {/* Logo with Premium Effect */}
            <h1
                className="logo-text"
                style={{
                    fontSize: 'clamp(3rem, 15vw, 7rem)',
                    fontWeight: 900,
                    color: config.colors.primary,
                    textShadow: `
                        0 0 20px ${config.colors.glow},
                        0 0 40px ${config.colors.glow},
                        0 0 60px ${config.colors.glow}
                    `,
                    opacity: phase === 'logo' ? 0 : 1,
                    transform: phase === 'logo' ? 'translateY(30px)' : 'translateY(0)',
                    transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
                    letterSpacing: '0.2em'
                }}
            >
                HOXBOX
            </h1>

            {/* Tagline with Fade Effect */}
            {phase !== 'logo' && (
                <p
                    className="tagline"
                    style={{
                        color: config.colors.accent,
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        marginTop: '24px',
                        opacity: phase === 'complete' ? 1 : 0,
                        transform: phase === 'complete' ? 'translateY(0)' : 'translateY(20px)',
                        transition: 'all 0.5s ease 0.3s',
                        letterSpacing: '0.15em'
                    }}
                >
                    {config.tagline}
                </p>
            )}

            {/* Character with Crystal Effect */}
            {showCharacter && phase === 'complete' && (
                <div
                    className="character-container"
                    style={{
                        marginTop: '48px',
                        position: 'relative'
                    }}
                >
                    <CharacterEmergence world="femboy" size="xlarge" />
                    
                    {/* Crystal Particles */}
                    {[...Array(8)].map((_, i) => (
                        <div
                            key={i}
                            className="crystal-particle"
                            style={{
                                position: 'absolute',
                                width: '8px',
                                height: '8px',
                                background: config.colors.accent,
                                borderRadius: '2px',
                                transform: 'rotate(45deg)',
                                top: `${50 + Math.sin(i * 45) * 60}%`,
                                left: `${50 + Math.cos(i * 45) * 60}%`,
                                animation: `crystal-orbit 2s linear infinite`,
                                animationDelay: `${i * 0.25}s`,
                                boxShadow: `0 0 10px ${config.colors.glow}`
                            }}
                        />
                    ))}
                </div>
            )}

            <style>{`
                @keyframes ring-expand {
                    0%, 100% { transform: scale(0.8); opacity: 0.3; }
                    50% { transform: scale(1.1); opacity: 0.6; }
                }
                
                @keyframes crystal-orbit {
                    0% { transform: rotate(45deg) translateX(30px) rotate(-45deg); }
                    100% { transform: rotate(45deg) translateX(60px) rotate(-405deg); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// MAIN SPLASH SCREEN COMPONENT
// ============================================

export const WorldSplashScreen: React.FC<SplashScreenProps> = ({
    onComplete,
    duration = 4000,
    showLogo = true,
    showCharacter = true,
    world = 'femboy'
}) => {
    const [visible, setVisible] = useState(true);
    const config = WORLD_SPLASH_CONFIG[world];

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            onComplete?.();
        }, duration);
        return () => clearTimeout(timer);
    }, [duration, onComplete]);

    const SplashContent = world === 'boy' ? BoySplashContent :
                          world === 'girl' ? GirlSplashContent :
                          FemboySplashContent;

    return (
        <div
            className={`world-splash-screen splash-${world}`}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: config.gradient,
                zIndex: 9999,
                opacity: visible ? 1 : 0,
                transition: 'opacity 0.8s ease',
                overflow: 'hidden'
            }}
        >
            {/* Background Pattern */}
            <div
                className="bg-pattern"
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
                        radial-gradient(circle at 50% 50%, ${config.colors.primary}10 0%, transparent 50%)
                    `,
                    backgroundSize: '100% 100%'
                }}
            />

            {/* Particles */}
            {[...Array(30)].map((_, i) => (
                <Particle key={i} index={i} world={world} />
            ))}

            {/* Main Content */}
            {visible && (
                <SplashContent
                    onComplete={() => {}}
                    showCharacter={showCharacter}
                />
            )}

            {/* World Badge */}
            <div
                className="world-badge"
                style={{
                    position: 'absolute',
                    bottom: '30px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    padding: '8px 24px',
                    background: `${config.colors.primary}30`,
                    border: `1px solid ${config.colors.primary}`,
                    borderRadius: '20px',
                    color: config.colors.primary,
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    opacity: visible ? 1 : 0,
                    transition: 'opacity 0.5s ease 0.5s'
                }}
            >
                {config.name}
            </div>
        </div>
    );
};

// ============================================
// SEPARATE WORLD SPLASHES
// ============================================

export const BoySplashScreen: React.FC<Omit<SplashScreenProps, 'world'>> = (props) => (
    <WorldSplashScreen {...props} world="boy" />
);

export const GirlSplashScreen: React.FC<Omit<SplashScreenProps, 'world'>> = (props) => (
    <WorldSplashScreen {...props} world="girl" />
);

export const FemboySplashScreen: React.FC<Omit<SplashScreenProps, 'world'>> = (props) => (
    <WorldSplashScreen {...props} world="femboy" />
);

// ============================================
// EXPORTS
// ============================================

export default {
    WorldSplashScreen,
    BoySplashScreen,
    GirlSplashScreen,
    FemboySplashScreen,
    CharacterEmergence,
    LogoLetter,
    Particle
};
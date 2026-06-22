/**
 * HOXBOX Immersive System - Ad Break Character Experience
 * Friendly character appears during mandatory ad breaks
 */

import React, { useState, useEffect } from 'react';

// ============================================
// CHARACTER TYPES
// ============================================

export type WorldType = 'boy' | 'girl' | 'femboy';
export type CharacterMood = 'happy' | 'waving' | 'excited' | 'neutral';

export interface AdCharacterConfig {
    world: WorldType;
    emoji: string;
    name: string;
    color: string;
    animation: string;
    waveStyle: string;
}

// ============================================
// CHARACTER CONFIGS
// ============================================

const CHARACTER_CONFIGS: Record<WorldType, AdCharacterConfig> = {
    boy: {
        world: 'boy',
        emoji: '⚡',
        name: 'Thunder',
        color: '#00D4FF',
        animation: 'energy-bounce',
        waveStyle: 'fast-wave'
    },
    girl: {
        world: 'girl',
        emoji: '💖',
        name: 'Sweetie',
        color: '#FF69B4',
        animation: 'cute-bounce',
        waveStyle: 'soft-wave'
    },
    femboy: {
        world: 'femboy',
        emoji: '💎',
        name: 'Glitter',
        color: '#C084FC',
        animation: 'elegant-float',
        waveStyle: 'gentle-wave'
    }
};

// ============================================
// AD BREAK CHARACTER
// ============================================

interface AdBreakCharacterProps {
    world?: WorldType;
    mood?: CharacterMood;
    onAnimationComplete?: () => void;
}

export const AdBreakCharacter: React.FC<AdBreakCharacterProps> = ({
    world = 'femboy',
    mood = 'waving',
    onAnimationComplete
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isExiting, setIsExiting] = useState(false);
    const config = CHARACTER_CONFIGS[world];

    useEffect(() => {
        // Entrance animation
        const entranceTimer = setTimeout(() => {
            setIsVisible(true);
        }, 500);

        // Exit after duration
        const exitTimer = setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
                setIsVisible(false);
                onAnimationComplete?.();
            }, 400);
        }, 5000);

        return () => {
            clearTimeout(entranceTimer);
            clearTimeout(exitTimer);
        };
    }, [onAnimationComplete]);

    return (
        <div
            className="absolute bottom-4 left-4 z-50 pointer-events-none"
            style={{
                transform: isExiting 
                    ? 'translateY(100px) opacity-0' 
                    : isVisible 
                        ? 'translateY(0) opacity-1' 
                        : 'translateY(50px) opacity-0',
                transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
        >
            <div className="relative">
                {/* Character glow */}
                <div 
                    className="absolute inset-0 rounded-full blur-xl"
                    style={{
                        background: config.color,
                        opacity: 0.3,
                        transform: 'scale(1.5)'
                    }}
                />

                {/* Character container */}
                <div 
                    className="relative flex flex-col items-center"
                    style={{ animation: `${config.animation} 1s ease-in-out infinite` }}
                >
                    {/* Character emoji */}
                    <div 
                        className="text-5xl"
                        style={{
                            filter: `drop-shadow(0 0 15px ${config.color})`
                        }}
                    >
                        {config.emoji}
                    </div>

                    {/* Character name */}
                    <div 
                        className="mt-1 px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                            background: `${config.color}20`,
                            color: config.color,
                            border: `1px solid ${config.color}40`
                        }}
                    >
                        {config.name}
                    </div>

                    {/* Waving hand animation */}
                    {mood === 'waving' && (
                        <div 
                            className="absolute -top-2 -right-2 text-2xl"
                            style={{ 
                                animation: `${config.waveStyle} 0.5s ease-in-out infinite`,
                                transformOrigin: 'bottom center'
                            }}
                        >
                            👋
                        </div>
                    )}
                </div>

                {/* Legal disclaimer */}
                <div 
                    className="mt-3 max-w-[200px] p-2 rounded-lg bg-black/60 backdrop-blur-sm"
                    style={{ animation: 'fade-in 0.5s ease-out 1s both' }}
                >
                    <p className="text-[10px] text-gray-300 leading-relaxed">
                        Advertisements are provided by third-party advertisers. 
                        HOXBOX does not endorse or guarantee advertised products or services.
                    </p>
                </div>
            </div>

            <style>{`
                @keyframes energy-bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                }
                @keyframes cute-bounce {
                    0%, 100% { transform: translateY(0) scale(1); }
                    50% { transform: translateY(-5px) scale(1.05); }
                }
                @keyframes elegant-float {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    25% { transform: translateY(-6px) rotate(2deg); }
                    75% { transform: translateY(-6px) rotate(-2deg); }
                }
                @keyframes fast-wave {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(15deg); }
                    75% { transform: rotate(-15deg); }
                }
                @keyframes soft-wave {
                    0%, 100% { transform: rotate(0deg) scale(1); }
                    50% { transform: rotate(10deg) scale(1.1); }
                }
                @keyframes gentle-wave {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(8deg); }
                }
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// AD BREAK WRAPPER
// ============================================

interface AdBreakWrapperProps {
    children: React.ReactNode;
    world?: WorldType;
    showCharacter?: boolean;
    adDuration?: number;
}

export const AdBreakWrapper: React.FC<AdBreakWrapperProps> = ({
    children,
    world = 'femboy',
    showCharacter = true,
    adDuration = 15
}) => {
    const [timeRemaining, setTimeRemaining] = useState(adDuration);
    const [isAdPlaying, setIsAdPlaying] = useState(false);

    useEffect(() => {
        if (!isAdPlaying) return;

        const timer = setInterval(() => {
            setTimeRemaining(prev => {
                if (prev <= 1) {
                    setIsAdPlaying(false);
                    return adDuration;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isAdPlaying, adDuration]);

    const startAd = () => setIsAdPlaying(true);
    const skipAd = () => setIsAdPlaying(false);

    return (
        <div className="relative">
            {children}
            
            {isAdPlaying && showCharacter && (
                <>
                    <AdBreakCharacter world={world} />
                    
                    {/* Skip button */}
                    <button
                        onClick={skipAd}
                        className="absolute top-4 right-4 z-50 px-4 py-2 rounded-full text-sm font-semibold bg-black/50 text-white hover:bg-black/70 transition-colors"
                    >
                        Skip Ad ({timeRemaining}s)
                    </button>
                </>
            )}
        </div>
    );
};

export default {
    AdBreakCharacter,
    AdBreakWrapper,
    CHARACTER_CONFIGS
};
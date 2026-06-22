/**
 * HOXBOX World Immersion System V2 - World Selection Screen
 * PREMIUM CHARACTER-BASED VERSION - All emojis replaced with real characters
 * 
 * ⚠️ VISUAL IDENTITY CORRECTION: Removed all emoji assets
 * ✅ Replaced with premium anime character avatars
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useWorld, WORLDS, WorldType } from './WorldContext';
import { 
    BoyCharacterAvatar, 
    GirlCharacterAvatar, 
    FemboyCharacterAvatar,
    BOY_CHARACTERS,
    GIRL_CHARACTERS,
    FEMBOY_CHARACTERS
} from '../characters';

// Character mapping for each world
const WORLD_CHARACTERS = {
    boy: BOY_CHARACTERS[0], // Blaze Knight
    girl: GIRL_CHARACTERS[0], // Sakura Princess
    femboy: FEMBOY_CHARACTERS[0] // Neko Prince
};

// Character Avatar Components
const CharacterAvatarComponent = ({ world, size, animated }: { world: WorldType; size: string; animated: boolean }) => {
    const avatarProps = { size, animated };
    switch (world) {
        case 'boy': return <BoyCharacterAvatar characterId="blaze_knight" {...avatarProps} />;
        case 'girl': return <GirlCharacterAvatar characterId="sakura_princess" {...avatarProps} />;
        case 'femboy': return <FemboyCharacterAvatar characterId="neko_prince" {...avatarProps} />;
        default: return null;
    }
};

// ============================================
// SVG PARTICLE (replacing emoji particles)
// ============================================

interface SVGSVGParticleProps {
    type: 'energy' | 'sparkle' | 'star' | 'heart' | 'gem';
    color: string;
}

const SVGParticle: React.FC<SVGSVGParticleProps> = ({ type, color }) => {
    const paths = {
        energy: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
        sparkle: 'M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z',
        star: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z',
        heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
        gem: 'M12 2L2 9l10 13 10-13L12 2zm0 3l7 5-7 9-7-9 7-5z'
    };

    return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill={color}>
            <path d={paths[type]} />
        </svg>
    );
};

// ============================================
// WORLD CARD COMPONENT
// ============================================

interface WorldCardProps {
    world: WorldType;
    isSelected: boolean;
    onSelect: () => void;
}

const WorldCard: React.FC<WorldCardProps> = ({ world, isSelected, onSelect }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const config = WORLDS[world];

    // Handle selection animation
    const handleClick = () => {
        setIsAnimating(true);
        setTimeout(() => {
            onSelect();
        }, 600);
    };

    const worldMotionStyles = {
        boy: {
            borderGlow: '0 0 30px rgba(0, 212, 255, 0.5)',
            particleColor: '#00D4FF',
            accentGlow: 'rgba(0, 212, 255, 0.3)',
            particleTypes: ['energy', 'sparkle'] as const
        },
        girl: {
            borderGlow: '0 0 30px rgba(255, 105, 180, 0.5)',
            particleColor: '#FF69B4',
            accentGlow: 'rgba(255, 105, 180, 0.3)',
            particleTypes: ['heart', 'sparkle'] as const
        },
        femboy: {
            borderGlow: '0 0 30px rgba(192, 132, 252, 0.5)',
            particleColor: '#C084FC',
            accentGlow: 'rgba(192, 132, 252, 0.3)',
            particleTypes: ['gem', 'sparkle'] as const
        }
    }[world];

    return (
        <div
            ref={cardRef}
            className="relative cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleClick}
            style={{
                transform: isAnimating 
                    ? 'scale(1.05)' 
                    : isHovered 
                        ? 'scale(1.02) translateY(-10px)' 
                        : 'scale(1)',
                transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                opacity: isAnimating ? 0 : 1
            }}
        >
            {/* Card background */}
            <div 
                className="relative rounded-3xl overflow-hidden"
                style={{
                    background: `linear-gradient(135deg, ${config.colors.surface} 0%, ${config.colors.background} 100%)`,
                    border: `2px solid ${config.colors.primary}40`,
                    boxShadow: isHovered ? worldMotionStyles.borderGlow : 'none',
                    transition: 'all 0.5s ease'
                }}
            >
                {/* Inner glow effect */}
                <div 
                    className="absolute inset-0"
                    style={{
                        background: `radial-gradient(circle at 50% 0%, ${worldMotionStyles.accentGlow} 0%, transparent 50%)`
                    }}
                />

                {/* SVG Particle Field */}
                <ParticleField world={world} isActive={isHovered} config={worldMotionStyles} />

                {/* Content */}
                <div className="relative p-6 z-10">
                    {/* PREMIUM CHARACTER AVATAR (replacing emoji mascot) */}
                    <div 
                        className="mb-4 flex justify-center"
                        style={{
                            animation: isHovered 
                                ? world === 'girl' 
                                    ? 'bounce-gentle 1s ease-in-out infinite' 
                                    : 'float-up 2s ease-in-out infinite'
                                : 'none',
                            transform: isHovered ? 'translateY(-10px)' : 'translateY(0)'
                        }}
                    >
                        <CharacterAvatarComponent 
                            world={world} 
                            size="xl" 
                            animated={isHovered} 
                        />
                    </div>

                    {/* World name */}
                    <h2 
                        className="text-2xl font-black text-center mb-2"
                        style={{
                            color: config.colors.primary,
                            textShadow: `0 0 20px ${config.colors.primary}50`
                        }}
                    >
                        {config.name}
                    </h2>

                    {/* Tagline */}
                    <p 
                        className="text-center text-sm mb-4"
                        style={{ color: '#888' }}
                    >
                        {config.tagline}
                    </p>

                    {/* Description */}
                    <p 
                        className="text-center text-xs"
                        style={{ color: '#666' }}
                    >
                        {config.mascot.description}
                    </p>

                    {/* World decorations (SVG version) */}
                    <WorldDecorations world={world} isActive={isHovered} config={worldMotionStyles} />

                    {/* CTA */}
                    <div 
                        className="mt-4 text-center px-4 py-2 rounded-full"
                        style={{
                            background: `${config.colors.primary}20`,
                            color: config.colors.primary,
                            border: `1px solid ${config.colors.primary}40`
                        }}
                    >
                        {isHovered ? '✦ Enter World ✦' : 'Choose'}
                    </div>
                </div>
            </div>

            {/* Selection ring */}
            {isSelected && (
                <div 
                    className="absolute inset-0 rounded-3xl border-4 border-white animate-pulse"
                    style={{ opacity: 0.5 }}
                />
            )}
        </div>
    );
};

// ============================================
// SVG PARTICLE FIELD (replacing emoji particles)
// ============================================

interface ParticleFieldProps {
    world: WorldType;
    isActive: boolean;
    config: {
        particleColor: string;
        particleTypes: readonly ('energy' | 'sparkle' | 'star' | 'heart' | 'gem')[];
    };
}

const ParticleField: React.FC<ParticleFieldProps> = ({ world, isActive, config }) => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {isActive && [...Array(6)].map((_, i) => (
                <div
                    key={i}
                    className="absolute"
                    style={{
                        top: `${20 + Math.random() * 60}%`,
                        left: `${10 + Math.random() * 80}%`,
                        animation: `float-particle ${2 + Math.random()}s ease-in-out infinite`,
                        animationDelay: `${i * 0.2}s`
                    }}
                >
                    <SVGParticle 
                        type={config.particleTypes[i % config.particleTypes.length]} 
                        color={config.particleColor}
                    />
                </div>
            ))}
        </div>
    );
};

// ============================================
// SVG WORLD DECORATIONS (replacing emoji decorations)
// ============================================

interface WorldDecorationsProps {
    world: WorldType;
    isActive: boolean;
    config: {
        particleColor: string;
        particleTypes: readonly ('energy' | 'sparkle' | 'star' | 'heart' | 'gem')[];
    };
}

const WorldDecorations: React.FC<WorldDecorationsProps> = ({ world, isActive, config }) => {
    const decorations = {
        boy: [
            { type: 'energy' as const, position: 'top-2 left-2', delay: 0 },
            { type: 'sparkle' as const, position: 'top-2 right-2', delay: 0.5 },
            { type: 'sparkle' as const, position: 'bottom-2 left-2', delay: 1 }
        ],
        girl: [
            { type: 'heart' as const, position: 'top-2 left-2', delay: 0 },
            { type: 'heart' as const, position: 'top-2 right-2', delay: 0.3 },
            { type: 'sparkle' as const, position: 'bottom-2 left-2', delay: 0.6 }
        ],
        femboy: [
            { type: 'gem' as const, position: 'top-2 left-2', delay: 0 },
            { type: 'sparkle' as const, position: 'top-2 right-2', delay: 0.4 },
            { type: 'sparkle' as const, position: 'bottom-2 left-2', delay: 0.8 }
        ]
    };

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {decorations[world].map((dec, i) => (
                <div
                    key={i}
                    className={`absolute ${dec.position}`}
                    style={{
                        opacity: isActive ? 1 : 0.3,
                        transform: isActive 
                            ? `translateY(${Math.sin(Date.now() / 500 + i) * 5}px)` 
                            : 'translateY(0)',
                        transition: 'all 0.5s ease'
                    }}
                >
                    <span 
                        className="block"
                        style={{ 
                            animation: isActive 
                                ? `twinkle ${1 + i * 0.3}s ease-in-out infinite` 
                                : 'none',
                            animationDelay: `${dec.delay}s`
                        }}
                    >
                        <SVGParticle type={dec.type} color={config.particleColor} />
                    </span>
                </div>
            ))}
        </div>
    );
};

// ============================================
// WORLD SELECTION SCREEN
// ============================================

interface WorldSelectionScreenProps {
    onSelect: (world: WorldType) => void;
}

export const WorldSelectionScreen: React.FC<WorldSelectionScreenProps> = ({ onSelect }) => {
    const [selectedWorld, setSelectedWorld] = useState<WorldType | null>(null);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const handleWorldSelect = (world: WorldType) => {
        setSelectedWorld(world);
        setIsTransitioning(true);
        
        setTimeout(() => {
            onSelect(world);
        }, 800);
    };

    return (
        <div 
            className="fixed inset-0 flex flex-col items-center justify-center p-4"
            style={{
                background: 'linear-gradient(180deg, #0A0A1A 0%, #1A0A2E 50%, #0A0A1A 100%)',
                opacity: isTransitioning ? 0 : 1,
                transition: 'opacity 0.5s ease'
            }}
        >
            {/* Background grid */}
            <div 
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(192, 132, 252, 0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(192, 132, 252, 0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px'
                }}
            />

            {/* Title */}
            <h1 
                className="text-3xl md:text-5xl font-black text-white mb-2 tracking-wider"
                style={{ textShadow: '0 0 40px rgba(192, 132, 252, 0.5)' }}
            >
                CHOOSE YOUR WORLD
            </h1>

            <p className="text-gray-400 mb-8 text-center max-w-md">
                Select a world that speaks to your soul. Each world offers a unique experience.
            </p>

            {/* World cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
                {(['boy', 'girl', 'femboy'] as WorldType[]).map(world => (
                    <WorldCard
                        key={world}
                        world={world}
                        isSelected={selectedWorld === world}
                        onSelect={() => handleWorldSelect(world)}
                    />
                ))}
            </div>

            {/* Skip option */}
            <button 
                className="mt-8 text-gray-500 hover:text-gray-300 text-sm transition-colors"
                onClick={() => handleWorldSelect('femboy')}
            >
                Skip and continue to app →
            </button>
        </div>
    );
};

export default {
    WorldCard,
    WorldSelectionScreen,
    ParticleField,
    WorldDecorations
};
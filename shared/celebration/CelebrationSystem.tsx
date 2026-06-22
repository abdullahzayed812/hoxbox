/**
 * HOXBOX Celebration System - Achievement Ceremony
 * Premium celebration animations for rewards
 */

import React, { useState, useEffect, useRef } from 'react';

// ============================================
// CELEBRATION TYPES
// ============================================

export type CelebrationType = 'achievement' | 'levelUp' | 'purchase' | 'reward' | 'unlock';

interface CelebrationProps {
    type: CelebrationType;
    title: string;
    subtitle?: string;
    icon?: string;
    world?: 'boy' | 'girl' | 'femboy';
    duration?: number;
    onComplete?: () => void;
}

// ============================================
// WORLD COLORS
// ============================================

const WORLD_COLORS = {
    boy: { primary: '#00D4FF', secondary: '#0099CC', particles: ['⚡', '✨', '💫'] },
    girl: { primary: '#FF69B4', secondary: '#FFB6C1', particles: ['💖', '✨', '⭐'] },
    femboy: { primary: '#C084FC', secondary: '#A855F7', particles: ['💎', '✨', '🌟'] }
};

// ============================================
// PARTICLE BURST
// ============================================

interface Particle {
    id: number;
    x: number;
    y: number;
    angle: number;
    speed: number;
    size: number;
    emoji: string;
    rotation: number;
    opacity: number;
}

const ParticleBurst: React.FC<{ world: 'boy' | 'girl' | 'femboy'; count?: number }> = ({ world, count = 30 }) => {
    const [particles, setParticles] = useState<Particle[]>([]);
    const colors = WORLD_COLORS[world];

    useEffect(() => {
        const newParticles = Array.from({ length: count }, (_, i) => ({
            id: i,
            x: 0,
            y: 0,
            angle: (i / count) * 360 + Math.random() * 20,
            speed: 2 + Math.random() * 4,
            size: 16 + Math.random() * 16,
            emoji: colors.particles[i % colors.particles.length],
            rotation: Math.random() * 360,
            opacity: 1
        }));
        setParticles(newParticles);

        const interval = setInterval(() => {
            setParticles(prev => prev.map(p => ({
                ...p,
                y: p.y - p.speed,
                x: p.x + Math.sin(p.angle * Math.PI / 180) * 0.5,
                rotation: p.rotation + 5,
                opacity: Math.max(0, p.opacity - 0.02)
            })).filter(p => p.opacity > 0));
        }, 16);

        return () => clearInterval(interval);
    }, [world, count, colors.particles]);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {particles.map(p => (
                <span
                    key={p.id}
                    className="absolute text-2xl"
                    style={{
                        left: `50%`,
                        top: `50%`,
                        transform: `translate(${p.x}px, ${p.y}px) rotate(${p.rotation}deg)`,
                        opacity: p.opacity,
                        fontSize: `${p.size}px`,
                        filter: `drop-shadow(0 0 10px ${colors.primary})`
                    }}
                >
                    {p.emoji}
                </span>
            ))}
        </div>
    );
};

// ============================================
// COUNTER ANIMATION
// ============================================

const AnimatedCounter: React.FC<{ from: number; to: number; duration?: number; suffix?: string }> = ({ from, to, duration = 1500, suffix = '' }) => {
    const [value, setValue] = useState(from);

    useEffect(() => {
        const start = Date.now();
        const animate = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(from + (to - from) * eased));
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [from, to, duration]);

    return <span>{value.toLocaleString()}{suffix}</span>;
};

// ============================================
// SUCCESS CHECKMARK
// ============================================

const SuccessCheck: React.FC<{ color?: string; size?: number }> = ({ color = '#00FF88', size = 60 }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(p => { if (p >= 100) { clearInterval(timer); return 100; } return p + 5; });
        }, 30);
        return () => clearInterval(timer);
    }, []);

    const r = (size - 8) / 2;
    const c = 2 * Math.PI * r;

    return (
        <div className="relative" style={{ width: size, height: size }}>
            <svg viewBox={`0 0 ${size} ${size}`}>
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#333" strokeWidth="4" />
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="4"
                    strokeDasharray={c} strokeDashoffset={c - (progress/100)*c}
                    transform={`rotate(-90 ${size/2} ${size/2})`}
                    style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
            </svg>
            {progress > 50 && (
                <div className="absolute inset-0 flex items-center justify-center" style={{ opacity: (progress - 50) / 50 }}>
                    <span className="text-white text-2xl font-bold">✓</span>
                </div>
            )}
        </div>
    );
};

// ============================================
// MAIN CELEBRATION COMPONENT
// ============================================

export const Celebration: React.FC<CelebrationProps> = ({
    type,
    title,
    subtitle,
    icon = '🏆',
    world = 'femboy',
    duration = 3000,
    onComplete
}) => {
    const [phase, setPhase] = useState<'enter' | 'hold' | 'exit'>('enter');
    const [showCheck, setShowCheck] = useState(false);
    const colors = WORLD_COLORS[world];

    useEffect(() => {
        // Entry animation
        setTimeout(() => {
            setShowCheck(true);
            setTimeout(() => setPhase('hold'), 500);
        }, 200);

        // Exit after duration
        setTimeout(() => {
            setPhase('exit');
            setTimeout(() => onComplete?.(), 400);
        }, duration);
    }, [duration, onComplete]);

    return (
        <div
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
            style={{
                opacity: phase === 'exit' ? 0 : phase === 'enter' ? 0 : 1,
                transform: phase === 'enter' ? 'scale(0.8)' : 'scale(1)',
                transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                background: 'rgba(0, 0, 0, 0.8)'
            }}
        >
            {/* Particle burst */}
            <ParticleBurst world={world} count={40} />

            {/* Main card */}
            <div
                className="relative bg-gray-900 rounded-3xl p-8 max-w-sm w-full mx-4 text-center"
                style={{
                    border: `2px solid ${colors.primary}`,
                    boxShadow: `0 0 60px ${colors.primary}40`,
                    transform: phase === 'enter' ? 'translateY(50px)' : 'translateY(0)'
                }}
            >
                {/* Icon with glow */}
                <div
                    className="text-6xl mb-4"
                    style={{
                        animation: 'icon-bounce 1s ease-in-out infinite',
                        filter: `drop-shadow(0 0 30px ${colors.primary})`
                    }}
                >
                    {icon}
                </div>

                {/* Success check */}
                {showCheck && (
                    <div className="absolute -top-4 -right-4">
                        <SuccessCheck color={colors.primary} size={40} />
                    </div>
                )}

                {/* Title */}
                <h2
                    className="text-2xl font-bold text-white mb-2"
                    style={{ color: colors.primary }}
                >
                    {title}
                </h2>

                {/* Subtitle */}
                {subtitle && (
                    <p className="text-gray-400 mb-4">{subtitle}</p>
                )}

                {/* Type badge */}
                <div
                    className="inline-block px-4 py-1 rounded-full text-sm font-semibold"
                    style={{
                        background: `${colors.primary}20`,
                        color: colors.primary
                    }}
                >
                    {type.replace(/([A-Z])/g, ' $1').trim()}
                </div>

                {/* Progress bar */}
                <div className="mt-6 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                        className="h-full rounded-full"
                        style={{
                            background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`,
                            animation: 'progress-shine 1.5s ease-in-out infinite',
                            width: '100%'
                        }}
                    />
                </div>
            </div>

            <style>{`
                @keyframes icon-bounce {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }
                @keyframes progress-shine {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// CELEBRATION TRIGGER HOOK
// ============================================

export const useCelebration = () => {
    const [celebration, setCelebration] = useState<CelebrationProps | null>(null);

    const trigger = (config: Omit<CelebrationProps, 'onComplete'>) => {
        return new Promise<void>((resolve) => {
            setCelebration({ ...config, onComplete: resolve });
        });
    };

    const dismiss = () => setCelebration(null);

    return { celebration, trigger, dismiss };
};

// ============================================
// EXPORTS
// ============================================

export default { Celebration, useCelebration, ParticleBurst, AnimatedCounter, SuccessCheck };
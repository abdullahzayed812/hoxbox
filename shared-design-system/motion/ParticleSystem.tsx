/**
 * HOXBOX Motion Design System - Particle System
 * Particle burst animations for interactive feedback
 */

import React, { useState, useEffect } from 'react';

// ============================================
// PARTICLE TYPES
// ============================================

interface Particle {
    id: number;
    x: number;
    y: number;
    angle: number;
    distance: number;
    size: number;
    color: string;
    opacity: number;
}

interface ParticleConfig {
    count: number;
    minSize: number;
    maxSize: number;
    minDistance: number;
    maxDistance: number;
    duration: number;
}

const defaultConfig: ParticleConfig = {
    count: 8,
    minSize: 4,
    maxSize: 8,
    minDistance: 30,
    maxDistance: 60,
    duration: 600
};

// ============================================
// PARTICLE BURST COMPONENT
// ============================================

interface ParticleBurstProps {
    x: number;
    y: number;
    color: string;
    config?: Partial<ParticleConfig>;
    onComplete?: () => void;
}

export const ParticleBurst: React.FC<ParticleBurstProps> = ({
    x,
    y,
    color,
    config = {},
    onComplete
}) => {
    const mergedConfig = { ...defaultConfig, ...config };
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const newParticles: Particle[] = Array.from({ length: mergedConfig.count }, (_, i) => ({
            id: i,
            x,
            y,
            angle: (i * (360 / mergedConfig.count)) + (Math.random() * 20 - 10),
            distance: mergedConfig.minDistance + Math.random() * (mergedConfig.maxDistance - mergedConfig.minDistance),
            size: mergedConfig.minSize + Math.random() * (mergedConfig.maxSize - mergedConfig.minSize),
            color,
            opacity: 1
        }));

        setParticles(newParticles);

        const timer = setTimeout(() => {
            onComplete?.();
        }, mergedConfig.duration);

        return () => clearTimeout(timer);
    }, [x, y, color, mergedConfig, onComplete]);

    return (
        <>
            {particles.map((p) => (
                <span
                    key={p.id}
                    className="motion-particle"
                    style={{
                        position: 'absolute',
                        left: p.x,
                        top: p.y,
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                        borderRadius: '50%',
                        opacity: p.opacity,
                        pointerEvents: 'none',
                        transform: `translate(-50%, -50%)`,
                        animation: `particle-burst-${p.id} ${mergedConfig.duration}ms ease-out forwards`,
                    }}
                />
            ))}
            <style>{`
                ${particles.map((p, i) => `
                    @keyframes particle-burst-${p.id} {
                        0% { transform: translate(-50%, -50%) translate(0, 0); opacity: 1; }
                        100% { 
                            transform: translate(-50%, -50%) translate(
                                ${Math.cos((p.angle * Math.PI) / 180) * p.distance}px,
                                ${Math.sin((p.angle * Math.PI) / 180) * p.distance}px
                            ); 
                            opacity: 0; 
                        }
                    }
                `).join('')}
            `}</style>
        </>
    );
};

// ============================================
// HEART BURST (FOR GIRL MODE)
// ============================================

interface HeartBurstProps {
    x: number;
    y: number;
    onComplete?: () => void;
}

export const HeartBurst: React.FC<HeartBurstProps> = ({ x, y, onComplete }) => {
    const hearts = ['❤️', '💕', '💗', '💖', '💓'];
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            onComplete?.();
        }, 1000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <>
            {visible && hearts.map((heart, i) => (
                <span
                    key={i}
                    style={{
                        position: 'absolute',
                        left: x + (Math.random() * 40 - 20),
                        top: y + (Math.random() * 40 - 20),
                        fontSize: 16 + i * 2,
                        animation: `heart-float-${i} 1s ease-out forwards`,
                        pointerEvents: 'none',
                    }}
                >
                    {heart}
                </span>
            ))}
            <style>{`
                ${hearts.map((_, i) => `
                    @keyframes heart-float-${i} {
                        0% { transform: translateY(0) scale(1); opacity: 1; }
                        100% { transform: translateY(-${40 + i * 10}px) scale(1.5); opacity: 0; }
                    }
                `).join('')}
            `}</style>
        </>
    );
};

// ============================================
// STAR BURST (FOR FEMBOY MODE)
// ============================================

interface StarBurstProps {
    x: number;
    y: number;
    color?: string;
    onComplete?: () => void;
}

export const StarBurst: React.FC<StarBurstProps> = ({ x, y, color = '#C084FC', onComplete }) => {
    const [stars, setStars] = useState<Particle[]>([]);

    useEffect(() => {
        const newStars: Particle[] = Array.from({ length: 12 }, (_, i) => ({
            id: i,
            x,
            y,
            angle: i * 30,
            distance: 40 + Math.random() * 20,
            size: 3 + Math.random() * 3,
            color,
            opacity: 1
        }));

        setStars(newStars);

        const timer = setTimeout(() => {
            onComplete?.();
        }, 800);

        return () => clearTimeout(timer);
    }, [x, y, color, onComplete]);

    return (
        <>
            {stars.map((star) => (
                <span
                    key={star.id}
                    style={{
                        position: 'absolute',
                        left: star.x,
                        top: star.y,
                        width: star.size,
                        height: star.size,
                        backgroundColor: star.color,
                        clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
                        animation: `star-twinkle-${star.id} 800ms ease-out forwards`,
                        pointerEvents: 'none',
                    }}
                />
            ))}
            <style>{`
                ${stars.map((star) => `
                    @keyframes star-twinkle-${star.id} {
                        0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                        50% { opacity: 1; }
                        100% { 
                            transform: translate(
                                calc(-50% + ${Math.cos((star.angle * Math.PI) / 180) * star.distance}px),
                                calc(-50% + ${Math.sin((star.angle * Math.PI) / 180) * star.distance}px)
                            ) scale(1.5); 
                            opacity: 0; 
                        }
                    }
                `).join('')}
            `}</style>
        </>
    );
};

// ============================================
// SPARKLE EFFECT (FOR GIRL MODE)
// ============================================

interface SparkleProps {
    x: number;
    y: number;
    color?: string;
}

export const Sparkle: React.FC<SparkleProps> = ({ x, y, color = '#F472B6' }) => {
    return (
        <span
            style={{
                position: 'absolute',
                left: x,
                top: y,
                width: 8,
                height: 8,
                background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
                borderRadius: '50%',
                animation: 'sparkle-pulse 1s ease-in-out infinite',
                pointerEvents: 'none',
            }}
        >
            <style>{`
                @keyframes sparkle-pulse {
                    0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
                    50% { transform: translate(-50%, -50%) scale(1.5); opacity: 1; }
                }
            `}</style>
        </span>
    );
};

export default {
    ParticleBurst,
    HeartBurst,
    StarBurst,
    Sparkle
};
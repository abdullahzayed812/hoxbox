/**
 * HOXBOX World Immersion System V2 - Particle Engine
 * World-specific particle systems
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';

// ============================================
// PARTICLE TYPES
// ============================================

export type ParticleType = 
    | 'energy'      // Boy
    | 'heart'       // Girl
    | 'star'        // Girl
    | 'sparkle'     // Girl/Femboy
    | 'neon'        // Femboy
    | 'dust'        // Femboy
    | 'lightning';  // Boy

export interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    speed: number;
    angle: number;
    opacity: number;
    type: ParticleType;
    color: string;
    lifetime: number;
    rotation: number;
    rotationSpeed: number;
}

export interface ParticleConfig {
    count: number;
    types: ParticleType[];
    colors: string[];
    minSize: number;
    maxSize: number;
    minSpeed: number;
    maxSpeed: number;
    lifetime: number;
    animation: 'float' | 'rise' | 'fall' | 'orbit' | 'burst' | 'breathe';
    gravity?: number;
}

// ============================================
// WORLD PARTICLE CONFIGS
// ============================================

export const WORLD_PARTICLE_CONFIGS: Record<'boy' | 'girl' | 'femboy', ParticleConfig> = {
    boy: {
        count: 30,
        types: ['energy', 'lightning'],
        colors: ['#00D4FF', '#00AADD', '#FFD700', '#FFFFFF'],
        minSize: 4,
        maxSize: 12,
        minSpeed: 0.5,
        maxSpeed: 2,
        lifetime: 5000,
        animation: 'rise'
    },
    girl: {
        count: 25,
        types: ['heart', 'star', 'sparkle'],
        colors: ['#FF69B4', '#FFB6C1', '#FF1493', '#FFD700'],
        minSize: 8,
        maxSize: 20,
        minSpeed: 0.3,
        maxSpeed: 1,
        lifetime: 6000,
        animation: 'float',
        gravity: -0.02
    },
    femboy: {
        count: 35,
        types: ['neon', 'dust', 'sparkle'],
        colors: ['#C084FC', '#A855F7', '#E879F9', '#FFD700'],
        minSize: 3,
        maxSize: 10,
        minSpeed: 0.2,
        maxSpeed: 0.8,
        lifetime: 7000,
        animation: 'breathe'
    }
};

// ============================================
// PARTICLE CANVAS
// ============================================

interface ParticleCanvasProps {
    world: 'boy' | 'girl' | 'femboy';
    count?: number;
    animated?: boolean;
    className?: string;
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
    world,
    count,
    animated = true,
    className = ''
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const animationRef = useRef<number>();

    const config = WORLD_PARTICLE_CONFIGS[world];
    const particleCount = count || config.count;

    // Initialize particles
    useEffect(() => {
        if (!canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        const updateSize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        updateSize();
        window.addEventListener('resize', updateSize);

        // Create particles
        particlesRef.current = Array.from({ length: particleCount }, (_, i) => ({
            id: i,
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: config.minSize + Math.random() * (config.maxSize - config.minSize),
            speed: config.minSpeed + Math.random() * (config.maxSpeed - config.minSpeed),
            angle: Math.random() * Math.PI * 2,
            opacity: 0.3 + Math.random() * 0.7,
            type: config.types[Math.floor(Math.random() * config.types.length)],
            color: config.colors[Math.floor(Math.random() * config.colors.length)],
            lifetime: config.lifetime,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.1
        }));

        // Animation loop
        const animate = () => {
            if (!animated) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particlesRef.current.forEach(p => {
                // Update position based on animation
                switch (config.animation) {
                    case 'rise':
                        p.y -= p.speed;
                        if (p.y < -p.size) p.y = canvas.height + p.size;
                        p.x += Math.sin(p.y / 50) * 0.5;
                        break;
                    case 'float':
                        p.y += Math.sin(Date.now() / 1000 + p.id) * 0.3;
                        p.x += Math.cos(Date.now() / 1000 + p.id) * 0.2;
                        if (p.y < -p.size) p.y = canvas.height;
                        if (p.y > canvas.height + p.size) p.y = -p.size;
                        break;
                    case 'breathe':
                        p.size = config.minSize + (Math.sin(Date.now() / 500 + p.id) * 0.5 + 0.5) * (config.maxSize - config.minSize);
                        p.y += Math.sin(Date.now() / 800 + p.id) * 0.2;
                        p.x += Math.cos(Date.now() / 800 + p.id) * 0.1;
                        break;
                    case 'orbit':
                        const centerX = canvas.width / 2;
                        const centerY = canvas.height / 2;
                        const radius = 100 + p.id * 5;
                        const speed = 0.001 + p.id * 0.0001;
                        p.x = centerX + Math.cos(Date.now() * speed + p.id) * radius;
                        p.y = centerY + Math.sin(Date.now() * speed + p.id) * radius;
                        break;
                    case 'burst':
                        p.x += p.speed * Math.cos(p.angle);
                        p.y += p.speed * Math.sin(p.angle);
                        p.angle += 0.01;
                        p.opacity -= 0.001;
                        if (p.opacity <= 0) {
                            p.x = canvas.width / 2;
                            p.y = canvas.height / 2;
                            p.angle = Math.random() * Math.PI * 2;
                            p.opacity = 0.8;
                        }
                        break;
                }

                // Update rotation
                p.rotation += p.rotationSpeed;

                // Draw particle based on type
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.globalAlpha = p.opacity;

                // Draw based on type
                switch (p.type) {
                    case 'energy':
                        // Lightning bolt shape
                        ctx.strokeStyle = p.color;
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.moveTo(0, -p.size);
                        ctx.lineTo(p.size / 3, 0);
                        ctx.lineTo(0, p.size / 2);
                        ctx.lineTo(-p.size / 3, 0);
                        ctx.closePath();
                        ctx.stroke();
                        break;
                    case 'heart':
                        drawHeart(ctx, 0, 0, p.size);
                        break;
                    case 'star':
                        drawStar(ctx, 0, 0, p.size);
                        break;
                    case 'neon':
                        ctx.fillStyle = p.color;
                        ctx.shadowColor = p.color;
                        ctx.shadowBlur = 10;
                        ctx.beginPath();
                        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                        ctx.fill();
                        break;
                    case 'sparkle':
                    case 'dust':
                    case 'lightning':
                    default:
                        ctx.fillStyle = p.color;
                        ctx.beginPath();
                        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                        ctx.fill();
                        break;
                }

                ctx.restore();
            });

            animationRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', updateSize);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [world, particleCount, animated, config]);

    return (
        <canvas
            ref={canvasRef}
            className={`absolute inset-0 ${className}`}
            style={{ pointerEvents: 'none' }}
        />
    );
};

// ============================================
// HELPER DRAW FUNCTIONS
// ============================================

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
    ctx.fillStyle = ctx.strokeStyle || '#FF69B4';
    ctx.beginPath();
    ctx.moveTo(x, y + size / 4);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 4);
    ctx.bezierCurveTo(x - size / 2, y + size / 2, x, y + size * 0.7, x, y + size);
    ctx.bezierCurveTo(x, y + size * 0.7, x + size / 2, y + size / 2, x + size / 2, y + size / 4);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4);
    ctx.fill();
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
    const spikes = 5;
    const outerRadius = size / 2;
    const innerRadius = size / 4;
    
    ctx.fillStyle = ctx.strokeStyle || '#FFD700';
    ctx.beginPath();
    
    for (let i = 0; i < spikes * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = (i * Math.PI) / spikes - Math.PI / 2;
        const px = x + Math.cos(angle) * radius;
        const py = y + Math.sin(angle) * radius;
        
        if (i === 0) {
            ctx.moveTo(px, py);
        } else {
            ctx.lineTo(px, py);
        }
    }
    
    ctx.closePath();
    ctx.fill();
}

// ============================================
// PARTICLE BURST EFFECT
// ============================================

interface ParticleBurstProps {
    world: 'boy' | 'girl' | 'femboy';
    x: number;
    y: number;
    count?: number;
    onComplete?: () => void;
}

export const ParticleBurst: React.FC<ParticleBurstProps> = ({
    world,
    x,
    y,
    count = 20,
    onComplete
}) => {
    const [particles, setParticles] = useState<Array<{
        id: number;
        tx: number;
        ty: number;
        rotation: number;
    }>>([]);

    useEffect(() => {
        const newParticles = Array.from({ length: count }, (_, i) => ({
            id: i,
            tx: (Math.random() - 0.5) * 200,
            ty: (Math.random() - 0.5) * 200,
            rotation: Math.random() * 720 - 360
        }));
        setParticles(newParticles);

        setTimeout(() => {
            setParticles([]);
            onComplete?.();
        }, 800);
    }, [count, onComplete]);

    const config = WORLD_PARTICLE_CONFIGS[world];
    const emojis = config.types.map(type => {
        const emojiMap = { energy: '⚡', heart: '💖', star: '⭐', sparkle: '✨', neon: '💎', dust: '✨', lightning: '⚡' };
        return emojiMap[type];
    });

    return (
        <div className="absolute pointer-events-none" style={{ left: x, top: y }}>
            {particles.map(p => (
                <div
                    key={p.id}
                    className="absolute text-2xl"
                    style={{
                        animation: 'burst-particle 0.8s ease-out forwards',
                        '--tx': `${p.tx}px`,
                        '--ty': `${p.ty}px`,
                        transform: `translate(${p.tx}px, ${p.ty}px) rotate(${p.rotation}deg)`,
                        opacity: 1
                    }}
                >
                    {emojis[p.id % emojis.length]}
                </div>
            ))}

            <style>{`
                @keyframes burst-particle {
                    0% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
                    100% { transform: translate(var(--tx), var(--ty)) rotate(360deg) scale(0); opacity: 0; }
                }
            `}</style>
        </div>
    );
};

// ============================================
// STICKER SYSTEM
// ============================================

interface StickerProps {
    emoji: string;
    world?: 'boy' | 'girl' | 'femboy';
    size?: number;
    animated?: boolean;
    className?: string;
}

export const WorldSticker: React.FC<StickerProps> = ({
    emoji,
    world = 'femboy',
    size = 32,
    animated = true,
    className = ''
}) => {
    const animations = {
        boy: ['energy-pulse', 'float-up', 'lightning-flicker'],
        girl: ['heart-float', 'bounce-soft', 'sparkle-twinkle'],
        femboy: ['neon-breathe', 'star-drift', 'aurora-wave']
    };

    const animation = animations[world][Math.floor(Math.random() * animations[world].length)];

    return (
        <span 
            className={`inline-block ${className}`}
            style={{
                fontSize: `${size}px`,
                animation: animated ? `${animation} 2s ease-in-out infinite` : 'none',
                filter: world === 'boy' 
                    ? 'drop-shadow(0 0 5px rgba(0, 212, 255, 0.8))' 
                    : world === 'girl'
                    ? 'drop-shadow(0 0 5px rgba(255, 105, 180, 0.8))'
                    : 'drop-shadow(0 0 5px rgba(192, 132, 252, 0.8))'
            }}
        >
            {emoji}
        </div>
    );
};

export default {
    ParticleCanvas,
    ParticleBurst,
    WorldSticker,
    WORLD_PARTICLE_CONFIGS,
    ParticleType,
    Particle
};
/**
 * HOXBOX Spring Physics Animations
 * Magnetic Hover, Ripple Effects, Spring Physics
 */

import React, { useState, useCallback, useRef } from 'react';

// ============================================
// SPRING CONFIG
// ============================================

export interface SpringConfig {
    stiffness?: number;
    damping?: number;
    mass?: number;
}

export const SPRING_PRESETS = {
    // Smooth spring for buttons
    smooth: { stiffness: 300, damping: 25, mass: 1 },
    // Bouncy spring for cards
    bouncy: { stiffness: 200, damping: 15, mass: 1 },
    // Snappy spring for toggles
    snappy: { stiffness: 400, damping: 30, mass: 0.8 },
    // Gentle spring for subtle effects
    gentle: { stiffness: 150, damping: 20, mass: 1 },
    // Elastic spring for celebrations
    elastic: { stiffness: 100, damping: 8, mass: 0.5 }
};

// ============================================
// SPRING VALUE HOOK
// ============================================

export const useSpring = (
    target: number,
    config: SpringConfig = SPRING_PRESETS.smooth
) => {
    const [value, setValue] = useState(target);
    const velocityRef = useRef(0);
    const animationRef = useRef<number>();

    const animate = useCallback(() => {
        setValue(current => {
            const { stiffness, damping, mass } = config;
            const springForce = stiffness * (target - current);
            const dampingForce = -damping * velocityRef.current;
            const acceleration = (springForce + dampingForce) / mass;

            velocityRef.current += acceleration * 0.016; // 60fps
            const newValue = current + velocityRef.current * 0.016;

            if (Math.abs(target - newValue) < 0.01 && Math.abs(velocityRef.current) < 0.01) {
                cancelAnimationFrame(animationRef.current!);
                return target;
            }

            animationRef.current = requestAnimationFrame(animate);
            return newValue;
        });
    }, [target, config]);

    React.useEffect(() => {
        animationRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationRef.current!);
    }, [animate]);

    return value;
};

// ============================================
// SPRING BUTTON COMPONENT
// ============================================

interface SpringButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
    world?: 'boy' | 'girl' | 'femboy';
    className?: string;
}

export const SpringButton: React.FC<SpringButtonProps> = ({
    children,
    onClick,
    variant = 'primary',
    size = 'medium',
    disabled = false,
    world = 'femboy',
    className = ''
}) => {
    const [pressed, setPressed] = useState(false);
    const [hovered, setHovered] = useState(false);
    const scale = pressed ? 0.95 : hovered ? 1.05 : 1;
    const springValue = useSpring(scale, pressed ? SPRING_PRESETS.snappy : SPRING_PRESETS.bouncy);

    const worldColors = {
        boy: '#00D4FF',
        girl: '#FF69B4',
        femboy: '#C084FC'
    }[world];

    const sizes = {
        small: { padding: '8px 16px', fontSize: '12px' },
        medium: { padding: '12px 24px', fontSize: '14px' },
        large: { padding: '16px 32px', fontSize: '16px' }
    };

    const variants = {
        primary: { background: worldColors, color: '#000' },
        secondary: { background: 'transparent', color: worldColors, border: `2px solid ${worldColors}` },
        ghost: { background: 'transparent', color: worldColors }
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            onMouseDown={() => setPressed(true)}
            onMouseUp={() => setPressed(false)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => { setPressed(false); setHovered(false); }}
            className={`spring-button ${className}`}
            style={{
                ...sizes[size],
                ...variants[variant],
                transform: `scale(${springValue})`,
                borderRadius: '12px',
                fontWeight: 600,
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.5 : 1,
                transition: 'background 0.2s ease',
                boxShadow: hovered ? `0 10px 30px ${worldColors}40` : 'none'
            }}
        >
            {children}
        </button>
    );
};

// ============================================
// RIPPLE EFFECT COMPONENT
// ============================================

interface RippleProps {
    color?: string;
    duration?: number;
}

interface RippleItem {
    id: number;
    x: number;
    y: number;
}

export const useRipple = (duration: number = 600) => {
    const [ripples, setRipples] = useState<RippleItem[]>([]);
    const idRef = useRef(0);

    const addRipple = useCallback((x: number, y: number) => {
        const id = ++idRef.current;
        setRipples(prev => [...prev, { id, x, y }]);

        setTimeout(() => {
            setRipples(prev => prev.filter(r => r.id !== id));
        }, duration);
    }, [duration]);

    return { ripples, addRipple };
};

// ============================================
// RIPPLE CONTAINER
// ============================================

interface RippleContainerProps {
    children: React.ReactNode;
    color?: string;
    disabled?: boolean;
}

export const RippleContainer: React.FC<RippleContainerProps> = ({
    children,
    color = 'rgba(255, 255, 255, 0.3)',
    disabled = false
}) => {
    const { ripples, addRipple } = useRipple();
    const containerRef = useRef<HTMLDivElement>(null);

    const handleClick = (e: React.MouseEvent) => {
        if (disabled) return;
        
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        addRipple(x, y);
    };

    return (
        <div
            ref={containerRef}
            onClick={handleClick}
            className="relative overflow-hidden cursor-pointer"
            style={{ position: 'relative' }}
        >
            {children}

            {ripples.map(ripple => (
                <span
                    key={ripple.id}
                    className="ripple-effect"
                    style={{
                        position: 'absolute',
                        borderRadius: '50%',
                        background: color,
                        animation: 'ripple-expand 0.6s ease-out forwards',
                        left: ripple.x,
                        top: ripple.y,
                        transform: 'translate(-50%, -50%)',
                        width: 100,
                        height: 100,
                        pointerEvents: 'none'
                    }}
                />
            ))}

            <style>{`
                @keyframes ripple-expand {
                    from {
                        transform: translate(-50%, -50%) scale(0);
                        opacity: 1;
                    }
                    to {
                        transform: translate(-50%, -50%) scale(4);
                        opacity: 0;
                    }
                }
            `}</style>
        </div>
    );
};

// ============================================
// MAGNETIC HOOK
// ============================================

export const useMagnetic = (strength: number = 0.3) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const ref = useRef<HTMLDivElement>(null);

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const deltaX = (e.clientX - centerX) * strength;
        const deltaY = (e.clientY - centerY) * strength;

        setPosition({ x: deltaX, y: deltaY });
    }, [strength]);

    const handleMouseLeave = useCallback(() => {
        setPosition({ x: 0, y: 0 });
    }, []);

    return {
        ref,
        position,
        handlers: {
            onMouseMove: handleMouseMove,
            onMouseLeave: handleMouseLeave
        },
        style: {
            transform: `translate(${position.x}px, ${position.y}px)`,
            transition: position.x === 0 && position.y === 0
                ? 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                : 'transform 0.1s ease-out'
        }
    };
};

// ============================================
// MAGNETIC CARD
// ============================================

interface MagneticCardProps {
    children: React.ReactNode;
    strength?: number;
    onClick?: () => void;
    world?: 'boy' | 'girl' | 'femboy';
}

export const MagneticCard: React.FC<MagneticCardProps> = ({
    children,
    strength = 0.3,
    onClick,
    world = 'femboy'
}) => {
    const { ref, style, handlers } = useMagnetic(strength);

    const worldColors = {
        boy: { primary: '#00D4FF', glow: 'rgba(0, 212, 255, 0.3)' },
        girl: { primary: '#FF69B4', glow: 'rgba(255, 105, 180, 0.3)' },
        femboy: { primary: '#C084FC', glow: 'rgba(192, 132, 252, 0.3)' }
    }[world];

    return (
        <div
            ref={ref}
            onClick={onClick}
            {...handlers}
            style={{
                ...style,
                borderRadius: '16px',
                padding: '16px',
                background: 'rgba(30, 30, 40, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                cursor: 'pointer',
                transition: 'box-shadow 0.3s ease'
            }}
            onMouseEnter={e => {
                e.currentTarget.style.boxShadow = `0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px ${worldColors.glow}`;
            }}
            onMouseLeave={e => {
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
            {children}
        </div>
    );
};

// ============================================
// FLOATING ANIMATION
// ============================================

interface FloatingProps {
    children: React.ReactNode;
    amplitude?: number;
    duration?: number;
}

export const Floating: React.FC<FloatingProps> = ({
    children,
    amplitude = 10,
    duration = 2000
}) => {
    return (
        <div
            style={{
                animation: `floating ${duration}ms ease-in-out infinite`,
                '--amplitude': `${amplitude}px`
            }}
        >
            {children}
            <style>{`
                @keyframes floating {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(calc(-1 * var(--amplitude))); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// PULSE ANIMATION
// ============================================

interface PulseProps {
    children: React.ReactNode;
    color?: string;
    scale?: number;
}

export const Pulse: React.FC<PulseProps> = ({
    children,
    color = '#00D4FF',
    scale = 1.1
}) => {
    return (
        <div className="relative">
            <div
                className="absolute inset-0 rounded-full"
                style={{
                    background: color,
                    animation: 'pulse-ring 1.5s ease-out infinite',
                    opacity: 0.3
                }}
            />
            <div style={{ position: 'relative', zIndex: 1 }}>
                {children}
            </div>
            <style>{`
                @keyframes pulse-ring {
                    0% { transform: scale(1); opacity: 0.3; }
                    50% { opacity: 0.1; }
                    100% { transform: scale(1.5); opacity: 0; }
                }
            `}</style>
        </div>
    );
};

// ============================================
// SHAKE ANIMATION
// ============================================

interface ShakeProps {
    children: React.ReactNode;
    trigger: boolean;
}

export const Shake: React.FC<ShakeProps> = ({ children, trigger }) => {
    return (
        <div
            style={{
                animation: trigger ? 'shake 0.5s ease-in-out' : 'none'
            }}
        >
            {children}
            <style>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                    20%, 40%, 60%, 80% { transform: translateX(5px); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// EXPORTS
// ============================================

export default {
    useSpring,
    SPRING_PRESETS,
    SpringButton,
    useRipple,
    RippleContainer,
    useMagnetic,
    MagneticCard,
    Floating,
    Pulse,
    Shake
};
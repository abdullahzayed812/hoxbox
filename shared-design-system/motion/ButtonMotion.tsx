/**
 * HOXBOX Motion Design System - Button Motion Components
 * Animated buttons with theme-specific effects
 */

import React, { useState, useCallback, useRef } from 'react';
import { MotionThemeProvider, useMotionTheme } from './MotionCore';
import { ParticleBurst, HeartBurst, StarBurst } from './ParticleSystem';

// ============================================
// BUTTON PROPS
// ============================================

interface MotionButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    className?: string;
    id?: string;
}

interface MotionLikeButtonProps {
    isLiked: boolean;
    count: number;
    onToggle: () => void;
    theme?: 'boy' | 'girl' | 'femboy';
}

interface MotionShareButtonProps {
    onShare: () => void;
    theme?: 'boy' | 'girl' | 'femboy';
}

interface MotionOrderButtonProps {
    status: 'idle' | 'loading' | 'success' | 'error';
    children: React.ReactNode;
    onClick?: () => void;
}

// ============================================
// MOTION BUTTON BASE
// ============================================

export const MotionButton: React.FC<MotionButtonProps> = ({
    children,
    onClick,
    variant = 'primary',
    size = 'md',
    disabled = false,
    className = '',
    id
}) => {
    const { mode } = useMotionTheme();
    const [isPressed, setIsPressed] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const sizeClasses = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-5 py-2.5 text-base',
        lg: 'px-7 py-3.5 text-lg'
    };

    const themeColors = {
        boy: {
            primary: 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800',
            secondary: 'border-blue-600 text-blue-600 hover:bg-blue-50 active:bg-blue-100',
            ghost: 'text-blue-600 hover:bg-blue-50 active:bg-blue-100'
        },
        girl: {
            primary: 'bg-pink-500 hover:bg-pink-600 active:bg-pink-700',
            secondary: 'border-pink-500 text-pink-500 hover:bg-pink-50 active:bg-pink-100',
            ghost: 'text-pink-500 hover:bg-pink-50 active:bg-pink-100'
        },
        femboy: {
            primary: 'bg-purple-600 hover:bg-purple-700 active:bg-purple-800',
            secondary: 'border-purple-600 text-purple-600 hover:bg-purple-50 active:bg-purple-100',
            ghost: 'text-purple-600 hover:bg-purple-50 active:bg-purple-100'
        }
    };

    const animations = {
        boy: 'transition-all duration-150 ease-out',
        girl: 'transition-all duration-200 ease-in-out',
        femboy: 'transition-all duration-250 ease-in-out'
    };

    const scaleStyle = isPressed 
        ? (mode === 'girl' ? 'scale-95' : mode === 'femboy' ? 'scale-97' : 'scale-98')
        : isHovered
        ? (mode === 'girl' ? 'scale-105' : mode === 'femboy' ? 'scale-103' : 'scale-102')
        : 'scale-100';

    return (
        <button
            id={id}
            onClick={onClick}
            disabled={disabled}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsHovered(false); setIsPressed(false); }}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            className={`
                ${themeColors[mode][variant]}
                ${animations[mode]}
                ${sizeClasses[size]}
                ${scaleStyle}
                font-semibold rounded-xl
                disabled:opacity-50 disabled:cursor-not-allowed
                focus:outline-none focus:ring-2 focus:ring-offset-2
                ${className}
            `}
            style={{
                focusRingColor: mode === 'boy' ? '#2563EB' : mode === 'girl' ? '#EC4899' : '#8B5CF6'
            }}
        >
            {children}
        </button>
    );
};

// ============================================
// MOTION LIKE BUTTON (with particle burst)
// ============================================

export const MotionLikeButton: React.FC<MotionLikeButtonProps> = ({
    isLiked,
    count,
    onToggle,
    theme = 'femboy'
}) => {
    const [showBurst, setShowBurst] = useState(false);
    const [burstPosition, setBurstPosition] = useState({ x: 0, y: 0 });
    const buttonRef = useRef<HTMLButtonElement>(null);

    const handleClick = useCallback((e: React.MouseEvent) => {
        if (!isLiked) {
            const rect = buttonRef.current?.getBoundingClientRect();
            if (rect) {
                setBurstPosition({
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2
                });
                setShowBurst(true);
            }
        }
        onToggle();
    }, [isLiked, onToggle]);

    const getBurstComponent = () => {
        switch (theme) {
            case 'girl':
                return (
                    <HeartBurst
                        x={burstPosition.x}
                        y={burstPosition.y}
                        onComplete={() => setShowBurst(false)}
                    />
                );
            case 'femboy':
                return (
                    <StarBurst
                        x={burstPosition.x}
                        y={burstPosition.y}
                        onComplete={() => setShowBurst(false)}
                    />
                );
            default:
                return (
                    <ParticleBurst
                        x={burstPosition.x}
                        y={burstPosition.y}
                        color="#2563EB"
                        onComplete={() => setShowBurst(false)}
                    />
                );
        }
    };

    const colors = {
        boy: { liked: 'text-blue-600', unliked: 'text-gray-400' },
        girl: { liked: 'text-pink-500', unliked: 'text-gray-400' },
        femboy: { liked: 'text-purple-500', unliked: 'text-gray-400' }
    };

    return (
        <div className="relative">
            <button
                ref={buttonRef}
                onClick={handleClick}
                className={`
                    flex items-center gap-2 
                    ${isLiked ? colors[theme].liked : colors[theme].unliked}
                    transition-all duration-200
                    hover:scale-110 active:scale-95
                `}
            >
                <span className={`text-2xl ${isLiked ? 'animate-pulse' : ''}`}>
                    {isLiked 
                        ? (theme === 'girl' ? '❤️' : theme === 'femboy' ? '⭐' : '👍')
                        : (theme === 'girl' ? '🤍' : theme === 'femboy' ? '☆' : '👍')
                    }
                </span>
                <span className="font-semibold">{count}</span>
            </button>
            
            {showBurst && getBurstComponent()}
        </div>
    );
};

// ============================================
// MOTION SHARE BUTTON (with hover glow)
// ============================================

export const MotionShareButton: React.FC<MotionShareButtonProps> = ({
    onShare,
    theme = 'femboy'
}) => {
    const [isHovered, setIsHovered] = useState(false);

    const colors = {
        boy: { bg: '#2563EB', glow: 'rgba(37, 99, 235, 0.4)' },
        girl: { bg: '#EC4899', glow: 'rgba(236, 72, 153, 0.4)' },
        femboy: { bg: '#8B5CF6', glow: 'rgba(139, 92, 246, 0.4)' }
    };

    return (
        <button
            onClick={onShare}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`
                relative
                p-3 rounded-full
                bg-transparent
                transition-all duration-300
                hover:bg-opacity-10
            `}
            style={{
                color: colors[theme].bg,
                boxShadow: isHovered ? `0 0 20px ${colors[theme].glow}` : 'none'
            }}
        >
            <svg
                className={`w-6 h-6 transition-transform duration-300 ${isHovered ? 'scale-110' : ''}`}
                fill="currentColor"
                viewBox="0 0 24 24"
            >
                <path d="M18 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
            </svg>
        </button>
    );
};

// ============================================
// MOTION ORDER BUTTON (with state morphing)
// ============================================

export const MotionOrderButton: React.FC<MotionOrderButtonProps> = ({
    status,
    children,
    onClick
}) => {
    const [prevStatus, setPrevStatus] = useState(status);

    React.useEffect(() => {
        if (status !== prevStatus) {
            setPrevStatus(status);
        }
    }, [status, prevStatus]);

    const getContent = () => {
        switch (status) {
            case 'loading':
                return (
                    <span className="flex items-center gap-2">
                        <span className="animate-spin">⏳</span>
                        جاري المعالجة...
                    </span>
                );
            case 'success':
                return <span className="flex items-center gap-2">✓ تمت العملية</span>;
            case 'error':
                return <span className="flex items-center gap-2">✗ فشل - حاول مرة أخرى</span>;
            default:
                return children;
        }
    };

    const colors = {
        idle: 'bg-purple-600 hover:bg-purple-700',
        loading: 'bg-purple-500 cursor-wait',
        success: 'bg-green-600 hover:bg-green-700',
        error: 'bg-red-600 hover:bg-red-700'
    };

    return (
        <button
            onClick={onClick}
            disabled={status === 'loading'}
            className={`
                ${colors[status]}
                px-6 py-3
                text-white font-semibold
                rounded-xl
                transition-all duration-300
                disabled:cursor-not-allowed
                active:scale-95
            `}
        >
            {getContent()}
        </button>
    );
};

// ============================================
// MOTION THEME PROVIDER WRAPPER
// ============================================

export const MotionButtonGroup: React.FC<{
    children: React.ReactNode;
    theme?: 'boy' | 'girl' | 'femboy';
}> = ({ children, theme = 'femboy' }) => (
    <MotionThemeProvider mode={theme}>
        <div className="flex gap-4">
            {children}
        </div>
    </MotionThemeProvider>
);

export default {
    MotionButton,
    MotionLikeButton,
    MotionShareButton,
    MotionOrderButton,
    MotionButtonGroup
};
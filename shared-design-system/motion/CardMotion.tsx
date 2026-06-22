/**
 * HOXBOX Motion Design System - Card Motion Components
 * Animated card containers with theme effects
 */

import React, { useState } from 'react';

// ============================================
// CARD MOTION TYPES
// ============================================

interface MotionCardProps {
    children: React.ReactNode;
    variant?: 'default' | 'elevated' | 'outlined' | 'glass';
    hoverEffect?: boolean;
    onClick?: () => void;
    className?: string;
}

interface FlipCardProps {
    front: React.ReactNode;
    back: React.ReactNode;
    theme?: 'boy' | 'girl' | 'femboy';
}

interface ExpandableCardProps {
    title: string;
    children: React.ReactNode;
    defaultExpanded?: boolean;
    theme?: 'boy' | 'girl' | 'femboy';
}

// ============================================
// THEME STYLES
// ============================================

const themeStyles = {
    boy: {
        primary: '#2563EB',
        surface: '#1E293B',
        background: '#0F172A',
        text: '#F8FAFC'
    },
    girl: {
        primary: '#EC4899',
        surface: '#831843',
        background: '#4A0519',
        text: '#FDF2F8'
    },
    femboy: {
        primary: '#8B5CF6',
        surface: '#1E1B4B',
        background: '#0F0A1F',
        text: '#F5F3FF'
    }
};

// ============================================
// MOTION CARD BASE
// ============================================

export const MotionCard: React.FC<MotionCardProps> = ({
    children,
    variant = 'default',
    hoverEffect = true,
    onClick,
    className = ''
}) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isPressed, setIsPressed] = useState(false);

    const baseClasses = 'rounded-2xl transition-all duration-300 overflow-hidden';

    const variantStyles = {
        default: 'bg-slate-800/50',
        elevated: 'bg-slate-800 shadow-xl',
        outlined: 'border border-slate-600',
        glass: 'bg-white/5 backdrop-blur-lg'
    };

    const hoverTransform = isPressed 
        ? 'scale-95' 
        : isHovered && hoverEffect 
        ? 'scale-102 translate-y-[-4px]' 
        : 'scale-100';

    return (
        <div
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsHovered(false); setIsPressed(false); }}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            className={`
                ${baseClasses}
                ${variantStyles[variant]}
                ${hoverEffect ? 'cursor-pointer' : ''}
                ${className}
            `}
            style={{
                transform: hoverTransform,
                boxShadow: isHovered && hoverEffect 
                    ? '0 20px 40px rgba(0,0,0,0.3)' 
                    : '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
        >
            {children}
        </div>
    );
};

// ============================================
// FLIP CARD
// ============================================

export const FlipCard: React.FC<FlipCardProps> = ({
    front,
    back,
    theme = 'femboy'
}) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div 
            className="relative cursor-pointer perspective-1000"
            onClick={() => setIsFlipped(!isFlipped)}
            style={{ height: 200 }}
        >
            <div
                className="absolute inset-0 transition-transform duration-500"
                style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                }}
            >
                {/* Front */}
                <div
                    className="absolute inset-0 rounded-2xl flex items-center justify-center"
                    style={{
                        backfaceVisibility: 'hidden',
                        background: themeStyles[theme].surface
                    }}
                >
                    {front}
                </div>

                {/* Back */}
                <div
                    className="absolute inset-0 rounded-2xl flex items-center justify-center"
                    style={{
                        backfaceVisibility: 'hidden',
                        background: themeStyles[theme].primary,
                        transform: 'rotateY(180deg)'
                    }}
                >
                    {back}
                </div>
            </div>
        </div>
    );
};

// ============================================
// EXPANDABLE CARD
// ============================================

export const ExpandableCard: React.FC<ExpandableCardProps> = ({
    title,
    children,
    defaultExpanded = false,
    theme = 'femboy'
}) => {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);

    return (
        <div
            className="rounded-2xl overflow-hidden transition-all duration-300"
            style={{
                background: themeStyles[theme].surface,
                border: `1px solid ${themeStyles[theme].primary}20`
            }}
        >
            {/* Header */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full px-4 py-3 flex items-center justify-between"
            >
                <span 
                    className="font-semibold"
                    style={{ color: themeStyles[theme].text }}
                >
                    {title}
                </span>
                <span
                    className="transition-transform duration-300"
                    style={{ 
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        color: themeStyles[theme].primary
                    }}
                >
                    ▼
                </span>
            </button>

            {/* Content */}
            <div
                className="overflow-hidden transition-all duration-300"
                style={{
                    maxHeight: isExpanded ? 500 : 0,
                    opacity: isExpanded ? 1 : 0
                }}
            >
                <div className="p-4 pt-0">
                    {children}
                </div>
            </div>
        </div>
    );
};

// ============================================
// SLIDE CARD
// ============================================

interface SlideCardProps {
    children: React.ReactNode;
    direction?: 'left' | 'right' | 'up';
    theme?: 'boy' | 'girl' | 'femboy';
}

export const SlideCard: React.FC<SlideCardProps> = ({
    children,
    direction = 'up',
    theme = 'femboy'
}) => {
    const [offset, setOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    const handleDrag = (e: React.TouchEvent | React.MouseEvent) => {
        if (isDragging) {
            const delta = direction === 'up' 
                ? (e as any).touches?.[0]?.clientY || (e as any).clientY
                : direction === 'down'
                ? -(e as any).touches?.[0]?.clientY || -(e as any).clientY
                : direction === 'left'
                ? (e as any).touches?.[0]?.clientX || (e as any).clientX
                : -(e as any).touches?.[0]?.clientX || -(e as any).clientX;
            
            setOffset(delta);
        }
    };

    return (
        <div
            className="rounded-2xl touch-none select-none"
            style={{
                background: themeStyles[theme].surface,
                transform: `translate${direction === 'up' || direction === 'down' ? 'Y' : 'X'}(${offset}px)`,
                transition: isDragging ? 'none' : 'transform 0.3s ease'
            }}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => { setIsDragging(false); setOffset(0); }}
            onMouseMove={handleDrag}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => { setIsDragging(false); setOffset(0); }}
            onTouchMove={handleDrag}
        >
            {children}
        </div>
    );
};

// ============================================
// REVEAL CARD (on scroll)
// ============================================

interface RevealCardProps {
    children: React.ReactNode;
    delay?: number;
    direction?: 'up' | 'down' | 'left' | 'right';
    className?: string;
}

export const RevealCard: React.FC<RevealCardProps> = ({
    children,
    delay = 0,
    direction = 'up',
    className = ''
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    const directionStyles = {
        up: { y: 50, x: 0 },
        down: { y: -50, x: 0 },
        left: { x: 50, y: 0 },
        right: { x: -50, y: 0 }
    };

    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible 
                    ? 'translate(0, 0)' 
                    : `translate(${directionStyles[direction].x}px, ${directionStyles[direction].y}px)`,
                transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`
            }}
        >
            {children}
        </div>
    );
};

export default {
    MotionCard,
    FlipCard,
    ExpandableCard,
    SlideCard,
    RevealCard
};
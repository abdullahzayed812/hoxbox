/**
 * HOXBOX Immersive System - Dynamic World Watermark
 * World-themed animated watermarks that never obstruct content
 */

import React, { useState, useEffect, useMemo } from 'react';

// ============================================
// WATERMARK TYPES
// ============================================

export type WorldType = 'boy' | 'girl' | 'femboy';
export type WatermarkPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';

export interface WatermarkConfig {
    world: WorldType;
    position: WatermarkPosition;
    opacity: number;
    size: 'sm' | 'md' | 'lg';
    animated: boolean;
}

// ============================================
// WORLD WATERMARK STYLES
// ============================================

const WORLD_WATERMARK_STYLES: Record<WorldType, {
    color: string;
    glowColor: string;
    gradient: string;
    emoji: string;
    animation: string;
}> = {
    boy: {
        color: '#00D4FF',
        glowColor: 'rgba(0, 212, 255, 0.6)',
        gradient: 'linear-gradient(135deg, #00D4FF, #0099CC)',
        emoji: '⚡',
        animation: 'energy-pulse'
    },
    girl: {
        color: '#FF69B4',
        glowColor: 'rgba(255, 105, 180, 0.6)',
        gradient: 'linear-gradient(135deg, #FF69B4, #FFB6C1)',
        emoji: '💖',
        animation: 'heart-beat'
    },
    femboy: {
        color: '#C084FC',
        glowColor: 'rgba(192, 132, 252, 0.6)',
        gradient: 'linear-gradient(135deg, #C084FC, #A855F7)',
        emoji: '💎',
        animation: 'diamond-sparkle'
    }
};

// ============================================
// DYNAMIC WATERMARK COMPONENT
// ============================================

interface DynamicWatermarkProps {
    world?: WorldType;
    position?: WatermarkPosition;
    opacity?: number;
    size?: 'sm' | 'md' | 'lg';
    showLogo?: boolean;
    showEmoji?: boolean;
}

export const DynamicWatermark: React.FC<DynamicWatermarkProps> = ({
    world = 'femboy',
    position = 'bottom-right',
    opacity = 0.3,
    size = 'sm',
    showLogo = true,
    showEmoji = true
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const config = WORLD_WATERMARK_STYLES[world];
    
    const sizeMap = {
        sm: { width: 40, height: 20, fontSize: '0.6rem' },
        md: { width: 60, height: 30, fontSize: '0.8rem' },
        lg: { width: 80, height: 40, fontSize: '1rem' }
    };
    
    const currentSize = sizeMap[size];

    useEffect(() => {
        // Fade in after mount
        const timer = setTimeout(() => setIsVisible(true), 500);
        return () => clearTimeout(timer);
    }, []);

    const positionStyles = {
        'top-left': { top: 10, left: 10 },
        'top-right': { top: 10, right: 10 },
        'bottom-left': { bottom: 10, left: 10 },
        'bottom-right': { bottom: 10, right: 10 },
        'center': { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }
    };

    return (
        <div
            className="absolute pointer-events-none z-50 transition-opacity duration-500"
            style={{
                ...positionStyles[position],
                opacity: isVisible ? opacity : 0,
                transitionDelay: '0.5s'
            }}
        >
            <div 
                className="flex items-center gap-1"
                style={{ width: currentSize.width }}
            >
                {/* Animated glow effect */}
                <div 
                    className="absolute inset-0 rounded-lg blur-lg"
                    style={{ 
                        background: config.glowColor,
                        animation: `${config.animation} 2s ease-in-out infinite`
                    }}
                />
                
                {/* Watermark content */}
                <div 
                    className="relative flex items-center justify-center rounded-lg overflow-hidden"
                    style={{
                        width: currentSize.width,
                        height: currentSize.height,
                        background: `${config.color}20`,
                        border: `1px solid ${config.color}40`
                    }}
                >
                    {showEmoji && (
                        <span 
                            className="text-xs"
                            style={{ 
                                color: config.color,
                                animation: `${config.animation} 2s ease-in-out infinite`
                            }}
                        >
                            {config.emoji}
                        </span>
                    )}
                    {showLogo && (
                        <span 
                            className="font-black text-xs tracking-wider"
                            style={{ 
                                color: config.color,
                                fontSize: currentSize.fontSize,
                                textShadow: `0 0 10px ${config.glowColor}`
                            }}
                        >
                            HOXBOX
                        </span>
                    )}
                </div>
            </div>

            <style>{`
                @keyframes energy-pulse {
                    0%, 100% { opacity: 0.6; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.05); }
                }
                @keyframes heart-beat {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }
                @keyframes diamond-sparkle {
                    0%, 100% { opacity: 0.7; }
                    50% { opacity: 1; }
                }
            `}</style>
        </div>
    );
};

// ============================================
// VIDEO WATERMARK (Smart Positioning)
// ============================================

interface VideoWatermarkProps {
    world?: WorldType;
    videoHeight?: number;
}

export const VideoWatermark: React.FC<VideoWatermarkProps> = ({
    world = 'femboy',
    videoHeight = 0
}) => {
    const config = WORLD_WATERMARK_STYLES[world];
    const [position, setPosition] = useState<'top-right' | 'bottom-right'>('top-right');
    
    // Smart positioning - avoid controls area
    useEffect(() => {
        // If video is small (mobile), position at top to avoid controls
        if (videoHeight < 400) {
            setPosition('top-right');
        } else {
            setPosition('top-right');
        }
    }, [videoHeight]);

    return (
        <div
            className="absolute pointer-events-none z-40"
            style={{
                top: position === 'top-right' ? 40 : 'auto',
                bottom: position === 'bottom-right' ? 60 : 'auto',
                right: 16
            }}
        >
            <div 
                className="px-2 py-1 rounded-md flex items-center gap-1"
                style={{
                    background: `${config.color}15`,
                    backdropFilter: 'blur(4px)'
                }}
            >
                <span 
                    className="text-sm"
                    style={{ 
                        color: config.color,
                        filter: `drop-shadow(0 0 5px ${config.glowColor})`
                    }}
                >
                    {config.emoji}
                </span>
                <span 
                    className="text-xs font-bold tracking-wider"
                    style={{ color: config.color }}
                >
                    HOXBOX
                </span>
            </div>
        </div>
    );
};

// ============================================
// WATERMARK WRAPPER FOR APPS
// ============================================

interface WatermarkWrapperProps {
    children: React.ReactNode;
    world?: WorldType;
    enabled?: boolean;
    excludeRoutes?: string[];
}

export const WatermarkWrapper: React.FC<WatermarkWrapperProps> = ({
    children,
    world = 'femboy',
    enabled = true,
    excludeRoutes = ['/login', '/register', '/splash']
}) => {
    const [currentPath, setCurrentPath] = useState('/');
    
    // Check if current route should hide watermark
    const shouldShow = enabled && !excludeRoutes.includes(currentPath);
    
    if (!shouldShow) {
        return <>{children}</>;
    }

    return (
        <div className="relative">
            {children}
            <DynamicWatermark world={world} position="bottom-right" opacity={0.25} size="sm" />
        </div>
    );
};

export default {
    DynamicWatermark,
    VideoWatermark,
    WatermarkWrapper,
    WORLD_WATERMARK_STYLES
};
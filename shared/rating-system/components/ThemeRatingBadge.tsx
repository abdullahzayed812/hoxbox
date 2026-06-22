/**
 * HOXBOX Rating System - Theme Rating Badge Component
 * Theme-aware rating display with unique visual styles
 */

import React, { useState, useEffect } from 'react';

// ============================================
// THEME RATING BADGE
// ============================================

interface ThemeRatingBadgeProps {
    rating: number;
    totalRatings: number;
    theme: 'boy' | 'girl' | 'femboy';
    size?: 'sm' | 'md' | 'lg';
    showCount?: boolean;
    trend?: 'rising' | 'falling' | 'stable';
}

export const ThemeRatingBadge: React.FC<ThemeRatingBadgeProps> = ({
    rating,
    totalRatings,
    theme,
    size = 'md',
    showCount = true,
    trend
}) => {
    const [isAnimated, setIsAnimated] = useState(false);

    useEffect(() => {
        setIsAnimated(true);
        const timer = setTimeout(() => setIsAnimated(false), 1000);
        return () => clearTimeout(timer);
    }, [rating]);

    const config = {
        boy: {
            icon: '⚡',
            label: 'Electrified',
            color: '#2563EB',
            glow: '#00D4FF'
        },
        girl: {
            icon: '💖',
            label: 'Loved',
            color: '#EC4899',
            glow: '#FF69B4'
        },
        femboy: {
            icon: '💎',
            label: 'Crystalized',
            color: '#8B5CF6',
            glow: '#C084FC'
        }
    }[theme];

    const sizeConfig = {
        sm: { fontSize: '0.75rem', padding: '0.25rem 0.5rem', iconSize: '1rem' },
        md: { fontSize: '0.875rem', padding: '0.5rem 1rem', iconSize: '1.25rem' },
        lg: { fontSize: '1rem', padding: '0.75rem 1.5rem', iconSize: '1.5rem' }
    }[size];

    const percentage = Math.round(rating * 20);

    return (
        <div
            className={`inline-flex items-center gap-2 rounded-full ${isAnimated ? 'animate-pulse' : ''}`}
            style={{
                background: `linear-gradient(135deg, ${config.color}20, ${config.glow}10)`,
                border: `1px solid ${config.color}50`,
                padding: sizeConfig.padding,
                fontSize: sizeConfig.fontSize,
                boxShadow: isAnimated 
                    ? `0 0 20px ${config.glow}80` 
                    : `0 0 10px ${config.glow}40`,
                transition: 'all 0.3s ease'
            }}
        >
            {/* Icon */}
            <span style={{ fontSize: sizeConfig.iconSize }}>{config.icon}</span>

            {/* Rating */}
            <span 
                className="font-bold"
                style={{ color: config.color }}
            >
                {percentage}%
            </span>

            {/* Label */}
            <span style={{ color: '#ffffff80' }}>
                {config.label}
            </span>

            {/* Count */}
            {showCount && (
                <span style={{ color: '#ffffff60', fontSize: '0.75em' }}>
                    ({totalRatings})
                </span>
            )}

            {/* Trend indicator */}
            {trend && (
                <TrendIndicator trend={trend} color={config.color} />
            )}
        </div>
    );
};

// ============================================
// TREND INDICATOR
// ============================================

const TrendIndicator: React.FC<{ trend: 'rising' | 'falling' | 'stable'; color: string }> = ({ 
    trend, 
    color 
}) => {
    const icons = {
        rising: '↗',
        falling: '↘',
        stable: '→'
    };

    return (
        <span 
            className="ml-1"
            style={{ 
                color: trend === 'rising' ? '#22C55E' : trend === 'falling' ? '#EF4444' : '#94A3B8'
            }}
        >
            {icons[trend]}
        </span>
    );
};

export default ThemeRatingBadge;
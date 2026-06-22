/**
 * HOXBOX Rating System - Heart Rating Component
 * Girl Mode: HSR Soft Pink + Lavender + Gold (Honkai Star Rail style)
 */

import React, { useState, useEffect } from 'react';

interface HeartRatingProps {
    rating: number;
    totalRatings: number;
    onRate?: (rating: number) => void;
    interactive?: boolean;
    size?: 'sm' | 'md' | 'lg';
}

export const HeartRating: React.FC<HeartRatingProps> = ({
    rating,
    totalRatings,
    onRate,
    interactive = false,
    size = 'md'
}) => {
    const [hoverRating, setHoverRating] = useState<number | null>(null);
    const [stars, setStars] = useState<Array<{ id: number; x: number; y: number }>>([]);

    useEffect(() => {
        if (rating > 0 && !hoverRating) {
            // Create floating stars (HSR style)
            const newStars = Array.from({ length: 5 }, (_, i) => ({
                id: Date.now() + i,
                x: Math.random() * 100,
                y: Math.random() * 50
            }));
            setStars(newStars);
            
            const timer = setTimeout(() => setStars([]), 2500);
            return () => clearTimeout(timer);
        }
    }, [rating, hoverRating]);

    const percentage = Math.round(rating * 20);
    const displayRating = hoverRating ?? rating;

    const sizeConfig = {
        sm: { heartSize: '1.5rem', textSize: '0.75rem', padding: '0.5rem' },
        md: { heartSize: '2rem', textSize: '0.875rem', padding: '0.75rem' },
        lg: { heartSize: '2.5rem', textSize: '1rem', padding: '1rem' }
    }[size];

    return (
        <div 
            className="relative inline-flex flex-col items-center"
            onMouseLeave={() => interactive && setHoverRating(null)}
        >
            {/* Floating Stars Effect - HSR Style */}
            {stars.map((star) => (
                <span
                    key={star.id}
                    className="absolute"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        fontSize: '1rem',
                        color: '#FFD700',
                        animation: 'float-star 2.5s ease-out forwards'
                    }}
                >
                    ✨
                </span>
            ))}

            {/* Soft Glow Background */}
            <div 
                className="absolute -inset-4 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(255, 158, 203, 0.4) 0%, transparent 70%)',
                    filter: 'blur(15px)',
                    animation: 'pulse-soft 3s ease-in-out infinite'
                }}
            />

            {/* Heart Container - HSR Elegant */}
            <div
                className="relative"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: sizeConfig.padding,
                    background: 'linear-gradient(135deg, #FF9ECB 0%, #B794F6 100%)',
                    borderRadius: '50%',
                    boxShadow: '0 0 25px rgba(255, 158, 203, 0.6)',
                    transition: 'all 0.3s ease',
                    border: '2px solid rgba(255, 255, 255, 0.3)'
                }}
            >
                {/* Star sparkle overlay */}
                <div 
                    className="absolute inset-0 rounded-full pointer-events-none overflow-hidden"
                    style={{
                        background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.5) 0%, transparent 50%)'
                    }}
                />

                {/* Heart Icon */}
                <span style={{ fontSize: sizeConfig.heartSize, filter: 'drop-shadow(0 0 5px rgba(255, 215, 0, 0.8))' }}>💖</span>

                {/* Sparkle particles */}
                <SparkleOverlay />
            </div>

            {/* Percentage Display */}
            <div className="mt-2 text-center">
                <div 
                    className="font-bold"
                    style={{ 
                        fontSize: sizeConfig.textSize,
                        color: '#FF9ECB',
                        textShadow: '0 0 12px rgba(255, 158, 203, 0.6)',
                        fontFamily: "'Quicksand', sans-serif"
                    }}
                >
                    {percentage}%
                </div>
                <div 
                    className="text-xs"
                    style={{ color: '#E8D5F0' }}
                >
                    STELLAR
                </div>
            </div>

            {/* Interactive Rating Hearts - HSR Style */}
            {interactive && onRate && (
                <div className="flex gap-1 mt-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                        <button
                            key={level}
                            onClick={() => onRate(level)}
                            onMouseEnter={() => setHoverRating(level)}
                            className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                                displayRating >= level ? 'scale-110' : 'opacity-50'
                            }`}
                            style={{
                                background: displayRating >= level 
                                    ? 'linear-gradient(135deg, #FF9ECB, #B794F6)' 
                                    : '#2D1F35',
                                boxShadow: displayRating >= level 
                                    ? '0 0 15px rgba(255, 158, 203, 0.7)' 
                                    : 'none',
                                border: '1px solid rgba(255, 215, 0, 0.3)'
                            }}
                        >
                            <span style={{ fontSize: '0.75rem' }}>✨</span>
                        </button>
                    ))}
                </div>
            )}

            {/* Stats */}
            <div 
                className="text-xs mt-1"
                style={{ color: '#A89BB0', fontFamily: "'Nunito', sans-serif" }}
            >
                {totalRatings.toLocaleString()} trails
            </div>

            <style>{`
                @keyframes float-star {
                    0% { transform: translateY(0) scale(1); opacity: 1; }
                    100% { transform: translateY(-60px) scale(1.5); opacity: 0; }
                }
                @keyframes sparkle {
                    0%, 100% { opacity: 0; transform: scale(0); }
                    50% { opacity: 1; transform: scale(1); }
                }
                @keyframes pulse-soft {
                    0%, 100% { transform: scale(1); opacity: 0.4; }
                    50% { transform: scale(1.1); opacity: 0.6; }
                }
            `}</style>
        </div>
    );
};

// Sparkle overlay component - HSR Style
const SparkleOverlay: React.FC = () => {
    const sparkles = [
        { top: '10%', left: '20%', delay: '0s', size: '4px' },
        { top: '30%', left: '80%', delay: '0.5s', size: '3px' },
        { top: '70%', left: '15%', delay: '1s', size: '5px' },
        { top: '85%', left: '70%', delay: '1.5s', size: '3px' }
    ];

    return (
        <>
            {sparkles.map((sparkle, i) => (
                <span
                    key={i}
                    className="absolute"
                    style={{
                        top: sparkle.top,
                        left: sparkle.left,
                        width: sparkle.size,
                        height: sparkle.size,
                        background: '#FFD700',
                        borderRadius: '50%',
                        animation: `sparkle 2s ease-in-out ${sparkle.delay} infinite`
                    }}
                />
            ))}
        </>
    );
};

export default HeartRating;
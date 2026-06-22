/**
 * HOXBOX Rating System - Crystal Rating Component
 * Femboy Mode: P5 Crimson Red + Electric Blue (Persona 5 style)
 */

import React, { useState, useEffect } from 'react';

interface CrystalRatingProps {
    rating: number;
    totalRatings: number;
    onRate?: (rating: number) => void;
    interactive?: boolean;
    size?: 'sm' | 'md' | 'lg';
}

export const CrystalRating: React.FC<CrystalRatingProps> = ({
    rating,
    totalRatings,
    onRate,
    interactive = false,
    size = 'md'
}) => {
    const [hoverRating, setHoverRating] = useState<number | null>(null);
    const [maskOff, setMaskOff] = useState(false);

    useEffect(() => {
        if (rating > 0) {
            setMaskOff(true);
            const timer = setTimeout(() => setMaskOff(false), 1500);
            return () => clearTimeout(timer);
        }
    }, [rating]);

    const percentage = Math.round(rating * 20);
    const displayRating = hoverRating ?? rating;

    const sizeConfig = {
        sm: { crystalSize: '1.5rem', textSize: '0.75rem', padding: '0.5rem' },
        md: { crystalSize: '2rem', textSize: '0.875rem', padding: '0.75rem' },
        lg: { crystalSize: '2.5rem', textSize: '1rem', padding: '1rem' }
    }[size];

    return (
        <div 
            className="relative inline-flex flex-col items-center"
            onMouseLeave={() => interactive && setHoverRating(null)}
        >
            {/* P5 Bold Background Effect */}
            <div 
                className="absolute -inset-4 pointer-events-none"
                style={{
                    background: 'linear-gradient(135deg, rgba(229, 57, 53, 0.3) 0%, rgba(30, 136, 229, 0.3) 100%)',
                    filter: 'blur(25px)',
                    borderRadius: '20px',
                    animation: maskOff ? 'bold-pulse 0.5s ease' : 'none'
                }}
            />

            {/* Crystal Container - P5 Bold Style */}
            <div
                className={`relative ${maskOff ? 'mask-off-effect' : ''}`}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: sizeConfig.padding,
                    background: 'linear-gradient(135deg, #E53935 0%, #1E88E5 100%)',
                    borderRadius: '8px',
                    boxShadow: maskOff 
                        ? '0 0 50px rgba(229, 57, 53, 0.9)' 
                        : '0 0 25px rgba(229, 57, 53, 0.5)',
                    transition: 'all 0.2s ease',
                    transform: maskOff ? 'scale(1.1)' : 'scale(1)'
                }}
            >
                {/* Dramatic Icon */}
                <span style={{ fontSize: sizeConfig.crystalSize, filter: 'drop-shadow(0 0 10px #FFEB3B)' }}>🎭</span>

                {/* P5 Shimmer Effect */}
                {maskOff && <MaskOffShimmer />}
                
                {/* Bold Border */}
                <div 
                    className="absolute inset-0 rounded-lg pointer-events-none"
                    style={{
                        border: '2px solid rgba(255, 235, 59, 0.8)',
                        boxShadow: 'inset 0 0 15px rgba(255, 235, 59, 0.3)'
                    }}
                />
            </div>

            {/* Percentage Display - P5 Style */}
            <div className="mt-2 text-center">
                <div 
                    className="font-bold"
                    style={{ 
                        fontSize: sizeConfig.textSize,
                        color: '#E53935',
                        textShadow: '0 0 15px rgba(229, 57, 53, 0.8)',
                        fontFamily: "'Poppins', sans-serif"
                    }}
                >
                    {percentage}%
                </div>
                <div 
                    className="text-xs"
                    style={{ color: '#B0B0C0' }}
                >
                    TAKEN
                </div>
            </div>

            {/* Interactive Rating - P5 Bold Style */}
            {interactive && onRate && (
                <div className="flex gap-1 mt-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                        <button
                            key={level}
                            onClick={() => onRate(level)}
                            onMouseEnter={() => setHoverRating(level)}
                            className={`w-6 h-6 rounded flex items-center justify-center transition-all ${
                                displayRating >= level ? 'scale-110' : 'scale-100 opacity-50'
                            }`}
                            style={{
                                background: displayRating >= level 
                                    ? 'linear-gradient(135deg, #E53935, #1E88E5)' 
                                    : '#252540',
                                border: '2px solid rgba(255, 235, 59, 0.5)',
                                boxShadow: displayRating >= level 
                                    ? '0 0 15px rgba(229, 57, 53, 0.8)' 
                                    : 'none'
                            }}
                        >
                            <span style={{ fontSize: '0.75rem' }}>🎭</span>
                        </button>
                    ))}
                </div>
            )}

            {/* Stats */}
            <div 
                className="text-xs mt-1"
                style={{ color: '#707090', fontFamily: "'Inter', sans-serif" }}
            >
                {totalRatings.toLocaleString()} hearts
            </div>

            <style>{`
                @keyframes bold-pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.15); }
                    100% { transform: scale(1); }
                }
                @keyframes shimmer-slide {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
                @keyframes twinkle {
                    0%, 100% { opacity: 0.3; transform: scale(0.8); }
                    50% { opacity: 1; transform: scale(1.2); }
                }
                .mask-off-effect {
                    animation: bold-pulse 0.5s ease;
                }
            `}</style>
        </div>
    );
};

// Mask Off shimmer effect component - P5 Style
const MaskOffShimmer: React.FC = () => {
    return (
        <>
            {/* Moving shine */}
            <div 
                className="absolute inset-0 overflow-hidden rounded pointer-events-none"
            >
                <div 
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '50%',
                        height: '100%',
                        background: 'linear-gradient(90deg, transparent, rgba(255, 235, 59, 0.3), transparent)',
                        animation: 'shimmer-slide 1s ease-in-out infinite'
                    }}
                />
            </div>

            {/* Yellow accent particles */}
            {['top-0', 'top-1/3', 'top-2/3', 'bottom-0'].map((pos, i) => (
                <span
                    key={i}
                    className={`absolute ${pos}`}
                    style={{
                        left: ['20%', '80%', '10%', '90%'][i],
                        fontSize: '0.5rem',
                        color: '#FFEB3B',
                        animation: `twinkle ${0.8 + i * 0.2}s ease-in-out infinite`
                    }}
                >
                    ✦
                </span>
            ))}
        </>
    );
};

export default CrystalRating;
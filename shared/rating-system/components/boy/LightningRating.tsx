/**
 * HOXBOX Rating System - Lightning Rating Component
 * Boy Mode: ZZZ Electric Yellow + Cyan (Zenless Zone Zero style)
 */

import React, { useState, useEffect } from 'react';

interface LightningRatingProps {
    rating: number;
    totalRatings: number;
    onRate?: (rating: number) => void;
    interactive?: boolean;
    size?: 'sm' | 'md' | 'lg';
}

export const LightningRating: React.FC<LightningRatingProps> = ({
    rating,
    totalRatings,
    onRate,
    interactive = false,
    size = 'md'
}) => {
    const [hoverRating, setHoverRating] = useState<number | null>(null);
    const [glitchActive, setGlitchActive] = useState(false);

    useEffect(() => {
        if (rating > 0) {
            setGlitchActive(true);
            const timer = setTimeout(() => setGlitchActive(false), 800);
            return () => clearTimeout(timer);
        }
    }, [rating]);

    const percentage = Math.round(rating * 20);
    const displayRating = hoverRating ?? rating;

    const sizeConfig = {
        sm: { boltSize: '1.5rem', textSize: '0.75rem', padding: '0.5rem' },
        md: { boltSize: '2rem', textSize: '0.875rem', padding: '0.75rem' },
        lg: { boltSize: '2.5rem', textSize: '1rem', padding: '1rem' }
    }[size];

    return (
        <div 
            className="inline-flex flex-col items-center"
            onMouseLeave={() => interactive && setHoverRating(null)}
        >
            {/* ZZZ Style Container - Sharp Angular */}
            <div
                className={`relative ${glitchActive ? 'glitch-effect' : ''}`}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: sizeConfig.padding,
                    background: 'linear-gradient(135deg, #FFEA00 0%, #00E5FF 100%)',
                    clipPath: 'polygon(10% 0%, 90% 0%, 100% 50%, 90% 100%, 10% 100%, 0% 50%)',
                    boxShadow: glitchActive 
                        ? '0 0 40px rgba(255, 234, 0, 0.9)' 
                        : '0 0 20px rgba(255, 234, 0, 0.5)',
                    transition: 'all 0.15s ease'
                }}
            >
                {/* Electric Icon */}
                <span style={{ fontSize: sizeConfig.boltSize, filter: 'drop-shadow(0 0 8px #FF3D00)' }}>⚡</span>
                
                {/* Scan Line Effect */}
                <div 
                    className="absolute inset-0 pointer-events-none overflow-hidden"
                    style={{
                        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
                        animation: 'scan-line 0.5s linear infinite'
                    }}
                />
            </div>

            {/* Percentage Display */}
            <div className="mt-2 text-center">
                <div 
                    className="font-bold"
                    style={{ 
                        fontSize: sizeConfig.textSize,
                        color: '#FFEA00',
                        textShadow: '0 0 15px rgba(255, 234, 0, 0.8)',
                        fontFamily: "'Orbitron', sans-serif"
                    }}
                >
                    {percentage}%
                </div>
                <div 
                    className="text-xs"
                    style={{ color: '#B0B0B0' }}
                >
                    EXECUTED
                </div>
            </div>

            {/* Interactive Rating - ZZZ Style */}
            {interactive && onRate && (
                <div className="flex gap-1 mt-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                        <button
                            key={level}
                            onClick={() => onRate(level)}
                            onMouseEnter={() => setHoverRating(level)}
                            className="transition-all duration-100"
                            style={{
                                width: '24px',
                                height: '24px',
                                background: displayRating >= level 
                                    ? 'linear-gradient(135deg, #FFEA00, #00E5FF)' 
                                    : '#1A1A24',
                                clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                                boxShadow: displayRating >= level 
                                    ? '0 0 12px rgba(255, 234, 0, 0.8)' 
                                    : 'none'
                            }}
                        >
                            <span style={{ fontSize: '0.75rem' }}>⚡</span>
                        </button>
                    ))}
                </div>
            )}

            {/* Stats */}
            <div 
                className="text-xs mt-1"
                style={{ color: '#606060', fontFamily: "'Rajdhani', sans-serif" }}
            >
                {totalRatings.toLocaleString()} agents
            </div>

            <style>{`
                @keyframes scan-line {
                    0% { transform: translateY(-100%); }
                    100% { transform: translateY(100%); }
                }
                @keyframes glitch {
                    0%, 100% { transform: translate(0); }
                    20% { transform: translate(-2px, 2px); }
                    40% { transform: translate(2px, -2px); }
                    60% { transform: translate(-2px, -2px); }
                    80% { transform: translate(2px, 2px); }
                }
                .glitch-effect {
                    animation: glitch 0.3s ease infinite;
                }
            `}</style>
        </div>
    );
};

export default LightningRating;
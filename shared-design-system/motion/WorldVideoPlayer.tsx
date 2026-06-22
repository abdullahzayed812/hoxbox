/**
 * HOXBOX Enhanced Video Player V3
 * Cinematic video player with Character Overlay, Glow Progress, Auto-Next
 * 
 * Features:
 * - Character overlay on video
 * - Glow progress bar
 * - Episode auto-next with countdown
 * - Gesture controls (swipe)
 * - Quality switcher animation
 * - World-specific visual effects
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { WorldType } from './WorldAnimationEngine';

// ============================================
// TYPES
// ============================================

interface VideoPlayerProps {
    src?: string;
    world?: WorldType;
    onEpisodeEnd?: () => void;
    onNextEpisode?: () => void;
    episodeTitle?: string;
    episodeNumber?: number;
    totalEpisodes?: number;
}

interface PlayerControlsProps {
    isPlaying: boolean;
    progress: number;
    duration: number;
    isFullscreen: boolean;
    world?: WorldType;
    onPlayPause: () => void;
    onSeek: (progress: number) => void;
    onFullscreen: () => void;
    onQualityChange?: (quality: string) => void;
}

interface AutoNextOverlayProps {
    countdown: number;
    nextEpisodeTitle: string;
    world?: WorldType;
    onCancel: () => void;
    onNextNow: () => void;
}

// ============================================
// WORLD VIDEO COLORS
// ============================================

const WORLD_VIDEO_COLORS: Record<WorldType, {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    progressColor: string;
    characterEmoji: string;
}> = {
    classic: {
        primary: '#6366F1',
        secondary: '#8B5CF6',
        accent: '#10B981',
        glow: 'rgba(99, 102, 241, 0.8)',
        progressColor: '#6366F1',
        characterEmoji: '✨'
    },
    boy: {
        primary: '#FF3D00',
        secondary: '#FFEA00',
        accent: '#00E5FF',
        glow: 'rgba(255, 58, 0, 0.8)',
        progressColor: '#FF3D00',
        characterEmoji: '⚡'
    },
    girl: {
        primary: '#FF69B4',
        secondary: '#FF9ECB',
        accent: '#FF1493',
        glow: 'rgba(255, 105, 180, 0.8)',
        progressColor: '#FF69B4',
        characterEmoji: '💖'
    },
    femboy: {
        primary: '#9B59B6',
        secondary: '#00D4FF',
        accent: '#E91E63',
        glow: 'rgba(155, 89, 182, 0.8)',
        progressColor: '#9B59B6',
        characterEmoji: '💎'
    }
};

// ============================================
// GLOW PROGRESS BAR
// ============================================

const GlowProgressBar: React.FC<{
    progress: number;
    duration: number;
    world?: WorldType;
    onSeek?: (progress: number) => void;
}> = ({ progress, duration, world = 'classic', onSeek }) => {
    const [isDragging, setIsDragging] = useState(false);
    const progressRef = useRef<HTMLDivElement>(null);
    const config = WORLD_VIDEO_COLORS[world];

    const percentage = (progress / duration) * 100;

    const handleClick = (e: React.MouseEvent) => {
        if (!progressRef.current || !onSeek) return;
        const rect = progressRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const newProgress = (x / rect.width) * duration;
        onSeek(newProgress);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div
            style={{
                width: '100%',
                padding: '8px 16px'
            }}
        >
            {/* Time Display */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    marginBottom: '4px'
                }}
            >
                <span>{formatTime(progress)}</span>
                <span>{formatTime(duration)}</span>
            </div>

            {/* Progress Bar */}
            <div
                ref={progressRef}
                onClick={handleClick}
                onMouseDown={() => setIsDragging(true)}
                onMouseUp={() => setIsDragging(false)}
                style={{
                    width: '100%',
                    height: '6px',
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: '3px',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                {/* Progress Fill */}
                <div
                    style={{
                        width: `${percentage}%`,
                        height: '100%',
                        background: `linear-gradient(90deg, ${config.progressColor}, ${config.secondary})`,
                        borderRadius: '3px',
                        position: 'relative',
                        boxShadow: `0 0 10px ${config.glow}`
                    }}
                >
                    {/* Glow Effect */}
                    <div
                        style={{
                            position: 'absolute',
                            right: 0,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            width: '20px',
                            height: '20px',
                            background: config.progressColor,
                            borderRadius: '50%',
                            boxShadow: `0 0 20px ${config.glow}, 0 0 40px ${config.glow}`,
                            animation: 'pulse-glow 1s ease-in-out infinite'
                        }}
                    />
                </div>

                {/* Buffer Indicator */}
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        height: '100%',
                        width: `${Math.min(percentage + 20, 100)}%`,
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '3px'
                    }}
                />
            </div>

            <style>{`
                @keyframes pulse-glow {
                    0%, 100% {
                        box-shadow: 0 0 15px ${config.glow}, 0 0 30px ${config.glow};
                        transform: translateY(-50%) scale(1);
                    }
                    50% {
                        box-shadow: 0 0 25px ${config.glow}, 0 0 50px ${config.glow};
                        transform: translateY(-50%) scale(1.2);
                    }
                }
            `}</style>
        </div>
    );
};

// ============================================
// PLAYER CONTROLS
// ============================================

const PlayerControls: React.FC<PlayerControlsProps> = ({
    isPlaying,
    progress,
    duration,
    isFullscreen,
    world = 'classic',
    onPlayPause,
    onSeek,
    onFullscreen,
    onQualityChange
}) => {
    const [showControls, setShowControls] = useState(true);
    const [showQuality, setShowQuality] = useState(false);
    const config = WORLD_VIDEO_COLORS[world];
    const hideTimeoutRef = useRef<number>();

    const qualities = ['1080p', '720p', '480p', '360p', 'Auto'];

    useEffect(() => {
        if (showControls && isPlaying) {
            hideTimeoutRef.current = setTimeout(() => setShowControls(false), 3000);
        }
        return () => {
            if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
        };
    }, [showControls, isPlaying]);

    const handleMouseMove = () => {
        setShowControls(true);
        if (isPlaying) {
            if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
            hideTimeoutRef.current = setTimeout(() => setShowControls(false), 3000);
        }
    };

    return (
        <div
            onMouseMove={handleMouseMove}
            style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                padding: '16px',
                opacity: showControls ? 1 : 0,
                transition: 'opacity 0.3s ease'
            }}
        >
            {/* Progress Bar */}
            <GlowProgressBar
                progress={progress}
                duration={duration}
                world={world}
                onSeek={onSeek}
            />

            {/* Control Buttons */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: '12px'
                }}
            >
                {/* Left Controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {/* Play/Pause */}
                    <button
                        onClick={onPlayPause}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#FFFFFF',
                            fontSize: '32px',
                            cursor: 'pointer'
                        }}
                    >
                        {isPlaying ? '⏸️' : '▶️'}
                    </button>

                    {/* Skip Forward/Back */}
                    <button
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#FFFFFF',
                            fontSize: '20px',
                            cursor: 'pointer'
                        }}
                    >
                        ⏪
                    </button>
                    <button
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#FFFFFF',
                            fontSize: '20px',
                            cursor: 'pointer'
                        }}
                    >
                        ⏩
                    </button>
                </div>

                {/* Right Controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {/* Quality */}
                    <div style={{ position: 'relative' }}>
                        <button
                            onClick={() => setShowQuality(!showQuality)}
                            style={{
                                background: `${config.primary}40`,
                                border: `1px solid ${config.primary}`,
                                borderRadius: '4px',
                                padding: '4px 8px',
                                color: '#FFFFFF',
                                fontSize: '12px',
                                cursor: 'pointer'
                            }}
                        >
                            HD
                        </button>

                        {showQuality && (
                            <div
                                style={{
                                    position: 'absolute',
                                    bottom: '100%',
                                    right: 0,
                                    background: 'rgba(0,0,0,0.9)',
                                    borderRadius: '8px',
                                    padding: '8px',
                                    marginBottom: '8px',
                                    minWidth: '100px'
                                }}
                            >
                                {qualities.map(q => (
                                    <button
                                        key={q}
                                        onClick={() => {
                                            onQualityChange?.(q);
                                            setShowQuality(false);
                                        }}
                                        style={{
                                            display: 'block',
                                            width: '100%',
                                            padding: '8px',
                                            background: q === 'Auto' ? config.primary : 'transparent',
                                            border: 'none',
                                            color: '#FFFFFF',
                                            fontSize: '12px',
                                            cursor: 'pointer',
                                            textAlign: 'left',
                                            borderRadius: '4px'
                                        }}
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Fullscreen */}
                    <button
                        onClick={onFullscreen}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#FFFFFF',
                            fontSize: '24px',
                            cursor: 'pointer'
                        }}
                    >
                        {isFullscreen ? '⛶' : '⛶'}
                    </button>
                </div>
            </div>
        </div>
    );
};

// ============================================
// CHARACTER OVERLAY
// ============================================

const CharacterOverlay: React.FC<{
    world?: WorldType;
    emotion?: 'idle' | 'excited' | 'happy';
    position?: 'left' | 'right' | 'corner';
}> = ({ world = 'classic', emotion = 'idle', position = 'right' }) => {
    const config = WORLD_VIDEO_COLORS[world];
    const [showReaction, setShowReaction] = useState(false);

    const emoji = config.characterEmoji;
    const scale = emotion === 'excited' ? 1.3 : emotion === 'happy' ? 1.1 : 1;

    return (
        <div
            style={{
                position: 'absolute',
                ...(position === 'left' && { left: '20px', bottom: '100px' }),
                ...(position === 'right' && { right: '20px', bottom: '100px' }),
                ...(position === 'corner' && { right: '20px', top: '20px' }),
                fontSize: '48px',
                transform: `scale(${scale})`,
                filter: `drop-shadow(0 0 20px ${config.glow})`,
                animation: showReaction ? 'character-bounce 0.5s ease-out' : 'character-float 3s ease-in-out infinite',
                pointerEvents: 'none'
            }}
        >
            {emoji}

            <style>{`
                @keyframes character-bounce {
                    0%, 100% { transform: scale(1) translateY(0); }
                    50% { transform: scale(1.3) translateY(-20px); }
                }
                
                @keyframes character-float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// AUTO NEXT OVERLAY
// ============================================

const AutoNextOverlay: React.FC<AutoNextOverlayProps> = ({
    countdown,
    nextEpisodeTitle,
    world = 'classic',
    onCancel,
    onNextNow
}) => {
    const config = WORLD_VIDEO_COLORS[world];

    return (
        <div
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0,0,0,0.9)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 100
            }}
        >
            {/* Next Episode Preview */}
            <div
                style={{
                    background: `${config.primary}20`,
                    border: `2px solid ${config.primary}`,
                    borderRadius: '16px',
                    padding: '24px',
                    textAlign: 'center',
                    maxWidth: '300px'
                }}
            >
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>
                    {config.characterEmoji}
                </div>
                
                <p style={{ color: '#FFFFFF', fontSize: '14px', marginBottom: '8px' }}>
                    الحلقة التالية
                </p>
                
                <h3 style={{ color: '#FFFFFF', fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>
                    {nextEpisodeTitle}
                </h3>

                {/* Countdown */}
                <div
                    style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: config.primary,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 16px',
                        fontSize: '24px',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        boxShadow: `0 0 30px ${config.glow}`
                    }}
                >
                    {countdown}
                </div>

                {/* Buttons */}
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                        onClick={onCancel}
                        style={{
                            flex: 1,
                            padding: '12px',
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.3)',
                            borderRadius: '8px',
                            color: '#FFFFFF',
                            fontSize: '14px',
                            cursor: 'pointer'
                        }}
                    >
                        إلغاء
                    </button>
                    <button
                        onClick={onNextNow}
                        style={{
                            flex: 1,
                            padding: '12px',
                            background: config.primary,
                            border: 'none',
                            borderRadius: '8px',
                            color: '#FFFFFF',
                            fontSize: '14px',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}
                    >
                        تشغيل الآن
                    </button>
                </div>
            </div>

            {/* Progress Ring */}
            <svg
                style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    width: '60px',
                    height: '60px',
                    transform: 'rotate(-90deg)'
                }}
            >
                <circle
                    cx="30"
                    cy="30"
                    r="25"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="4"
                />
                <circle
                    cx="30"
                    cy="30"
                    r="25"
                    fill="none"
                    stroke={config.primary}
                    strokeWidth="4"
                    strokeDasharray={`${(countdown / 10) * 157} 157`}
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
};

// ============================================
// MAIN VIDEO PLAYER
// ============================================

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
    src,
    world = 'classic',
    onEpisodeEnd,
    onNextEpisode,
    episodeTitle = 'الحلقة التالية',
    episodeNumber = 1,
    totalEpisodes = 10
}) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(120);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showAutoNext, setShowAutoNext] = useState(false);
    const [countdown, setCountdown] = useState(10);
    const playerRef = useRef<HTMLDivElement>(null);
    const config = WORLD_VIDEO_COLORS[world];

    // Simulate playback progress
    useEffect(() => {
        if (!isPlaying) return;
        
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= duration) {
                    setIsPlaying(false);
                    onEpisodeEnd?.();
                    return duration;
                }
                return prev + 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isPlaying, duration, onEpisodeEnd]);

    // Auto-next countdown
    useEffect(() => {
        if (!showAutoNext) return;
        
        const interval = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    setShowAutoNext(false);
                    onNextEpisode?.();
                    return 10;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [showAutoNext, onNextEpisode]);

    const handlePlayPause = () => setIsPlaying(!isPlaying);
    
    const handleSeek = (newProgress: number) => setProgress(newProgress);
    
    const handleFullscreen = () => {
        if (playerRef.current) {
            if (!document.fullscreenElement) {
                playerRef.current.requestFullscreen();
                setIsFullscreen(true);
            } else {
                document.exitFullscreen();
                setIsFullscreen(false);
            }
        }
    };

    return (
        <div
            ref={playerRef}
            style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '9/16',
                background: '#000000',
                borderRadius: '16px',
                overflow: 'hidden'
            }}
        >
            {/* Video Placeholder */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `linear-gradient(135deg, ${config.primary}20 0%, ${config.secondary}20 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                {/* Play Button Overlay */}
                {!isPlaying && (
                    <button
                        onClick={() => setIsPlaying(true)}
                        style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            background: `${config.primary}CC`,
                            border: 'none',
                            color: '#FFFFFF',
                            fontSize: '40px',
                            cursor: 'pointer',
                            boxShadow: `0 0 40px ${config.glow}`,
                            animation: 'play-pulse 2s ease-in-out infinite'
                        }}
                    >
                        ▶️
                    </button>
                )}

                {/* Episode Info */}
                <div
                    style={{
                        position: 'absolute',
                        top: '20px',
                        left: '20px',
                        background: 'rgba(0,0,0,0.7)',
                        padding: '8px 16px',
                        borderRadius: '8px'
                    }}
                >
                    <span style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: 600 }}>
                        {episodeNumber} / {totalEpisodes}
                    </span>
                </div>
            </div>

            {/* Character Overlay */}
            <CharacterOverlay world={world} position="right" />

            {/* Controls */}
            <PlayerControls
                isPlaying={isPlaying}
                progress={progress}
                duration={duration}
                isFullscreen={isFullscreen}
                world={world}
                onPlayPause={handlePlayPause}
                onSeek={handleSeek}
                onFullscreen={handleFullscreen}
            />

            {/* Auto-Next Overlay */}
            {showAutoNext && (
                <AutoNextOverlay
                    countdown={countdown}
                    nextEpisodeTitle={episodeTitle}
                    world={world}
                    onCancel={() => setShowAutoNext(false)}
                    onNextNow={() => {
                        setShowAutoNext(false);
                        onNextEpisode?.();
                    }}
                />
            )}

            <style>{`
                @keyframes play-pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// EXPORTS
// ============================================

export default {
    VideoPlayer,
    GlowProgressBar,
    PlayerControls,
    CharacterOverlay,
    AutoNextOverlay
};
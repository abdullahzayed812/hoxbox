/**
 * HOXBOX Video Experience - Smart Aspect Ratio Engine
 * Handles all vertical video dimensions for DramaShorts/Reels
 */

import React, { useState, useEffect, useCallback, useMemo } from 'react';

// ============================================
// ASPECT RATIO CONFIGURATIONS
// ============================================

export type VideoType = 'episode' | 'ad' | 'trailer' | 'promo' | 'reward';

export interface AspectRatioConfig {
    name: string;
    width: number;
    height: number;
    ratio: number;
    description: string;
}

export const ASPECT_RATIOS: Record<string, AspectRatioConfig> = {
    '9:16': { name: '9:16', width: 1080, height: 1920, ratio: 0.5625, description: 'Vertical Video' },
    '9:19.5': { name: '9:19.5', width: 1080, height: 2340, ratio: 0.4615, description: 'Modern Vertical' },
    '9:20': { name: '9:20', width: 1080, height: 2400, ratio: 0.45, description: 'Ultra Vertical' },
    '16:9': { name: '16:9', width: 1920, height: 1080, ratio: 1.7778, description: 'Landscape' },
    '4:3': { name: '4:3', width: 1440, height: 1080, ratio: 1.3333, description: 'Standard' }
};

export const VERTICAL_RESOLUTIONS = {
    '720p': { width: 720, height: 1280 },
    '1080p': { width: 1080, height: 1920 },
    '1440p': { width: 1440, height: 2560 },
    '4K': { width: 2160, height: 3840 }
};

// ============================================
// ASPECT RATIO ENGINE
// ============================================

export class SmartAspectRatioEngine {
    /**
     * Calculate the best fit for a video within a container
     */
    static calculateFit(
        videoWidth: number,
        videoHeight: number,
        containerWidth: number,
        containerHeight: number,
        fillMode: 'cover' | 'contain' | 'stretch' = 'cover'
    ): { width: number; height: number; x: number; y: number; scale: number } {
        
        const videoRatio = videoWidth / videoHeight;
        const containerRatio = containerWidth / containerHeight;

        let width: number;
        let height: number;
        let x = 0;
        let y = 0;

        switch (fillMode) {
            case 'cover':
                // Fill entire container, crop if needed
                if (videoRatio > containerRatio) {
                    // Video is wider than container
                    height = containerHeight;
                    width = height * videoRatio;
                    x = (containerWidth - width) / 2;
                } else {
                    // Video is taller than container
                    width = containerWidth;
                    height = width / videoRatio;
                    y = (containerHeight - height) / 2;
                }
                break;

            case 'contain':
                // Fit entire video, add letterbox
                if (videoRatio > containerRatio) {
                    width = containerWidth;
                    height = width / videoRatio;
                    y = (containerHeight - height) / 2;
                } else {
                    height = containerHeight;
                    width = height * videoRatio;
                    x = (containerWidth - width) / 2;
                }
                break;

            case 'stretch':
                // Stretch to fill (may distort)
                width = containerWidth;
                height = containerHeight;
                break;
        }

        return {
            width: Math.round(width),
            height: Math.round(height),
            x: Math.round(x),
            y: Math.round(y),
            scale: width / videoWidth
        };
    }

    /**
     * Detect video orientation
     */
    static getOrientation(width: number, height: number): 'vertical' | 'horizontal' | 'square' {
        if (width > height) return 'horizontal';
        if (height > width) return 'vertical';
        return 'square';
    }

    /**
     * Check if video is vertical (9:16 or similar)
     */
    static isVertical(width: number, height: number): boolean {
        return height > width && (height / width) >= 1.5;
    }

    /**
     * Get closest aspect ratio preset
     */
    static getClosestPreset(width: number, height: number): AspectRatioConfig {
        const videoRatio = width / height;
        let closest = ASPECT_RATIOS['9:16'];
        let minDiff = Math.abs(videoRatio - closest.ratio);

        Object.values(ASPECT_RATIOS).forEach(preset => {
            const diff = Math.abs(videoRatio - preset.ratio);
            if (diff < minDiff) {
                minDiff = diff;
                closest = preset;
            }
        });

        return closest;
    }

    /**
     * Calculate safe scaling for subtitles/captions
     */
    static calculateSafeArea(
        width: number,
        height: number,
        safePercent: number = 0.1
    ): { safeWidth: number; safeHeight: number; padding: number } {
        const padding = Math.min(width, height) * safePercent;
        return {
            safeWidth: width - (padding * 2),
            safeHeight: height - (padding * 2),
            padding
        };
    }
}

// ============================================
// VIDEO PLAYER WRAPPER
// ============================================

interface VideoPlayerWrapperProps {
    src: string;
    type: VideoType;
    poster?: string;
    autoPlay?: boolean;
    loop?: boolean;
    muted?: boolean;
    onProgress?: (progress: number) => void;
    onComplete?: () => void;
    onError?: (error: Error) => void;
    onBuffering?: (isBuffering: boolean) => void;
    showControls?: boolean;
    className?: string;
}

export const VideoPlayerWrapper: React.FC<VideoPlayerWrapperProps> = ({
    src,
    type,
    poster,
    autoPlay = false,
    loop = false,
    muted = false,
    onProgress,
    onComplete,
    onError,
    onBuffering,
    showControls = true,
    className = ''
}) => {
    const [videoMeta, setVideoMeta] = useState<{ width: number; height: number } | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isBuffering, setIsBuffering] = useState(false);

    const videoRef = React.useRef<HTMLVideoElement>(null);

    // Handle metadata loaded
    const handleLoadedMetadata = useCallback(() => {
        const video = videoRef.current;
        if (video) {
            setVideoMeta({ width: video.videoWidth, height: video.videoHeight });
            setDuration(video.duration);
        }
    }, []);

    // Handle time update
    const handleTimeUpdate = useCallback(() => {
        const video = videoRef.current;
        if (video) {
            setCurrentTime(video.currentTime);
            onProgress?.((video.currentTime / video.duration) * 100);
        }
    }, [onProgress]);

    // Handle ended
    const handleEnded = useCallback(() => {
        setIsPlaying(false);
        onComplete?.();
    }, [onComplete]);

    // Handle error
    const handleError = useCallback((e: React.SyntheticEvent<HTMLVideoElement>) => {
        const video = e.currentTarget;
        onError?.(new Error(video.error?.message || 'Video playback error'));
    }, [onError]);

    // Handle buffering
    const handleWaiting = useCallback(() => {
        setIsBuffering(true);
        onBuffering?.(true);
    }, [onBuffering]);

    const handleCanPlay = useCallback(() => {
        setIsBuffering(false);
        onBuffering?.(false);
    }, [onBuffering]);

    // Calculate fit for vertical video
    const fit = useMemo(() => {
        if (!videoMeta) return null;
        return SmartAspectRatioEngine.calculateFit(
            videoMeta.width,
            videoMeta.height,
            typeof window !== 'undefined' ? window.innerWidth : 1080,
            typeof window !== 'undefined' ? window.innerHeight : 1920,
            'cover'
        );
    }, [videoMeta]);

    return (
        <div 
            className={`relative w-full h-full overflow-hidden ${className}`}
            style={{ background: '#000' }}
        >
            <video
                ref={videoRef}
                src={src}
                poster={poster}
                autoPlay={autoPlay}
                loop={loop}
                muted={muted}
                playsInline
                webkit-playsinline
                controlsList="nodownload"
                disablePictureInPicture
                onLoadedMetadata={handleLoadedMetadata}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
                onError={handleError}
                onWaiting={handleWaiting}
                onCanPlay={handleCanPlay}
                className="w-full h-full object-cover"
                style={{
                    objectFit: 'cover',
                    width: '100%',
                    height: '100%'
                }}
            />

            {/* Buffering indicator */}
            {isBuffering && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                </div>
            )}
        </div>
    );
};

// ============================================
// VERTICAL VIDEO CONTAINER
// ============================================

interface VerticalVideoContainerProps {
    children: React.ReactNode;
    aspectRatio?: string;
    className?: string;
}

export const VerticalVideoContainer: React.FC<VerticalVideoContainerProps> = ({
    children,
    aspectRatio = '9:16',
    className = ''
}) => {
    return (
        <div 
            className={`relative w-full ${className}`}
            style={{ 
                aspectRatio,
                maxHeight: '100vh',
                overflow: 'hidden'
            }}
        >
            {children}
        </div>
    );
};

// ============================================
// EXPORTS
// ============================================

export default {
    SmartAspectRatioEngine,
    VideoPlayerWrapper,
    VerticalVideoContainer,
    ASPECT_RATIOS,
    VERTICAL_RESOLUTIONS
};
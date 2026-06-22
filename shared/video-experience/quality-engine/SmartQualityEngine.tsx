/**
 * HOXBOX Video Experience - Smart Quality Engine
 * Adaptive quality selection based on network conditions
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';

// ============================================
// QUALITY LEVELS
// ============================================

export type QualityLevel = '240p' | '360p' | '480p' | '720p' | '1080p' | '1440p' | '4K';

export interface QualityConfig {
    level: QualityLevel;
    label: string;
    minBandwidth: number; // kbps
    resolution: string;
    bitrate: string;
}

export const QUALITY_LEVELS: QualityConfig[] = [
    { level: '240p', label: '240p (Data Saver)', minBandwidth: 150, resolution: '426x720', bitrate: '300 kbps' },
    { level: '360p', label: '360p (Low)', minBandwidth: 400, resolution: '640x360', bitrate: '600 kbps' },
    { level: '480p', label: '480p (Medium)', minBandwidth: 800, resolution: '854x480', bitrate: '1 Mbps' },
    { level: '720p', label: '720p (High)', minBandwidth: 1500, resolution: '1280x720', bitrate: '2.5 Mbps' },
    { level: '1080p', label: '1080p (HD)', minBandwidth: 3000, resolution: '1920x1080', bitrate: '5 Mbps' },
    { level: '1440p', label: '1440p (QHD)', minBandwidth: 6000, resolution: '2560x1440', bitrate: '10 Mbps' },
    { level: '4K', label: '4K (Ultra)', minBandwidth: 15000, resolution: '3840x2160', bitrate: '25 Mbps' }
];

// ============================================
// NETWORK CONDITIONS
// ============================================

export interface NetworkCondition {
    type: 'weak' | 'medium' | 'strong';
    effectiveType: string;
    downlink: number;
    rtt: number;
    saveData: boolean;
}

// ============================================
// QUALITY ENGINE
// ============================================

export class SmartQualityEngine {
    private currentQuality: QualityLevel = '720p';
    private autoMode = true;
    private networkInfo: NetworkCondition | null = null;

    /**
     * Detect current network conditions
     */
    async detectNetwork(): Promise<NetworkCondition> {
        const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
        
        const condition: NetworkCondition = {
            type: 'medium',
            effectiveType: '4g',
            downlink: 10,
            rtt: 100,
            saveData: false
        };

        if (connection) {
            condition.effectiveType = connection.effectiveType || '4g';
            condition.downlink = connection.downlink || 10;
            condition.rtt = connection.rtt || 100;
            condition.saveData = connection.saveData || false;

            // Determine type based on effective type
            if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
                condition.type = 'weak';
            } else if (connection.effectiveType === '3g') {
                condition.type = 'weak';
            } else if (connection.effectiveType === '4g') {
                condition.type = 'medium';
            }

            // Check for save data mode
            if (connection.saveData) {
                condition.type = 'weak';
            }
        }

        this.networkInfo = condition;
        return condition;
    }

    /**
     * Get recommended quality based on network
     */
    getRecommendedQuality(network?: NetworkCondition): QualityLevel {
        const net = network || this.networkInfo || { type: 'medium' as const };

        switch (net.type) {
            case 'weak':
                return '480p';
            case 'medium':
                return '720p';
            case 'strong':
                return '1080p';
            default:
                return '720p';
        }
    }

    /**
     * Set quality level
     */
    setQuality(level: QualityLevel): void {
        this.currentQuality = level;
        this.autoMode = false;
    }

    /**
     * Enable auto quality
     */
    enableAuto(): void {
        this.autoMode = true;
    }

    /**
     * Get current quality
     */
    getCurrentQuality(): QualityLevel {
        return this.currentQuality;
    }

    /**
     * Check if auto mode is enabled
     */
    isAutoMode(): boolean {
        return this.autoMode;
    }

    /**
     * Get quality label
     */
    getQualityLabel(level?: QualityLevel): string {
        const q = level || this.currentQuality;
        const config = QUALITY_LEVELS.find(l => l.level === q);
        return config?.label || 'Auto';
    }

    /**
     * Check if quality switch is possible
     */
    canSwitchQuality(): boolean {
        return true; // HLS/DASH handles this seamlessly
    }
}

// ============================================
// QUALITY SELECTOR COMPONENT
// ============================================

interface QualitySelectorProps {
    currentQuality?: QualityLevel;
    autoMode?: boolean;
    onQualityChange?: (quality: QualityLevel) => void;
    onAutoChange?: (auto: boolean) => void;
    disabled?: boolean;
}

export const QualitySelector: React.FC<QualitySelectorProps> = ({
    currentQuality = '720p',
    autoMode = true,
    onQualityChange,
    onAutoChange,
    disabled = false
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const engine = useRef(new SmartQualityEngine()).current;

    const handleQualitySelect = (quality: QualityLevel) => {
        onQualityChange?.(quality);
        onAutoChange?.(false);
        setIsOpen(false);
    };

    const handleAutoSelect = () => {
        onAutoChange?.(true);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={() => !disabled && setIsOpen(!isOpen)}
                disabled={disabled}
                className={`
                    px-3 py-1 rounded-lg text-sm font-semibold
                    ${disabled ? 'bg-gray-700 text-gray-500' : 'bg-black/50 text-white hover:bg-black/70'}
                `}
            >
                {autoMode ? 'Auto' : currentQuality}
            </button>

            {isOpen && !disabled && (
                <div className="absolute bottom-12 left-0 bg-gray-900/95 backdrop-blur-sm rounded-lg overflow-hidden z-50 min-w-[150px]">
                    <button
                        onClick={handleAutoSelect}
                        className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-800 ${autoMode ? 'text-blue-400' : 'text-white'}`}
                    >
                        Auto (Recommended)
                    </button>
                    {QUALITY_LEVELS.slice(0, -1).map((q) => (
                        <button
                            key={q.level}
                            onClick={() => handleQualitySelect(q.level)}
                            className={`
                                w-full px-4 py-2 text-left text-sm hover:bg-gray-800
                                ${!autoMode && currentQuality === q.level ? 'text-blue-400' : 'text-white'}
                            `}
                        >
                            {q.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

// ============================================
// QUALITY INDICATOR
// ============================================

interface QualityIndicatorProps {
    quality?: QualityLevel;
    network?: NetworkCondition;
    autoMode?: boolean;
}

export const QualityIndicator: React.FC<QualityIndicatorProps> = ({
    quality = '720p',
    network,
    autoMode = true
}) => {
    const signalIcon = !network ? '📶' : 
        network.type === 'weak' ? '📵' : 
        network.type === 'medium' ? '📶' : '📶';

    return (
        <div className="flex items-center gap-2 text-xs">
            <span>{signalIcon}</span>
            <span className="text-white/70">
                {autoMode ? 'Auto' : quality}
            </span>
        </div>
    );
};

// ============================================
// QUALITY CONTEXT
// ============================================

interface QualityContextValue {
    quality: QualityLevel;
    autoMode: boolean;
    network: NetworkCondition | null;
    setQuality: (level: QualityLevel) => void;
    enableAuto: () => void;
}

export const QualityContext = React.createContext<QualityContextValue>({
    quality: '720p',
    autoMode: true,
    network: null,
    setQuality: () => {},
    enableAuto: () => {}
});

export const QualityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [quality, setQualityState] = useState<QualityLevel>('720p');
    const [autoMode, setAutoMode] = useState(true);
    const [network, setNetwork] = useState<NetworkCondition | null>(null);
    const engine = useRef(new SmartQualityEngine()).current;

    useEffect(() => {
        engine.detectNetwork().then(setNetwork);
    }, []);

    const handleSetQuality = (level: QualityLevel) => {
        engine.setQuality(level);
        setQualityState(level);
    };

    const handleEnableAuto = () => {
        engine.enableAuto();
        setAutoMode(true);
    };

    return (
        <QualityContext.Provider
            value={{
                quality,
                autoMode,
                network,
                setQuality: handleSetQuality,
                enableAuto: handleEnableAuto
            }}
        >
            {children}
        </QualityContext.Provider>
    );
};

export default {
    SmartQualityEngine,
    QualitySelector,
    QualityIndicator,
    QualityProvider,
    QUALITY_LEVELS
};
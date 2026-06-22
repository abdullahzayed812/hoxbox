/**
 * HOXBOX Video Experience - Frame Rate Protection System
 * Monitors FPS and automatically reduces effects to maintain 60fps
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';

// ============================================
// PERFORMANCE METRICS
// ============================================

export interface PerformanceMetrics {
    fps: number;
    droppedFrames: number;
    totalFrames: number;
    jankCount: number;
    renderingTime: number;
    timestamp: number;
}

export interface PerformanceState {
    isHealthy: boolean;
    currentFps: number;
    droppedFramePercentage: number;
    jankLevel: 'none' | 'light' | 'moderate' | 'severe';
    recommendedEffects: 'full' | 'reduced' | 'minimal' | 'disabled';
}

// ============================================
// PERFORMANCE MONITOR
// ============================================

export class FrameRateMonitor {
    private fps = 60;
    private frames: number[] = [];
    private lastTime = performance.now();
    private droppedFrames = 0;
    private totalFrames = 0;
    private jankCount = 0;
    private animationFrame: number | null = null;
    private callbacks: Set<(metrics: PerformanceMetrics) => void> = new Set();

    /**
     * Start monitoring
     */
    start(): void {
        if (this.animationFrame) return;
        this.tick();
    }

    /**
     * Stop monitoring
     */
    stop(): void {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = null;
        }
    }

    /**
     * Get current FPS
     */
    getFps(): number {
        return Math.round(this.fps);
    }

    /**
     * Get dropped frame count
     */
    getDroppedFrames(): number {
        return this.droppedFrames;
    }

    /**
     * Get jank count
     */
    getJankCount(): number {
        return this.jankCount;
    }

    /**
     * Get performance state
     */
    getPerformanceState(): PerformanceState {
        const droppedPercentage = this.totalFrames > 0 
            ? (this.droppedFrames / this.totalFrames) * 100 
            : 0;

        let isHealthy = true;
        let jankLevel: PerformanceState['jankLevel'] = 'none';
        let recommendedEffects: PerformanceState['recommendedEffects'] = 'full';

        if (this.fps < 30 || droppedPercentage > 10) {
            isHealthy = false;
            jankLevel = 'severe';
            recommendedEffects = 'disabled';
        } else if (this.fps < 45 || droppedPercentage > 5) {
            isHealthy = false;
            jankLevel = 'moderate';
            recommendedEffects = 'minimal';
        } else if (this.fps < 55 || droppedPercentage > 2) {
            jankLevel = 'light';
            recommendedEffects = 'reduced';
        }

        return {
            isHealthy,
            currentFps: this.fps,
            droppedFramePercentage: droppedPercentage,
            jankLevel,
            recommendedEffects
        };
    }

    /**
     * Subscribe to performance updates
     */
    subscribe(callback: (metrics: PerformanceMetrics) => void): () => void {
        this.callbacks.add(callback);
        return () => this.callbacks.delete(callback);
    }

    /**
     * Reset metrics
     */
    reset(): void {
        this.frames = [];
        this.droppedFrames = 0;
        this.totalFrames = 0;
        this.jankCount = 0;
    }

    private tick = (): void => {
        const now = performance.now();
        const delta = now - this.lastTime;
        this.lastTime = now;

        this.totalFrames++;

        // Calculate FPS (using rolling average)
        if (delta > 0) {
            const instantFps = 1000 / delta;
            this.frames.push(instantFps);
            
            // Keep last 60 frames for averaging
            if (this.frames.length > 60) {
                this.frames.shift();
            }

            this.fps = this.frames.reduce((a, b) => a + b, 0) / this.frames.length;
        }

        // Detect dropped frames (frame took too long)
        if (delta > 50) { // More than 50ms = dropped frame
            this.droppedFrames++;
        }

        // Detect jank (multiple slow frames)
        if (delta > 33) { // More than 33ms = potential jank
            this.jankCount++;
        }

        // Notify subscribers
        const metrics: PerformanceMetrics = {
            fps: this.fps,
            droppedFrames: this.droppedFrames,
            totalFrames: this.totalFrames,
            jankCount: this.jankCount,
            renderingTime: delta,
            timestamp: now
        };

        this.callbacks.forEach(cb => cb(metrics));

        this.animationFrame = requestAnimationFrame(this.tick);
    };
}

// ============================================
// PERFORMANCE CONTEXT
// ============================================

interface PerformanceContextValue {
    metrics: PerformanceMetrics | null;
    state: PerformanceState;
    startMonitoring: () => void;
    stopMonitoring: () => void;
    isMonitoring: boolean;
}

export const PerformanceContext = React.createContext<PerformanceContextValue>({
    metrics: null,
    state: {
        isHealthy: true,
        currentFps: 60,
        droppedFramePercentage: 0,
        jankLevel: 'none',
        recommendedEffects: 'full'
    },
    startMonitoring: () => {},
    stopMonitoring: () => {},
    isMonitoring: false
});

export const PerformanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null);
    const [state, setState] = useState<PerformanceState>({
        isHealthy: true,
        currentFps: 60,
        droppedFramePercentage: 0,
        jankLevel: 'none',
        recommendedEffects: 'full'
    });
    const [isMonitoring, setIsMonitoring] = useState(false);
    const monitor = useRef(new FrameRateMonitor()).current;

    useEffect(() => {
        monitor.subscribe((m) => {
            setMetrics(m);
            setState(monitor.getPerformanceState());
        });

        return () => monitor.stop();
    }, []);

    const startMonitoring = useCallback(() => {
        monitor.start();
        setIsMonitoring(true);
    }, []);

    const stopMonitoring = useCallback(() => {
        monitor.stop();
        setIsMonitoring(false);
    }, []);

    return (
        <PerformanceContext.Provider
            value={{
                metrics,
                state,
                startMonitoring,
                stopMonitoring,
                isMonitoring
            }}
        >
            {children}
        </PerformanceContext.Provider>
    );
};

// ============================================
// PERFORMANCE OVERLAY
// ============================================

interface PerformanceOverlayProps {
    showMetrics?: boolean;
    showWarnings?: boolean;
}

export const PerformanceOverlay: React.FC<PerformanceOverlayProps> = ({
    showMetrics = false,
    showWarnings = true
}) => {
    const { metrics, state, isMonitoring } = React.useContext(PerformanceContext);

    useEffect(() => {
        if (isMonitoring && state.jankLevel !== 'none') {
            // Could show warning UI here
        }
    }, [state.jankLevel, isMonitoring]);

    if (!showMetrics && state.isHealthy) return null;

    return (
        <div className="absolute top-4 left-4 z-50 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="flex items-center gap-2 text-xs">
                <span className="text-white">{Math.round(state.currentFps)} FPS</span>
                {state.jankLevel !== 'none' && (
                    <span className={`px-2 py-0.5 rounded text-xs ${
                        state.jankLevel === 'severe' ? 'bg-red-500' :
                        state.jankLevel === 'moderate' ? 'bg-yellow-500' : 'bg-blue-500'
                    } text-white`}>
                        {state.jankLevel}
                    </span>
                )}
                <span className="text-white/50">
                    Dropped: {state.droppedFramePercentage.toFixed(1)}%
                </span>
            </div>
        </div>
    );
};

// ============================================
// EFFECTS CONTROLLER
// ============================================

interface EffectsControllerProps {
    effects: 'full' | 'reduced' | 'minimal' | 'disabled';
    children: React.ReactNode;
}

export const EffectsController: React.FC<EffectsControllerProps> = ({ 
    effects, 
    children 
}) => {
    const { state } = React.useContext(PerformanceContext);

    // Automatically reduce effects if performance is poor
    const actualEffects = state.recommendedEffects;

    if (actualEffects === 'disabled') {
        return <>{children}</>;
    }

    // Return children with conditional effect classes
    return (
        <div 
            className={`effects-${actualEffects}`}
            data-reduced-effects={actualEffects !== 'full'}
        >
            {children}
        </div>
    );
};

export default {
    FrameRateMonitor,
    PerformanceProvider,
    PerformanceOverlay,
    EffectsController,
    PerformanceContext
};
/**
 * HOXBOX Video Experience - Session Protection System
 * Prevents accidental exits and manages state restoration
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';

// ============================================
// SESSION STATE TYPES
// ============================================

export interface VideoSessionState {
    src: string;
    currentTime: number;
    duration: number;
    quality: string;
    volume: number;
    isMuted: boolean;
    isPaused: boolean;
    timestamp: number;
}

export interface SessionRecoveryData {
    dramaId: string;
    episodeId: string;
    lastPosition: number;
    watchedDuration: number;
    quality: string;
    timestamp: number;
}

// ============================================
// SESSION MANAGER
// ============================================

export class VideoSessionManager {
    private currentSession: VideoSessionState | null = null;
    private recoveryData: Map<string, SessionRecoveryData> = new Map();
    private storageKey = 'hoxbox_video_session';
    private maxSessions = 10;

    /**
     * Start a new session
     */
    startSession(state: Partial<VideoSessionState>): void {
        this.currentSession = {
            src: state.src || '',
            currentTime: state.currentTime || 0,
            duration: state.duration || 0,
            quality: state.quality || '720p',
            volume: state.volume || 1,
            isMuted: state.isMuted || false,
            isPaused: state.isPaused || false,
            timestamp: Date.now()
        };
    }

    /**
     * Update session state
     */
    updateSession(updates: Partial<VideoSessionState>): void {
        if (this.currentSession) {
            this.currentSession = { ...this.currentSession, ...updates, timestamp: Date.now() };
        }
    }

    /**
     * Get current session
     */
    getSession(): VideoSessionState | null {
        return this.currentSession;
    }

    /**
     * End current session
     */
    endSession(): void {
        this.currentSession = null;
    }

    /**
     * Save recovery data for a drama/episode
     */
    saveRecovery(data: SessionRecoveryData): void {
        const key = `${data.dramaId}:${data.episodeId}`;
        this.recoveryData.set(key, data);
        this.persistRecoveryData();
    }

    /**
     * Get recovery data for a drama/episode
     */
    getRecovery(dramaId: string, episodeId: string): SessionRecoveryData | null {
        const key = `${dramaId}:${episodeId}`;
        return this.recoveryData.get(key) || null;
    }

    /**
     * Clear recovery data
     */
    clearRecovery(dramaId: string, episodeId: string): void {
        const key = `${dramaId}:${episodeId}`;
        this.recoveryData.delete(key);
        this.persistRecoveryData();
    }

    /**
     * Persist recovery data to storage
     */
    private persistRecoveryData(): void {
        if (typeof localStorage === 'undefined') return;

        try {
            const data = Array.from(this.recoveryData.entries());
            localStorage.setItem(this.storageKey, JSON.stringify(data));
        } catch (e) {
            // Storage full, clear old data
            this.cleanOldSessions();
        }
    }

    /**
     * Load recovery data from storage
     */
    loadFromStorage(): void {
        if (typeof localStorage === 'undefined') return;

        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                const data = JSON.parse(stored);
                this.recoveryData = new Map(data);
            }
        } catch (e) {
            console.error('Failed to load session data:', e);
        }
    }

    /**
     * Clean old sessions to free space
     */
    private cleanOldSessions(): void {
        if (this.recoveryData.size > this.maxSessions) {
            const entries = Array.from(this.recoveryData.entries());
            entries.sort((a, b) => (b[1].timestamp || 0) - (a[1].timestamp || 0));
            
            const toRemove = entries.slice(this.maxSessions);
            toRemove.forEach(([key]) => this.recoveryData.delete(key));
        }
    }
}

// ============================================
// SESSION CONTEXT
// ============================================

interface SessionContextValue {
    state: VideoSessionState | null;
    recovery: SessionRecoveryData | null;
    startSession: (src: string) => void;
    updateSession: (updates: Partial<VideoSessionState>) => void;
    endSession: () => void;
    saveRecovery: (data: SessionRecoveryData) => void;
    getRecovery: (dramaId: string, episodeId: string) => SessionRecoveryData | null;
    clearRecovery: (dramaId: string, episodeId: string) => void;
}

export const SessionContext = React.createContext<SessionContextValue>({
    state: null,
    recovery: null,
    startSession: () => {},
    updateSession: () => {},
    endSession: () => {},
    saveRecovery: () => {},
    getRecovery: () => null,
    clearRecovery: () => {}
});

export const SessionProvider: React.FC<{ 
    children: React.ReactNode;
    dramaId?: string;
    episodeId?: string;
}> = ({ children, dramaId, episodeId }) => {
    const [state, setState] = useState<VideoSessionState | null>(null);
    const [recovery, setRecovery] = useState<SessionRecoveryData | null>(null);
    const manager = useRef(new VideoSessionManager()).current;

    // Load recovery data on mount
    useEffect(() => {
        manager.loadFromStorage();
        if (dramaId && episodeId) {
            const data = manager.getRecovery(dramaId, episodeId);
            if (data) setRecovery(data);
        }
    }, [dramaId, episodeId]);

    const startSession = useCallback((src: string) => {
        manager.startSession({ src, currentTime: recovery?.lastPosition || 0 });
        setState(manager.getSession());
    }, [recovery]);

    const updateSession = useCallback((updates: Partial<VideoSessionState>) => {
        manager.updateSession(updates);
        setState(manager.getSession());
    }, []);

    const endSession = useCallback(() => {
        if (dramaId && episodeId && state) {
            manager.saveRecovery({
                dramaId,
                episodeId,
                lastPosition: state.currentTime,
                watchedDuration: state.duration,
                quality: state.quality,
                timestamp: Date.now()
            });
        }
        manager.endSession();
        setState(null);
    }, [dramaId, episodeId, state]);

    const saveRecovery = useCallback((data: SessionRecoveryData) => {
        manager.saveRecovery(data);
    }, []);

    const getRecovery = useCallback((dId: string, eId: string) => {
        return manager.getRecovery(dId, eId);
    }, []);

    const clearRecovery = useCallback((dId: string, eId: string) => {
        manager.clearRecovery(dId, eId);
        setRecovery(null);
    }, []);

    return (
        <SessionContext.Provider
            value={{
                state,
                recovery,
                startSession,
                updateSession,
                endSession,
                saveRecovery,
                getRecovery,
                clearRecovery
            }}
        >
            {children}
        </SessionContext.Provider>
    );
};

// ============================================
// RESUME PLAYBACK PROMPT
// ============================================

interface ResumePromptProps {
    lastPosition: number;
    duration: number;
    onResume: () => void;
    onStartOver: () => void;
}

export const ResumePrompt: React.FC<ResumePromptProps> = ({
    lastPosition,
    duration,
    onResume,
    onStartOver
}) => {
    const percentage = Math.round((lastPosition / duration) * 100);

    return (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50">
            <div className="bg-gray-900 rounded-2xl p-6 max-w-sm w-full mx-4">
                <h3 className="text-white text-lg font-bold mb-4 text-center">
                    Resume Playback?
                </h3>
                
                <div className="mb-4">
                    <div className="text-center text-3xl font-bold" style={{ color: '#C084FC' }}>
                        {percentage}%
                    </div>
                    <div className="text-center text-gray-400 text-sm mt-1">
                        Watched
                    </div>
                </div>

                <div className="text-center text-gray-500 text-sm mb-6">
                    Last position: {formatTime(lastPosition)}
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={onStartOver}
                        className="flex-1 py-3 rounded-xl bg-gray-700 text-white font-semibold hover:bg-gray-600 transition-colors"
                    >
                        Start Over
                    </button>
                    <button
                        onClick={onResume}
                        className="flex-1 py-3 rounded-xl font-semibold transition-colors"
                        style={{ background: 'linear-gradient(135deg, #8B5CF6, #C084FC)' }}
                    >
                        Resume
                    </button>
                </div>
            </div>
        </div>
    );
};

// ============================================
// EXIT PREVENTION
// ============================================

interface ExitPreventionProps {
    children: React.ReactNode;
    onAttemptExit?: () => void;
}

export const ExitPrevention: React.FC<ExitPreventionProps> = ({
    children,
    onAttemptExit
}) => {
    useEffect(() => {
        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            e.preventDefault();
            onAttemptExit?.();
            return '';
        };

        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [onAttemptExit]);

    return <>{children}</>;
};

// ============================================
// HELPERS
// ============================================

function formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default {
    VideoSessionManager,
    SessionProvider,
    SessionContext,
    ResumePrompt,
    ExitPrevention
};
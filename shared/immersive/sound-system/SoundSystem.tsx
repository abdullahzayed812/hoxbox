/**
 * HOXBOX Immersive System - Sound & Feedback System
 * Optional premium audio feedback with world-unique identity
import { logger } from '../../utils/logger';
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

// ============================================
// SOUND TYPES
// ============================================

export type WorldType = 'boy' | 'girl' | 'femboy';
export type SoundType = 
    | 'button-click'
    | 'coin-reward'
    | 'unlock'
    | 'purchase'
    | 'notification'
    | 'achievement'
    | 'level-up'
    | 'success'
    | 'error'
    | 'hover';

export interface SoundConfig {
    type: SoundType;
    frequency: number;
    duration: number;
    waveform: 'sine' | 'square' | 'triangle' | 'sawtooth';
    volume: number;
}

// ============================================
// WORLD SOUND PROFILES
// ============================================

const WORLD_SOUND_PROFILES: Record<WorldType, {
    baseFrequency: number;
    character: string;
    envelope: { attack: number; decay: number; sustain: number; release: number };
    effects: Record<SoundType, Partial<SoundConfig>>;
}> = {
    boy: {
        baseFrequency: 440,
        character: 'electric',
        envelope: { attack: 0.01, decay: 0.1, sustain: 0.7, release: 0.2 },
        effects: {
            'button-click': { frequency: 800, duration: 50, waveform: 'square', volume: 0.3 },
            'coin-reward': { frequency: 1200, duration: 150, waveform: 'sine', volume: 0.4 },
            'unlock': { frequency: 1000, duration: 200, waveform: 'triangle', volume: 0.5 },
            'purchase': { frequency: 600, duration: 100, waveform: 'square', volume: 0.4 },
            'notification': { frequency: 900, duration: 300, waveform: 'sine', volume: 0.3 },
            'achievement': { frequency: 1500, duration: 400, waveform: 'sine', volume: 0.5 },
            'level-up': { frequency: 2000, duration: 500, waveform: 'triangle', volume: 0.6 },
            'success': { frequency: 1000, duration: 200, waveform: 'sine', volume: 0.4 },
            'error': { frequency: 300, duration: 300, waveform: 'sawtooth', volume: 0.4 },
            'hover': { frequency: 500, duration: 30, waveform: 'sine', volume: 0.1 }
        }
    },
    girl: {
        baseFrequency: 523,
        character: 'soft',
        envelope: { attack: 0.05, decay: 0.15, sustain: 0.8, release: 0.3 },
        effects: {
            'button-click': { frequency: 1000, duration: 80, waveform: 'sine', volume: 0.25 },
            'coin-reward': { frequency: 1400, duration: 200, waveform: 'sine', volume: 0.35 },
            'unlock': { frequency: 1200, duration: 250, waveform: 'sine', volume: 0.4 },
            'purchase': { frequency: 800, duration: 150, waveform: 'triangle', volume: 0.35 },
            'notification': { frequency: 1100, duration: 350, waveform: 'sine', volume: 0.25 },
            'achievement': { frequency: 1800, duration: 500, waveform: 'sine', volume: 0.45 },
            'level-up': { frequency: 2200, duration: 600, waveform: 'triangle', volume: 0.5 },
            'success': { frequency: 1300, duration: 250, waveform: 'sine', volume: 0.35 },
            'error': { frequency: 400, duration: 400, waveform: 'triangle', volume: 0.3 },
            'hover': { frequency: 600, duration: 40, waveform: 'sine', volume: 0.08 }
        }
    },
    femboy: {
        baseFrequency: 466,
        character: 'ethereal',
        envelope: { attack: 0.03, decay: 0.12, sustain: 0.75, release: 0.25 },
        effects: {
            'button-click': { frequency: 900, duration: 60, waveform: 'sine', volume: 0.28 },
            'coin-reward': { frequency: 1300, duration: 180, waveform: 'sine', volume: 0.38 },
            'unlock': { frequency: 1100, duration: 220, waveform: 'sine', volume: 0.45 },
            'purchase': { frequency: 700, duration: 120, waveform: 'triangle', volume: 0.38 },
            'notification': { frequency: 1000, duration: 320, waveform: 'sine', volume: 0.28 },
            'achievement': { frequency: 1600, duration: 450, waveform: 'sine', volume: 0.48 },
            'level-up': { frequency: 2100, duration: 550, waveform: 'triangle', volume: 0.55 },
            'success': { frequency: 1150, duration: 230, waveform: 'sine', volume: 0.38 },
            'error': { frequency: 350, duration: 350, waveform: 'sine', volume: 0.35 },
            'hover': { frequency: 550, duration: 35, waveform: 'sine', volume: 0.09 }
        }
    }
};

// ============================================
// SOUND CONTEXT
// ============================================

interface SoundContextValue {
    isMuted: boolean;
    volume: number;
    currentWorld: WorldType;
    setMuted: (muted: boolean) => void;
    setVolume: (volume: number) => void;
    setWorld: (world: WorldType) => void;
    playSound: (type: SoundType) => void;
}

const SoundContext = createContext<SoundContextValue>({
    isMuted: true,
    volume: 0.5,
    currentWorld: 'femboy',
    setMuted: () => {},
    setVolume: () => {},
    setWorld: () => {},
    playSound: () => {}
});

// ============================================
// WEB AUDIO SYNTHESIZER (Fallback)
// ============================================

class SoundSynthesizer {
    private audioContext: AudioContext | null = null;
    private gainNode: GainNode | null = null;

    constructor() {
        if (typeof window !== 'undefined') {
            try {
                this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
                this.gainNode = this.audioContext.createGain();
                this.gainNode.connect(this.audioContext.destination);
            } catch (e) {
                logger.warn('AudioSystem', 'Web Audio API not supported');
            }
        }
    }

    playTone(config: SoundConfig): void {
        if (!this.audioContext || !this.gainNode) return;

        const oscillator = this.audioContext.createOscillator();
        const envelope = this.audioContext.createGain();

        oscillator.type = config.waveform;
        oscillator.frequency.setValueAtTime(config.frequency, this.audioContext.currentTime);

        envelope.gain.setValueAtTime(0, this.audioContext.currentTime);
        envelope.gain.linearRampToValueAtTime(config.volume, this.audioContext.currentTime + 0.01);
        envelope.gain.linearRampToValueAtTime(config.volume * 0.7, this.audioContext.currentTime + config.duration / 1000 * 0.5);
        envelope.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + config.duration / 1000);

        oscillator.connect(envelope);
        envelope.connect(this.gainNode);

        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + config.duration / 1000);
    }

    resume(): void {
        if (this.audioContext?.state === 'suspended') {
            this.audioContext.resume();
        }
    }
}

// ============================================
// SOUND PROVIDER
// ============================================

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isMuted, setIsMuted] = useState(() => {
        if (typeof localStorage !== 'undefined') {
            return localStorage.getItem('hoxbox_sound_muted') === 'true';
        }
        return true;
    });
    
    const [volume, setVolumeState] = useState(() => {
        if (typeof localStorage !== 'undefined') {
            const saved = localStorage.getItem('hoxbox_sound_volume');
            return saved ? parseFloat(saved) : 0.5;
        }
        return 0.5;
    });
    
    const [currentWorld, setCurrentWorldState] = useState<WorldType>('femboy');
    const synthesizerRef = useRef<SoundSynthesizer | null>(null);

    useEffect(() => {
        synthesizerRef.current = new SoundSynthesizer();
    }, []);

    const setVolume = useCallback((v: number) => {
        setVolumeState(v);
        localStorage.setItem('hoxbox_sound_volume', String(v));
    }, []);

    const setWorld = useCallback((world: WorldType) => {
        setCurrentWorldState(world);
        localStorage.setItem('hoxbox_sound_world', world);
    }, []);

    const playSound = useCallback((type: SoundType) => {
        if (isMuted || !synthesizerRef.current) return;

        const profile = WORLD_SOUND_PROFILES[currentWorld];
        const effectConfig = profile.effects[type];

        if (effectConfig) {
            synthesizerRef.current.playTone({
                type,
                frequency: effectConfig.frequency || profile.baseFrequency,
                duration: effectConfig.duration || 100,
                waveform: effectConfig.waveform || 'sine',
                volume: (effectConfig.volume || 0.5) * volume
            } as SoundConfig);
        }
    }, [isMuted, currentWorld, volume]);

    const toggleMute = useCallback(() => {
        setIsMuted(prev => {
            localStorage.setItem('hoxbox_sound_muted', String(!prev));
            return !prev;
        });
    }, []);

    return (
        <SoundContext.Provider
            value={{
                isMuted,
                volume,
                currentWorld,
                setMuted: setIsMuted,
                setVolume,
                setWorld,
                playSound
            }}
        >
            {children}
        </SoundContext.Provider>
    );
};

// ============================================
// SOUND HOOK
// ============================================

export const useSound = () => {
    const context = useContext(SoundContext);
    return context;
};

// ============================================
// SOUND TOGGLE BUTTON
// ============================================

interface SoundToggleButtonProps {
    className?: string;
}

export const SoundToggleButton: React.FC<SoundToggleButtonProps> = ({ className = '' }) => {
    const { isMuted, setMuted, currentWorld } = useSound();

    const worldEmoji = {
        boy: '🔊',
        girl: '🔊',
        femboy: '🔊'
    };

    const muteEmoji = {
        boy: '🔇',
        girl: '🔇',
        femboy: '🔇'
    };

    return (
        <button
            onClick={() => setMuted(!isMuted)}
            className={`p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors ${className}`}
            title={isMuted ? 'Unmute sounds' : 'Mute sounds'}
        >
            <span className="text-xl">
                {isMuted ? muteEmoji[currentWorld] : worldEmoji[currentWorld]}
            </span>
        </button>
    );
};

// ============================================
// SOUND TESTER (Development)
// ============================================

interface SoundTesterProps {
    world?: WorldType;
}

export const SoundTester: React.FC<SoundTesterProps> = ({ world = 'femboy' }) => {
    const { playSound, isMuted } = useSound();
    const [tested, setTested] = useState<SoundType[]>([]);

    const testAll = () => {
        const types: SoundType[] = ['button-click', 'coin-reward', 'unlock', 'purchase', 'notification', 'achievement', 'level-up', 'success', 'error', 'hover'];
        types.forEach((type, i) => {
            setTimeout(() => {
                playSound(type);
                setTested(prev => [...prev, type]);
            }, i * 300);
        });
    };

    return (
        <div className="p-4 bg-gray-900 rounded-xl">
            <h3 className="text-white font-bold mb-4">🔊 Sound System Test</h3>
            <p className="text-gray-400 text-sm mb-4">
                Muted: {isMuted ? 'Yes (enable for sounds)' : 'No (sounds enabled)'}
            </p>
            <button
                onClick={testAll}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500"
            >
                Test All Sounds
            </button>
            <div className="mt-4 text-xs text-gray-500">
                Tested: {tested.length}/10
            </div>
        </div>
    );
};

export default {
    SoundProvider,
    SoundToggleButton,
    SoundTester,
    useSound,
    WORLD_SOUND_PROFILES
};
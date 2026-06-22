/**
 * HOXBOX World Immersion System V2 - Core Types & State
 * Complete World Experience Management
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import type { WorldType } from './types/world.types';
export type { WorldType };

// ============================================
// WORLD TYPES
// ============================================

// WorldType الآن يشمل 4 عوالم:
// - classic: العالم الأساسي للمشاهدة العادية (افتراضي)
// - boy: عالم الأنمي للذكور
// - girl: عالم الأنمي للإناث
// - femboy: عالم الأنمي للفيم بوي
export type WorldState = 'splash' | 'world-select' | 'world-splash' | 'app';
export type SplashPhase = 'logo' | 'slogan' | 'transition';

// Helper to check if world is anime world
export const isAnimeWorld = (world: WorldType): boolean => {
    return world !== 'classic';
};

// Helper to check if world is classic
export const isClassicWorld = (world: WorldType): boolean => {
    return world === 'classic';
};

export interface WorldConfig {
    type: WorldType;
    name: string;
    tagline: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        surface: string;
        text: string;
        gradient: string;
    };
    mascot: {
        emoji: string;
        name: string;
        description: string;
    };
    atmosphere: {
        particles: string[];
        decorations: string[];
        effects: string[];
    };
    motion: {
        easing: string;
        duration: number;
        style: 'energetic' | 'soft' | 'dreamy';
    };
}

// ============================================
// WORLD CONFIGURATIONS
// ============================================

export const WORLDS: Record<WorldType, WorldConfig> = {
    // ============================================
    // CLASSIC WORLD - العالم الأساسي للمشاهدة العادية
    // ============================================
    classic: {
        type: 'classic',
        name: 'HOXBOX',
        tagline: 'مشاهدة مجانية - بدون حدود',
        colors: {
            primary: '#6366F1',
            secondary: '#8B5CF6',
            accent: '#10B981',
            background: '#0F172A',
            surface: '#1E293B',
            text: '#F8FAFC',
            gradient: 'linear-gradient(135deg, #6366F1, #8B5CF6)'
        },
        mascot: {
            emoji: '📺',
            name: 'HOXBOX',
            description: 'منصة المشاهدة المجانية'
        },
        atmosphere: {
            particles: [],
            decorations: [],
            effects: []
        },
        motion: {
            easing: 'ease-out',
            duration: 150,
            style: 'minimal'
        }
    },
    
    // ============================================
    // BOY WORLD - عالم الأنمي للذكور
    // ============================================
    boy: {
        type: 'boy',
        name: 'PROXY ZONE',
        tagline: 'Execute the Mission',
        colors: {
            primary: '#FFEA00',
            secondary: '#00E5FF',
            accent: '#FF3D00',
            background: '#0A0A0F',
            surface: '#1A1A24',
            text: '#FFFFFF',
            gradient: 'linear-gradient(135deg, #FFEA00, #00E5FF)'
        },
        mascot: {
            emoji: '⚡',
            name: 'Proxy',
            description: 'The mission executor'
        },
        atmosphere: {
            particles: ['electric-spark', 'hollow-void', 'bangboo-boost'],
            decorations: ['tech-hex', 'circuit-pulse', 'energy-core'],
            effects: ['electric-surge', 'glitch', 'neon-burst']
        },
        motion: {
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            duration: 150,
            style: 'energetic'
        }
    },
    girl: {
        type: 'girl',
        name: 'STELLAR ZONE',
        tagline: 'Journey Through the Stars',
        colors: {
            primary: '#FF9ECB',
            secondary: '#B794F6',
            accent: '#FFD700',
            background: '#1A0F1F',
            surface: '#2D1F35',
            text: '#FFFFFF',
            gradient: 'linear-gradient(135deg, #FF9ECB, #B794F6)'
        },
        mascot: {
            emoji: '✨',
            name: 'Starlight',
            description: 'The celestial guide'
        },
        atmosphere: {
            particles: ['star-sparkle', 'aurora-wave', 'moonbeam'],
            decorations: ['starfield', 'constellation', 'celestial-glow'],
            effects: ['aurora-glow', 'dream-float', 'petal-drift']
        },
        motion: {
            easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            duration: 300,
            style: 'soft'
        }
    },
    femboy: {
        type: 'femboy',
        name: 'PERSONA ZONE',
        tagline: 'Take Your Heart',
        colors: {
            primary: '#E53935',
            secondary: '#1E88E5',
            accent: '#FFEB3B',
            background: '#1A1A2E',
            surface: '#252540',
            text: '#FFFFFF',
            gradient: 'linear-gradient(135deg, #E53935, #1E88E5)'
        },
        mascot: {
            emoji: '🎭',
            name: 'Wildcard',
            description: 'The phantom thief'
        },
        atmosphere: {
            particles: ['crimson-slash', 'mask-transform', 'persona-flame'],
            decorations: ['bold-card', 'dramatic-shadow', 'geometric-frame'],
            effects: ['mask-off', 'all-out-attack', 'slide-reveal']
        },
        motion: {
            easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            duration: 250,
            style: 'bold'
        }
    }
};

// ============================================
// WORLD CONTEXT
// ============================================

interface WorldContextValue {
    currentWorld: WorldType;
    worldState: WorldState;
    splashPhase: SplashPhase;
    setWorld: (world: WorldType) => void;
    transitionTo: (state: WorldState) => void;
    skipWorldSelect: () => void;
    resetToSplash: () => void;
    isFirstLaunch: boolean;
    worldConfig: WorldConfig;
}

const WorldContext = createContext<WorldContextValue>({
    currentWorld: 'classic', // الافتراضي الآن هو CLASSIC
    worldState: 'splash',
    splashPhase: 'logo',
    setWorld: () => {},
    transitionTo: () => {},
    skipWorldSelect: () => {},
    resetToSplash: () => {},
    isFirstLaunch: true,
    worldConfig: WORLDS['classic']
});

export const useWorld = () => useContext(WorldContext);

// ============================================
// WORLD PROVIDER
// ============================================

interface WorldProviderProps {
    children: React.ReactNode;
    onWorldSelect?: (world: WorldType) => void;
}

export const WorldProvider: React.FC<WorldProviderProps> = ({ 
    children, 
    onWorldSelect 
}) => {
    // الافتراضي هو CLASSIC للمشاهدة العادية
    const [currentWorld, setCurrentWorld] = useState<WorldType>('classic');
    const [worldState, setWorldState] = useState<WorldState>('splash');
    const [splashPhase, setSplashPhase] = useState<SplashPhase>('logo');
    const [isFirstLaunch, setIsFirstLaunch] = useState(true);
    const [animationComplete, setAnimationComplete] = useState(false);

    // Load saved world on mount
    useEffect(() => {
        const savedWorld = localStorage.getItem('hoxbox_world') as WorldType;
        if (savedWorld && WORLDS[savedWorld]) {
            setCurrentWorld(savedWorld);
            // If world is already selected, skip world select
            const hasSelected = localStorage.getItem('hoxbox_world_selected');
            if (hasSelected) {
                setWorldState('splash');
            } else {
                setWorldState('world-select');
            }
        } else {
            setWorldState('splash');
        }
        setIsFirstLaunch(!localStorage.getItem('hoxbox_world_selected'));
    }, []);

    // Handle splash animation completion
    const handleSplashComplete = useCallback(() => {
        setAnimationComplete(true);
        
        // If first time, show world select
        if (!localStorage.getItem('hoxbox_world_selected')) {
            setTimeout(() => {
                setWorldState('world-select');
            }, 500);
        } else {
            // Skip to app
            setTimeout(() => {
                setWorldState('app');
            }, 500);
        }
    }, []);

    // Set world and transition
    const setWorld = useCallback((world: WorldType) => {
        setCurrentWorld(world);
        localStorage.setItem('hoxbox_world', world);
        localStorage.setItem('hoxbox_world_selected', 'true');
        onWorldSelect?.(world);

        // Trigger world splash
        setWorldState('world-splash');
        setSplashPhase('logo');
        
        // After world splash, go to app
        setTimeout(() => {
            setWorldState('app');
        }, 2500);
    }, [onWorldSelect]);

    // Skip world select (for returning users)
    const skipWorldSelect = useCallback(() => {
        setWorldState('splash');
    }, []);

    // Reset to splash (for manual switching)
    const resetToSplash = useCallback(() => {
        setWorldState('splash');
        setSplashPhase('logo');
        setAnimationComplete(false);
    }, []);

    const transitionTo = useCallback((state: WorldState) => {
        setWorldState(state);
    }, []);

    const worldConfig = useMemo(() => WORLDS[currentWorld], [currentWorld]);

    return (
        <WorldContext.Provider
            value={{
                currentWorld,
                worldState,
                splashPhase,
                setWorld,
                transitionTo,
                skipWorldSelect,
                resetToSplash,
                isFirstLaunch,
                worldConfig
            }}
        >
            {children}
        </WorldContext.Provider>
    );
};

export default {
    WorldProvider,
    useWorld,
    WORLDS,
    WorldType,
    WorldState
};
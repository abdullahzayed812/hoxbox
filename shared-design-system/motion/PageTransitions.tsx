/**
 * HOXBOX Page Transitions System V2
 * Cinematic Page Transitions with Character Reactions
 * 
 * Features:
 * - World-specific transition animations
 * - Character-led transitions
 * - Smooth page changes
 * - Loading states with animations
 */

import React, { useState, useEffect, useCallback, ReactNode } from 'react';
import { WorldType } from './WorldAnimationEngine';

// ============================================
// TYPES
// ============================================

type TransitionType = 
    | 'slide-left' 
    | 'slide-right' 
    | 'slide-up' 
    | 'slide-down'
    | 'fade'
    | 'scale'
    | 'zoom'
    | 'slide-fade'
    | 'curtain'
    | 'character主导';

interface PageTransitionProps {
    children: ReactNode;
    world?: WorldType;
    type?: TransitionType;
    duration?: number;
    onTransitionStart?: () => void;
    onTransitionEnd?: () => void;
}

interface ScreenProps {
    children: ReactNode;
    visible: boolean;
    world?: WorldType;
    transitionType?: TransitionType;
}

// ============================================
// WORLD TRANSITION CONFIG
// ============================================

const WORLD_TRANSITION_CONFIG: Record<WorldType, {
    duration: number;
    easing: string;
    curtainColor: string;
    particleColor: string;
    characterEmoji: string;
}> = {
    boy: {
        duration: 500,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        curtainColor: '#0F172A',
        particleColor: '#2563EB',
        characterEmoji: '⚡'
    },
    girl: {
        duration: 600,
        easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        curtainColor: '#4A0519',
        particleColor: '#EC4899',
        characterEmoji: '💖'
    },
    femboy: {
        duration: 500,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        curtainColor: '#0F0A1F',
        particleColor: '#8B5CF6',
        characterEmoji: '💎'
    }
};

// ============================================
// TRANSITION CURTAIN COMPONENT
// ============================================

interface TransitionCurtainProps {
    show: boolean;
    world: WorldType;
    onComplete?: () => void;
}

const TransitionCurtain: React.FC<TransitionCurtainProps> = ({
    show,
    world,
    onComplete
}) => {
    const config = WORLD_TRANSITION_CONFIG[world];
    
    useEffect(() => {
        if (show) {
            const timer = setTimeout(() => {
                onComplete?.();
            }, config.duration / 2);
            return () => clearTimeout(timer);
        }
    }, [show, config.duration, onComplete]);

    return (
        <div
            className={`transition-curtain curtain-${world}`}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: config.curtainColor,
                zIndex: 9999,
                pointerEvents: show ? 'all' : 'none',
                transform: show ? 'scaleY(1)' : 'scaleY(0)',
                transformOrigin: 'bottom',
                transition: `transform ${config.duration}ms ${config.easing}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
            }}
        >
            {/* Animated Background Pattern */}
            <div
                className="curtain-pattern"
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
                        radial-gradient(circle at 50% 50%, ${config.particleColor}20 0%, transparent 50%)
                    `,
                    animation: 'curtain-pulse 1s ease-in-out infinite'
                }}
            />
            
            {/* Center Character */}
            <div
                className="curtain-character"
                style={{
                    fontSize: '80px',
                    animation: 'character-glow 1s ease-in-out infinite alternate',
                    filter: `drop-shadow(0 0 30px ${config.particleColor})`
                }}
            >
                {config.characterEmoji}
            </div>
            
            {/* Particles */}
            {[...Array(20)].map((_, i) => (
                <div
                    key={i}
                    className={`particle particle-${i}`}
                    style={{
                        position: 'absolute',
                        width: '8px',
                        height: '8px',
                        background: config.particleColor,
                        borderRadius: '50%',
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animation: `particle-drift ${2 + Math.random()}s ease-in-out infinite`,
                        animationDelay: `${Math.random() * 0.5}s`,
                        opacity: 0.6
                    }}
                />
            ))}
            
            <style>{`
                @keyframes curtain-pulse {
                    0%, 100% { transform: scale(1); opacity: 0.3; }
                    50% { transform: scale(1.1); opacity: 0.5; }
                }
                
                @keyframes character-glow {
                    0% { transform: scale(1); filter: drop-shadow(0 0 20px ${config.particleColor}); }
                    100% { transform: scale(1.1); filter: drop-shadow(0 0 40px ${config.particleColor}); }
                }
                
                @keyframes particle-drift {
                    0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.6; }
                    50% { transform: translate(${Math.random() * 50 - 25}px, ${Math.random() * -50}px) scale(0.5); opacity: 0.3; }
                }
            `}</style>
        </div>
    );
};

// ============================================
// ANIMATED SCREEN COMPONENT
// ============================================

export const AnimatedScreen: React.FC<ScreenProps> = ({
    children,
    visible,
    world = 'femboy',
    transitionType = 'slide-fade'
}) => {
    const config = WORLD_TRANSITION_CONFIG[world];
    const [state, setState] = useState<'entering' | 'entered' | 'exiting' | 'exited'>(
        visible ? 'entering' : 'exited'
    );

    useEffect(() => {
        if (visible) {
            setState('entering');
            const timer = setTimeout(() => setState('entered'), 50);
            return () => clearTimeout(timer);
        } else {
            setState('exiting');
            const timer = setTimeout(() => setState('exited'), config.duration);
            return () => clearTimeout(timer);
        }
    }, [visible, config.duration]);

    const getTransform = () => {
        switch (transitionType) {
            case 'slide-left':
                return state === 'entering' ? 'translateX(100%)' : state === 'exiting' ? 'translateX(-100%)' : 'translateX(0)';
            case 'slide-right':
                return state === 'entering' ? 'translateX(-100%)' : state === 'exiting' ? 'translateX(100%)' : 'translateX(0)';
            case 'slide-up':
                return state === 'entering' ? 'translateY(100%)' : state === 'exiting' ? 'translateY(-100%)' : 'translateY(0)';
            case 'slide-down':
                return state === 'entering' ? 'translateY(-100%)' : state === 'exiting' ? 'translateY(100%)' : 'translateY(0)';
            case 'scale':
                return state === 'entering' ? 'scale(0.9)' : state === 'exiting' ? 'scale(1.1)' : 'scale(1)';
            case 'zoom':
                return state === 'entering' ? 'scale(1.1)' : state === 'exiting' ? 'scale(0.9)' : 'scale(1)';
            default:
                return 'translateX(0)';
        }
    };

    const getOpacity = () => {
        if (transitionType === 'fade' || transitionType === 'slide-fade') {
            return state === 'entering' ? 0 : state === 'exiting' ? 0 : 1;
        }
        return state === 'exited' ? 0 : 1;
    };

    if (state === 'exited') return null;

    return (
        <div
            className={`animated-screen animated-screen-${world}`}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                transform: getTransform(),
                opacity: getOpacity(),
                transition: `transform ${config.duration}ms ${config.easing}, opacity ${config.duration}ms ${config.easing}`,
                pointerEvents: state === 'exiting' ? 'none' : 'auto',
                overflow: 'hidden',
                zIndex: state === 'entering' ? 10 : 1
            }}
        >
            {children}
        </div>
    );
};

// ============================================
// PAGE TRANSITION WRAPPER
// ============================================

interface PageTransitionWrapperProps {
    children: ReactNode;
    world: WorldType;
    showCurtain?: boolean;
}

export const PageTransitionWrapper: React.FC<PageTransitionWrapperProps> = ({
    children,
    world,
    showCurtain = false
}) => {
    const [showTransition, setShowTransition] = useState(false);
    const config = WORLD_TRANSITION_CONFIG[world];

    useEffect(() => {
        // Show curtain on mount
        setShowTransition(true);
        const timer = setTimeout(() => setShowTransition(false), config.duration);
        return () => clearTimeout(timer);
    }, [config.duration]);

    return (
        <div className={`page-transition-wrapper world-${world}`}>
            {children}
            
            {showCurtain && (
                <TransitionCurtain
                    show={showTransition}
                    world={world}
                    onComplete={() => setShowTransition(false)}
                />
            )}
        </div>
    );
};

// ============================================
// SCREEN ROUTER (for handling screen transitions)
// ============================================

type ScreenName = 'splash' | 'login' | 'register' | 'home' | 'player' | 'profile' | 'settings';

interface ScreenConfig {
    component: React.ComponentType<{ world: WorldType }>;
    transition: TransitionType;
}

interface ScreenRouterProps {
    currentScreen: ScreenName;
    screens: Record<ScreenName, ScreenConfig>;
    world: WorldType;
    onNavigate?: (screen: ScreenName) => void;
}

export const ScreenRouter: React.FC<ScreenRouterProps> = ({
    currentScreen,
    screens,
    world,
    onNavigate
}) => {
    const [visibleScreen, setVisibleScreen] = useState<ScreenName>(currentScreen);
    const [transitioning, setTransitioning] = useState(false);

    useEffect(() => {
        if (currentScreen !== visibleScreen) {
            setTransitioning(true);
            setTimeout(() => {
                setVisibleScreen(currentScreen);
                setTransitioning(false);
                onNavigate?.(currentScreen);
            }, 500);
        }
    }, [currentScreen, visibleScreen, onNavigate]);

    const currentConfig = screens[visibleScreen];
    const ScreenComponent = currentConfig.component;

    return (
        <div className="screen-router" style={{ position: 'relative', width: '100%', height: '100%' }}>
            {/* Current Screen */}
            <AnimatedScreen
                visible={!transitioning}
                world={world}
                transitionType={currentConfig.transition}
            >
                <ScreenComponent world={world} />
            </AnimatedScreen>
            
            {/* Transition Curtain */}
            {transitioning && (
                <TransitionCurtain
                    show={true}
                    world={world}
                    onComplete={() => {}}
                />
            )}
        </div>
    );
};

// ============================================
// LOADING SCREEN COMPONENT
// ============================================

interface LoadingScreenProps {
    world?: WorldType;
    message?: string;
    progress?: number;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
    world = 'femboy',
    message = 'جاري التحميل...',
    progress
}) => {
    const config = WORLD_TRANSITION_CONFIG[world];

    return (
        <div
            className={`loading-screen loading-screen-${world}`}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: config.curtainColor,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 9998
            }}
        >
            {/* Animated Logo */}
            <div
                className="loading-logo"
                style={{
                    fontSize: '48px',
                    fontWeight: 900,
                    color: config.particleColor,
                    animation: 'logo-pulse 1.5s ease-in-out infinite',
                    marginBottom: '24px'
                }}
            >
                HOXBOX
            </div>
            
            {/* Loading Indicator */}
            <div
                className="loading-indicator"
                style={{
                    width: '200px',
                    height: '4px',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '2px',
                    overflow: 'hidden'
                }}
            >
                <div
                    style={{
                        width: progress ? `${progress}%` : '100%',
                        height: '100%',
                        background: `linear-gradient(90deg, ${config.particleColor}, ${config.particleColor}80)`,
                        borderRadius: '2px',
                        animation: progress ? 'none' : 'loading-sweep 1.5s ease-in-out infinite',
                        transition: 'width 0.3s ease'
                    }}
                />
            </div>
            
            {/* Message */}
            <p
                style={{
                    color: 'rgba(255,255,255,0.7)',
                    marginTop: '16px',
                    fontSize: '14px'
                }}
            >
                {message}
            </p>
            
            {/* World Character */}
            <div
                style={{
                    fontSize: '32px',
                    marginTop: '32px',
                    animation: 'character-bounce 2s ease-in-out infinite'
                }}
            >
                {config.characterEmoji}
            </div>
            
            <style>{`
                @keyframes logo-pulse {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.05); opacity: 0.8; }
                }
                
                @keyframes loading-sweep {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(200%); }
                }
                
                @keyframes character-bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-15px); }
                }
            `}</style>
        </div>
    );
};

// ============================================
// EXPORTS
// ============================================

export default {
    AnimatedScreen,
    PageTransitionWrapper,
    ScreenRouter,
    LoadingScreen,
    TransitionCurtain
};
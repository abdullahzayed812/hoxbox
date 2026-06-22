/**
 * HOXBOX Video Experience - Immersive Fullscreen System
 * Hides all system UI during video playback
 */

import React, { useEffect, useCallback, useState } from 'react';

// ============================================
// PLATFORM DETECTION
// ============================================

const isAndroid = () => typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);
const isIOS = () => typeof navigator !== 'undefined' && /iPhone|iPad|iPod/i.test(navigator.userAgent);

// ============================================
// FULLSCREEN TYPES
// ============================================

interface ImmersiveConfig {
    hideStatusBar: boolean;
    hideNavigationBar: boolean;
    hideSystemUI: boolean;
    allowNotchContent: boolean;
}

// ============================================
// WEB IMMERSIVE CONTROLLER
// ============================================

export class WebImmersiveController {
    private isActive = false;

    async enterImmersive(): Promise<void> {
        if (typeof document === 'undefined') return;

        this.isActive = true;

        // Try standard fullscreen API
        if (document.documentElement.requestFullscreen) {
            try {
                await document.documentElement.requestFullscreen();
            } catch (e) {
                // Fallback
            }
        }

        // Apply CSS for immersive mode
        document.body.classList.add('hoxbox-immersion-active');
        document.body.style.setProperty('--immersive-bg', '#000');
        
        // Inject CSS if not exists
        this.injectImmersiveStyles();
    }

    async exitImmersive(): Promise<void> {
        if (typeof document === 'undefined') return;

        this.isActive = false;

        if (document.exitFullscreen) {
            try {
                await document.exitFullscreen();
            } catch (e) {
                // Fallback
            }
        }

        document.body.classList.remove('hoxbox-immersion-active');
    }

    private injectImmersiveStyles(): void {
        if (typeof document === 'undefined') return;
        
        if (document.getElementById('hoxbox-immersion-styles')) return;

        const style = document.createElement('style');
        style.id = 'hoxbox-immersion-styles';
        style.textContent = `
            .hoxbox-immersion-active {
                overflow: hidden !important;
                background: #000 !important;
            }
            .hoxbox-immersion-active * {
                visibility: hidden !important;
            }
            .hoxbox-immersion-active video,
            .hoxbox-immersion-active .hoxbox-player-container,
            .hoxbox-immersion-active .hoxbox-immersive-visible {
                visibility: visible !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================
// IMMERSIVE FULLSCREEN PROVIDER
// ============================================

interface ImmersiveProviderProps {
    children: React.ReactNode;
    active: boolean;
    onStateChange?: (state: 'immersive' | 'normal') => void;
}

export const ImmersiveProvider: React.FC<ImmersiveProviderProps> = ({
    children,
    active,
    onStateChange
}) => {
    const controller = React.useMemo(() => new WebImmersiveController(), []);
    const [immersiveState, setImmersiveState] = useState<'immersive' | 'normal'>('normal');

    useEffect(() => {
        if (active) {
            controller.enterImmersive();
            setImmersiveState('immersive');
            onStateChange?.('immersive');
        } else {
            controller.exitImmersive();
            setImmersiveState('normal');
            onStateChange?.('normal');
        }

        return () => {
            controller.exitImmersive();
        };
    }, [active, controller, onStateChange]);

    return (
        <div 
            className={`hoxbox-video-container w-full h-full ${immersiveState === 'immersive' ? 'immersive' : ''}`}
            style={{ 
                background: '#000',
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 9999
            }}
        >
            {children}
        </div>
    );
};

// ============================================
// ANDROID IMMERSIVE HELPER (for native bridge)
// ============================================

interface AndroidImmersiveConfig {
    immersiveMode: 'sticky' | 'leanback' | 'split';
    systemBars: 'visible' | 'hidden' | ' translucent';
    navigationColor: string;
}

// ============================================
// iOS SAFE AREA PROVIDER
// ============================================

interface SafeAreaProviderProps {
    children: React.ReactNode;
    includeSafeAreaTop?: boolean;
    includeSafeAreaBottom?: boolean;
}

export const SafeAreaProvider: React.FC<SafeAreaProviderProps> = ({
    children,
    includeSafeAreaTop = true,
    includeSafeAreaBottom = true
}) => {
    const [safeAreaInsets, setSafeAreaInsets] = useState({
        top: 0,
        bottom: 0,
        left: 0,
        right: 0
    });

    useEffect(() => {
        // CSS env() fallback for safe areas
        const computed = getComputedStyle(document.documentElement);
        
        setSafeAreaInsets({
            top: 44, // notch default
            bottom: 34, // home indicator default
            left: 0,
            right: 0
        });
    }, []);

    return (
        <div 
            className="safe-area-inset flex flex-col w-full h-full"
            style={{
                paddingTop: includeSafeAreaTop ? safeAreaInsets.top : 0,
                paddingBottom: includeSafeAreaBottom ? safeAreaInsets.bottom : 0
            }}
        >
            {children}
        </div>
    );
};

// ============================================
// FULLSCREEN VIDEO WRAPPER
// ============================================

interface FullscreenVideoProps {
    src: string;
    poster?: string;
    onClose?: () => void;
    autoPlay?: boolean;
}

export const FullscreenVideo: React.FC<FullscreenVideoProps> = ({
    src,
    poster,
    onClose,
    autoPlay = true
}) => {
    return (
        <ImmersiveProvider active={true}>
            <div 
                className="relative w-full h-full bg-black"
                onClick={onClose}
            >
                <video
                    src={src}
                    poster={poster}
                    autoPlay={autoPlay}
                    playsInline
                    loop
                    muted
                    className="w-full h-full object-cover"
                    style={{ objectFit: 'cover' }}
                />
            </div>
        </ImmersiveProvider>
    );
};

// ============================================
// CSS FOR NATIVE PLATFORMS
// ============================================

export const getNativeImmersiveStyles = (): string => `
/* Android Immersive Mode Styles */
<style>
.android-hide-system-ui {
    SYSTEM_UI_FLAG_FULLSCREEN |
    SYSTEM_UI_FLAG_HIDE_NAVIGATION |
    SYSTEM_UI_FLAG_IMMERSIVE_STICKY |
    SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN |
    SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION |
    SYSTEM_UI_FLAG_LAYOUT_STABLE
}

/* iOS Safe Area */
@supports (padding-top: env(safe-area-inset-top)) {
    .video-player {
        padding-top: env(safe-area-inset-top);
        padding-bottom: env(safe-area-inset-bottom);
    }
}

/* Notch/Dynamic Island handling */
.notch-container {
    padding-top: max(12px, env(safe-area-inset-top));
}

/* Prevent UI clipping */
.safe-bottom {
    padding-bottom: max(16px, env(safe-area-inset-bottom));
}
</style>
`;

// ============================================
// HOOKS
// ============================================

/**
 * Hook to manage immersive mode state
 */
export function useImmersiveMode() {
    const [isImmersive, setIsImmersive] = useState(false);
    const controller = React.useMemo(() => new WebImmersiveController(), []);

    const enter = useCallback(() => {
        controller.enterImmersive();
        setIsImmersive(true);
    }, [controller]);

    const exit = useCallback(() => {
        controller.exitImmersive();
        setIsImmersive(false);
    }, [controller]);

    const toggle = useCallback(() => {
        if (isImmersive) {
            exit();
        } else {
            enter();
        }
    }, [isImmersive, enter, exit]);

    return { isImmersive, enter, exit, toggle };
}

/**
 * Hook to get safe area insets
 */
export function useSafeAreaInsets() {
    const [insets, setInsets] = useState({
        top: 44,
        bottom: 34,
        left: 0,
        right: 0
    });

    useEffect(() => {
        // Update on resize/orientation change
        const updateInsets = () => {
            setInsets({
                top: 44,
                bottom: 34,
                left: 0,
                right: 0
            });
        };

        window.addEventListener('resize', updateInsets);
        return () => window.removeEventListener('resize', updateInsets);
    }, []);

    return insets;
}

export default {
    ImmersiveProvider,
    WebImmersiveController,
    SafeAreaProvider,
    FullscreenVideo,
    getNativeImmersiveStyles,
    useImmersiveMode,
    useSafeAreaInsets,
    isAndroid,
    isIOS
};
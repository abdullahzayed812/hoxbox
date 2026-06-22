/**
 * HOXBOX Video Experience - Main Export
 * Enterprise-grade video playback system
 */

// Aspect Ratio Engine
export { 
    SmartAspectRatioEngine, 
    VideoPlayerWrapper, 
    VerticalVideoContainer,
    ASPECT_RATIOS,
    VERTICAL_RESOLUTIONS 
} from './player/SmartAspectRatioEngine';

// Immersive Fullscreen
export { 
    ImmersiveProvider, 
    WebImmersiveController, 
    SafeAreaProvider, 
    FullscreenVideo,
    getNativeImmersiveStyles,
    useImmersiveMode,
    useSafeAreaInsets,
    isAndroid,
    isIOS
} from './player/ImmersiveFullscreen';

// Quality Engine
export { 
    SmartQualityEngine, 
    QualitySelector, 
    QualityIndicator,
    QualityProvider,
    QUALITY_LEVELS
} from './quality-engine/SmartQualityEngine';

// Frame Rate Monitor
export { 
    FrameRateMonitor, 
    PerformanceProvider, 
    PerformanceOverlay,
    EffectsController,
    PerformanceContext
} from './frame-protection/FrameRateMonitor';

// Session Protection
export { 
    VideoSessionManager, 
    SessionProvider, 
    SessionContext,
    ResumePrompt,
    ExitPrevention
} from './session/SessionProtection';

// Version info
export const VideoExperienceVersion = '1.0.0';

export default {
    version: VideoExperienceVersion,
    modules: [
        'aspect-ratio',
        'immersive-fullscreen',
        'quality-engine',
        'frame-rate-protection',
        'session-protection'
    ]
};
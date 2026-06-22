/**
 * HOXBOX World Motion System V2 - Main Export
 * 
 * هذا الملف يجمع كل نظام الأنيميشن للعوالم الثلاثة
 * يمكن استيراده من أي مكان في المشروع
 */

import React, { createContext, useContext, useState, ReactNode } from 'react';

// ============================================
// RE-EXPORT ALL COMPONENTS
// ============================================

// World Animation Engine
export { 
    WorldAnimationProvider, 
    useWorldAnimation, 
    WORLD_ANIMATION_TOKENS, 
    ANIMATION_PRESETS,
    useSpringAnimation 
} from './WorldAnimationEngine';

export type { WorldType, WorldAnimationTokens, AnimationConfig, CharacterReaction } from './WorldAnimationEngine';

// Living Buttons
export { 
    LivingButton, 
    IconButton, 
    CharacterReactionButton, 
    SocialButton 
} from './LivingButtons';

// 3D Anime Cards
export { 
    AnimeCard, 
    CardGrid, 
    FlipCard 
} from './3DAnimeCards';

// Page Transitions
export { 
    AnimatedScreen, 
    PageTransitionWrapper, 
    ScreenRouter, 
    LoadingScreen,
    TransitionCurtain 
} from './PageTransitions';

// World Splash Screens
export { 
    WorldSplashScreen, 
    BoySplashScreen, 
    GirlSplashScreen, 
    FemboySplashScreen,
    CharacterEmergence,
    LogoLetter,
    Particle 
} from './WorldSplashScreens';

// World Login Screens
export { 
    WorldLoginScreen, 
    BoyLoginScreen, 
    GirlLoginScreen, 
    FemboyLoginScreen,
    AnimatedInput,
    CharacterWelcome,
    DecorativeBackground 
} from './WorldLoginScreens';

// ============================================
// WORLD THEME PROVIDER (Advanced)
// ============================================

export interface WorldThemeConfig {
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        glow: string;
        background: string;
        surface: string;
        text: string;
        textSecondary: string;
    };
    fonts: {
        heading: string;
        body: string;
        mono: string;
    };
    spacing: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
    };
    borderRadius: {
        sm: string;
        md: string;
        lg: string;
        xl: string;
    };
}

export const WORLD_THEMES: Record<string, WorldThemeConfig> = {
    boy: {
        colors: {
            primary: '#2563EB',
            secondary: '#3B82F6',
            accent: '#00D4FF',
            glow: 'rgba(37, 99, 235, 0.6)',
            background: '#0A0F1A',
            surface: '#1E293B',
            text: '#FFFFFF',
            textSecondary: 'rgba(255,255,255,0.7)'
        },
        fonts: {
            heading: 'system-ui, -apple-system, sans-serif',
            body: 'system-ui, -apple-system, sans-serif',
            mono: 'Monaco, Consolas, monospace'
        },
        spacing: {
            xs: '4px',
            sm: '8px',
            md: '16px',
            lg: '24px',
            xl: '32px'
        },
        borderRadius: {
            sm: '4px',
            md: '8px',
            lg: '16px',
            xl: '24px'
        }
    },
    girl: {
        colors: {
            primary: '#EC4899',
            secondary: '#F472B6',
            accent: '#FF69B4',
            glow: 'rgba(236, 72, 153, 0.6)',
            background: '#1A0512',
            surface: '#831843',
            text: '#FFFFFF',
            textSecondary: 'rgba(255,255,255,0.7)'
        },
        fonts: {
            heading: 'system-ui, -apple-system, sans-serif',
            body: 'system-ui, -apple-system, sans-serif',
            mono: 'Monaco, Consolas, monospace'
        },
        spacing: {
            xs: '4px',
            sm: '8px',
            md: '16px',
            lg: '24px',
            xl: '32px'
        },
        borderRadius: {
            sm: '8px',
            md: '12px',
            lg: '20px',
            xl: '32px'
        }
    },
    femboy: {
        colors: {
            primary: '#8B5CF6',
            secondary: '#A78BFA',
            accent: '#C084FC',
            glow: 'rgba(139, 92, 246, 0.6)',
            background: '#0A014',
            surface: '#1E1B4B',
            text: '#FFFFFF',
            textSecondary: 'rgba(255,255,255,0.7)'
        },
        fonts: {
            heading: 'system-ui, -apple-system, sans-serif',
            body: 'system-ui, -apple-system, sans-serif',
            mono: 'Monaco, Consolas, monospace'
        },
        spacing: {
            xs: '4px',
            sm: '8px',
            md: '16px',
            lg: '24px',
            xl: '32px'
        },
        borderRadius: {
            sm: '6px',
            md: '10px',
            lg: '18px',
            xl: '28px'
        }
    }
};

// ============================================
// CONTEXT
// ============================================

interface WorldContextValue {
    world: string;
    theme: WorldThemeConfig;
    setWorld: (world: string) => void;
    isDark: boolean;
}

const WorldContext = createContext<WorldContextValue | null>(null);

// ============================================
// PROVIDER
// ============================================

interface WorldProviderProps {
    initialWorld?: string;
    children: ReactNode;
}

export const WorldProvider: React.FC<WorldProviderProps> = ({ 
    initialWorld = 'femboy', 
    children 
}) => {
    const [world, setWorld] = useState(initialWorld);
    
    const theme = WORLD_THEMES[world] || WORLD_THEMES.femboy;
    
    const value: WorldContextValue = {
        world,
        theme,
        setWorld,
        isDark: true // All worlds are dark mode
    };
    
    return (
        <WorldContext.Provider value={value}>
            <div 
                data-world={world}
                style={{
                    '--world-primary': theme.colors.primary,
                    '--world-secondary': theme.colors.secondary,
                    '--world-accent': theme.colors.accent,
                    '--world-glow': theme.colors.glow,
                    '--world-background': theme.colors.background,
                    '--world-surface': theme.colors.surface,
                    '--world-text': theme.colors.text,
                    '--world-text-secondary': theme.colors.textSecondary
                } as React.CSSProperties}
            >
                {children}
            </div>
        </WorldContext.Provider>
    );
};

// ============================================
// HOOK
// ============================================

export const useWorld = () => {
    const context = useContext(WorldContext);
    if (!context) {
        throw new Error('useWorld must be used within WorldProvider');
    }
    return context;
};

// ============================================
// QUICK ACCESS HOOKS
// ============================================

export const useThemeColors = () => {
    const { theme } = useWorld();
    return theme.colors;
};

export const useThemeSpacing = () => {
    const { theme } = useWorld();
    return theme.spacing;
};

export const useThemeRadius = () => {
    const { theme } = useWorld();
    return theme.borderRadius;
};

// ============================================
// USAGE EXAMPLE (Commented)
// ============================================

/**
 * // كيفية الاستخدام في المشروع:
 * 
 * // 1. استيراد مزود الثيم
 * import { WorldProvider, BoySplashScreen, WorldLoginScreen, AnimeCard, LivingButton } from './motion/WorldMotionSystem';
 * 
 * // 2. استخدام مزود الثيم في App
 * function App() {
 *   return (
 *     <WorldProvider initialWorld="femboy">
 *       <YourApp />
 *     </WorldProvider>
 *   );
 * }
 * 
 * // 3. استخدام شاشات Splash
 * function SplashPage() {
 *   return (
 *     <BoySplashScreen 
 *       onComplete={() => navigate('/login')}
 *       duration={4000}
 *     />
 *   );
 * }
 * 
 * // 4. استخدام شاشة تسجيل الدخول
 * function LoginPage() {
 *   return (
 *     <WorldLoginScreen
 *       world="girl"
 *       onLogin={(creds) => console.log(creds)}
 *       onRegister={() => {}}
 *     />
 *   );
 * }
 * 
 * // 5. استخدام البطاقات المتحركة
 * function HomePage() {
 *   return (
 *     <div>
 *       <AnimeCard
 *         title="مسلسل جديد"
 *         subtitle="دراما رومانسية"
 *         image="/cover.jpg"
 *         world="femboy"
 *         onClick={() => {}}
 *       />
 *     </div>
 *   );
 * }
 * 
 * // 6. استخدام الأزرار المتحركة
 * function ActionButtons() {
 *   return (
 *     <LivingButton
 *       onClick={() => {}}
 *       world="boy"
 *       variant="primary"
 *       size="large"
 *     >
 *       تسجيل الدخول
 *     </LivingButton>
 *   );
 * }
 */

// ============================================
// DEFAULT EXPORT
// ============================================

export default {
    // Provider & Hooks
    WorldProvider,
    useWorld,
    useThemeColors,
    useThemeSpacing,
    useThemeRadius,
    
    // Theme Configs
    WORLD_THEMES,
    
    // Animation Engine
    WorldAnimationProvider,
    useWorldAnimation,
    WORLD_ANIMATION_TOKENS,
    ANIMATION_PRESETS,
    
    // Components
    LivingButton,
    IconButton,
    CharacterReactionButton,
    SocialButton,
    
    AnimeCard,
    CardGrid,
    FlipCard,
    
    AnimatedScreen,
    PageTransitionWrapper,
    ScreenRouter,
    LoadingScreen,
    
    WorldSplashScreen,
    BoySplashScreen,
    GirlSplashScreen,
    FemboySplashScreen,
    
    WorldLoginScreen,
    BoyLoginScreen,
    GirlLoginScreen,
    FemboyLoginScreen,
    AnimatedInput
};
/**
 * HOXBOX Motion Design System - Main Export
 * 
 * Enterprise-grade motion design system for:
 * - Boy Mode (Strong, Fast, Sharp, Cyber/Gaming)
 * - Girl Mode (Soft, Playful, Cute, Elastic)
 * - Femboy Mode (Premium, Elegant, Soft Dark, Luxury)
 */

// ============================================
// TOKENS & THEME
// ============================================

export {
  motionTokens,
  BOY_MOTION_TOKENS,
  GIRL_MOTION_TOKENS,
  FEMBOY_MOTION_TOKENS,
  generateCSSVariables,
  motionClasses
} from './tokens';

export type { MotionTokens, MotionDuration, MotionEasing } from './tokens';

// ============================================
// THEME MOTION PROVIDER
// ============================================

export {
  ThemeMotionProvider,
  useThemeMotion,
  useMotionDuration,
  useMotionScale,
  useMotionCSS,
  animationPresets
} from './theme-motion';

export type { ThemeMode } from './theme-motion';

// ============================================
// WORLD ANIMATION SYSTEM V2 (NEW)
// ============================================

export {
  // Main Provider & Hooks
  WorldAnimationProvider,
  useWorldAnimation,
  WORLD_ANIMATION_TOKENS,
  ANIMATION_PRESETS,
  useSpringAnimation,
  
  // Living Buttons
  LivingButton,
  IconButton,
  CharacterReactionButton,
  SocialButton,
  
  // 3D Anime Cards
  AnimeCard,
  CardGrid,
  FlipCard,
  
  // Page Transitions
  AnimatedScreen,
  PageTransitionWrapper,
  ScreenRouter,
  LoadingScreen,
  
  // World Splash Screens
  WorldSplashScreen,
  BoySplashScreen,
  GirlSplashScreen,
  FemboySplashScreen,
  
  // World Login Screens
  WorldLoginScreen,
  BoyLoginScreen,
  GirlLoginScreen,
  FemboyLoginScreen,
  AnimatedInput
} from './WorldMotionSystem';

export type { WorldType, WorldAnimationTokens, AnimationConfig, CharacterReaction } from './WorldMotionSystem';

// ============================================
// BUTTON COMPONENTS
// ============================================

export {
  MotionButton,
  MotionLikeButton,
  MotionShareButton,
  MotionMenuButton,
  MotionOrderButton
} from './button-motion';

export type {
  MotionButtonProps,
  MotionLikeButtonProps,
  MotionShareButtonProps,
  MotionOrderButtonProps,
  MotionButtonVariant,
  MotionButtonSize,
  OrderButtonState
} from './button-motion';

// ============================================
// NEW ENHANCED COMPONENTS (V3)
// ============================================

export {
  EnhancedLivingButton,
  EnhancedIconButton,
  SocialLoginButton,
  WORLD_BUTTON_COLORS
} from './WorldButtonEnhancements';

export {
  EnhancedAnimeCard,
  CardGrid,
  FlipCard,
  WORLD_CARD_COLORS
} from './WorldCardEnhancements';

export {
  HomeScreen,
  HeroBanner,
  SectionHeader,
  HorizontalScroll,
  FloatingActionButton,
  BottomNav,
  BoyHomeScreen,
  GirlHomeScreen,
  FemboyHomeScreen,
  ClassicHomeScreen
} from './WorldHomeScreens';

export {
  VideoPlayer,
  GlowProgressBar,
  PlayerControls,
  CharacterOverlay,
  AutoNextOverlay
} from './WorldVideoPlayer';

// ============================================
// CARD COMPONENTS
// ============================================

export {
  MotionCard,
  MotionDramaCard,
  MotionEpisodeCard,
  MotionStatCard
} from './card-motion';

export type {
  MotionCardProps,
  MotionDramaCardProps,
  MotionEpisodeCardProps,
  MotionStatCardProps
} from './card-motion';

// ============================================
// PROGRESS COMPONENTS
// ============================================

export {
  MotionProgressBar,
  MotionCircularProgress,
  MotionMaskFill,
  MotionEnergyFlow,
  MotionLoadingSpinner,
  MotionSkeleton,
  MotionDots
} from './progress-motion';

export type {
  MotionProgressBarProps,
  MotionCircularProgressProps,
  MotionMaskFillProps,
  MotionEnergyFlowProps,
  MotionLoadingSpinnerProps,
  MotionSkeletonProps,
  MotionDotsProps
} from './progress-motion';

// ============================================
// MODAL COMPONENTS
// ============================================

export {
  MotionModal,
  MotionToast,
  MotionToastContainer,
  MotionConfirmDialog,
  MotionTabGroup
} from './modal-motion';

export type {
  MotionModalProps,
  MotionToastProps,
  MotionConfirmDialogProps,
  MotionTabGroupProps,
  ToastType
} from './modal-motion';

// ============================================
// CSS ANIMATIONS
// ============================================

// Import animations.css in your app for CSS-based animations
// import './animations.css';

// ============================================
// DEFAULT EXPORT
// ============================================

export const MotionDesignSystem = {
  Provider: ThemeMotionProvider,
  version: '1.0.0',
  modes: ['boy', 'girl', 'femboy'] as const
};

export default MotionDesignSystem;
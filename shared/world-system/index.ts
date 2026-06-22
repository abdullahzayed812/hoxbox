/**
 * HOXBOX World System - Main Export
 * Complete World Registry with all 4 worlds
 */

// Engine
export { WorldEngineProvider, useWorldEngine } from './engine/WorldEngineProvider';

// Types
export type {
  World,
  WorldType,
  WorldVisual,
  WorldAssets,
  WorldComponents,
  WorldMotion,
  WorldInteractions,
  AvatarAsset,
  BadgeAsset,
  FrameAsset,
  StickerAsset,
  EffectAsset,
  ReactionAsset,
  UserWorldState,
  UnlockRequirement
} from './types/world.types';

// Worlds - All 4 Worlds
export { CLASSIC_WORLD } from './worlds/classic/ClassicWorld';
export { BOY_WORLD } from './worlds/boy/boy.world';
export { GIRL_WORLD } from './worlds/girl/girl.world';
export { FEMBOY_WORLD } from './worlds/femboy/femboy.world';

// World Registry
import { CLASSIC_WORLD, ClassicWorldType } from './worlds/classic/ClassicWorld';
import { BOY_WORLD, BoyWorldType } from './worlds/boy/boy.world';
import { GIRL_WORLD, GirlWorldType } from './worlds/girl/girl.world';
import { FEMBOY_WORLD, FemboyWorldType } from './worlds/femboy/femboy.world';

export const WORLDS = {
  classic: CLASSIC_WORLD,
  boy: BOY_WORLD,
  girl: GIRL_WORLD,
  femboy: FEMBOY_WORLD,
} as const;

export type WorldName = keyof typeof WORLDS;

export const WorldSystem = {
  version: '1.0.0',
  worlds: ['classic', 'boy', 'girl', 'femboy'] as const,
  totalWorlds: 4,
};

// Cinematic Experience (New)
export {
  WorldEffect,
  Vignette,
  GlowEffect,
  Scanlines,
  ChromaticAberration,
  AnimeTransition,
  EpicEnter,
  injectWorldStyles,
} from './WorldEffect';

export {
  WeatherSystem,
  ParticleSystem,
  RainEffect,
  SnowEffect,
  CherryBlossomsEffect,
  NeonRainEffect,
  StormEffect,
  FogEffect,
  StarsEffect,
  AmbientGlow,
} from './WeatherSystem';

export {
  NavigationProvider,
  useNavigation,
  useNavigateTo,
  useGoBack,
  useCurrentScreen,
  ScreenWrapper,
  TabBar,
  DefaultTabBar,
} from './NavigationManager';

export type { Screen } from './NavigationManager';

export {
  WorldWrapper,
  WorldSelector,
  WorldCard,
  WorldButton,
  WorldHeader,
  CoinDisplay,
  SeriesCard,
  EpisodeRow,
} from './WorldScreen';

export default WorldSystem;

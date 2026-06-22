/**
 * HOXBOX - Anime Universe System
 * 
 * Character-driven anime experience for all platforms
 * 
 * Exports:
 * - UniverseEngine (Central orchestrator)
 * - Boy Universe (Cyber Hero)
 * - Girl Universe (Kawaii Fantasy)
 * - Femboy Universe (Neko Cyber)
 */

// Main Engine
export {
  UniverseProvider,
  useUniverse,
  UniverseCharacter,
  UniverseButton,
  UniverseStore,
  UniverseProfile,
  UniverseEmptyState,
  UniverseParticles,
  LivingWorldBackground,
  useRewardTrigger,
  useTransitionTrigger,
  UNIVERSE_ENGINE_VERSION
} from './UniverseEngine';

// Boy Universe (MODULAR)
export {
  BoyCharacter,
  BoyParticles,
  BoyEnergySweep,
  BoyRewardCelebration,
  BoyButton,
  BoyStoreExperience,
  BoyProfileSpace,
  BoyEmptyState,
  BOY_UNIVERSE_CONFIG
} from './boy';

// Girl Universe (MODULAR)
export {
  GirlCharacter,
  SakuraPetals,
  FloatingHearts,
  GirlSakuraTransition,
  GirlRewardCelebration,
  GirlButton,
  GirlStoreExperience,
  GirlProfileSpace,
  GirlEmptyState,
  GIRL_UNIVERSE_CONFIG
} from './girl';

// Femboy Universe (MODULAR)
export {
  FemboyCharacter,
  NeonParticles,
  CatEmojiRain,
  FemboyNeonTransition,
  FemboyRewardCelebration,
  FemboyButton,
  FemboyStoreExperience,
  FemboyProfileSpace,
  FemboyEmptyState,
  FEMBOY_UNIVERSE_CONFIG
} from './femboy';

// Types
export type {
  WorldType,
  RewardType,
  EmptyStateType,
  ButtonVariant,
  UniverseConfig,
  CharacterPresenceProps,
  ButtonProps,
  RewardCelebrationProps,
  StoreExperienceProps,
  ProfileSpaceProps,
  EmptyStateProps
} from './UniverseEngine';

// Version
export const ANIME_UNIVERSE_VERSION = '3.0.0';

export default {
  version: ANIME_UNIVERSE_VERSION,
  universes: ['boy', 'girl', 'femboy']
};
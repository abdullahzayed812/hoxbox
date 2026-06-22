/**
 * HOXBOX CHARACTER SYSTEM
 * Public API Export
 */

// Types
export * from './types/character.types';

// Database
export { CHARACTER_DATABASE, getCharacterConfig, UNIVERSE_LORE } from './character.database';

// Components
export { 
  CharacterPresence, 
  FloatingCharacter, 
  CharacterReaction 
} from './components/CharacterPresence';

// World Integration Components
export { 
  CharacterProvider,
  useCharacterContext,
  WorldFloatingCharacter,
  CharacterButton,
  CharacterCard,
  CharacterEmptyState,
  CharacterSuccessState,
  CharacterErrorState,
  UniverseSelector
} from './components/WorldCharacterIntegration';

// Effects
export { CharacterParticles, SakuraStorm, ElectricArcs } from './effects/particle-effects';
export { CharacterAura, CharacterGlow } from './effects/aura-effects';

// Hooks
export { useCharacterPresence } from './hooks/useCharacterPresence';
export { useCharacterEmotion } from './hooks/useCharacterEmotion';
export { useUniverseTheme } from './hooks/useUniverseTheme';

// Animation System
export { CharacterAnimations } from './animations/character-animations';
export { CinematicCharacter } from './components/CinematicCharacter';
export {
  StreamingCompanion,
  useStreamingCompanion,
  useStreamingCompanionAPI,
  StreamingEventExamples,
  type StreamingCompanionAPI,
} from './components/StreamingCompanion';
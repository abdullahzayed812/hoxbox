/**
 * HOXBOX - Affinity System
 * Character Relationship & Progress Memory
 * 
 * Export all modules
 */

// Core Systems
export { AffinitySystem } from './AffinitySystem';
export * from './AffinitySystem';

export { ProgressTracker } from './ProgressMemory';
export * from './ProgressMemory';

export { useCharacterReactions } from './useCharacterReactions';
export * from './useCharacterReactions';

// Version
export const AFFINITY_SYSTEM_VERSION = '1.0.0';

export default {
  AffinitySystem,
  ProgressTracker,
  useCharacterReactions,
  version: AFFINITY_SYSTEM_VERSION,
};
/**
 * HOXBOX - Premium Character System Index
 * 
 * This is the main export file for all character systems.
 * Replaces ALL emoji-based assets with premium anime character systems.
 */

// Boy World Characters
export {
  BOY_CHARACTERS,
  BOY_REACTION_STICKERS,
  BoyCharacterAvatar,
  BoyCharacterCard
} from './BoyCharacters';
export type { BoyCharacter, BoyOutfit, BoyExpression, BoyReactionSticker } from './BoyCharacters';

// Girl World Characters
export {
  GIRL_CHARACTERS,
  GIRL_REACTION_STICKERS,
  GirlCharacterAvatar,
  GirlCharacterCard
} from './GirlCharacters';
export type { GirlCharacter, GirlOutfit, GirlExpression, GirlReactionSticker } from './GirlCharacters';

// Femboy World Characters
export {
  FEMBOY_CHARACTERS,
  FEMBOY_REACTION_STICKERS,
  FemboyCharacterAvatar,
  FemboyCharacterCard
} from './FemboyCharacters';
export type { FemboyCharacter, FemboyOutfit, FemboyExpression, FemboyReactionSticker } from './FemboyCharacters';

// ============================================
// UNIFIED CHARACTER SYSTEM
// ============================================

import { BOY_CHARACTERS, BoyCharacter } from './BoyCharacters';
import { GIRL_CHARACTERS, GirlCharacter } from './GirlCharacters';
import { FEMBOY_CHARACTERS, FemboyCharacter } from './FemboyCharacters';

export type WorldType = 'boy' | 'girl' | 'femboy';

export interface UnifiedCharacter {
  id: string;
  worldId: WorldType;
  name: string;
  nameAr: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  price?: number;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
  };
}

// Convert all characters to unified format
export function getAllCharacters(): UnifiedCharacter[] {
  return [
    ...BOY_CHARACTERS.map(c => ({ ...c, worldId: 'boy' as WorldType })),
    ...GIRL_CHARACTERS.map(c => ({ ...c, worldId: 'girl' as WorldType })),
    ...FEMBOY_CHARACTERS.map(c => ({ ...c, worldId: 'femboy' as WorldType }))
  ];
}

// Get characters by world
export function getCharactersByWorld(world: WorldType): UnifiedCharacter[] {
  return getAllCharacters().filter(c => c.worldId === world);
}

// Get character by ID
export function getCharacterById(id: string): UnifiedCharacter | undefined {
  return getAllCharacters().find(c => c.id === id);
}

// ============================================
// REACTION STICKER SYSTEM (Unified)
// ============================================

export interface UnifiedSticker {
  id: string;
  worldId: WorldType;
  name: string;
  nameAr: string;
  iconSvg: string;
  animation: string;
  characterId: string;
  color: string;
}

export function getAllStickers(): UnifiedSticker[] {
  return [
    ...BOY_REACTION_STICKERS.map(s => ({ ...s, worldId: 'boy' as WorldType })),
    ...GIRL_REACTION_STICKERS.map(s => ({ ...s, worldId: 'girl' as WorldType })),
    ...FEMBOY_REACTION_STICKERS.map(s => ({ ...s, worldId: 'femboy' as WorldType }))
  ];
}

export function getStickersByWorld(world: WorldType): UnifiedSticker[] {
  return getAllStickers().filter(s => s.worldId === world);
}

// ============================================
// VISUAL ASSET INVENTORY
// ============================================

export const VISUAL_ASSET_INVENTORY = {
  boyWorld: {
    characters: BOY_CHARACTERS.length,
    outfits: BOY_CHARACTERS.reduce((sum, c) => sum + c.outfits.length, 0),
    expressions: BOY_CHARACTERS.reduce((sum, c) => sum + c.expressions.length, 0),
    stickers: BOY_REACTION_STICKERS.length,
    colorPalette: ['#FF4500', '#FFD700', '#00D4FF', '#3B82F6', '#E0F2FE'],
    aesthetic: 'Premium Anime Boy - Blue Electric Neon - Modern Professional'
  },
  girlWorld: {
    characters: GIRL_CHARACTERS.length,
    outfits: GIRL_CHARACTERS.reduce((sum, c) => sum + c.outfits.length, 0),
    expressions: GIRL_CHARACTERS.reduce((sum, c) => sum + c.expressions.length, 0),
    stickers: GIRL_REACTION_STICKERS.length,
    colorPalette: ['#FFB7C5', '#FF69B4', '#FF1493', '#FFD700', '#4CAF50'],
    aesthetic: 'Kawaii Anime Girl - Pink Hello Kitty Inspired - Cute Accessories'
  },
  femboyWorld: {
    characters: FEMBOY_CHARACTERS.length,
    outfits: FEMBOY_CHARACTERS.reduce((sum, c) => sum + c.outfits.length, 0),
    expressions: FEMBOY_CHARACTERS.reduce((sum, c) => sum + c.expressions.length, 0),
    stickers: FEMBOY_REACTION_STICKERS.length,
    colorPalette: ['#8B5CF6', '#A855F7', '#EC4899', '#00D4FF', '#1a1a2e'],
    aesthetic: 'Anime Catboy - Purple Neon - Soft Goth Neko Style'
  },
  totals: {
    totalCharacters: BOY_CHARACTERS.length + GIRL_CHARACTERS.length + FEMBOY_CHARACTERS.length,
    totalOutfits: BOY_CHARACTERS.reduce((sum, c) => sum + c.outfits.length, 0) +
                   GIRL_CHARACTERS.reduce((sum, c) => sum + c.outfits.length, 0) +
                   FEMBOY_CHARACTERS.reduce((sum, c) => sum + c.outfits.length, 0),
    totalStickers: BOY_REACTION_STICKERS.length + GIRL_REACTION_STICKERS.length + FEMBOY_REACTION_STICKERS.length,
    totalRarities: {
      legendary: 3,
      epic: 6,
      rare: 3,
      common: 3
    }
  }
};

export default {
  getAllCharacters,
  getCharactersByWorld,
  getCharacterById,
  getAllStickers,
  getStickersByWorld,
  VISUAL_ASSET_INVENTORY
};
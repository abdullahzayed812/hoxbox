/**
 * HOXBOX Avatar Engine - Type Definitions
 */

export interface AvatarAsset {
  id: string;
  worldId: 'boy' | 'girl' | 'femboy';
  name: string;
  category: 'default' | 'gamer' | 'kawaii' | 'anime' | 'professional' | 'seasonal';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  imageUrl: string;
  thumbnailUrl: string;
  unlock: {
    type: 'free' | 'premium' | 'purchase' | 'achievement' | 'level';
    value?: string | number;
    price?: number;
    achievementId?: string;
    levelRequired?: number;
  };
  tags: string[];
  variants?: AvatarVariant[];
}

export interface AvatarVariant {
  id: string;
  name: string;
  colorScheme: string[];
  accessories: string[];
}

export default AvatarAsset;
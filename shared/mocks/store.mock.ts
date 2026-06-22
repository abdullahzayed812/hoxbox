/**
 * Store Mock Data
 * Sample store items for development
 */

export const mockStoreItems = [
  // Effects
  { id: 'sparkle', name: 'Sparkle', emoji: '✨', price: 100, category: 'effect', rarity: 'common' },
  { id: 'rainbow', name: 'Rainbow Trail', emoji: '🌈', price: 250, category: 'effect', rarity: 'rare' },
  { id: 'fire', name: 'Fire Aura', emoji: '🔥', price: 500, category: 'effect', rarity: 'epic' },
  { id: 'galaxy', name: 'Galaxy Trail', emoji: '🌌', price: 1000, category: 'effect', rarity: 'legendary' },
  
  // Frames
  { id: 'gold-frame', name: 'Gold Frame', emoji: '🖼️', price: 200, category: 'frame', rarity: 'common' },
  { id: 'neon-frame', name: 'Neon Frame', emoji: '💡', price: 400, category: 'frame', rarity: 'rare' },
  { id: 'crystal-frame', name: 'Crystal Frame', emoji: '💎', price: 800, category: 'frame', rarity: 'epic' },
  
  // Badges
  { id: 'bronze-badge', name: 'Bronze Badge', emoji: '🥉', price: 150, category: 'badge', rarity: 'common' },
  { id: 'silver-badge', name: 'Silver Badge', emoji: '🥈', price: 300, category: 'badge', rarity: 'rare' },
  { id: 'gold-badge', name: 'Gold Badge', emoji: '🥇', price: 600, category: 'badge', rarity: 'epic' },
  { id: 'crown', name: 'Legend Crown', emoji: '👑', price: 2000, category: 'badge', rarity: 'legendary' },
  
  // Stickers
  { id: 'heart-sticker', name: 'Heart', emoji: '❤️', price: 50, category: 'sticker', rarity: 'common' },
  { id: 'star-sticker', name: 'Star', emoji: '⭐', price: 50, category: 'sticker', rarity: 'common' },
  { id: 'fire-sticker', name: 'Fire', emoji: '💖', price: 75, category: 'sticker', rarity: 'common' },
];

export const mockRarityColors = {
  common: '#9E9E9E',
  rare: '#2196F3',
  epic: '#9C27B0',
  legendary: '#FF9800',
};

export const mockRarityDropRates = {
  common: 0.60,
  rare: 0.25,
  epic: 0.12,
  legendary: 0.03,
};

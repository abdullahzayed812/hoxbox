/**
 * HOXBOX Shop System - Core Types
 * 
 * Complete ownership tracking and shop types
 */

import { WorldType } from '../../world-system/types/world.types';

// ============================================
// ASSET TYPES
// ============================================

export type AssetType = 'avatar' | 'sticker' | 'frame' | 'badge' | 'effect' | 'pack';
export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';
export type PurchaseSource = 'purchase' | 'achievement' | 'seasonal' | 'default' | 'gift';
export type PurchaseMethod = 'coins' | 'premium' | 'achievement' | 'seasonal';

// ============================================
// OWNERSHIP
// ============================================

export interface OwnedAsset {
  id: string;
  assetId: string;
  assetType: AssetType;
  userId: string;
  purchasedAt: Date;
  source: PurchaseSource;
  purchaseMethod?: PurchaseMethod;
  price?: number;
  expiresAt?: Date | null;
  equipped: boolean;
  metadata?: Record<string, any>;
}

export interface OwnershipRecord {
  userId: string;
  assets: OwnedAsset[];
  totalValue: number;
  totalItems: number;
  lastUpdated: Date;
}

// ============================================
// INVENTORY
// ============================================

export interface InventoryItem {
  ownedAsset: OwnedAsset;
  asset: ShopAsset;
  isEquipped: boolean;
  isNew: boolean;
  isExpired: boolean;
}

export interface InventoryCategory {
  type: AssetType;
  name: string;
  items: InventoryItem[];
  totalOwned: number;
  totalAvailable: number;
}

// ============================================
// SHOP ASSETS
// ============================================

export interface ShopAsset {
  id: string;
  type: AssetType;
  worldId: WorldType;
  name: string;
  description: string;
  category: string;
  rarity: Rarity;
  
  // Media
  imageUrl: string;
  thumbnailUrl: string;
  
  // Pricing
  price: number;
  priceType: 'coins' | 'premium' | 'achievement';
  discount?: number;
  
  // Availability
  available: boolean;
  stock?: number;
  unlimited: boolean;
  
  // Unlock requirements
  unlockRequirements?: UnlockRequirement[];
  
  // Metadata
  tags: string[];
  collection?: string;
  season?: string;
  event?: string;
  
  // Timing
  availableFrom?: Date;
  availableUntil?: Date;
}

export interface UnlockRequirement {
  type: 'level' | 'achievement' | 'purchase_count' | 'watch_time';
  value: string | number;
  progress?: number;
  target?: number;
  completed?: boolean;
}

// ============================================
// ITEM PACKS
// ============================================

export interface ItemPack {
  id: string;
  type: 'avatar_pack' | 'sticker_pack' | 'mixed_pack';
  worldId: WorldType;
  name: string;
  description: string;
  
  // Contents
  guaranteedRarity?: Rarity;
  minItems: number;
  maxItems: number;
  possibleAssets: PackAsset[];
  
  // Pricing
  price: number;
  priceType: 'coins' | 'premium';
  discount?: number;
  
  // Availability
  available: boolean;
  availableUntil?: Date;
  limited?: boolean;
  stock?: number;
  
  // Preview
  previewImageUrl?: string;
}

// ============================================
// PURCHASE
// ============================================

export interface PurchaseRequest {
  assetId: string;
  assetType: AssetType;
  userId: string;
  paymentMethod: PurchaseMethod;
}

export interface PurchaseResult {
  success: boolean;
  transactionId?: string;
  ownedAsset?: OwnedAsset;
  newBalance?: number;
  error?: {
    code: string;
    message: string;
  };
}

export interface PurchaseHistory {
  id: string;
  userId: string;
  assetId: string;
  assetType: AssetType;
  price: number;
  method: PurchaseMethod;
  purchasedAt: Date;
}

// ============================================
// COLLECTIONS
// ============================================

export interface Collection {
  id: string;
  worldId: WorldType;
  name: string;
  description: string;
  
  // Contents
  assetIds: string[];
  requiredRarity?: Rarity;
  
  // Progress
  userProgress?: CollectionProgress;
  
  // Rewards
  completionReward?: CollectionReward;
}

export interface CollectionProgress {
  collected: number;
  total: number;
  percentage: number;
  isComplete: boolean;
}

export interface CollectionReward {
  type: 'avatar' | 'sticker' | 'frame' | 'coins' | 'badge';
  assetId?: string;
  amount?: number;
  granted: boolean;
}

// ============================================
// SEASONAL EVENTS
// ============================================

export interface SeasonalEvent {
  id: string;
  name: string;
  description: string;
  worldId: WorldType;
  
  // Timing
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  
  // Exclusive content
  exclusiveAssets: ShopAsset[];
  exclusivePacks: ItemPack[];
  
  // Progress
  userProgress?: EventProgress;
  
  // Rewards
  tierRewards: EventTierReward[];
}

export interface EventProgress {
  points: number;
  tier: number;
  claimedRewards: string[];
}

export interface EventTierReward {
  tier: number;
  pointsRequired: number;
  reward: CollectionReward;
  claimed: boolean;
}

// ============================================
// ACHIEVEMENT REWARDS
// ============================================

export interface AchievementReward {
  id: string;
  achievementId: string;
  assetId: string;
  assetType: AssetType;
  grantedAt?: Date;
}

// ============================================
// SHOP STATE
// ============================================

export interface ShopState {
  isLoading: boolean;
  error: string | null;
  
  // Assets
  assets: ShopAsset[];
  packs: ItemPack[];
  
  // User
  ownedAssets: OwnedAsset[];
  inventory: InventoryItem[];
  purchaseHistory: PurchaseHistory[];
  collections: Collection[];
  events: SeasonalEvent[];
  
  // Cart
  cart: CartItem[];
  
  // Balance
  coinBalance: number;
  premiumBalance: number;
}

export interface CartItem {
  assetId: string;
  assetType: AssetType;
  price: number;
  priceType: 'coins' | 'premium';
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ShopAPIResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

export default ShopState;
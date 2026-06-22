/**
 * HOXBOX Shop API Service
 * 
 * Production-ready shop API with:
 * - Purchase flow
 * - Inventory management
 * - Balance validation
 * - Coin economy integration
 */

import { 
  ShopAsset, 
  OwnedAsset, 
  PurchaseRequest, 
  PurchaseResult,
  ItemPack,
  Collection,
  ShopState,
  AssetType,
  Rarity
} from '../types/shop.types';
import { logger } from '../../utils/logger';

// ============================================
// SUPABASE CLIENT
// ============================================

// In production, this would be the actual Supabase client
// import { supabase } from '../../../backend/lib/supabase';

interface MockQueryResult<T> {
  data: T[] | null;
  error: { message: string } | null;
}

interface MockQueryBuilder<T> {
  select: (cols?: string) => MockQueryBuilder<T>;
  insert: (data: Partial<OwnedAsset>) => { data: null, error: null };
  update: (data: Partial<OwnedAsset>) => { data: null, error: null };
  delete: () => { data: null, error: null };
  eq: (col: string, val: string) => MockQueryBuilder<T>;
  single: () => { data: T | null; error: { message: string } | null };
}

const supabase = {
  from: <T>(table: string): MockQueryBuilder<T> => ({
    select: () => supabase.from<T>(table),
    insert: () => ({ data: null, error: null }),
    update: () => supabase.from<T>(table),
    delete: () => supabase.from<T>(table),
    eq: () => supabase.from<T>(table),
    single: () => ({ data: null, error: null })
  })
};

// ============================================
// SHOP API
// ============================================

export class ShopAPI {
  // ============================================
  // ASSET MANAGEMENT
  // ============================================

  /**
   * Get all shop assets
   */
  static async getAssets(worldId?: string): Promise<ShopAsset[]> {
    try {
      const { data, error } = await supabase
        .from('shop_assets')
        .select('*')
        .eq('available', true);

      if (error) throw error;

      let assets = data || [];
      
      // Filter by world if specified
      if (worldId) {
        assets = assets.filter(a => a.worldId === worldId);
      }

      return assets;
    } catch (error) {
      logger.error('ShopAPI', 'getAssets error:', error);
      return [];
    }
  }

  /**
   * Get single asset by ID
   */
  static async getAsset(assetId: string): Promise<ShopAsset | null> {
    try {
      const { data, error } = await supabase
        .from('shop_assets')
        .select('*')
        .eq('id', assetId)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      logger.error('ShopAPI', 'getAsset error:', error);
      return null;
    }
  }

  // ============================================
  // PURCHASE
  // ============================================

  /**
   * Purchase an asset
   */
  static async purchaseAsset(request: PurchaseRequest): Promise<PurchaseResult> {
    const { assetId, assetType, userId, paymentMethod } = request;

    try {
      // 1. Get asset details
      const asset = await this.getAsset(assetId);
      if (!asset) {
        return {
          success: false,
          error: { code: 'ASSET_NOT_FOUND', message: 'Asset not found' }
        };
      }

      // 2. Check if already owned
      const isOwned = await this.isAssetOwned(userId, assetId);
      if (isOwned) {
        return {
          success: false,
          error: { code: 'ALREADY_OWNED', message: 'You already own this item' }
        };
      }

      // 3. Validate balance
      if (paymentMethod === 'coins') {
        const hasBalance = await this.validateCoinBalance(userId, asset.price);
        if (!hasBalance) {
          return {
            success: false,
            error: { code: 'INSUFFICIENT_BALANCE', message: 'Not enough coins' }
          };
        }
      }

      // 4. Process payment (deduct coins)
      if (paymentMethod === 'coins') {
        await this.deductCoins(userId, asset.price, `Purchase: ${asset.name}`);
      }

      // 5. Create ownership record
      const ownedAsset = await this.createOwnershipRecord(userId, asset, paymentMethod);
      
      // 6. Create transaction record
      await this.createTransactionRecord(userId, asset, paymentMethod);

      // 7. Get new balance
      const newBalance = await this.getCoinBalance(userId);

      return {
        success: true,
        transactionId: `txn_${Date.now()}`,
        ownedAsset,
        newBalance
      };
    } catch (err: unknown) {
      const error = err instanceof Error ? err : new Error(String(err));
      logger.error('ShopAPI', 'purchaseAsset error:', error.message);
      return {
        success: false,
        error: { 
          code: 'PURCHASE_FAILED', 
          message: error.message || 'Purchase failed' 
        }
      };
    }
  }

  /**
   * Purchase a pack
   */
  static async purchasePack(
    userId: string, 
    pack: ItemPack, 
    paymentMethod: 'coins' | 'premium'
  ): Promise<{ success: boolean; assets?: OwnedAsset[]; error?: { code: string; message?: string } }> {
    try {
      // 1. Validate balance
      if (paymentMethod === 'coins') {
        const hasBalance = await this.validateCoinBalance(userId, pack.price);
        if (!hasBalance) {
          return { success: false, error: { code: 'INSUFFICIENT_BALANCE' } };
        }
      }

      // 2. Deduct payment
      if (paymentMethod === 'coins') {
        await this.deductCoins(userId, pack.price, `Pack: ${pack.name}`);
      }

      // 3. Select random assets from pack
      const selectedAssets = this.selectRandomAssets(pack);
      
      // 4. Create ownership for each
      const ownedAssets: OwnedAsset[] = [];
      for (const assetId of selectedAssets) {
        const asset = await this.getAsset(assetId);
        if (asset) {
          const owned = await this.createOwnershipRecord(userId, asset, paymentMethod);
          ownedAssets.push(owned);
        }
      }

      return { success: true, assets: ownedAssets };
    } catch (err: unknown) {
      const error = err instanceof Error ? err : new Error(String(err));
      logger.error('ShopAPI', 'purchasePack error:', error.message);
      return { success: false, error: { code: 'UNKNOWN_ERROR', message: error.message } };
    }
  }

  // ============================================
  // OWNERSHIP
  // ============================================

  /**
   * Get all owned assets for a user
   */
  static async getOwnedAssets(userId: string): Promise<OwnedAsset[]> {
    try {
      const { data, error } = await supabase
        .from('user_owned_assets')
        .select('*')
        .eq('userId', userId);

      if (error) throw error;

      // Filter out expired items
      const now = new Date();
      return (data || []).filter((asset: OwnedAsset) => {
        if (asset.expiresAt) {
          return new Date(asset.expiresAt) > now;
        }
        return true;
      });
    } catch (error) {
      logger.error('ShopAPI', 'getOwnedAssets error:', error);
      return [];
    }
  }

  /**
   * Check if user owns an asset
   */
  static async isAssetOwned(userId: string, assetId: string): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('user_owned_assets')
        .select('id')
        .eq('userId', userId)
        .eq('assetId', assetId)
        .single();

      return !error && data !== null;
    } catch {
      return false;
    }
  }

  /**
   * Equip an owned asset
   */
  static async equipAsset(userId: string, assetId: string): Promise<boolean> {
    try {
      // Unequip any current asset of same type first
      const asset = await this.getAsset(assetId);
      if (!asset) return false;

      await this.unequipAllOfType(userId, asset.type);

      // Equip the new asset
      const { error } = await supabase
        .from('user_owned_assets')
        .update({ equipped: true })
        .eq('userId', userId)
        .eq('assetId', assetId);

      if (error) throw error;
      return true;
    } catch (error) {
      logger.error('ShopAPI', 'equipAsset error:', error);
      return false;
    }
  }

  /**
   * Unequip an owned asset
   */
  static async unequipAsset(userId: string, assetId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('user_owned_assets')
        .update({ equipped: false })
        .eq('userId', userId)
        .eq('assetId', assetId);

      if (error) throw error;
      return true;
    } catch (error) {
      logger.error('ShopAPI', 'unequipAsset error:', error);
      return false;
    }
  }

  // ============================================
  // BALANCE
  // ============================================

  /**
   * Get user's coin balance
   */
  static async getCoinBalance(userId: string): Promise<number> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('balance')
        .eq('id', userId)
        .single();

      if (error) throw error;
      return data?.balance || 0;
    } catch (error) {
      logger.error('ShopAPI', 'getCoinBalance error:', error);
      return 0;
    }
  }

  /**
   * Validate coin balance
   */
  static async validateCoinBalance(userId: string, amount: number): Promise<boolean> {
    const balance = await this.getCoinBalance(userId);
    return balance >= amount;
  }

  /**
   * Deduct coins
   */
  static async deductCoins(
    userId: string, 
    amount: number, 
    description: string
  ): Promise<boolean> {
    try {
      // Get current balance
      const balance = await this.getCoinBalance(userId);
      if (balance < amount) return false;

      // Deduct from user
      const { error: updateError } = await supabase
        .from('users')
        .update({ balance: balance - amount })
        .eq('id', userId);

      if (updateError) throw updateError;

      // Log transaction
      await this.createLedgerEntry(userId, 'DEBIT', amount, description);

      return true;
    } catch (error) {
      logger.error('ShopAPI', 'deductCoins error:', error);
      return false;
    }
  }

  /**
   * Add coins (for rewards, refunds)
   */
  static async addCoins(
    userId: string, 
    amount: number, 
    description: string
  ): Promise<boolean> {
    try {
      const balance = await this.getCoinBalance(userId);

      const { error: updateError } = await supabase
        .from('users')
        .update({ balance: balance + amount })
        .eq('id', userId);

      if (updateError) throw updateError;

      await this.createLedgerEntry(userId, 'CREDIT', amount, description);

      return true;
    } catch (error) {
      logger.error('ShopAPI', 'addCoins error:', error);
      return false;
    }
  }

  // ============================================
  // COLLECTIONS
  // ============================================

  /**
   * Get user's collection progress
   */
  static async getCollectionProgress(
    userId: string, 
    collectionId: string
  ): Promise<Collection | null> {
    try {
      // Get collection definition
      const { data: collection, error } = await supabase
        .from('collections')
        .select('*')
        .eq('id', collectionId)
        .single();

      if (error || !collection) return null;

      // Get owned assets for this collection
      const ownedAssets = await this.getOwnedAssets(userId);
      const ownedIds = ownedAssets.map(a => a.assetId);
      
      const collected = collection.assetIds.filter(
        id => ownedIds.includes(id)
      ).length;

      return {
        ...collection,
        userProgress: {
          collected,
          total: collection.assetIds.length,
          percentage: (collected / collection.assetIds.length) * 100,
          isComplete: collected === collection.assetIds.length
        }
      };
    } catch (error) {
      logger.error('ShopAPI', 'getCollectionProgress error:', error);
      return null;
    }
  }

  // ============================================
  // PRIVATE HELPERS
  // ============================================

  private static async createOwnershipRecord(
    userId: string,
    asset: ShopAsset,
    paymentMethod: 'coins' | 'premium'
  ): Promise<OwnedAsset> {
    const ownedAsset: OwnedAsset = {
      id: `owned_${Date.now()}`,
      assetId: asset.id,
      assetType: asset.type,
      userId,
      purchasedAt: new Date(),
      source: paymentMethod === 'coins' ? 'purchase' : 'premium',
      purchaseMethod: paymentMethod,
      price: asset.price,
      expiresAt: null,
      equipped: false
    };

    await supabase.from('user_owned_assets').insert(ownedAsset);

    return ownedAsset;
  }

  private static async createTransactionRecord(
    userId: string,
    asset: ShopAsset,
    paymentMethod: 'coins' | 'premium'
  ): Promise<void> {
    await supabase.from('purchase_history').insert({
      userId,
      assetId: asset.id,
      assetType: asset.type,
      price: asset.price,
      method: paymentMethod,
      purchasedAt: new Date().toISOString()
    });
  }

  private static async createLedgerEntry(
    userId: string,
    type: 'CREDIT' | 'DEBIT',
    amount: number,
    description: string
  ): Promise<void> {
    await supabase.from('coin_ledger').insert({
      userId,
      type,
      amount,
      balance_after: type === 'CREDIT' 
        ? (await this.getCoinBalance(userId)) + amount 
        : (await this.getCoinBalance(userId)) - amount,
      description,
      createdAt: new Date().toISOString()
    });
  }

  private static async unequipAllOfType(
    userId: string, 
    type: AssetType
  ): Promise<void> {
    await supabase
      .from('user_owned_assets')
      .update({ equipped: false })
      .eq('userId', userId)
      .eq('assetType', type);
  }

  private static selectRandomAssets(pack: ItemPack): string[] {
    const count = Math.floor(
      Math.random() * (pack.maxItems - pack.minItems + 1)
    ) + pack.minItems;

    const selected: string[] = [];
    const possible = [...pack.possibleAssets];

    // Ensure at least one guaranteed rarity
    if (pack.guaranteedRarity) {
      const guaranteed = possible.find(a => a.rarity === pack.guaranteedRarity);
      if (guaranteed) {
        selected.push(guaranteed.assetId);
        possible.splice(possible.indexOf(guaranteed), 1);
      }
    }

    // Randomly select remaining
    while (selected.length < count && possible.length > 0) {
      const index = Math.floor(Math.random() * possible.length);
      selected.push(possible[index].assetId);
      possible.splice(index, 1);
    }

    return selected;
  }
}

export default ShopAPI;
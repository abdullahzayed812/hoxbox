/**
 * HOXBOX Shop Provider
 * 
 * Integrates shop system with World Engine
 * Provides ownership tracking and shop context
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { ShopAPI } from '../services/ShopAPI';
import { 
  ShopAsset, 
  OwnedAsset, 
  InventoryItem, 
  ItemPack,
  ShopState,
  AssetType 
} from '../types/shop.types';
import { WorldType } from '../../world-system/types/world.types';

// ============================================
// TYPES
// ============================================

export interface ShopError {
  code: string;
  message?: string;
  details?: string;
}

export type PurchaseResult = { success: boolean; error?: ShopError };
export type PurchasePackResult = { success: boolean; assets?: OwnedAsset[]; error?: ShopError };

// ============================================
// CONTEXT
// ============================================

interface ShopContextType {
  // State
  isLoading: boolean;
  error: string | null;
  
  // Assets
  assets: ShopAsset[];
  packs: ItemPack[];
  getAssetsByType: (type: AssetType) => ShopAsset[];
  getAssetsByWorld: (worldId: WorldType) => ShopAsset[];
  
  // Ownership
  ownedAssets: OwnedAsset[];
  isOwned: (assetId: string) => boolean;
  ownedByType: (type: AssetType) => OwnedAsset[];
  
  // Inventory
  inventory: InventoryItem[];
  equippedByType: (type: AssetType) => OwnedAsset | null;
  
  // Actions
  purchase: (assetId: string, paymentMethod: 'coins' | 'premium') => Promise<PurchaseResult>;
  purchasePack: (packId: string, paymentMethod: 'coins' | 'premium') => Promise<PurchasePackResult>;
  equip: (assetId: string) => Promise<boolean>;
  unequip: (assetId: string) => Promise<boolean>;
  
  // Balance
  coinBalance: number;
  refreshBalance: () => Promise<void>;
  
  // Sync
  syncWithServer: () => Promise<void>;
}

const ShopContext = createContext<ShopContextType | null>(null);

// ============================================
// PROVIDER
// ============================================

interface ShopProviderProps {
  children: React.ReactNode;
  userId: string;
  initialWorld?: WorldType;
}

export const ShopProvider: React.FC<ShopProviderProps> = ({
  children,
  userId,
  initialWorld = 'femboy'
}) => {
  // State
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [assets, setAssets] = useState<ShopAsset[]>([]);
  const [packs, setPacks] = useState<ItemPack[]>([]);
  const [ownedAssets, setOwnedAssets] = useState<OwnedAsset[]>([]);
  const [coinBalance, setCoinBalance] = useState(0);

  // ============================================
  // LOAD DATA
  // ============================================

  const loadShopData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [assetsData, ownedData, balance] = await Promise.all([
        ShopAPI.getAssets(),
        ShopAPI.getOwnedAssets(userId),
        ShopAPI.getCoinBalance(userId)
      ]);

      setAssets(assetsData);
      setOwnedAssets(ownedData);
      setCoinBalance(balance);
    } catch (err: unknown) {
      const error = err instanceof Error ? err : new Error(String(err));
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadShopData();
  }, [loadShopData]);

  // ============================================
  // COMPUTED
  // ============================================

  // Get assets by type
  const getAssetsByType = useCallback((type: AssetType): ShopAsset[] => {
    return assets.filter(a => a.type === type);
  }, [assets]);

  // Get assets by world
  const getAssetsByWorld = useCallback((worldId: WorldType): ShopAsset[] => {
    return assets.filter(a => a.worldId === worldId);
  }, [assets]);

  // Check if owned
  const isOwned = useCallback((assetId: string): boolean => {
    return ownedAssets.some(a => a.assetId === assetId);
  }, [ownedAssets]);

  // Get owned by type
  const ownedByType = useCallback((type: AssetType): OwnedAsset[] => {
    return ownedAssets.filter(a => a.assetType === type);
  }, [ownedAssets]);

  // Get inventory items
  const inventory = useMemo((): InventoryItem[] => {
    const now = new Date();
    
    return ownedAssets.map(owned => {
      const asset = assets.find(a => a.id === owned.assetId);
      
      return {
        ownedAsset: owned,
        asset: asset!,
        isEquipped: owned.equipped,
        isNew: (now.getTime() - new Date(owned.purchasedAt).getTime()) < 24 * 60 * 60 * 1000,
        isExpired: owned.expiresAt ? new Date(owned.expiresAt) < now : false
      };
    }).filter(item => item.asset);
  }, [ownedAssets, assets]);

  // Get equipped by type
  const equippedByType = useCallback((type: AssetType): OwnedAsset | null => {
    return ownedAssets.find(a => a.assetType === type && a.equipped) || null;
  }, [ownedAssets]);

  // ============================================
  // ACTIONS
  // ============================================

  // Purchase asset
  const purchase = useCallback(async (
    assetId: string, 
    paymentMethod: 'coins' | 'premium'
  ): Promise<PurchaseResult> => {
    try {
      const result = await ShopAPI.purchaseAsset({
        assetId,
        assetType: 'avatar', // Would get from asset
        userId,
        paymentMethod
      });

      if (result.success) {
        // Refresh owned assets
        const newOwned = await ShopAPI.getOwnedAssets(userId);
        setOwnedAssets(newOwned);
        
        // Refresh balance
        if (result.newBalance !== undefined) {
          setCoinBalance(result.newBalance);
        }
      }

      return { success: result.success, error: result.error };
    } catch (err: unknown) {
      const error = err instanceof Error ? err : new Error(String(err));
      return { success: false, error: { code: 'UNKNOWN_ERROR', message: error.message } };
    }
  }, [userId]);

  // Purchase pack
  const purchasePack = useCallback(async (
    packId: string,
    paymentMethod: 'coins' | 'premium'
  ): Promise<PurchasePackResult> => {
    const pack = packs.find(p => p.id === packId);
    if (!pack) {
      return { success: false, error: { code: 'PACK_NOT_FOUND' } };
    }

    try {
      const result = await ShopAPI.purchasePack(userId, pack, paymentMethod);

      if (result.success) {
        // Refresh owned assets
        const newOwned = await ShopAPI.getOwnedAssets(userId);
        setOwnedAssets(newOwned);
        
        // Refresh balance
        const newBalance = await ShopAPI.getCoinBalance(userId);
        setCoinBalance(newBalance);
      }

      return result;
    } catch (err: unknown) {
      const error = err instanceof Error ? err : new Error(String(err));
      return { success: false, error: { code: 'UNKNOWN_ERROR', message: error.message } };
    }
  }, [userId, packs]);

  // Equip asset
  const equip = useCallback(async (assetId: string): Promise<boolean> => {
    const success = await ShopAPI.equipAsset(userId, assetId);
    
    if (success) {
      // Update local state
      setOwnedAssets(prev => prev.map(a => ({
        ...a,
        equipped: a.assetId === assetId
      })));
    }
    
    return success;
  }, [userId]);

  // Unequip asset
  const unequip = useCallback(async (assetId: string): Promise<boolean> => {
    const success = await ShopAPI.unequipAsset(userId, assetId);
    
    if (success) {
      // Update local state
      setOwnedAssets(prev => prev.map(a => 
        a.assetId === assetId ? { ...a, equipped: false } : a
      ));
    }
    
    return success;
  }, [userId]);

  // Refresh balance
  const refreshBalance = useCallback(async () => {
    const balance = await ShopAPI.getCoinBalance(userId);
    setCoinBalance(balance);
  }, [userId]);

  // Sync with server
  const syncWithServer = useCallback(async () => {
    await loadShopData();
  }, [loadShopData]);

  // ============================================
  // VALUE
  // ============================================

  const value: ShopContextType = {
    isLoading,
    error,
    assets,
    packs,
    getAssetsByType,
    getAssetsByWorld,
    ownedAssets,
    isOwned,
    ownedByType,
    inventory,
    equippedByType,
    purchase,
    purchasePack,
    equip,
    unequip,
    coinBalance,
    refreshBalance,
    syncWithServer
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

// ============================================
// HOOK
// ============================================

export const useShop = (): ShopContextType => {
  const context = useContext(ShopContext);
  
  if (!context) {
    throw new Error('useShop must be used within ShopProvider');
  }
  
  return context;
};

export default ShopProvider;
/**
 * HOXBOX Shop UI Components
 * 
 * Complete shop UI with theme integration
 */

import React, { useState, useMemo } from 'react';
import { useShop } from './ShopProvider';
import { ShopAsset, AssetType, Rarity, ItemPack, InventoryItem } from '../types/shop.types';
import { WorldType } from '../../world-system/types/world.types';

// ============================================
// SHOP CARD
// ============================================

interface ShopCardProps {
  asset: ShopAsset;
  owned: boolean;
  onPurchase: () => void;
  onPreview?: () => void;
}

export const ShopCard: React.FC<ShopCardProps> = ({
  asset,
  owned,
  onPurchase,
  onPreview
}) => {
  const { coinBalance } = useShop();
  const [isHovered, setIsHovered] = useState(false);

  const canAfford = coinBalance >= asset.price;
  const isAvailable = asset.available && (!asset.availableUntil || new Date(asset.availableUntil) > new Date());

  const getRarityColor = (rarity: Rarity) => {
    switch (rarity) {
      case 'legendary': return 'from-yellow-400 to-orange-500';
      case 'epic': return 'from-purple-400 to-pink-500';
      case 'rare': return 'from-blue-400 to-cyan-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const getWorldBorder = (worldId: WorldType) => {
    switch (worldId) {
      case 'boy': return 'border-blue-500';
      case 'girl': return 'border-pink-400';
      case 'femboy': return 'border-purple-400';
    }
  };

  return (
    <div
      className={`
        relative rounded-2xl overflow-hidden
        bg-gradient-to-br from-slate-800 to-slate-900
        border-2 ${getWorldBorder(asset.worldId)}
        transition-all duration-300
        ${isHovered ? 'scale-105 shadow-xl' : ''}
        ${owned ? 'opacity-60' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Rarity Badge */}
      <div className={`
        absolute top-2 right-2 z-10 px-2 py-1 rounded-full text-xs font-bold
        bg-gradient-to-r ${getRarityColor(asset.rarity)}
        uppercase
      `}>
        {asset.rarity}
      </div>

      {/* Image */}
      <div className="aspect-square relative">
        <img
          src={asset.imageUrl}
          alt={asset.name}
          className="w-full h-full object-cover"
        />
        
        {/* Hover Overlay */}
        {isHovered && (
          <div 
            className="absolute inset-0 bg-black/60 flex items-center justify-center"
            onClick={onPreview}
          >
            <span className="text-white font-bold">Preview</span>
          </div>
        )}

        {/* Owned Badge */}
        {owned && (
          <div className="absolute inset-0 bg-green-500/30 flex items-center justify-center">
            <span className="text-white font-bold text-xl bg-green-600 px-4 py-2 rounded-full">
              OWNED ✓
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="font-bold text-white truncate">{asset.name}</h3>
        <p className="text-xs text-slate-400 truncate">{asset.description}</p>

        {/* Price & Buy */}
        <div className="mt-3 flex items-center justify-between">
          {owned ? (
            <span className="text-green-400 font-bold">Owned</span>
          ) : (
            <>
              <div className="flex items-center gap-1">
                <span className="text-yellow-400">🪙</span>
                <span className={`
                  font-bold
                  ${canAfford ? 'text-yellow-400' : 'text-red-400'}
                `}>
                  {asset.price.toLocaleString()}
                </span>
              </div>
              
              <button
                onClick={onPurchase}
                disabled={!canAfford || !isAvailable}
                className={`
                  px-3 py-1.5 rounded-lg font-bold text-sm
                  transition-all duration-200
                  ${canAfford && isAvailable
                    ? 'bg-yellow-500 text-black hover:bg-yellow-400'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }
                `}
              >
                Buy
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// SHOP TABS
// ============================================

interface ShopTabsProps {
  activeTab: AssetType;
  onTabChange: (tab: AssetType) => void;
}

export const ShopTabs: React.FC<ShopTabsProps> = ({ activeTab, onTabChange }) => {
  const tabs: { type: AssetType; label: string; emoji: string }[] = [
    { type: 'avatar', label: 'Avatars', emoji: '👤' },
    { type: 'sticker', label: 'Stickers', emoji: '💕' },
    { type: 'frame', label: 'Frames', emoji: '🖼️' },
    { type: 'badge', label: 'Badges', emoji: '🏆' },
    { type: 'pack', label: 'Packs', emoji: '📦' }
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {tabs.map(tab => (
        <button
          key={tab.type}
          onClick={() => onTabChange(tab.type as AssetType)}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-full font-medium whitespace-nowrap
            transition-all duration-200
            ${activeTab === tab.type
              ? 'bg-purple-600 text-white'
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }
          `}
        >
          <span>{tab.emoji}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

// ============================================
// SHOP GRID
// ============================================

interface ShopGridProps {
  assets: ShopAsset[];
  onPurchase: (assetId: string) => void;
  onPreview?: (assetId: string) => void;
}

export const ShopGrid: React.FC<ShopGridProps> = ({
  assets,
  onPurchase,
  onPreview
}) => {
  const { isOwned } = useShop();

  if (assets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <span className="text-6xl mb-4">🛒</span>
        <h3 className="text-xl font-bold text-white">No items available</h3>
        <p className="text-slate-400">Check back soon for new items!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {assets.map(asset => (
        <ShopCard
          key={asset.id}
          asset={asset}
          owned={isOwned(asset.id)}
          onPurchase={() => onPurchase(asset.id)}
          onPreview={() => onPreview?.(asset.id)}
        />
      ))}
    </div>
  );
};

// ============================================
// PACK CARD
// ============================================

interface PackCardProps {
  pack: ItemPack;
  onPurchase: () => void;
}

export const PackCard: React.FC<PackCardProps> = ({ pack, onPurchase }) => {
  const { coinBalance } = useShop();
  const canAfford = coinBalance >= pack.price;
  const isExpired = pack.availableUntil && new Date(pack.availableUntil) < new Date();

  const getWorldBorder = (worldId: WorldType) => {
    switch (worldId) {
      case 'boy': return 'border-blue-500';
      case 'girl': return 'border-pink-400';
      case 'femboy': return 'border-purple-400';
    }
  };

  return (
    <div
      className={`
        relative rounded-2xl overflow-hidden
        bg-gradient-to-br from-slate-800 to-slate-900
        border-2 ${getWorldBorder(pack.worldId)}
        ${pack.limited ? 'animate-pulse' : ''}
      `}
    >
      {/* Limited Badge */}
      {pack.limited && (
        <div className="absolute top-2 left-2 z-10 px-2 py-1 rounded-full text-xs font-bold bg-red-500 text-white">
          LIMITED
        </div>
      )}

      {/* Discount Badge */}
      {pack.discount && (
        <div className="absolute top-2 right-2 z-10 px-2 py-1 rounded-full text-xs font-bold bg-yellow-500 text-black">
          -{pack.discount}%
        </div>
      )}

      {/* Preview Image */}
      <div className="aspect-video relative">
        {pack.previewImageUrl ? (
          <img src={pack.previewImageUrl} alt={pack.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
            <span className="text-4xl">📦</span>
          </div>
        )}

        {/* Countdown */}
        {isExpired && (
          <div className="absolute inset-0 bg-red-600/80 flex items-center justify-center">
            <span className="text-white font-bold">EXPIRED</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-bold text-white text-lg">{pack.name}</h3>
        <p className="text-sm text-slate-400 mt-1">{pack.description}</p>
        
        {/* Contents Preview */}
        <p className="text-xs text-purple-400 mt-2">
          {pack.minItems}-{pack.maxItems} items • {pack.guaranteedRarity && `Guaranteed ${pack.guaranteedRarity}`}
        </p>

        {/* Price & Buy */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-yellow-400 text-xl">🪙</span>
            <span className={`
              text-xl font-bold
              ${canAfford ? 'text-yellow-400' : 'text-red-400'}
            `}>
              {pack.price.toLocaleString()}
            </span>
          </div>
          
          <button
            onClick={onPurchase}
            disabled={!canAfford || isExpired}
            className={`
              px-4 py-2 rounded-lg font-bold
              transition-all duration-200
              ${canAfford && !isExpired
                ? 'bg-purple-600 text-white hover:bg-purple-500'
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            Open
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// SHOP MODAL
// ============================================

interface ShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: AssetType;
}

export const ShopModal: React.FC<ShopModalProps> = ({ 
  isOpen, 
  onClose,
  initialTab = 'avatar' 
}) => {
  const { isLoading, assets, packs, getAssetsByType, purchase, coinBalance } = useShop();
  const [activeTab, setActiveTab] = useState<AssetType>(initialTab);

  const filteredAssets = getAssetsByType(activeTab);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 rounded-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-white">🛒 Shop</h2>
            
            {/* Balance */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/20 border border-yellow-500/30">
              <span>🪙</span>
              <span className="font-bold text-yellow-400">
                {coinBalance.toLocaleString()}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="p-4 border-b border-slate-700">
          <ShopTabs activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <span className="text-4xl animate-spin">⚙️</span>
            </div>
          ) : activeTab === 'pack' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {packs.map(pack => (
                <PackCard
                  key={pack.id}
                  pack={pack}
                  onPurchase={() => purchase(pack.id, 'coins')}
                />
              ))}
            </div>
          ) : (
            <ShopGrid
              assets={filteredAssets}
              onPurchase={(id) => purchase(id, 'coins')}
            />
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// INVENTORY ITEM
// ============================================

interface InventoryItemCardProps {
  item: InventoryItem;
  onEquip: () => void;
  onUnequip: () => void;
}

export const InventoryItemCard: React.FC<InventoryItemCardProps> = ({
  item,
  onEquip,
  onUnequip
}) => {
  const { asset, isEquipped, isNew } = item;

  return (
    <div
      className={`
        relative rounded-xl overflow-hidden
        bg-slate-800 border border-slate-700
        ${isEquipped ? 'ring-2 ring-purple-500' : ''}
      `}
    >
      {/* New Badge */}
      {isNew && (
        <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full text-xs font-bold bg-green-500 text-white">
          NEW
        </div>
      )}

      {/* Equipped Badge */}
      {isEquipped && (
        <div className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-full text-xs font-bold bg-purple-500 text-white">
          EQUIPPED
        </div>
      )}

      {/* Image */}
      <img
        src={asset.thumbnailUrl}
        alt={asset.name}
        className="w-full aspect-square object-cover"
      />

      {/* Actions */}
      <div className="p-2">
        <p className="text-sm font-medium text-white truncate">{asset.name}</p>
        
        {isEquipped ? (
          <button
            onClick={onUnequip}
            className="w-full mt-2 px-3 py-1.5 rounded-lg text-sm font-bold bg-red-500/20 text-red-400 hover:bg-red-500/30"
          >
            Unequip
          </button>
        ) : (
          <button
            onClick={onEquip}
            className="w-full mt-2 px-3 py-1.5 rounded-lg text-sm font-bold bg-purple-600 text-white hover:bg-purple-500"
          >
            Equip
          </button>
        )}
      </div>
    </div>
  );
};

export default ShopModal;
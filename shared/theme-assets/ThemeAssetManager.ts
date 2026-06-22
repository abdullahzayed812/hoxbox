/**
 * HOXBOX Theme Asset Manager
 * 
 * Manages all world-specific assets including:
 * - Avatar images
 * - Badge icons
 * - Frame designs
 * - Sticker packs
 * - Background effects
 * - Sound effects
 */

import { WorldType, AvatarAsset, BadgeAsset, FrameAsset, StickerAsset, EffectAsset } from '../world-system/types/world.types';
import { logger } from '''../utils/logger''';

// ============================================
// ASSET CACHE
// ============================================

interface AssetCache {
  avatars: Map<string, HTMLImageElement>;
  badges: Map<string, HTMLImageElement>;
  frames: Map<string, HTMLImageElement>;
  stickers: Map<string, HTMLImageElement>;
  effects: Map<string, string>; // CSS content
}

const assetCache: AssetCache = {
  avatars: new Map(),
  badges: new Map(),
  frames: new Map(),
  stickers: new Map(),
  effects: new Map()
};

// ============================================
// THEME ASSET MANAGER
// ============================================

export class ThemeAssetManager {
  private static instance: ThemeAssetManager;
  private baseUrl: string;
  private loadedAssets: Set<string> = new Set();

  private constructor(baseUrl: string = '/assets') {
    this.baseUrl = baseUrl;
  }

  static getInstance(baseUrl?: string): ThemeAssetManager {
    if (!ThemeAssetManager.instance) {
      ThemeAssetManager.instance = new ThemeAssetManager(baseUrl);
    }
    return ThemeAssetManager.instance;
  }

  // ============================================
  // PATH GENERATORS
  // ============================================

  getAvatarPath(worldId: WorldType, filename: string): string {
    return `${this.baseUrl}/${worldId}/avatars/${filename}`;
  }

  getBadgePath(worldId: WorldType, filename: string): string {
    return `${this.baseUrl}/${worldId}/badges/${filename}`;
  }

  getFramePath(worldId: WorldType, filename: string): string {
    return `${this.baseUrl}/${worldId}/frames/${filename}`;
  }

  getStickerPath(worldId: WorldType, filename: string): string {
    return `${this.baseUrl}/${worldId}/stickers/${filename}`;
  }

  getEffectPath(worldId: WorldType, filename: string): string {
    return `${this.baseUrl}/${worldId}/effects/${filename}`;
  }

  // ============================================
  // IMAGE PRELOADING
  // ============================================

  async preloadImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  }

  async preloadAssets(assets: { url: string; type: keyof AssetCache }[]): Promise<void> {
    const promises = assets.map(async ({ url, type }) => {
      if (this.loadedAssets.has(url)) return;
      
      try {
        const img = await this.preloadImage(url);
        assetCache[type].set(url, img);
        this.loadedAssets.add(url);
      } catch (err) {
        logger.warn('ThemeAssets', `Failed to preload asset: ${url}`, err);
      }
    });

    await Promise.all(promises);
  }

  async preloadWorldAssets(worldId: WorldType): Promise<void> {
    const baseAssets = [
      // Avatars
      { url: this.getAvatarPath(worldId, 'default.png'), type: 'avatars' as const },
      // Frames
      { url: this.getFramePath(worldId, 'default.png'), type: 'frames' as const },
    ];

    await this.preloadAssets(baseAssets);
  }

  // ============================================
  // ASSET RETRIEVAL
  // ============================================

  getAvatar(asset: AvatarAsset): HTMLImageElement | null {
    return assetCache.avatars.get(asset.imageUrl) || null;
  }

  getBadge(asset: BadgeAsset): HTMLImageElement | null {
    return assetCache.badges.get(asset.iconUrl) || null;
  }

  getFrame(asset: FrameAsset): HTMLImageElement | null {
    return assetCache.frames.get(asset.imageUrl) || null;
  }

  getSticker(asset: StickerAsset): HTMLImageElement | null {
    return assetCache.stickers.get(asset.imageUrl) || null;
  }

  getEffect(asset: EffectAsset): string | null {
    return assetCache.effects.get(asset.cssUrl || '') || null;
  }

  // ============================================
  // FALLBACK ASSETS
  // ============================================

  getDefaultAvatar(worldId: WorldType): string {
    const defaults: Record<WorldType, string> = {
      boy: '/assets/defaults/boy-avatar.svg',
      girl: '/assets/defaults/girl-avatar.svg',
      femboy: '/assets/defaults/femboy-avatar.svg'
    };
    return defaults[worldId];
  }

  getRarityColor(rarity: 'common' | 'rare' | 'epic' | 'legendary'): string {
    const colors: Record<string, string> = {
      common: '#6B7280',
      rare: '#3B82F6',
      epic: '#8B5CF6',
      legendary: '#F59E0B'
    };
    return colors[rarity];
  }

  // ============================================
  // CACHE MANAGEMENT
  // ============================================

  clearCache(): void {
    assetCache.avatars.clear();
    assetCache.badges.clear();
    assetCache.frames.clear();
    assetCache.stickers.clear();
    assetCache.effects.clear();
    this.loadedAssets.clear();
  }

  getCacheStats(): { total: number; byType: Record<string, number> } {
    return {
      total: this.loadedAssets.size,
      byType: {
        avatars: assetCache.avatars.size,
        badges: assetCache.badges.size,
        frames: assetCache.frames.size,
        stickers: assetCache.stickers.size,
        effects: assetCache.effects.size
      }
    };
  }

  // ============================================
  // BUNDLE GENERATION
  // ============================================

  generateAssetManifest(assets: AvatarAsset[]): Record<string, string> {
    const manifest: Record<string, string> = {};
    
    assets.forEach(asset => {
      manifest[asset.id] = asset.imageUrl;
    });

    return manifest;
  }

  getOptimizedUrl(url: string, width?: number, height?: number): string {
    // In production, this would use image CDN for resizing
    // For now, just return the original URL
    return url;
  }
}

// ============================================
// HOOK FOR COMPONENTS
// ============================================

export const useThemeAssets = () => {
  const manager = ThemeAssetManager.getInstance();

  return {
    preloadWorld: manager.preloadWorldAssets.bind(manager),
    preloadAssets: manager.preloadAssets.bind(manager),
    getDefaultAvatar: manager.getDefaultAvatar.bind(manager),
    getRarityColor: manager.getRarityColor.bind(manager),
    getCacheStats: manager.getCacheStats.bind(manager)
  };
};

export default ThemeAssetManager;
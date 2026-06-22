/**
 * HOXBOX World Engine - Core Provider
 * 
 * Main engine that manages world state and provides
 * world context to all components
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { 
  World, 
  WorldType, 
  UserWorldState, 
  AvatarAsset, 
  BadgeAsset,
  FrameAsset,
  StickerAsset,
  EffectAsset 
} from '../types/world.types';
import { BOY_WORLD } from '../worlds/boy/boy.world';
import { GIRL_WORLD } from '../worlds/girl/girl.world';
import { FEMBOY_WORLD } from '../worlds/femboy/femboy.world';
import { CLASSIC_WORLD } from '../worlds/classic/ClassicWorld';

// ============================================
// WORLD REGISTRY
// ============================================

const WORLDS: Record<WorldType, World> = {
  classic: CLASSIC_WORLD,
  boy: BOY_WORLD,
  girl: GIRL_WORLD,
  femboy: FEMBOY_WORLD
};

// ============================================
// CONTEXT TYPES
// ============================================

interface WorldEngineContextType {
  // Current World
  currentWorld: World;
  currentWorldType: WorldType;
  
  // World Registry
  worlds: Record<WorldType, World>;
  getWorld: (type: WorldType) => World;
  
  // World Switching
  switchWorld: (type: WorldType) => void;
  isSwitching: boolean;
  
  // User World State
  userState: UserWorldState;
  updateUserState: (updates: Partial<UserWorldState>) => void;
  
  // Asset Management
  getAvatars: (worldType?: WorldType) => AvatarAsset[];
  getBadges: (worldType?: WorldType) => BadgeAsset[];
  getFrames: (worldType?: WorldType) => FrameAsset[];
  getStickers: (worldType?: WorldType) => StickerAsset[];
  getEffects: (worldType?: WorldType) => EffectAsset[];
  
  // Unlock Management
  isUnlocked: (worldType: WorldType) => boolean;
  unlockWorld: (worldType: WorldType) => Promise<boolean>;
  
  // Selection
  selectAvatar: (avatar: AvatarAsset) => void;
  selectFrame: (frame: FrameAsset) => void;
  
  // Loading
  isLoading: boolean;
  error: string | null;
}

const WorldEngineContext = createContext<WorldEngineContextType | null>(null);

// ============================================
// STORAGE KEYS
// ============================================

const STORAGE_KEYS = {
  currentWorld: 'hoxbox_current_world',
  userState: 'hoxbox_user_world_state',
  unlockedWorlds: 'hoxbox_unlocked_worlds'
};

// ============================================
// PROVIDER PROPS
// ============================================

interface WorldEngineProviderProps {
  children: React.ReactNode;
  initialWorld?: WorldType;
  onWorldChange?: (world: World) => void;
  persistToStorage?: boolean;
}

// ============================================
// PROVIDER COMPONENT
// ============================================

export const WorldEngineProvider: React.FC<WorldEngineProviderProps> = ({
  children,
  initialWorld = 'classic',
  onWorldChange,
  persistToStorage = true
}) => {
  // State
  const [currentWorldType, setCurrentWorldType] = useState<WorldType>(() => {
    if (persistToStorage) {
      const saved = localStorage.getItem(STORAGE_KEYS.currentWorld);
      return (saved as WorldType) || initialWorld;
    }
    return initialWorld;
  });
  
  const [userState, setUserState] = useState<UserWorldState>(() => {
    if (persistToStorage) {
      const saved = localStorage.getItem(STORAGE_KEYS.userState);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          // Invalid JSON
        }
      }
    }
    return {
      currentWorld: initialWorld,
      unlockedWorlds: ['classic', 'boy', 'girl', 'femboy'], // All unlocked by default
      selectedAvatar: null,
      selectedFrame: null,
      earnedBadges: [],
      ownedStickers: [],
      activeEffects: []
    };
  });
  
  const [isSwitching, setIsSwitching] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Current World
  const currentWorld = useMemo(() => {
    return WORLDS[currentWorldType] || WORLDS.femboy;
  }, [currentWorldType]);

  // Persist to storage
  useEffect(() => {
    if (persistToStorage) {
      localStorage.setItem(STORAGE_KEYS.currentWorld, currentWorldType);
    }
  }, [currentWorldType, persistToStorage]);

  useEffect(() => {
    if (persistToStorage) {
      localStorage.setItem(STORAGE_KEYS.userState, JSON.stringify(userState));
    }
  }, [userState, persistToStorage]);

  // Switch World
  const switchWorld = useCallback(async (type: WorldType) => {
    if (!userState.unlockedWorlds.includes(type)) {
      setError(`World "${type}" is not unlocked`);
      return;
    }
    
    if (type === currentWorldType) return;

    setIsSwitching(true);
    setError(null);

    try {
      // Simulate transition animation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setCurrentWorldType(type);
      setUserState(prev => ({ ...prev, currentWorld: type }));
      
      // Notify
      onWorldChange?.(WORLDS[type]);
    } catch (err) {
      setError('Failed to switch world');
    } finally {
      setIsSwitching(false);
    }
  }, [currentWorldType, userState.unlockedWorlds, onWorldChange]);

  // Update User State
  const updateUserState = useCallback((updates: Partial<UserWorldState>) => {
    setUserState(prev => ({ ...prev, ...updates }));
  }, []);

  // Get World
  const getWorld = useCallback((type: WorldType) => {
    return WORLDS[type] || WORLDS.femboy;
  }, []);

  const resolveWorldAssetUrl = (url: string | undefined, worldType: WorldType): string => {
    if (!url) return '';
    if (url.startsWith('/assets/characters/')) return url;
    if (!url.startsWith('/assets/')) return url;
    if (url.endsWith('.css') || url.endsWith('.json') || url.endsWith('.lottie')) {
      return '';
    }
    const fallbackFile = worldType === 'femboy'
      ? '/assets/characters/femboy/neko.png'
      : `/assets/characters/${worldType === 'classic' ? 'boy' : worldType}/hero.png`;
    return fallbackFile;
  };

  const normalizeAvatar = (avatar: AvatarAsset, worldType: WorldType): AvatarAsset => ({
    ...avatar,
    imageUrl: resolveWorldAssetUrl(avatar.imageUrl, worldType),
    thumbnailUrl: resolveWorldAssetUrl(avatar.thumbnailUrl, worldType)
  });

  const normalizeBadge = (badge: BadgeAsset, worldType: WorldType): BadgeAsset => ({
    ...badge,
    iconUrl: resolveWorldAssetUrl(badge.iconUrl, worldType)
  });

  const normalizeFrame = (frame: FrameAsset, worldType: WorldType): FrameAsset => ({
    ...frame,
    imageUrl: resolveWorldAssetUrl(frame.imageUrl, worldType)
  });

  const normalizeSticker = (sticker: StickerAsset, worldType: WorldType): StickerAsset => ({
    ...sticker,
    imageUrl: resolveWorldAssetUrl(sticker.imageUrl, worldType)
  });

  const normalizeEffect = (effect: EffectAsset, worldType: WorldType): EffectAsset => ({
    ...effect,
    cssUrl: resolveWorldAssetUrl(effect.cssUrl, worldType),
    lottieUrl: resolveWorldAssetUrl(effect.lottieUrl, worldType)
  });

  // Get Assets
  const getAvatars = useCallback((worldType?: WorldType): AvatarAsset[] => {
    const world = worldType ? WORLDS[worldType] : currentWorld;
    return world.assets.avatars.map((avatar) => normalizeAvatar(avatar, world.id));
  }, [currentWorld]);

  const getBadges = useCallback((worldType?: WorldType): BadgeAsset[] => {
    const world = worldType ? WORLDS[worldType] : currentWorld;
    return world.assets.badges.map((badge) => normalizeBadge(badge, world.id));
  }, [currentWorld]);

  const getFrames = useCallback((worldType?: WorldType): FrameAsset[] => {
    const world = worldType ? WORLDS[worldType] : currentWorld;
    return world.assets.frames.map((frame) => normalizeFrame(frame, world.id));
  }, [currentWorld]);

  const getStickers = useCallback((worldType?: WorldType): StickerAsset[] => {
    const world = worldType ? WORLDS[worldType] : currentWorld;
    return world.assets.stickers.map((sticker) => normalizeSticker(sticker, world.id));
  }, [currentWorld]);

  const getEffects = useCallback((worldType?: WorldType): EffectAsset[] => {
    const world = worldType ? WORLDS[worldType] : currentWorld;
    return world.assets.effects.map((effect) => normalizeEffect(effect, world.id));
  }, [currentWorld]);

  // Unlock Management
  const isUnlocked = useCallback((type: WorldType): boolean => {
    return userState.unlockedWorlds.includes(type);
  }, [userState.unlockedWorlds]);

  const unlockWorld = useCallback(async (type: WorldType): Promise<boolean> => {
    // In production, this would check purchase/achievement
    // For now, just unlock it
    setUserState(prev => ({
      ...prev,
      unlockedWorlds: [...prev.unlockedWorlds, type]
    }));
    return true;
  }, []);

  // Selection
  const selectAvatar = useCallback((avatar: AvatarAsset) => {
    setUserState(prev => ({ ...prev, selectedAvatar: avatar }));
  }, []);

  const selectFrame = useCallback((frame: FrameAsset) => {
    setUserState(prev => ({ ...prev, selectedFrame: frame }));
  }, []);

  // Context Value
  const value: WorldEngineContextType = {
    currentWorld,
    currentWorldType,
    worlds: WORLDS,
    getWorld,
    switchWorld,
    isSwitching,
    userState,
    updateUserState,
    getAvatars,
    getBadges,
    getFrames,
    getStickers,
    getEffects,
    isUnlocked,
    unlockWorld,
    selectAvatar,
    selectFrame,
    isLoading,
    error
  };

  return (
    <WorldEngineContext.Provider value={value}>
      <div 
        data-world={currentWorldType}
        data-theme={currentWorldType}
        className="world-root"
        style={{
          // Inject CSS variables for the current world
          '--world-primary': currentWorld.visual.colors.primary,
          '--world-secondary': currentWorld.visual.colors.secondary,
          '--world-accent': currentWorld.visual.colors.accent,
          '--world-background': currentWorld.visual.colors.background,
          '--world-surface': currentWorld.visual.colors.surface,
          '--world-text-primary': currentWorld.visual.colors.text.primary,
          '--world-text-secondary': currentWorld.visual.colors.text.secondary,
          '--world-glow': currentWorld.visual.colors.glow,
          '--world-gradient': currentWorld.visual.colors.gradient,
        } as React.CSSProperties}
      >
        {children}
      </div>
    </WorldEngineContext.Provider>
  );
};

// ============================================
// HOOK
// ============================================

export const useWorldEngine = (): WorldEngineContextType => {
  const context = useContext(WorldEngineContext);
  
  if (!context) {
    throw new Error('useWorldEngine must be used within a WorldEngineProvider');
  }
  
  return context;
};

export default WorldEngineProvider;
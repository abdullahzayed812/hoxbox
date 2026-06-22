/**
 * HOXBOX Avatar Engine - Core Component
 * 
 * Manages user avatars with world-specific styles,
 * animations, and customization options
 */

import React, { useState, useMemo, useCallback } from 'react';
import { useWorldEngine } from '../../world-system/engine/WorldEngineProvider';
import { AvatarAsset, AvatarVariant } from './types/avatar.types';

// ============================================
// PROPS
// ============================================

interface AvatarEngineProps {
  userId: string;
  initialAvatar?: AvatarAsset;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showFrame?: boolean;
  showLevel?: boolean;
  showOnlineStatus?: boolean;
  onAvatarChange?: (avatar: AvatarAsset) => void;
}

interface AvatarDisplayProps {
  avatar: AvatarAsset;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: AvatarVariant;
  animated?: boolean;
  className?: string;
}

interface AvatarSelectorProps {
  worldId: 'boy' | 'girl' | 'femboy';
  selectedAvatar?: AvatarAsset;
  onSelect: (avatar: AvatarAsset) => void;
  ownedOnly?: boolean;
}

// ============================================
// AVATAR ENGINE
// ============================================

export const AvatarEngine: React.FC<AvatarEngineProps> = ({
  userId,
  initialAvatar,
  size = 'md',
  showFrame = true,
  showLevel = true,
  showOnlineStatus = true,
  onAvatarChange
}) => {
  const { currentWorld, userState, selectAvatar } = useWorldEngine();
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarAsset | null>(
    initialAvatar || userState.selectedAvatar
  );

  // Get available avatars for current world
  const availableAvatars = useMemo(() => {
    return currentWorld.assets.avatars;
  }, [currentWorld]);

  // Handle avatar selection
  const handleAvatarSelect = useCallback((avatar: AvatarAsset) => {
    setSelectedAvatar(avatar);
    selectAvatar(avatar);
    onAvatarChange?.(avatar);
  }, [selectAvatar, onAvatarChange]);

  return {
    selectedAvatar,
    availableAvatars,
    selectAvatar: handleAvatarSelect,
    worldId: currentWorld.id
  };
};

// ============================================
// AVATAR DISPLAY
// ============================================

export const AvatarDisplay: React.FC<AvatarDisplayProps> = ({
  avatar,
  size = 'md',
  variant,
  animated = true,
  className = ''
}) => {
  const { currentWorld } = useWorldEngine();

  // Size classes
  const sizeClasses = {
    xs: 'w-8 h-8',
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32'
  };

  // Get visual config based on world
  const getVisualConfig = () => {
    switch (currentWorld.id) {
      case 'boy':
        return {
          border: 'border-2 border-blue-500',
          shadow: 'shadow-lg shadow-blue-500/30',
          glow: currentWorld.visual.colors.glow
        };
      case 'girl':
        return {
          border: 'border-2 border-pink-400',
          shadow: 'shadow-lg shadow-pink-400/30',
          glow: currentWorld.visual.colors.glow
        };
      case 'femboy':
        return {
          border: 'border-2 border-purple-400',
          shadow: 'shadow-lg shadow-purple-400/30',
          glow: currentWorld.visual.colors.glow
        };
    }
  };

  const visualConfig = getVisualConfig();

  return (
    <div
      className={`
        relative rounded-full overflow-hidden
        ${sizeClasses[size]}
        ${visualConfig.border}
        ${animated ? 'transition-all duration-300' : ''}
        ${className}
      `}
      style={{
        boxShadow: animated ? `0 0 20px ${visualConfig.glow}` : undefined
      }}
    >
      <img
        src={avatar.imageUrl}
        alt={avatar.name}
        className="w-full h-full object-cover"
      />
      
      {/* Rarity indicator */}
      {avatar.rarity !== 'common' && (
        <div 
          className={`
            absolute -top-1 -right-1
            w-4 h-4 rounded-full
            ${avatar.rarity === 'legendary' ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
              avatar.rarity === 'epic' ? 'bg-purple-500' :
              'bg-blue-500'}
            ${animated ? 'animate-pulse' : ''}
          `}
        />
      )}
    </div>
  );
};

// ============================================
// AVATAR SELECTOR
// ============================================

export const AvatarSelector: React.FC<AvatarSelectorProps> = ({
  worldId,
  selectedAvatar,
  onSelect,
  ownedOnly = false
}) => {
  const { getWorld, userState } = useWorldEngine();
  const world = getWorld(worldId);
  const avatars = world.assets.avatars;

  // Filter owned avatars if needed
  const displayAvatars = useMemo(() => {
    if (!ownedOnly) return avatars;
    
    return avatars.filter(avatar => {
      // In production, check user ownership
      return avatar.unlock.type === 'free' || 
             userState.ownedStickers.some(s => s.id.includes(avatar.id));
    });
  }, [avatars, ownedOnly, userState]);

  // Group by rarity
  const groupedAvatars = useMemo(() => {
    return {
      legendary: displayAvatars.filter(a => a.rarity === 'legendary'),
      epic: displayAvatars.filter(a => a.rarity === 'epic'),
      rare: displayAvatars.filter(a => a.rarity === 'rare'),
      common: displayAvatars.filter(a => a.rarity === 'common')
    };
  }, [displayAvatars]);

  return (
    <div className="space-y-6">
      {Object.entries(groupedAvatars).map(([rarity, rarityAvatars]) => (
        rarityAvatars.length > 0 && (
          <div key={rarity}>
            <h4 className={`
              text-sm font-bold mb-3 capitalize
              ${rarity === 'legendary' ? 'text-yellow-400' :
                rarity === 'epic' ? 'text-purple-400' :
                rarity === 'rare' ? 'text-blue-400' :
                'text-gray-400'}
            `}>
              {rarity}
            </h4>
            
            <div className="grid grid-cols-4 gap-3">
              {rarityAvatars.map(avatar => (
                <button
                  key={avatar.id}
                  onClick={() => onSelect(avatar)}
                  className={`
                    relative rounded-xl p-2
                    ${selectedAvatar?.id === avatar.id 
                      ? 'ring-2 ring-offset-2 ring-offset-slate-900' 
                      : 'hover:scale-105'}
                    transition-all duration-200
                  `}
                  style={{
                    ringColor: world.visual.colors.primary
                  }}
                >
                  <div className="aspect-square rounded-lg overflow-hidden">
                    <img
                      src={avatar.thumbnailUrl}
                      alt={avatar.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <p className="text-xs text-center mt-1 truncate">
                    {avatar.name}
                  </p>
                  
                  {selectedAvatar?.id === avatar.id && (
                    <div 
                      className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                      style={{ backgroundColor: world.visual.colors.primary }}
                    >
                      ✓
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )
      ))}
    </div>
  );
};

// ============================================
// AVATAR WITH FRAME
// ============================================

interface AvatarWithFrameProps {
  avatar: AvatarAsset;
  frame?: string;
  size?: 'sm' | 'md' | 'lg';
  showBadges?: boolean;
  badges?: string[];
  level?: number;
}

export const AvatarWithFrame: React.FC<AvatarWithFrameProps> = ({
  avatar,
  frame,
  size = 'md',
  showBadges = true,
  badges = [],
  level
}) => {
  const { currentWorld } = useWorldEngine();

  // Size configs
  const sizeConfig = {
    sm: { avatar: 'w-12 h-12', frame: 'w-16 h-16', badge: 'w-4 h-4' },
    md: { avatar: 'w-20 h-20', frame: 'w-28 h-28', badge: 'w-6 h-6' },
    lg: { avatar: 'w-32 h-32', frame: 'w-40 h-40', badge: 'w-8 h-8' }
  };

  const config = sizeConfig[size];

  return (
    <div className={`relative inline-block ${config.frame}`}>
      {/* Frame */}
      {frame && (
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: `url(${frame}) center/contain no-repeat`,
            filter: `drop-shadow(0 0 10px ${currentWorld.visual.colors.glow})`
          }}
        />
      )}

      {/* Avatar */}
      <div 
        className={`
          absolute inset-2 rounded-full overflow-hidden
          border-2
        `}
        style={{ borderColor: currentWorld.visual.colors.primary }}
      >
        <img
          src={avatar.imageUrl}
          alt={avatar.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Badges */}
      {showBadges && badges.length > 0 && (
        <div className="absolute -bottom-1 -right-1 flex -space-x-2">
          {badges.slice(0, 3).map((badge, i) => (
            <div
              key={i}
              className={`${config.badge} rounded-full bg-slate-800 border-2 border-slate-700`}
              title={badge}
            />
          ))}
        </div>
      )}

      {/* Level Badge */}
      {level && (
        <div 
          className="absolute -top-1 -left-1 px-1.5 py-0.5 rounded-full text-xs font-bold"
          style={{ 
            backgroundColor: currentWorld.visual.colors.primary,
            color: currentWorld.visual.colors.text.primary
          }}
        >
          {level}
        </div>
      )}
    </div>
  );
};

export default AvatarEngine;
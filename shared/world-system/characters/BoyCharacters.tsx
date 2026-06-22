/**
 * HOXBOX - Boy World Premium Anime Character System
 * 
 * Visual Style: Premium Anime Boy
 * - Clean Dark Aesthetic
 * - Blue Electric Neon
 * - Modern Professional Look
 * - Similar quality to Discord Nitro / Valorant cosmetics
 */

import React, { useState } from 'react';

// ============================================
// BOY WORLD CHARACTER DEFINITIONS
// ============================================

export interface BoyCharacter {
  id: string;
  name: string;
  nameAr: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
  descriptionAr: string;
  price?: number;
  unlockRequirement?: string;
  defaultOutfit: string;
  outfits: BoyOutfit[];
  expressions: BoyExpression[];
  animations: string[];
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
  };
}

export interface BoyOutfit {
  id: string;
  name: string;
  nameAr: string;
  primaryColor: string;
  secondaryColor: string;
  previewGradient: string;
}

export interface BoyExpression {
  id: string;
  name: string;
  nameAr: string;
  emotion: 'neutral' | 'happy' | 'cool' | 'determined' | 'smirk';
}

// ============================================
// BOY WORLD CHARACTER CATALOG
// ============================================

export const BOY_CHARACTERS: BoyCharacter[] = [
  {
    id: 'blaze_knight',
    name: 'Blaze Knight',
    nameAr: 'فارس炽热',
    rarity: 'legendary',
    description: 'Elite warrior with blazing fire powers',
    descriptionAr: 'محارب نخبة بقوة نارية مشتعلة',
    price: 5000,
    defaultOutfit: 'blaze_armor',
    outfits: [
      { id: 'blaze_armor', name: 'Blaze Armor', nameAr: 'درع مشتعل', primaryColor: '#FF4500', secondaryColor: '#FFD700', previewGradient: 'linear-gradient(135deg, #FF4500, #FFD700)' },
      { id: 'dark_inferno', name: 'Dark Inferno', nameAr: 'جحيم مظلم', primaryColor: '#1a1a2e', secondaryColor: '#FF4500', previewGradient: 'linear-gradient(135deg, #1a1a2e, #FF4500)' },
      { id: 'neon_fury', name: 'Neon Fury', nameAr: 'غضب نيون', primaryColor: '#00D4FF', secondaryColor: '#FF4500', previewGradient: 'linear-gradient(135deg, #00D4FF, #FF4500)' }
    ],
    expressions: [
      { id: 'blaze_neutral', name: 'Fierce', nameAr: 'عنيف', emotion: 'neutral' },
      { id: 'blaze_happy', name: 'Victorious', nameAr: 'منتصر', emotion: 'happy' },
      { id: 'blaze_determined', name: 'Burning Resolve', nameAr: 'عزيمة مشتعلة', emotion: 'determined' }
    ],
    animations: ['fire-pulse', 'ember-rise', 'flame-sweep', 'inferno-burst'],
    colors: { primary: '#FF4500', secondary: '#FFD700', accent: '#FF6B35', glow: 'rgba(255, 69, 0, 0.6)' }
  },
  {
    id: 'shadow_striker',
    name: 'Shadow Striker',
    nameAr: 'ضارم الظل',
    rarity: 'epic',
    description: 'Mysterious ninja with shadow abilities',
    descriptionAr: 'نينجا غامض بقدرات الظل',
    price: 3000,
    defaultOutfit: 'shadow_garb',
    outfits: [
      { id: 'shadow_garb', name: 'Shadow Garb', nameAr: 'ثوب الظل', primaryColor: '#1a1a2e', secondaryColor: '#00D4FF', previewGradient: 'linear-gradient(135deg, #1a1a2e, #00D4FF)' },
      { id: 'midnight_edge', name: 'Midnight Edge', nameAr: 'حد منتصف الليل', primaryColor: '#0d0d1a', secondaryColor: '#8B5CF6', previewGradient: 'linear-gradient(135deg, #0d0d1a, #8B5CF6)' }
    ],
    expressions: [
      { id: 'shadow_neutral', name: 'Silent', nameAr: 'صامت', emotion: 'neutral' },
      { id: 'shadow_strike', name: 'Strike Ready', nameAr: 'جاهز للضرب', emotion: 'cool' }
    ],
    animations: ['shadow-dash', 'stealth-fade', 'kunai-spin', 'silence'],
    colors: { primary: '#1a1a2e', secondary: '#00D4FF', accent: '#4FD1C5', glow: 'rgba(0, 212, 255, 0.5)' }
  },
  {
    id: 'cyber_ace',
    name: 'Cyber Ace',
    nameAr: 'أيس الحاسوب',
    rarity: 'epic',
    description: 'High-tech warrior from the digital realm',
    descriptionAr: 'محارب تقني عالي التقنية من عالم رقمي',
    price: 3500,
    defaultOutfit: 'cyber_suit',
    outfits: [
      { id: 'cyber_suit', name: 'Cyber Suit', nameAr: 'بدلة سيبر', primaryColor: '#00D4FF', secondaryColor: '#0066FF', previewGradient: 'linear-gradient(135deg, #00D4FF, #0066FF)' },
      { id: 'neon_matrix', name: 'Neon Matrix', nameAr: 'مصفوفة نيون', primaryColor: '#00FF41', secondaryColor: '#00D4FF', previewGradient: 'linear-gradient(135deg, #00FF41, #00D4FF)' }
    ],
    expressions: [
      { id: 'cyber_scan', name: 'Scanning', nameAr: 'فحص', emotion: 'neutral' },
      { id: 'cyber_alert', name: 'Alert Mode', nameAr: 'وضع التنبيه', emotion: 'determined' }
    ],
    animations: ['data-stream', 'glitch-effect', 'holo-project', 'firewall'],
    colors: { primary: '#00D4FF', secondary: '#0066FF', accent: '#00FF41', glow: 'rgba(0, 212, 255, 0.7)' }
  },
  {
    id: 'storm_captain',
    name: 'Storm Captain',
    nameAr: 'قبطان العاصفة',
    rarity: 'rare',
    description: 'Commander of lightning storms',
    descriptionAr: 'قائد عواصف البرق',
    price: 1500,
    defaultOutfit: 'storm_armor',
    outfits: [
      { id: 'storm_armor', name: 'Storm Armor', nameAr: 'درع العاصفة', primaryColor: '#3B82F6', secondaryColor: '#8B5CF6', previewGradient: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }
    ],
    expressions: [
      { id: 'storm_calm', name: 'Calm', nameAr: 'هادئ', emotion: 'neutral' },
      { id: 'storm_thunder', name: 'Thunder', nameAr: 'رعد', emotion: 'determined' }
    ],
    animations: ['lightning-bolt', 'thunder-crash', 'wind-gust', 'rain-patter'],
    colors: { primary: '#3B82F6', secondary: '#8B5CF6', accent: '#FBBF24', glow: 'rgba(59, 130, 246, 0.6)' }
  },
  {
    id: 'frost_guardian',
    name: 'Frost Guardian',
    nameAr: 'حارس الصقيع',
    rarity: 'common',
    description: 'Protector of the northern ice lands',
    descriptionAr: 'حامي أرض الجليد الشمالية',
    price: 800,
    defaultOutfit: 'ice_armor',
    outfits: [
      { id: 'ice_armor', name: 'Ice Armor', nameAr: 'درع جليدي', primaryColor: '#E0F2FE', secondaryColor: '#0EA5E9', previewGradient: 'linear-gradient(135deg, #E0F2FE, #0EA5E9)' }
    ],
    expressions: [
      { id: 'frost_neutral', name: 'Icy', nameAr: 'متجمد', emotion: 'neutral' },
      { id: 'frost_freeze', name: 'Freeze', nameAr: 'تجمد', emotion: 'determined' }
    ],
    animations: ['crystal-form', 'ice-shard', 'frost-aura', 'blizzard'],
    colors: { primary: '#E0F2FE', secondary: '#0EA5E9', accent: '#38BDF8', glow: 'rgba(224, 242, 254, 0.6)' }
  }
];

// ============================================
// BOY WORLD ANIMATED CHARACTER COMPONENT
// ============================================

interface BoyCharacterAvatarProps {
  characterId: string;
  expression?: string;
  outfit?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  className?: string;
}

export const BoyCharacterAvatar: React.FC<BoyCharacterAvatarProps> = ({
  characterId,
  size = 'md',
  animated = true,
  className = ''
}) => {
  const character = BOY_CHARACTERS.find(c => c.id === characterId);
  
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48'
  };

  if (!character) {
    return <div className={`${sizeClasses[size]} bg-slate-800 rounded-xl`} />;
  }

  const defaultOutfit = character.outfits[0];

  return (
    <div 
      className={`relative ${sizeClasses[size]} ${animated ? 'animate-pulse' : ''} ${className}`}
      style={{
        background: defaultOutfit.previewGradient,
        borderRadius: '16px',
        boxShadow: `0 0 20px ${character.colors.glow}`
      }}
    >
      {/* Character silhouette SVG */}
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full p-2"
        style={{ filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.3))' }}
      >
        {/* Head */}
        <circle cx="50" cy="30" r="18" fill={defaultOutfit.secondaryColor} />
        {/* Eyes */}
        <ellipse cx="44" cy="28" rx="4" ry="5" fill="#fff" />
        <ellipse cx="56" cy="28" rx="4" ry="5" fill="#fff" />
        <circle cx="44" cy="29" r="2" fill={character.colors.primary} />
        <circle cx="56" cy="29" r="2" fill={character.colors.primary} />
        {/* Body */}
        <path 
          d="M30 50 L50 45 L70 50 L65 80 L35 80 Z" 
          fill={defaultOutfit.primaryColor}
        />
        {/* Armor detail */}
        <path 
          d="M40 55 L50 52 L60 55 L58 70 L42 70 Z" 
          fill={defaultOutfit.secondaryColor}
          opacity="0.8"
        />
        {/* Shoulder pads */}
        <ellipse cx="28" cy="52" rx="8" ry="5" fill={character.colors.accent} />
        <ellipse cx="72" cy="52" rx="8" ry="5" fill={character.colors.accent} />
      </svg>
      
      {/* Rarity badge */}
      <div 
        className="absolute -top-1 -right-1 px-2 py-0.5 rounded-full text-xs font-bold text-white"
        style={{ background: getRarityGradient(character.rarity) }}
      >
        {character.rarity.charAt(0).toUpperCase()}
      </div>
      
      {/* Glow effect */}
      {animated && (
        <div 
          className="absolute inset-0 rounded-2xl"
          style={{
            background: `radial-gradient(circle, ${character.colors.glow} 0%, transparent 70%)`,
            animation: 'pulse 2s infinite'
          }}
        />
      )}
    </div>
  );
};

// ============================================
// BOY WORLD REACTION STICKERS
// ============================================

export interface BoyReactionSticker {
  id: string;
  name: string;
  nameAr: string;
  iconSvg: string;
  animation: 'fire-pulse' | 'energy-burst' | 'lightning-flash' | 'cool-shake' | 'power-charge';
  characterId: string;
  color: string;
}

export const BOY_REACTION_STICKERS: BoyReactionSticker[] = [
  { id: 'blaze_fire', name: 'Blaze Fire', nameAr: 'نار مشتعلة', iconSvg: 'M12 2L8 12L2 8L12 14L8 22L12 16L18 22L14 14L22 8L16 12Z', animation: 'fire-pulse', characterId: 'blaze_knight', color: '#FF4500' },
  { id: 'shadow_strike', name: 'Shadow Strike', nameAr: 'ضربة ظل', iconSvg: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z', animation: 'energy-burst', characterId: 'shadow_striker', color: '#00D4FF' },
  { id: 'cyber_data', name: 'Cyber Data', nameAr: 'بيانات سيبر', iconSvg: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93z', animation: 'power-charge', characterId: 'cyber_ace', color: '#00FF41' },
  { id: 'storm_thunder', name: 'Storm Thunder', nameAr: 'رعد عاصفة', iconSvg: 'M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9', animation: 'lightning-flash', characterId: 'storm_captain', color: '#3B82F6' },
  { id: 'frost_shatter', name: 'Frost Shatter', nameAr: 'تحطيم جليد', iconSvg: 'M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z', animation: 'cool-shake', characterId: 'frost_guardian', color: '#E0F2FE' },
  { id: 'power_up', name: 'Power Up', nameAr: 'تعزيز القوة', iconSvg: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z', animation: 'energy-burst', characterId: 'blaze_knight', color: '#FFD700' },
  { id: 'victory_pose', name: 'Victory Pose', nameAr: 'وضعية النصر', iconSvg: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z', animation: 'power-charge', characterId: 'blaze_knight', color: '#FF4500' },
  { id: 'ready_fight', name: 'Ready to Fight', nameAr: 'جاهز للقتال', iconSvg: 'M14.5 2.5c0 1.5-1.5 3-3 3.5l-6 6c-1 1-1 2.5 0 3.5l3 3c1 1 2.5 1 3.5 0l6-6c.5-1.5 2-3 3.5-3l-4-4z', animation: 'fire-pulse', characterId: 'shadow_striker', color: '#1a1a2e' }
];

// ============================================
// BOY WORLD CHARACTER CARD COMPONENT
// ============================================

interface BoyCharacterCardProps {
  character: BoyCharacter;
  onSelect?: () => void;
  onPurchase?: () => void;
  owned?: boolean;
  className?: string;
}

export const BoyCharacterCard: React.FC<BoyCharacterCardProps> = ({
  character,
  onSelect,
  onPurchase,
  owned = false,
  className = ''
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const defaultOutfit = character.outfits[0];

  return (
    <div 
      className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ${className}`}
      style={{
        background: defaultOutfit.previewGradient,
        boxShadow: isHovered ? `0 0 30px ${character.colors.glow}` : `0 4px 20px rgba(0,0,0,0.3)`
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={owned ? onSelect : onPurchase}
    >
      {/* Background glow */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${character.colors.glow}, transparent 60%)`
        }}
      />
      
      {/* Content */}
      <div className="relative p-4">
        {/* Rarity indicator */}
        <div 
          className="absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold text-white"
          style={{ background: getRarityGradient(character.rarity) }}
        >
          {character.rarity.toUpperCase()}
        </div>
        
        {/* Character Avatar */}
        <div className="flex justify-center mb-3">
          <BoyCharacterAvatar 
            characterId={character.id} 
            size="lg"
            animated={isHovered}
          />
        </div>
        
        {/* Character Info */}
        <h3 className="text-white font-bold text-center mb-1">{character.name}</h3>
        <p className="text-white/70 text-xs text-center mb-2">{character.nameAr}</p>
        
        {/* Price or Owned badge */}
        {owned ? (
          <div className="flex justify-center">
            <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
              Owned
            </span>
          </div>
        ) : (
          <div className="flex justify-center items-center gap-1">
            <span className="text-yellow-400 text-lg">💰</span>
            <span className="text-white font-bold">{character.price}</span>
          </div>
        )}
      </div>
      
      {/* Hover animation overlay */}
      {isHovered && (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to top, ${character.colors.primary}40, transparent)`,
            animation: 'fadeIn 0.3s ease-out'
          }}
        />
      )}
    </div>
  );
};

// ============================================
// HELPER FUNCTIONS
// ============================================

function getRarityColor(rarity: string): string {
  switch (rarity) {
    case 'legendary': return '#FFD700';
    case 'epic': return '#8B5CF6';
    case 'rare': return '#3B82F6';
    default: return '#6B7280';
  }
}

function getRarityGradient(rarity: string): string {
  switch (rarity) {
    case 'legendary': return 'linear-gradient(135deg, #FFD700, #FFA500)';
    case 'epic': return 'linear-gradient(135deg, #8B5CF6, #A855F7)';
    case 'rare': return 'linear-gradient(135deg, #3B82F6, #60A5FA)';
    default: return 'linear-gradient(135deg, #6B7280, #9CA3AF)';
  }
}

export default {
  BOY_CHARACTERS,
  BOY_REACTION_STICKERS,
  BoyCharacterAvatar,
  BoyCharacterCard
};
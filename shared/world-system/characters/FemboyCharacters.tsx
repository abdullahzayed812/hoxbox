/**
 * HOXBOX - Femboy World Premium Anime Character System
 * 
 * Visual Style: Anime Catboy / Neko Style
 * - Black + Purple + Neon Palette
 * - Soft Goth aesthetic
 * - Cute expressive face
 * - Cat ears and themed accessories
 * - Animated character system
 * - Purchasable skins and sticker packs
 */

import React, { useState } from 'react';

// ============================================
// FEMBOY WORLD CHARACTER DEFINITIONS
// ============================================

export interface FemboyCharacter {
  id: string;
  name: string;
  nameAr: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
  descriptionAr: string;
  price?: number;
  defaultOutfit: string;
  outfits: FemboyOutfit[];
  expressions: FemboyExpression[];
  animations: string[];
  accessories: string[];
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    gradient: string;
  };
}

export interface FemboyOutfit {
  id: string;
  name: string;
  nameAr: string;
  primaryColor: string;
  secondaryColor: string;
  previewGradient: string;
  accessories: string[];
}

export interface FemboyExpression {
  id: string;
  name: string;
  nameAr: string;
  emotion: 'cute' | 'smirk' | 'sleepy' | 'excited' | 'UwU';
}

// ============================================
// FEMBOY WORLD CHARACTER CATALOG
// ============================================

export const FEMBOY_CHARACTERS: FemboyCharacter[] = [
  {
    id: 'neko_prince',
    name: 'Neko Prince',
    nameAr: 'أمير نيكو',
    rarity: 'legendary',
    description: 'Royal catboy from the neon kingdom with mystical powers',
    descriptionAr: 'أمير قط من مملكة النيون بقوة سحرية غامضة',
    price: 5000,
    defaultOutfit: 'royal_neko',
    outfits: [
      { id: 'royal_neko', name: 'Royal Neko', nameAr: 'نيكو ملكي', primaryColor: '#8B5CF6', secondaryColor: '#A855F7', previewGradient: 'linear-gradient(135deg, #8B5CF6, #A855F7)', accessories: ['crown-ears', 'royal-collar', 'tail-ribbon'] },
      { id: 'dark_gentleman', name: 'Dark Gentleman', nameAr: 'فارس الظلام', primaryColor: '#1a1a2e', secondaryColor: '#8B5CF6', previewGradient: 'linear-gradient(135deg, #1a1a2e, #8B5CF6)', accessories: ['top-hat', ' monocle', 'cane'] },
      { id: 'cyber_neko', name: 'Cyber Neko', nameAr: 'نيكو سيبر', primaryColor: '#00FF41', secondaryColor: '#8B5CF6', previewGradient: 'linear-gradient(135deg, #00FF41, #8B5CF6)', accessories: ['cyber-ears', 'led-collar', 'holographic-tail'] }
    ],
    expressions: [
      { id: 'neko_UwU', name: 'UwU', nameAr: 'أو أو', emotion: 'UwU' },
      { id: 'neko_sleepy', name: 'Sleepy', nameAr: 'نعسان', emotion: 'sleepy' },
      { id: 'neko_excited', name: 'Excited!', nameAr: 'متحمس!', emotion: 'excited' },
      { id: 'neko_smirk', name: 'Smirk', nameAr: 'ابتسامة', emotion: 'smirk' }
    ],
    animations: ['tail-wag', 'ear-twitch', 'paw-wave', 'nya~', 'sleepy-yawn'],
    accessories: ['cat-ears', 'tail', 'collar-bell', 'bowtie'],
    colors: { primary: '#8B5CF6', secondary: '#A855F7', accent: '#EC4899', glow: 'rgba(139, 92, 246, 0.6)', gradient: 'linear-gradient(135deg, #8B5CF6, #A855F7, #EC4899)' }
  },
  {
    id: 'shadow_cat',
    name: 'Shadow Cat',
    nameAr: ' قط الظل',
    rarity: 'epic',
    description: 'Mysterious catboy who walks between light and dark',
    descriptionAr: 'قط غامض يمشي بين الضوء والظلام',
    price: 3000,
    defaultOutfit: 'shadow_form',
    outfits: [
      { id: 'shadow_form', name: 'Shadow Form', nameAr: 'شكل الظل', primaryColor: '#1a1a2e', secondaryColor: '#8B5CF6', previewGradient: 'linear-gradient(135deg, #1a1a2e, #8B5CF6)', accessories: ['shadow-cloak', 'ghost-tail'] },
      { id: 'phantom_paws', name: 'Phantom Paws', nameAr: 'أذرع الشبح', primaryColor: '#2d2d44', secondaryColor: '#00D4FF', previewGradient: 'linear-gradient(135deg, #2d2d44, #00D4FF)', accessories: ['ethereal-ears', 'glow-paws'] }
    ],
    expressions: [
      { id: 'shadow_sneaky', name: 'Sneaky', nameAr: 'مخادع', emotion: 'smirk' },
      { id: 'shadow_UwU', name: 'Silent UwU', nameAr: 'أو أو صامت', emotion: 'UwU' },
      { id: 'shadow_cute', name: 'Creepy Cute', nameAr: 'جميل غريب', emotion: 'cute' }
    ],
    animations: ['vanish', 'shadow-prowl', 'creep-crawl', 'ghost-paw'],
    accessories: ['shadow-cloak', 'glowing-eyes', 'phantom-tail'],
    colors: { primary: '#1a1a2e', secondary: '#8B5CF6', accent: '#00D4FF', glow: 'rgba(139, 92, 246, 0.5)', gradient: 'linear-gradient(135deg, #1a1a2e, #8B5CF6, #00D4FF)' }
  },
  {
    id: 'aurora_cat',
    name: 'Aurora Cat',
    nameAr: 'قطة أورورا',
    rarity: 'epic',
    description: 'Magical catboy who controls rainbow aurora energy',
    descriptionAr: 'قط سحري يتحكم بطاقة أورورا قوس قزح',
    price: 3500,
    defaultOutfit: 'aurora_form',
    outfits: [
      { id: 'aurora_form', name: 'Aurora Form', nameAr: 'شكل أورورا', primaryColor: '#E0C3FC', secondaryColor: '#8EC5FC', previewGradient: 'linear-gradient(135deg, #E0C3FC, #8EC5FC)', accessories: ['aurora-ears', 'rainbow-tail'] },
      { id: 'galaxy_neko', name: 'Galaxy Neko', nameAr: 'نيكو المجرة', primaryColor: '#0f0c29', secondaryColor: '#302b63', previewGradient: 'linear-gradient(135deg, #0f0c29, #302b63)', accessories: ['star-ears', 'galaxy-collar'] }
    ],
    expressions: [
      { id: 'aurora_dream', name: 'Dreamy', nameAr: 'حالم', emotion: 'sleepy' },
      { id: 'aurora_excited', name: 'Aurora!', nameAr: 'أورورا!', emotion: 'excited' },
      { id: 'aurora_cute', name: 'Sparkly', nameAr: 'لامع', emotion: 'cute' }
    ],
    animations: ['rainbow-shimmer', 'star-fall', 'aurora-wave', 'galaxy-spin'],
    accessories: ['star-ears', 'galaxy-tail', 'sparkle-magic'],
    colors: { primary: '#E0C3FC', secondary: '#8EC5FC', accent: '#F472B6', glow: 'rgba(224, 195, 252, 0.6)', gradient: 'linear-gradient(135deg, #E0C3FC, #8EC5FC, #F472B6)' }
  },
  {
    id: 'velvet_paws',
    name: 'Velvet Paws',
    nameAr: 'أذرع مخملية',
    rarity: 'rare',
    description: 'Soft and cuddly catboy with velvet fur aesthetic',
    descriptionAr: 'قط ناعم وقابل للعناق بطابع فرو مخملي',
    price: 1500,
    defaultOutfit: 'velvet_form',
    outfits: [
      { id: 'velvet_form', name: 'Velvet Form', nameAr: 'شكل مخملي', primaryColor: '#9F5F9F', secondaryColor: '#DDA0DD', previewGradient: 'linear-gradient(135deg, #9F5F9F, #DDA0DD)', accessories: ['fluffy-ears', 'ribbon-collar'] },
      { id: 'satin_dream', name: 'Satin Dream', nameAr: 'حلم ساتان', primaryColor: '#E6E6FA', secondaryColor: '#9370DB', previewGradient: 'linear-gradient(135deg, #E6E6FA, #9370DB)', accessories: ['silk-bow', 'pearl-collar'] }
    ],
    expressions: [
      { id: 'velvet_cute', name: 'Soft', nameAr: 'ناعم', emotion: 'cute' },
      { id: 'velvet_sleepy', name: 'Cozy', nameAr: 'مريح', emotion: 'sleepy' },
      { id: 'velvet_UwU', name: 'Comfy UwU', nameAr: 'راحة أو', emotion: 'UwU' }
    ],
    animations: ['purr-vibrate', 'fluff-up', 'sleepy-float', 'cozy-snuggle'],
    accessories: ['fluffy-ears', 'sleep-hat', 'blanket-tail'],
    colors: { primary: '#9F5F9F', secondary: '#DDA0DD', accent: '#E6E6FA', glow: 'rgba(221, 160, 221, 0.5)', gradient: 'linear-gradient(135deg, #9F5F9F, #DDA0DD, #E6E6FA)' }
  },
  {
    id: 'pumpkin_kitty',
    name: 'Pumpkin Kitty',
    nameAr: 'كيتي اليقطين',
    rarity: 'common',
    description: 'Cute seasonal catboy with autumn vibes',
    descriptionAr: 'قط موسمي لطيف بأجواء الخريف',
    price: 800,
    defaultOutfit: 'pumpkin_form',
    outfits: [
      { id: 'pumpkin_form', name: 'Pumpkin Form', nameAr: 'شكل اليقطين', primaryColor: '#FF7518', secondaryColor: '#8B4513', previewGradient: 'linear-gradient(135deg, #FF7518, #8B4513)', accessories: ['leaf-ears', 'scarf-tail'] }
    ],
    expressions: [
      { id: 'pumpkin_cute', name: 'Autumn', nameAr: 'خريفي', emotion: 'cute' },
      { id: 'pumpkin_UwU', name: 'Spooky UwU', nameAr: 'أو مخيف', emotion: 'UwU' },
      { id: 'pumpkin_smirk', name: 'Sneaky', nameAr: 'مخادع', emotion: 'smirk' }
    ],
    animations: ['leaf-fall', 'pumpkin-roll', 'autumn-spin', 'harvest-dance'],
    accessories: ['leaf-hat', 'candy-corn', 'harvest-collar'],
    colors: { primary: '#FF7518', secondary: '#8B4513', accent: '#FFD700', glow: 'rgba(255, 117, 24, 0.5)', gradient: 'linear-gradient(135deg, #FF7518, #8B4513, #FFD700)' }
  }
];

// ============================================
// FEMBOY WORLD ANIMATED CHARACTER COMPONENT
// ============================================

interface FemboyCharacterAvatarProps {
  characterId: string;
  expression?: string;
  outfit?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  className?: string;
}

export const FemboyCharacterAvatar: React.FC<FemboyCharacterAvatarProps> = ({
  characterId,
  size = 'md',
  animated = true,
  className = ''
}) => {
  const character = FEMBOY_CHARACTERS.find(c => c.id === characterId);
  
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48'
  };

  if (!character) {
    return <div className={`${sizeClasses[size]} bg-purple-900 rounded-full`} />;
  }

  const defaultOutfit = character.outfits[0];

  return (
    <div 
      className={`relative ${sizeClasses[size]} ${animated ? 'animate-bounce' : ''} ${className}`}
      style={{
        background: defaultOutfit.previewGradient,
        borderRadius: '50% 50% 45% 45%',
        boxShadow: `0 0 25px ${character.colors.glow}`
      }}
    >
      {/* Cat face SVG */}
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full"
      >
        {/* Face */}
        <ellipse cx="50" cy="55" rx="40" ry="35" fill="#2d2d44" />
        
        {/* Cat ears */}
        <polygon points="15,35 25,5 40,35" fill={defaultOutfit.primaryColor} />
        <polygon points="85,35 75,5 60,35" fill={defaultOutfit.primaryColor} />
        <polygon points="20,32 27,12 37,32" fill="#FFB6C1" />
        <polygon points="80,32 73,12 63,32" fill="#FFB6C1" />
        
        {/* Eyes - big and sparkly */}
        <ellipse cx="35" cy="50" rx="12" ry="14" fill="#8B5CF6" />
        <ellipse cx="65" cy="50" rx="12" ry="14" fill="#8B5CF6" />
        <ellipse cx="35" cy="52" rx="6" ry="8" fill="#000" />
        <ellipse cx="65" cy="52" rx="6" ry="8" fill="#000" />
        <circle cx="38" cy="48" r="3" fill="#fff" />
        <circle cx="68" cy="48" r="3" fill="#fff" />
        
        {/* Nose */}
        <ellipse cx="50" cy="62" rx="4" ry="3" fill="#FFB6C1" />
        
        {/* Mouth */}
        <path d="M42 68 Q50 74 58 68" stroke="#FFB6C1" strokeWidth="2" fill="none" />
        
        {/* Whiskers */}
        <line x1="10" y1="55" x2="30" y2="58" stroke="#8B5CF6" strokeWidth="1" />
        <line x1="10" y1="62" x2="30" y2="62" stroke="#8B5CF6" strokeWidth="1" />
        <line x1="90" y1="55" x2="70" y2="58" stroke="#8B5CF6" strokeWidth="1" />
        <line x1="90" y1="62" x2="70" y2="62" stroke="#8B5CF6" strokeWidth="1" />
        
        {/* Blush */}
        <ellipse cx="25" cy="62" rx="8" ry="5" fill="#8B5CF6" opacity="0.4" />
        <ellipse cx="75" cy="62" rx="8" ry="5" fill="#8B5CF6" opacity="0.4" />
      </svg>
      
      {/* Rarity badge */}
      <div 
        className="absolute -top-1 -right-1 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold text-white"
        style={{ background: getRarityGradient(character.rarity) }}
      >
        🐱
      </div>
      
      {/* Tail wag animation */}
      {animated && (
        <div 
          className="absolute -bottom-2 right-0 w-8 h-4"
          style={{
            background: defaultOutfit.primaryColor,
            borderRadius: '0 50% 50% 0',
            animation: 'wag 0.5s infinite alternate'
          }}
        />
      )}
    </div>
  );
};

// ============================================
// FEMBOY WORLD REACTION STICKERS
// ============================================

export interface FemboyReactionSticker {
  id: string;
  name: string;
  nameAr: string;
  iconSvg: string;
  animation: 'nya-cat' | 'sparkle' | 'float' | 'glow' | 'squish';
  characterId: string;
  color: string;
}

export const FEMBOY_REACTION_STICKERS: FemboyReactionSticker[] = [
  { id: 'neko_UwU', name: 'Neko UwU', nameAr: 'نيكو أو', iconSvg: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z', animation: 'squish', characterId: 'neko_prince', color: '#8B5CF6' },
  { id: 'nya_sparkle', name: 'Nya Sparkle', nameAr: 'نيا للمعان', iconSvg: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z', animation: 'sparkle', characterId: 'neko_prince', color: '#A855F7' },
  { id: 'shadow_paws', name: 'Shadow Paws', nameAr: 'أذرع الظل', iconSvg: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5', animation: 'glow', characterId: 'shadow_cat', color: '#00D4FF' },
  { id: 'aurora_glow', name: 'Aurora Glow', nameAr: 'توهج أورورا', iconSvg: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z', animation: 'float', characterId: 'aurora_cat', color: '#8EC5FC' },
  { id: 'velvet_purr', name: 'Velvet Purr', nameAr: 'خرخرة مخملية', iconSvg: 'M3 18v-6a9 9 0 0 1 18 0v6', animation: 'nya-cat', characterId: 'velvet_paws', color: '#DDA0DD' },
  { id: 'pumpkin_spooky', name: 'Pumpkin Spooky', nameAr: 'يقطين مخيف', iconSvg: 'M12 2a10 10 0 0 0-9.95 9.11A10 10 0 0 0 12 22a10 10 0 0 0 9.95-9.11A10 10 0 0 0 12 2z', animation: 'glow', characterId: 'pumpkin_kitty', color: '#FF7518' },
  { id: 'cat_smirk', name: 'Cat Smirk', nameAr: 'ابتسامة قطة', iconSvg: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z', animation: 'squish', characterId: 'neko_prince', color: '#EC4899' },
  { id: 'nya_nya', name: 'Nya~ Nya~', nameAr: 'نيا~ نيا~', iconSvg: 'M12 2l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z', animation: 'sparkle', characterId: 'neko_prince', color: '#8B5CF6' }
];

// ============================================
// FEMBOY WORLD CHARACTER CARD COMPONENT
// ============================================

interface FemboyCharacterCardProps {
  character: FemboyCharacter;
  onSelect?: () => void;
  onPurchase?: () => void;
  owned?: boolean;
  className?: string;
}

export const FemboyCharacterCard: React.FC<FemboyCharacterCardProps> = ({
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
      className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 ${className}`}
      style={{
        background: defaultOutfit.previewGradient,
        boxShadow: isHovered ? `0 0 40px ${character.colors.glow}` : `0 4px 20px rgba(0,0,0,0.3)`
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={owned ? onSelect : onPurchase}
    >
      {/* Dark overlay */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          background: `linear-gradient(180deg, transparent 0%, #1a1a2e 100%)`
        }}
      />
      
      {/* Content */}
      <div className="relative p-5">
        {/* Rarity badge */}
        <div 
          className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg"
          style={{ background: getRarityGradient(character.rarity) }}
        >
          {character.rarity.toUpperCase()}
        </div>
        
        {/* Character Avatar */}
        <div className="flex justify-center mb-4">
          <FemboyCharacterAvatar 
            characterId={character.id} 
            size="xl"
            animated={isHovered}
          />
        </div>
        
        {/* Cat decorations */}
        <div className="absolute top-4 left-4 text-2xl">🐱</div>
        <div className="absolute top-10 right-6 text-xl animate-pulse">✨</div>
        
        {/* Character Info */}
        <h3 className="text-white font-bold text-lg text-center mb-1 drop-shadow-lg">{character.name}</h3>
        <p className="text-white/80 text-sm text-center mb-3">{character.nameAr}</p>
        
        {/* Accessories preview */}
        <div className="flex justify-center gap-2 mb-4">
          {character.accessories.slice(0, 3).map((acc, i) => (
            <span key={i} className="text-2xl">{getAccessoryEmoji(acc)}</span>
          ))}
        </div>
        
        {/* Price or Owned badge */}
        {owned ? (
          <div className="flex justify-center">
            <span className="px-4 py-2 bg-purple-500/30 backdrop-blur-sm text-purple-300 rounded-full text-sm font-bold border border-purple-500/50">
              🐱 Owned 🐱
            </span>
          </div>
        ) : (
          <div className="flex justify-center items-center gap-2">
            <span className="text-2xl">💰</span>
            <span className="text-white font-bold text-xl drop-shadow">{character.price}</span>
          </div>
        )}
      </div>
      
      {/* Hover effect - cat paws */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i}
              className="absolute text-2xl animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.3}s`
              }}
            >
              🐾
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================
// HELPER FUNCTIONS
// ============================================

function getAccessoryEmoji(accessory: string): string {
  const map: Record<string, string> = {
    'cat-ears': '🎀',
    'tail': '🔔',
    'collar-bell': '🎐',
    'bowtie': '🎀',
    'crown-ears': '👑',
    'shadow-cloak': '🖤',
    'star-ears': '⭐',
    'fluffy-ears': '🩷',
    'leaf-ears': '🍂'
  };
  return map[accessory] || '✨';
}

function getRarityGradient(rarity: string): string {
  switch (rarity) {
    case 'legendary': return 'linear-gradient(135deg, #8B5CF6, #EC4899)';
    case 'epic': return 'linear-gradient(135deg, #8B5CF6, #A855F7)';
    case 'rare': return 'linear-gradient(135deg, #A855F7, #00D4FF)';
    default: return 'linear-gradient(135deg, #8B5CF6, #9F5F9F)';
  }
}

export default {
  FEMBOY_CHARACTERS,
  FEMBOY_REACTION_STICKERS,
  FemboyCharacterAvatar,
  FemboyCharacterCard
};
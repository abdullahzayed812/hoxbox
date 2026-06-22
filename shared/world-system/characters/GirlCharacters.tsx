/**
 * HOXBOX - Girl World Premium Anime Character System
 * 
 * Visual Style: Kawaii Anime Girl
 * - Cute Pink Universe
 * - Hello Kitty inspired aesthetic
 * - Soft pink gradients
 * - Cute accessories
 * - Animated stickers
 * - Collectible character packs
 */

import React, { useState } from 'react';

// ============================================
// GIRL WORLD CHARACTER DEFINITIONS
// ============================================

export interface GirlCharacter {
  id: string;
  name: string;
  nameAr: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
  descriptionAr: string;
  price?: number;
  defaultOutfit: string;
  outfits: GirlOutfit[];
  expressions: GirlExpression[];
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

export interface GirlOutfit {
  id: string;
  name: string;
  nameAr: string;
  primaryColor: string;
  secondaryColor: string;
  previewGradient: string;
  accessories: string[];
}

export interface GirlExpression {
  id: string;
  name: string;
  nameAr: string;
  emotion: 'cute' | 'happy' | 'shy' | 'excited' | 'love';
}

// ============================================
// GIRL WORLD CHARACTER CATALOG
// ============================================

export const GIRL_CHARACTERS: GirlCharacter[] = [
  {
    id: 'sakura_princess',
    name: 'Sakura Princess',
    nameAr: 'أميرة ساكورا',
    rarity: 'legendary',
    description: 'The most beautiful princess of the cherry blossom kingdom',
    descriptionAr: 'أجمل أميرة في مملكة زهر الكرز',
    price: 5000,
    defaultOutfit: 'sakura_dress',
    outfits: [
      { id: 'sakura_dress', name: 'Sakura Dress', nameAr: 'فستان ساكورا', primaryColor: '#FFB7C5', secondaryColor: '#FF69B4', previewGradient: 'linear-gradient(135deg, #FFB7C5, #FF69B4)', accessories: ['sakura-flower-crown', 'pink-wings'] },
      { id: 'cherry_dream', name: 'Cherry Dream', nameAr: 'حلم الكرز', primaryColor: '#FF69B4', secondaryColor: '#FF1493', previewGradient: 'linear-gradient(135deg, #FF69B4, #FF1493)', accessories: ['cherry-blossom-hairpin', 'heart-bow'] },
      { id: 'angel_blessing', name: 'Angel Blessing', nameAr: 'بركة الملاك', primaryColor: '#FFE4E1', secondaryColor: '#FFB6C1', previewGradient: 'linear-gradient(135deg, #FFE4E1, #FFB6C1)', accessories: ['halo', 'feather-wings'] }
    ],
    expressions: [
      { id: 'sakura_cute', name: 'Kawaii', nameAr: 'كيوت', emotion: 'cute' },
      { id: 'sakura_happy', name: 'Delighted', nameAr: 'سعيدة', emotion: 'happy' },
      { id: 'sakura_shy', name: 'Shy', nameAr: 'خجولة', emotion: 'shy' },
      { id: 'sakura_excited', name: 'Excited', nameAr: 'متحمسة', emotion: 'excited' }
    ],
    animations: ['petal-fall', 'sparkle-burst', 'love-hearts', 'blossom-spin'],
    accessories: ['sakura-flower', 'pink-bow', 'heart-gem'],
    colors: { primary: '#FFB7C5', secondary: '#FF69B4', accent: '#FF1493', glow: 'rgba(255, 182, 193, 0.6)', gradient: 'linear-gradient(135deg, #FFB7C5, #FF69B4, #FF1493)' }
  },
  {
    id: 'kitty_star',
    name: 'Kitty Star',
    nameAr: 'نجمة كيتتي',
    rarity: 'epic',
    description: 'Magical kitty with star powers from the cosmos',
    descriptionAr: 'قطة سحرية بقوة النجوم من الكون',
    price: 3000,
    defaultOutfit: 'kitty_costume',
    outfits: [
      { id: 'kitty_costume', name: 'Kitty Costume', nameAr: 'بدلة كيتتي', primaryColor: '#FF69B4', secondaryColor: '#FFD700', previewGradient: 'linear-gradient(135deg, #FF69B4, #FFD700)', accessories: ['cat-ears', 'star-collar'] },
      { id: 'meow_magician', name: 'Meow Magician', nameAr: 'ساحرة مياو', primaryColor: '#9B59B6', secondaryColor: '#E91E63', previewGradient: 'linear-gradient(135deg, #9B59B6, #E91E63)', accessories: ['magic-wand', 'witch-hat'] },
      { id: 'starlight_fairy', name: 'Starlight Fairy', nameAr: 'fairy ضوء النجوم', primaryColor: '#E1BEE7', secondaryColor: '#9C27B0', previewGradient: 'linear-gradient(135deg, #E1BEE7, #9C27B0)', accessories: ['fairy-wings', 'star-wand'] }
    ],
    expressions: [
      { id: 'kitty_cute', name: 'Mew~', nameAr: 'ميو~', emotion: 'cute' },
      { id: 'kitty_happy', name: 'Purrfect!', nameAr: 'مثالي!', emotion: 'happy' },
      { id: 'kitty_excited', name: 'So Excited!', nameAr: 'متحمسة جداً!', emotion: 'excited' }
    ],
    animations: ['cat-nod', 'paw-wave', 'star-sparkle', 'twinkle'],
    accessories: ['cat-ears', 'bell-collar', 'fish-toy'],
    colors: { primary: '#FF69B4', secondary: '#FFD700', accent: '#FF1493', glow: 'rgba(255, 105, 180, 0.5)', gradient: 'linear-gradient(135deg, #FF69B4, #FFD700, #FF1493)' }
  },
  {
    id: 'cupcake_queen',
    name: 'Cupcake Queen',
    nameAr: 'ملكة الكب كيك',
    rarity: 'epic',
    description: 'Sweet ruler of the candy kingdom with baking magic',
    descriptionAr: 'حاكمة مملكة الحلوى بسحر الخبز',
    price: 3500,
    defaultOutfit: 'baker_outfit',
    outfits: [
      { id: 'baker_outfit', name: 'Baker Outfit', nameAr: 'بدلة خباز', primaryColor: '#F8BBD9', secondaryColor: '#E91E63', previewGradient: 'linear-gradient(135deg, #F8BBD9, #E91E63)', accessories: ['chef-hat', 'apron'] },
      { id: 'candy_queen', name: 'Candy Queen', nameAr: 'ملكة الحلوى', primaryColor: '#FF69B4', secondaryColor: '#4CAF50', previewGradient: 'linear-gradient(135deg, #FF69B4, #4CAF50)', accessories: ['crown', 'scepter'] },
      { id: 'dessert_fairy', name: 'Dessert Fairy', nameAr: 'fairy الحلويات', primaryColor: '#F48FB1', secondaryColor: '#FF9800', previewGradient: 'linear-gradient(135deg, #F48FB1, #FF9800)', accessories: ['cupcake-wings', 'sprinkle-magic'] }
    ],
    expressions: [
      { id: 'cupcake_happy', name: 'Yummy!', nameAr: 'لذيذ!', emotion: 'happy' },
      { id: 'cupcake_love', name: 'So Sweet!', nameAr: 'حلو جداً!', emotion: 'love' },
      { id: 'cupcake_excited', name: 'Delicious!', nameAr: 'شهي!', emotion: 'excited' }
    ],
    animations: ['sprinkle-burst', 'dough-spin', 'candy-rain', 'frosting-swirl'],
    accessories: ['cupcake-hat', 'candy-wand', 'sprinkle-bag'],
    colors: { primary: '#F8BBD9', secondary: '#E91E63', accent: '#FF9800', glow: 'rgba(248, 187, 217, 0.6)', gradient: 'linear-gradient(135deg, #F8BBD9, #E91E63, #FF9800)' }
  },
  {
    id: 'flower_fairy',
    name: 'Flower Fairy',
    nameAr: 'fairy الزهور',
    rarity: 'rare',
    description: 'Guardian of the magical garden with nature powers',
    descriptionAr: 'حارسة الحديقة السحرية بقوة الطبيعة',
    price: 1500,
    defaultOutfit: 'garden_dress',
    outfits: [
      { id: 'garden_dress', name: 'Garden Dress', nameAr: 'فستان الحديقة', primaryColor: '#E8F5E9', secondaryColor: '#4CAF50', previewGradient: 'linear-gradient(135deg, #E8F5E9, #4CAF50)', accessories: ['flower-crown', 'leaf-wings'] },
      { id: 'rose_queen', name: 'Rose Queen', nameAr: 'ملكة الورد', primaryColor: '#F8BBD9', secondaryColor: '#E91E63', previewGradient: 'linear-gradient(135deg, #F8BBD9, #E91E63)', accessories: ['rose-wand', 'petal-dress'] }
    ],
    expressions: [
      { id: 'flower_cute', name: 'Bloom!', nameAr: 'ازدهار!', emotion: 'cute' },
      { id: 'flower_happy', name: 'So Happy!', nameAr: 'سعيدة جداً!', emotion: 'happy' },
      { id: 'flower_excited', name: 'Nature Power!', nameAr: 'قوة الطبيعة!', emotion: 'excited' }
    ],
    animations: ['petal-dance', 'flower-bloom', 'vine-grow', 'pollinate-sparkle'],
    accessories: ['flower-crown', 'vine-bracelet', 'petal-bag'],
    colors: { primary: '#E8F5E9', secondary: '#4CAF50', accent: '#FF9800', glow: 'rgba(232, 245, 233, 0.6)', gradient: 'linear-gradient(135deg, #E8F5E9, #4CAF50, #8BC34A)' }
  },
  {
    id: 'dream_bubble',
    name: 'Dream Bubble',
    nameAr: 'فقاعة الحلم',
    rarity: 'common',
    description: 'Sweet dream keeper with cloud magic',
    descriptionAr: 'حارسة الأحلام الحلوة بسحر الغيوم',
    price: 800,
    defaultOutfit: 'cloud_dress',
    outfits: [
      { id: 'cloud_dress', name: 'Cloud Dress', nameAr: 'فستان الغيوم', primaryColor: '#E3F2FD', secondaryColor: '#2196F3', previewGradient: 'linear-gradient(135deg, #E3F2FD, #2196F3)', accessories: ['cloud-hat', 'star-clouds'] }
    ],
    expressions: [
      { id: 'dream_cute', name: 'Sleepy', nameAr: 'نعسانة', emotion: 'cute' },
      { id: 'dream_happy', name: 'Dreamy', nameAr: 'حالمة', emotion: 'happy' },
      { id: 'dream_love', name: 'Peaceful', nameAr: 'هادئة', emotion: 'love' }
    ],
    animations: ['cloud-float', 'star-twinkle', 'dream-spin', 'sleep-zzz'],
    accessories: ['moon-hat', 'star-clouds', 'pajamas'],
    colors: { primary: '#E3F2FD', secondary: '#2196F3', accent: '#64B5F6', glow: 'rgba(227, 242, 253, 0.6)', gradient: 'linear-gradient(135deg, #E3F2FD, #2196F3, #64B5F6)' }
  }
];

// ============================================
// GIRL WORLD ANIMATED CHARACTER COMPONENT
// ============================================

interface GirlCharacterAvatarProps {
  characterId: string;
  expression?: string;
  outfit?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  className?: string;
}

export const GirlCharacterAvatar: React.FC<GirlCharacterAvatarProps> = ({
  characterId,
  size = 'md',
  animated = true,
  className = ''
}) => {
  const character = GIRL_CHARACTERS.find(c => c.id === characterId);
  
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48'
  };

  if (!character) {
    return <div className={`${sizeClasses[size]} bg-pink-100 rounded-full`} />;
  }

  const defaultOutfit = character.outfits[0];

  return (
    <div 
      className={`relative ${sizeClasses[size]} ${animated ? 'animate-bounce' : ''} ${className}`}
      style={{
        background: defaultOutfit.previewGradient,
        borderRadius: '50%',
        boxShadow: `0 0 25px ${character.colors.glow}`
      }}
    >
      {/* Cute face SVG */}
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full"
      >
        {/* Face circle */}
        <circle cx="50" cy="50" r="45" fill="#FFE4E1" />
        
        {/* Big sparkly eyes */}
        <ellipse cx="35" cy="45" rx="12" ry="14" fill="#fff" />
        <ellipse cx="65" cy="45" rx="12" ry="14" fill="#fff" />
        <circle cx="38" cy="44" r="8" fill="#4A4A4A" />
        <circle cx="68" cy="44" r="8" fill="#4A4A4A" />
        <circle cx="40" cy="42" r="3" fill="#fff" />
        <circle cx="70" cy="42" r="3" fill="#fff" />
        
        {/* Blush */}
        <ellipse cx="25" cy="58" rx="10" ry="6" fill="#FFB6C1" opacity="0.6" />
        <ellipse cx="75" cy="58" rx="10" ry="6" fill="#FFB6C1" opacity="0.6" />
        
        {/* Cute smile */}
        <path d="M40 65 Q50 75 60 65" stroke="#4A4A4A" strokeWidth="3" fill="none" strokeLinecap="round" />
        
        {/* Accessory */}
        <circle cx="75" cy="20" r="8" fill={character.colors.accent} />
        <path d="M72 18 L78 22 M72 22 L78 18" stroke="#fff" strokeWidth="2" />
      </svg>
      
      {/* Rarity badge with heart */}
      <div 
        className="absolute -top-1 -right-1 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold text-white"
        style={{ background: getRarityGradient(character.rarity) }}
      >
        ❤️
      </div>
      
      {/* Sparkle effects */}
      {animated && (
        <>
          <div className="absolute -top-2 left-1/2 w-2 h-2 bg-white rounded-full animate-ping" />
          <div className="absolute bottom-0 left-0 w-3 h-3 bg-pink-300 rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
        </>
      )}
    </div>
  );
};

// ============================================
// GIRL WORLD REACTION STICKERS
// ============================================

export interface GirlReactionSticker {
  id: string;
  name: string;
  nameAr: string;
  iconSvg: string;
  animation: 'heart-burst' | 'sparkle' | 'bounce' | 'float' | 'love-rain';
  characterId: string;
  color: string;
}

export const GIRL_REACTION_STICKERS: GirlReactionSticker[] = [
  { id: 'sakura_love', name: 'Sakura Love', nameAr: 'حب ساكورا', iconSvg: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z', animation: 'heart-burst', characterId: 'sakura_princess', color: '#FF69B4' },
  { id: 'kitty_meow', name: 'Kitty Meow', nameAr: 'ميو كيتتي', iconSvg: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-5-9c.83 0 1.5-.67 1.5-1.5S7.83 8 7 8s-1.5.67-1.5 1.5S6.17 11 7 11zm10 0c.83 0 1.5-.67 1.5-1.5S17.83 8 17 8s-1.5.67-1.5 1.5.67 1.5 1.5 1.5zm-5 5.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z', animation: 'bounce', characterId: 'kitty_star', color: '#FFD700' },
  { id: 'cupcake_yum', name: 'Cupcake Yum', nameAr: 'كب كيك لذيذ', iconSvg: 'M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h1v1c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-1h1c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7z', animation: 'sparkle', characterId: 'cupcake_queen', color: '#FF9800' },
  { id: 'flower_bloom', name: 'Flower Bloom', nameAr: 'ازدهار الزهرة', iconSvg: 'M12 22c4.97 0 9-4.03 9-9-4.97 0-9 4.03-9 9zm0-18c-1.1 0-2 .9-2 2v3c0 .55.22 1.05.59 1.41L12 10l1.41 1.41c.37.36.59.86.59 1.41v3c0 1.1-.9 2-2 2s-2-.9-2-2v-3c0-.55.22-1.05.59-1.41L12 6l-1.41-1.41C10.22 4.05 10 3.55 10 3V1c0-1.1.9-2 2-2z', animation: 'float', characterId: 'flower_fairy', color: '#4CAF50' },
  { id: 'dream_star', name: 'Dream Star', nameAr: 'نجمة الحلم', iconSvg: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z', animation: 'sparkle', characterId: 'dream_bubble', color: '#2196F3' },
  { id: 'love_heart', name: 'Love Heart', nameAr: 'قلب الحب', iconSvg: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z', animation: 'heart-burst', characterId: 'sakura_princess', color: '#FF1493' },
  { id: 'sparkle_magic', name: 'Sparkle Magic', nameAr: 'سحر اللمعان', iconSvg: 'M19 3l-6 6-2-2-6 6v4l6-6 2 2 6-6h-4l6 6-6-6 2-2 6 6-6-6z', animation: 'sparkle', characterId: 'kitty_star', color: '#E91E63' },
  { id: 'kawaii_bow', name: 'Kawaii Bow', nameAr: 'فيونكة كيوت', iconSvg: 'M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0', animation: 'bounce', characterId: 'sakura_princess', color: '#FF69B4' }
];

// ============================================
// GIRL WORLD CHARACTER CARD COMPONENT
// ============================================

interface GirlCharacterCardProps {
  character: GirlCharacter;
  onSelect?: () => void;
  onPurchase?: () => void;
  owned?: boolean;
  className?: string;
}

export const GirlCharacterCard: React.FC<GirlCharacterCardProps> = ({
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
        boxShadow: isHovered ? `0 0 40px ${character.colors.glow}` : `0 4px 20px rgba(0,0,0,0.2)`
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={owned ? onSelect : onPurchase}
    >
      {/* Sparkle background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)`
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
          <GirlCharacterAvatar 
            characterId={character.id} 
            size="xl"
            animated={isHovered}
          />
        </div>
        
        {/* Sparkles decoration */}
        <div className="absolute top-4 left-4 text-2xl animate-pulse">✨</div>
        <div className="absolute top-8 right-8 text-xl animate-ping">💕</div>
        
        {/* Character Info */}
        <h3 className="text-white font-bold text-lg text-center mb-1 drop-shadow-lg">{character.name}</h3>
        <p className="text-white/80 text-sm text-center mb-3">{character.nameAr}</p>
        
        {/* Accessory preview */}
        <div className="flex justify-center gap-2 mb-4">
          {character.accessories.slice(0, 3).map((acc, i) => (
            <span key={i} className="text-2xl">{getAccessoryEmoji(acc)}</span>
          ))}
        </div>
        
        {/* Price or Owned badge */}
        {owned ? (
          <div className="flex justify-center">
            <span className="px-4 py-2 bg-green-500/30 backdrop-blur-sm text-green-300 rounded-full text-sm font-bold border border-green-500/50">
              ✨ Owned ✨
            </span>
          </div>
        ) : (
          <div className="flex justify-center items-center gap-2">
            <span className="text-2xl">💰</span>
            <span className="text-white font-bold text-xl drop-shadow">{character.price}</span>
          </div>
        )}
      </div>
      
      {/* Hover sparkles */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.2}s`
              }}
            />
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
    'sakura-flower': '🌸',
    'pink-bow': '🎀',
    'heart-gem': '💎',
    'cat-ears': '🐱',
    'bell-collar': '🔔',
    'flower-crown': '👑',
    'cupcake-hat': '🧁',
    'star-clouds': '⭐',
    'cloud-hat': '☁️',
    'halo': '😇',
    'wings': '🪽'
  };
  return map[accessory] || '✨';
}

function getRarityGradient(rarity: string): string {
  switch (rarity) {
    case 'legendary': return 'linear-gradient(135deg, #FFD700, #FF69B4)';
    case 'epic': return 'linear-gradient(135deg, #FF69B4, #9B59B6)';
    case 'rare': return 'linear-gradient(135deg, #FF69B4, #4CAF50)';
    default: return 'linear-gradient(135deg, #FF69B4, #E91E63)';
  }
}

export default {
  GIRL_CHARACTERS,
  GIRL_REACTION_STICKERS,
  GirlCharacterAvatar,
  GirlCharacterCard
};
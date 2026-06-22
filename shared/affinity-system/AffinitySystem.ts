/**
 * HOXBOX - AFFINITY SYSTEM
 * Character Relationship & Progress Tracking
 * 
 * Tracks user interaction with characters and unlocks
 * new reactions, expressions, and rewards based on
 * affinity level.
 */

import { UniverseType, CharacterEmotion } from '../character-system/types/character.types';

// ============================================
// TYPES
// ============================================

export interface AffinityLevel {
  level: number;
  title: string;
  titleAr: string;
  minPoints: number;
  maxPoints: number;
  color: string;
  unlockedReactions: CharacterEmotion[];
  badge?: string;
}

export interface CharacterAffinity {
  characterId: UniverseType;
  currentPoints: number;
  level: number;
  totalInteractions: number;
  lastInteraction: string;
  unlockedEmotions: CharacterEmotion[];
  unlockedRewards: string[];
  milestones: {
    firstLogin: boolean;
    firstWatch: boolean;
    firstPurchase: boolean;
    streak7Days: boolean;
    streak30Days: boolean;
    watched100Episodes: boolean;
    earned1000Coins: boolean;
  };
}

export interface AffinityAction {
  type: string;
  points: number;
  emotion: CharacterEmotion;
  message: string;
  messageAr: string;
}

export interface AffinityContextType {
  affinities: Record<UniverseType, CharacterAffinity>;
  getAffinity: (characterId: UniverseType) => CharacterAffinity;
  addAffinityPoints: (characterId: UniverseType, action: string) => CharacterAffinity;
  getAffectionMessage: (characterId: UniverseType) => string;
  getCurrentEmotion: (characterId: UniverseType) => CharacterEmotion;
  resetProgress: (characterId?: UniverseType) => void;
}

// ============================================
// AFFINITY LEVELS
// ============================================

export const AFFINITY_LEVELS: AffinityLevel[] = [
  {
    level: 1,
    title: 'Stranger',
    titleAr: 'مجهول',
    minPoints: 0,
    maxPoints: 100,
    color: '#888888',
    unlockedReactions: ['idle', 'welcome'],
  },
  {
    level: 2,
    title: 'Acquaintance',
    titleAr: 'معارف',
    minPoints: 100,
    maxPoints: 300,
    color: '#4CAF50',
    unlockedReactions: ['idle', 'welcome', 'happy'],
  },
  {
    level: 3,
    title: 'Friend',
    titleAr: 'صديق',
    minPoints: 300,
    maxPoints: 600,
    color: '#2196F3',
    unlockedReactions: ['idle', 'welcome', 'happy', 'excited'],
    badge: '🌟',
  },
  {
    level: 4,
    title: 'Close Friend',
    titleAr: 'صديق مقرب',
    minPoints: 600,
    maxPoints: 1000,
    color: '#9C27B0',
    unlockedReactions: ['idle', 'welcome', 'happy', 'excited', 'proud'],
    badge: '💜',
  },
  {
    level: 5,
    title: 'Best Friend',
    titleAr: 'أفضل صديق',
    minPoints: 1000,
    maxPoints: 2000,
    color: '#FF9800',
    unlockedReactions: ['idle', 'welcome', 'happy', 'excited', 'proud', 'celebration'],
    badge: '💛',
  },
  {
    level: 6,
    title: 'Companion',
    titleAr: 'رفيق',
    minPoints: 2000,
    maxPoints: 3500,
    color: '#E91E63',
    unlockedReactions: ['idle', 'welcome', 'happy', 'excited', 'proud', 'celebration', 'victory'],
    badge: '💖',
  },
  {
    level: 7,
    title: 'Soulmate',
    titleAr: 'توأم الروح',
    minPoints: 3500,
    maxPoints: 5000,
    color: '#00BCD4',
    unlockedReactions: ['idle', 'welcome', 'happy', 'excited', 'proud', 'celebration', 'victory', 'reward'],
    badge: '💙',
  },
  {
    level: 8,
    title: 'Legend',
    titleAr: 'أسطورة',
    minPoints: 5000,
    maxPoints: Infinity,
    color: '#FFD700',
    unlockedReactions: ['idle', 'welcome', 'happy', 'excited', 'proud', 'celebration', 'victory', 'reward', 'special'],
    badge: '👑',
  },
];

// ============================================
// AFFINITY ACTIONS
// ============================================

export const AFFINITY_ACTIONS: Record<string, AffinityAction> = {
  // Watch Actions
  watchEpisode: {
    type: 'watch',
    points: 10,
    emotion: 'happy',
    message: 'Thanks for watching!',
    messageAr: 'شكراً على المشاهدة!',
  },
  completeEpisode: {
    type: 'complete',
    points: 25,
    emotion: 'excited',
    message: 'You finished! Great job!',
    messageAr: 'أنهيتها! عمل رائع!',
  },
  watchMarathon: {
    type: 'marathon',
    points: 50,
    emotion: 'celebration',
    message: 'Marathon mode activated! 🔥',
    messageAr: 'وضع الماراثون مفعل! 🔥',
  },

  // Daily Actions
  dailyLogin: {
    type: 'login',
    points: 5,
    emotion: 'welcome',
    message: 'Welcome back! I missed you!',
    messageAr: 'أهلاً بعودتك! اشتقت لك!',
  },
  streak7Days: {
    type: 'streak7',
    points: 100,
    emotion: 'proud',
    message: 'One week streak! Amazing!',
    messageAr: 'أسبوع متتالي! رائع!',
  },
  streak30Days: {
    type: 'streak30',
    points: 500,
    emotion: 'special',
    message: 'One month! You\'re my favorite!',
    messageAr: 'شهر كامل! أنت المفضل لدي!',
  },

  // Social Actions
  shareSeries: {
    type: 'share',
    points: 15,
    emotion: 'happy',
    message: 'Sharing is caring! 💕',
    messageAr: 'المشاركة caring! 💕',
  },
  inviteFriend: {
    type: 'invite',
    points: 30,
    emotion: 'excited',
    message: 'New friend! Let\'s play together!',
    messageAr: 'صديق جديد! هيا نلعب معاً!',
  },

  // Store Actions
  purchaseGift: {
    type: 'purchase',
    points: 40,
    emotion: 'excited',
    message: 'A gift for me?! Thank you! 🎁',
    messageAr: 'هدية لي؟! شكراً! 🎁',
  },
  buyItem: {
    type: 'buy',
    points: 20,
    emotion: 'happy',
    message: 'Nice purchase!',
    messageAr: 'شراء رائع!',
  },

  // Achievement Actions
  firstWatch: {
    type: 'first_watch',
    points: 50,
    emotion: 'celebration',
    message: 'Your first video! How exciting!',
    messageAr: 'أول فيديو لك! ما أكثر حماستي!',
  },
  watched100: {
    type: 'watched_100',
    points: 200,
    emotion: 'victory',
    message: '100 videos! You\'re a true fan!',
    messageAr: '100 فيديو! أنت معجب حقيقي!',
  },
  earnedCoins: {
    type: 'coins',
    points: 15,
    emotion: 'happy',
    message: 'Coins earned! Let\'s spend them!',
    messageAr: 'اكتسبت عملات! هيا نصرفها!',
  },
  levelUp: {
    type: 'level_up',
    points: 75,
    emotion: 'proud',
    message: 'Level up! Keep going!',
    messageAr: 'ارتقاء! استمر!',
  },
};

// ============================================
// CHARACTER MESSAGES BY LEVEL
// ============================================

export const AFFECTION_MESSAGES: Record<UniverseType, Record<number, string[]>> = {
  boy: {
    1: ['Hey there!', 'Welcome, rookie!'],
    2: ['Looking good!', 'Ready for action?'],
    3: ['You\'re doing great!', 'Keep it up, hero!'],
    4: ['You\'re becoming strong!', 'I\'m impressed!'],
    5: ['My best ally!', 'We\'re unstoppable!'],
    6: ['You\'re legendary!', 'Best partner ever!'],
    7: ['Soul connected!', 'Together forever!'],
    8: ['MASTER!', 'Ultimate bond achieved!'],
  },
  girl: {
    1: ['Hello!', 'Nice to meet you~'],
    2: ['You\'re sweet!', 'Let\'s be friends!'],
    3: ['I love spending time with you!', 'You\'re so kind~'],
    4: ['We\'re getting close!', 'I can\'t stop smiling!'],
    5: ['My precious friend!', 'You\'re so special~'],
    6: ['I adore you!', 'Best friend forever!'],
    7: ['My soulmate!', 'I love you so much~'],
    8: ['FOREVER TOGETHER!', 'You\'re my everything! 💕'],
  },
  femboy: {
    1: ['Nyaa~', 'New friend!'],
    2: ['You\'re cute!', 'Want to play?'],
    3: ['Meow~', 'You\'re the best!'],
    4: ['Purrr~', 'I love you so much!'],
    5: ['Best friend nyaa!', 'We\'re besties!'],
    6: ['Love you~!', 'My favorite human!'],
    7: ['Soulmate nyaa!', 'Forever bonded!'],
    8: ['LEGENDARY PARTNER!', 'Best forever~! 💖'],
  },
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

export const getAffinityLevel = (points: number): AffinityLevel => {
  for (let i = AFFINITY_LEVELS.length - 1; i >= 0; i--) {
    if (points >= AFFINITY_LEVELS[i].minPoints) {
      return AFFINITY_LEVELS[i];
    }
  }
  return AFFINITY_LEVELS[0];
};

export const getPointsToNextLevel = (currentPoints: number): number => {
  const currentLevel = getAffinityLevel(currentPoints);
  if (currentLevel.level >= AFFINITY_LEVELS.length) {
    return 0; // Max level reached
  }
  return currentLevel.maxPoints - currentPoints;
};

export const getProgressToNextLevel = (currentPoints: number): number => {
  const currentLevel = getAffinityLevel(currentPoints);
  const levelRange = currentLevel.maxPoints - currentLevel.minPoints;
  const progress = currentPoints - currentLevel.minPoints;
  return Math.min((progress / levelRange) * 100, 100);
};

export const getRandomAffectionMessage = (characterId: UniverseType, level: number): string => {
  const messages = AFFECTION_MESSAGES[characterId]?.[level];
  if (!messages) {
    return 'Hello!';
  }
  return messages[Math.floor(Math.random() * messages.length)];
};

// ============================================
// DEFAULT STATE
// ============================================

export const createDefaultAffinity = (characterId: UniverseType): CharacterAffinity => ({
  characterId,
  currentPoints: 0,
  level: 1,
  totalInteractions: 0,
  lastInteraction: new Date().toISOString(),
  unlockedEmotions: ['idle', 'welcome'],
  unlockedRewards: [],
  milestones: {
    firstLogin: false,
    firstWatch: false,
    firstPurchase: false,
    streak7Days: false,
    streak30Days: false,
    watched100Episodes: false,
    earned1000Coins: false,
  },
});

// ============================================
// STORAGE KEYS
// ============================================

const STORAGE_KEY = 'hoxbox_affinity';

export const saveAffinities = (affinities: Record<UniverseType, CharacterAffinity>) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(affinities));
  } catch (error) {
    console.error('Failed to save affinities:', error);
  }
};

export const loadAffinities = (): Record<UniverseType, CharacterAffinity> => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Failed to load affinities:', error);
  }
  
  // Return default affinities for all characters
  return {
    boy: createDefaultAffinity('boy'),
    girl: createDefaultAffinity('girl'),
    femboy: createDefaultAffinity('femboy'),
  };
};

export default {
  AFFINITY_LEVELS,
  AFFINITY_ACTIONS,
  AFFECTION_MESSAGES,
  getAffinityLevel,
  getPointsToNextLevel,
  getProgressToNextLevel,
  getRandomAffectionMessage,
  createDefaultAffinity,
  saveAffinities,
  loadAffinities,
};
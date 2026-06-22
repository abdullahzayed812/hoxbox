/**
 * HOXBOX - CHARACTER REACTIONS HOOK
 * Ties together Affinity + Progress Memory + Character
 * to create reactive, living characters
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { UniverseType, CharacterEmotion } from '../character-system/types/character.types';
import { 
  AffinityContextType, 
  CharacterAffinity,
  AFFINITY_ACTIONS,
  AFFINITY_LEVELS,
  getAffinityLevel,
  getRandomAffectionMessage,
  loadAffinities,
  saveAffinities,
  createDefaultAffinity
} from './AffinitySystem';
import { ProgressTracker, loadProgress, createDefaultProgress } from './ProgressMemory';

// ============================================
// REACTION TYPES
// ============================================

export interface CharacterReaction {
  emotion: CharacterEmotion;
  message: string;
  timestamp: number;
  autoHide?: boolean;
}

export interface CharacterReactionContext {
  // Current state
  currentReaction: CharacterReaction | null;
  currentAffinity: CharacterAffinity;
  currentLevel: number;
  
  // Actions
  triggerReaction: (actionType: string, customMessage?: string) => void;
  triggerMilestone: (milestone: string) => void;
  
  // Queries
  getAffectionMessage: () => string;
  getCurrentEmotion: () => CharacterEmotion;
  isEmotionUnlocked: (emotion: CharacterEmotion) => boolean;
  
  // Progress info
  getStreakInfo: () => { current: number; message: string };
  getWatchInfo: () => { episodes: number; hours: number; message: string };
}

// ============================================
// HOOK IMPLEMENTATION
// ============================================

export const useCharacterReactions = (
  characterId: UniverseType,
  userId: string = 'default',
  username: string = 'User'
): CharacterReactionContext => {
  
  // State
  const [affinities, setAffinities] = useState<Record<UniverseType, CharacterAffinity>>(() => loadAffinities());
  const [currentReaction, setCurrentReaction] = useState<CharacterReaction | null>(null);
  const [progressTracker] = useState<ProgressTracker>(() => {
    const saved = loadProgress();
    if (!saved || saved.userId !== userId) {
      return new ProgressTracker(userId, username);
    }
    // Update progress tracker with new username if changed
    return new ProgressTracker(userId, saved.username);
  });

  // Current character affinity
  const currentAffinity = useMemo(() => 
    affinities[characterId] || createDefaultAffinity(characterId),
    [affinities, characterId]
  );

  const currentLevel = useMemo(() => 
    getAffinityLevel(currentAffinity.currentPoints).level,
    [currentAffinity.currentPoints]
  );

  // Save affinities when they change
  useEffect(() => {
    saveAffinities(affinities);
  }, [affinities]);

  // Auto-hide reaction after 3 seconds
  useEffect(() => {
    if (currentReaction?.autoHide) {
      const timer = setTimeout(() => {
        setCurrentReaction(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentReaction]);

  // Trigger reaction based on action
  const triggerReaction = useCallback((actionType: string, customMessage?: string) => {
    const action = AFFINITY_ACTIONS[actionType];
    if (!action) return;

    // Get emotion based on affinity level
    const level = getAffinityLevel(currentAffinity.currentPoints);
    const emotion = level.unlockedReactions.includes(action.emotion)
      ? action.emotion
      : 'happy'; // Fallback to happy if emotion not unlocked

    // Show reaction
    setCurrentReaction({
      emotion,
      message: customMessage || action.message,
      timestamp: Date.now(),
      autoHide: true,
    });

    // Update affinity points
    setAffinities(prev => {
      const charAffinity = prev[characterId] || createDefaultAffinity(characterId);
      const newPoints = charAffinity.currentPoints + action.points;
      const newLevel = getAffinityLevel(newPoints);
      
      // Check for newly unlocked emotions
      const newlyUnlocked = newLevel.unlockedReactions.filter(
        e => !charAffinity.unlockedEmotions.includes(e)
      );

      return {
        ...prev,
        [characterId]: {
          ...charAffinity,
          currentPoints: newPoints,
          level: newLevel.level,
          totalInteractions: charAffinity.totalInteractions + 1,
          lastInteraction: new Date().toISOString(),
          unlockedEmotions: [...new Set([...charAffinity.unlockedEmotions, ...newlyUnlocked])],
        },
      };
    });

    // Track progress
    if (actionType === 'watchEpisode' || actionType === 'completeEpisode') {
      progressTracker.recordWatch('series', 'Episode', 5);
    } else if (actionType === 'dailyLogin') {
      progressTracker.recordLogin();
    } else if (actionType.includes('coins')) {
      progressTracker.recordCoinsEarned(action.points * 10, action.message);
    } else if (actionType.includes('purchase') || actionType.includes('buy')) {
      progressTracker.recordPurchase('Item');
    }
  }, [currentAffinity.currentPoints, characterId, progressTracker]);

  // Trigger milestone reaction
  const triggerMilestone = useCallback((milestone: string) => {
    const milestoneMessages: Record<string, { message: string; emotion: CharacterEmotion; points: number }> = {
      firstLogin: { message: 'Welcome! Let\'s start this adventure! ✨', emotion: 'welcome', points: 10 },
      firstWatch: { message: 'Your first watch! How exciting! 🎬', emotion: 'celebration', points: 50 },
      firstPurchase: { message: 'First purchase! Thank you! 🎁', emotion: 'excited', points: 40 },
      streak7Days: { message: 'One week streak! Amazing! 🔥', emotion: 'proud', points: 100 },
      streak30Days: { message: '30 days! You\'re legendary! 👑', emotion: 'special', points: 500 },
      watched100Episodes: { message: '100 episodes! True fan! 🏆', emotion: 'victory', points: 200 },
      earned1000Coins: { message: '1000 coins! Rich! 💎', emotion: 'celebration', points: 100 },
    };

    const milestoneData = milestoneMessages[milestone];
    if (!milestoneData) return;

    setCurrentReaction({
      emotion: milestoneData.emotion,
      message: milestoneData.message,
      timestamp: Date.now(),
      autoHide: false, // Don't auto-hide milestone messages
    });

    // Update affinity
    setAffinities(prev => {
      const charAffinity = prev[characterId] || createDefaultAffinity(characterId);
      const newPoints = charAffinity.currentPoints + milestoneData.points;
      
      return {
        ...prev,
        [characterId]: {
          ...charAffinity,
          currentPoints: newPoints,
          level: getAffinityLevel(newPoints).level,
          milestones: {
            ...charAffinity.milestones,
            [milestone]: true,
          },
        },
      };
    });
  }, [characterId]);

  // Get affection message based on level and context
  const getAffectionMessage = useCallback(() => {
    const progress = progressTracker.getProgress();
    
    // Context-aware messages
    if (progress.currentStreak > 7) {
      return `${progress.currentStreak} day streak! I love your dedication! 💕`;
    }
    
    if (progress.totalEpisodesWatched > 50) {
      return 'You\'re such a dedicated fan! I adore you! 💖';
    }
    
    if (currentLevel >= 6) {
      return 'Our bond is unbreakable! I love you so much! 💙';
    }
    
    // Random message based on level
    return getRandomAffectionMessage(characterId, currentLevel);
  }, [characterId, currentLevel, progressTracker]);

  // Get current emotion based on context
  const getCurrentEmotion = useCallback((): CharacterEmotion => {
    const progress = progressTracker.getProgress();
    
    // Time-based emotions
    const now = new Date();
    const hoursSinceLastVisit = (now.getTime() - new Date(progress.lastVisit).getTime()) / (1000 * 60 * 60);
    
    if (hoursSinceLastVisit > 24) {
      return 'curious'; // Character is curious where user has been
    }
    
    if (progress.currentStreak > 7) {
      return 'celebration'; // Excited about streak
    }
    
    if (currentLevel >= 6) {
      return 'love'; // High level = loving emotion
    }
    
    return 'happy'; // Default happy
  }, [currentLevel, progressTracker]);

  // Check if emotion is unlocked
  const isEmotionUnlocked = useCallback((emotion: CharacterEmotion): boolean => {
    return currentAffinity.unlockedEmotions.includes(emotion);
  }, [currentAffinity.unlockedEmotions]);

  // Get streak info
  const getStreakInfo = useCallback(() => {
    const progress = progressTracker.getProgress();
    return {
      current: progress.currentStreak,
      message: progressTracker.getStreakMessage(),
    };
  }, [progressTracker]);

  // Get watch info
  const getWatchInfo = useCallback(() => {
    const progress = progressTracker.getProgress();
    return {
      episodes: progress.totalEpisodesWatched,
      hours: Math.floor(progress.totalWatchTime / 60),
      message: progressTracker.getWatchMessage(),
    };
  }, [progressTracker]);

  return {
    currentReaction,
    currentAffinity,
    currentLevel,
    triggerReaction,
    triggerMilestone,
    getAffectionMessage,
    getCurrentEmotion,
    isEmotionUnlocked,
    getStreakInfo,
    getWatchInfo,
  };
};

export default useCharacterReactions;
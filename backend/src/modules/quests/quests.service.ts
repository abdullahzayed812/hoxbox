/**
 * HOXBOX - Quest Service
 * Backend API for Quest System
 */

import { Request, Response } from 'express';

// Types
interface Quest {
  id: string;
  type: 'daily' | 'story' | 'achievement';
  title: string;
  description: string;
  progress: number;
  target: number;
  reward: { type: 'coins' | 'xp' | 'item'; amount: number; icon: string };
  isCompleted: boolean;
  isClaimed: boolean;
  expiresAt?: string;
  icon: string;
}

interface UserQuest {
  questId: string;
  userId: string;
  progress: number;
  isCompleted: boolean;
  isClaimed: boolean;
  completedAt?: string;
  claimedAt?: string;
}

// In-memory storage (replace with database in production)
const userQuestProgress: Map<string, UserQuest[]> = new Map();

// Default quests
const DEFAULT_QUESTS: Quest[] = [
  // Daily Quests
  {
    id: 'daily_watch_1',
    type: 'daily',
    title: 'Watch & Earn',
    description: 'Watch 1 episode to earn bonus coins',
    progress: 0,
    target: 1,
    reward: { type: 'coins', amount: 20, icon: '🪙' },
    isCompleted: false,
    isClaimed: false,
    expiresAt: getEndOfDay(),
    icon: '🎬',
  },
  {
    id: 'daily_login',
    type: 'daily',
    title: 'Daily Login',
    description: 'Login today and claim your bonus',
    progress: 0,
    target: 1,
    reward: { type: 'coins', amount: 10, icon: '🪙' },
    isCompleted: false,
    isClaimed: false,
    expiresAt: getEndOfDay(),
    icon: '📅',
  },
  {
    id: 'daily_complete',
    type: 'daily',
    title: 'Complete Episode',
    description: 'Finish watching an episode',
    progress: 0,
    target: 1,
    reward: { type: 'coins', amount: 30, icon: '🪙' },
    isCompleted: false,
    isClaimed: false,
    expiresAt: getEndOfDay(),
    icon: '✅',
  },
  {
    id: 'daily_explore',
    type: 'daily',
    title: 'Explore Series',
    description: 'Visit 3 different series pages',
    progress: 0,
    target: 3,
    reward: { type: 'coins', amount: 50, icon: '🪙' },
    isCompleted: false,
    isClaimed: false,
    expiresAt: getEndOfDay(),
    icon: '🔍',
  },
  // Story Quests
  {
    id: 'story_first_steps',
    type: 'story',
    title: 'First Steps',
    description: 'Watch your first episode ever',
    progress: 0,
    target: 1,
    reward: { type: 'item', amount: 1, icon: '🏅' },
    isCompleted: false,
    isClaimed: false,
    icon: '🎯',
  },
  {
    id: 'story_binge_starter',
    type: 'story',
    title: 'Binge Starter',
    description: 'Watch 5 episodes in total',
    progress: 0,
    target: 5,
    reward: { type: 'coins', amount: 100, icon: '🪙' },
    isCompleted: false,
    isClaimed: false,
    icon: '📺',
  },
  {
    id: 'story_marathon',
    type: 'story',
    title: 'Marathon Runner',
    description: 'Watch 25 episodes',
    progress: 0,
    target: 25,
    reward: { type: 'item', amount: 1, icon: '🏃' },
    isCompleted: false,
    isClaimed: false,
    icon: '🏆',
  },
  {
    id: 'story_collector',
    type: 'story',
    title: 'Collector',
    description: 'Purchase 10 items from the store',
    progress: 0,
    target: 10,
    reward: { type: 'coins', amount: 200, icon: '🪙' },
    isCompleted: false,
    isClaimed: false,
    icon: '🛒',
  },
  // Achievements
  {
    id: 'ach_coin_collector',
    type: 'achievement',
    title: 'Coin Collector',
    description: 'Earn 500 coins total',
    progress: 0,
    target: 500,
    reward: { type: 'coins', amount: 100, icon: '🪙' },
    isCompleted: false,
    isClaimed: false,
    icon: '💰',
  },
  {
    id: 'ach_loyal_fan',
    type: 'achievement',
    title: 'Loyal Fan',
    description: 'Login for 30 days',
    progress: 0,
    target: 30,
    reward: { type: 'item', amount: 1, icon: '💎' },
    isCompleted: false,
    isClaimed: false,
    icon: '💎',
  },
  {
    id: 'ach_watched_100',
    type: 'achievement',
    title: 'Century Watcher',
    description: 'Watch 100 episodes',
    progress: 0,
    target: 100,
    reward: { type: 'item', amount: 1, icon: '👑' },
    isCompleted: false,
    isClaimed: false,
    icon: '🎬',
  },
  {
    id: 'ach_streak_7',
    type: 'achievement',
    title: 'Week Warrior',
    description: 'Maintain a 7-day login streak',
    progress: 0,
    target: 7,
    reward: { type: 'coins', amount: 150, icon: '🪙' },
    isCompleted: false,
    isClaimed: false,
    icon: '🔥',
  },
];

// Helper functions
function getEndOfDay(): string {
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);
  return endOfDay.toISOString();
}

function getUserQuestKey(userId: string): string {
  return userId;
}

function getUserProgress(userId: string): UserQuest[] {
  return userQuestProgress.get(getUserQuestKey(userId)) || [];
}

function saveUserProgress(userId: string, progress: UserQuest[]): void {
  userQuestProgress.set(getUserQuestKey(userId), progress);
}

function mergeQuestWithProgress(quest: Quest, userProgress?: UserQuest): Quest {
  if (!userProgress) {
    return quest;
  }
  return {
    ...quest,
    progress: userProgress.progress,
    isCompleted: userProgress.isCompleted,
    isClaimed: userProgress.isClaimed,
  };
}

// Service functions
export const questService = {
  // Get all quests for a user
  async getQuests(userId: string): Promise<Quest[]> {
    const userProgress = getUserProgress(userId);
    
    return DEFAULT_QUESTS.map(quest => {
      const progress = userProgress.find(p => p.questId === quest.id);
      return mergeQuestWithProgress(quest, progress);
    });
  },

  // Get quests by type
  async getQuestsByType(userId: string, type: 'daily' | 'story' | 'achievement'): Promise<Quest[]> {
    const allQuests = await this.getQuests(userId);
    return allQuests.filter(q => q.type === type);
  },

  // Update quest progress
  async updateProgress(userId: string, questId: string, increment: number = 1): Promise<Quest | null> {
    const userProgress = getUserProgress(userId);
    const quest = DEFAULT_QUESTS.find(q => q.id === questId);
    
    if (!quest) {
      return null;
    }

    let userQuest = userProgress.find(p => p.questId === questId);
    
    if (!userQuest) {
      userQuest = {
        questId,
        userId,
        progress: 0,
        isCompleted: false,
        isClaimed: false,
      };
      userProgress.push(userQuest);
    }

    // Update progress
    userQuest.progress = Math.min(userQuest.progress + increment, quest.target);
    
    // Check if completed
    if (userQuest.progress >= quest.target && !userQuest.isCompleted) {
      userQuest.isCompleted = true;
      userQuest.completedAt = new Date().toISOString();
    }

    saveUserProgress(userId, userProgress);
    
    return mergeQuestWithProgress(quest, userQuest);
  },

  // Update multiple quests at once
  async updateMultipleProgress(userId: string, updates: { questId: string; increment: number }[]): Promise<Quest[]> {
    const results: Quest[] = [];
    
    for (const update of updates) {
      const quest = await this.updateProgress(userId, update.questId, update.increment);
      if (quest) {
        results.push(quest);
      }
    }
    
    return results;
  },

  // Claim quest reward
  async claimReward(userId: string, questId: string): Promise<{ success: boolean; reward?: Quest['reward']; error?: string }> {
    const userProgress = getUserProgress(userId);
    const quest = DEFAULT_QUESTS.find(q => q.id === questId);
    
    if (!quest) {
      return { success: false, error: 'Quest not found' };
    }

    const userQuest = userProgress.find(p => p.questId === questId);
    
    if (!userQuest) {
      return { success: false, error: 'No progress on this quest' };
    }

    if (!userQuest.isCompleted) {
      return { success: false, error: 'Quest not completed yet' };
    }

    if (userQuest.isClaimed) {
      return { success: false, error: 'Reward already claimed' };
    }

    // Mark as claimed
    userQuest.isClaimed = true;
    userQuest.claimedAt = new Date().toISOString();
    saveUserProgress(userId, userProgress);

    return { success: true, reward: quest.reward };
  },

  // Record a watch event (updates multiple quests)
  async onWatchEpisode(userId: string): Promise<Quest[]> {
    const updates = [
      { questId: 'daily_watch_1', increment: 1 },
      { questId: 'story_first_steps', increment: 1 },
      { questId: 'story_binge_starter', increment: 1 },
      { questId: 'story_marathon', increment: 1 },
      { questId: 'ach_watched_100', increment: 1 },
    ];
    
    return this.updateMultipleProgress(userId, updates);
  },

  // Record login event
  async onLogin(userId: string, streakDays: number): Promise<Quest[]> {
    const updates = [
      { questId: 'daily_login', increment: 1 },
      { questId: 'ach_streak_7', increment: streakDays },
      { questId: 'ach_loyal_fan', increment: 1 },
    ];
    
    return this.updateMultipleProgress(userId, updates);
  },

  // Record purchase event
  async onPurchase(userId: string): Promise<Quest[]> {
    const updates = [
      { questId: 'story_collector', increment: 1 },
    ];
    
    return this.updateMultipleProgress(userId, updates);
  },

  // Record coin earning
  async onCoinsEarned(userId: string, amount: number): Promise<Quest[]> {
    const updates = [
      { questId: 'ach_coin_collector', increment: amount },
    ];
    
    return this.updateMultipleProgress(userId, updates);
  },

  // Get quest statistics
  async getStats(userId: string): Promise<{
    totalQuests: number;
    completedQuests: number;
    claimedQuests: number;
    totalRewards: number;
  }> {
    const quests = await this.getQuests(userId);
    
    return {
      totalQuests: quests.length,
      completedQuests: quests.filter(q => q.isCompleted).length,
      claimedQuests: quests.filter(q => q.isClaimed).length,
      totalRewards: quests
        .filter(q => q.isClaimed)
        .reduce((sum, q) => sum + q.reward.amount, 0),
    };
  },

  // Reset daily quests
  async resetDailyQuests(userId: string): Promise<void> {
    const userProgress = getUserProgress(userId);
    
    userProgress.forEach(progress => {
      const quest = DEFAULT_QUESTS.find(q => q.id === progress.questId);
      if (quest?.type === 'daily') {
        progress.progress = 0;
        progress.isCompleted = false;
        progress.isClaimed = false;
        progress.completedAt = undefined;
        progress.claimedAt = undefined;
      }
    });
    
    saveUserProgress(userId, userProgress);
  },
};

export default questService;
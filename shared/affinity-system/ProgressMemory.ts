/**
 * HOXBOX - PROGRESS MEMORY SYSTEM
 * Tracks user progress and makes the world feel alive
 * 
 * This is NOT AI memory - just user data that makes
 * the character appear to "remember" the user.
 */

import { UniverseType } from '../character-system/types/character.types';

// ============================================
// TYPES
// ============================================

export interface UserProgress {
  // Basic Info
  userId: string;
  username: string;
  createdAt: string;
  lastVisit: string;
  
  // Watch Stats
  totalWatchTime: number; // in minutes
  totalEpisodesWatched: number;
  totalSeriesWatched: number;
  currentStreak: number;
  longestStreak: number;
  lastWatchDate: string;
  
  // Coin Stats
  totalCoinsEarned: number;
  totalCoinsSpent: number;
  currentBalance: number;
  
  // Purchase Stats
  totalItemsPurchased: number;
  giftsGiven: number;
  
  // World Stats
  worldsVisited: UniverseType[];
  favoriteWorld: UniverseType | null;
  worldPlayTime: Record<UniverseType, number>;
  
  // Achievement Flags
  achievements: {
    firstLogin: boolean;
    firstWatch: boolean;
    firstPurchase: boolean;
    watched10Minutes: boolean;
    watched1Hour: boolean;
    watched10Hours: boolean;
    earned100Coins: boolean;
    earned1000Coins: boolean;
    spent100Coins: boolean;
    spent1000Coins: boolean;
    purchasedItem: boolean;
    giftedCharacter: boolean;
    streak3Days: boolean;
    streak7Days: boolean;
    streak30Days: boolean;
  };
  
  // History
  recentActivity: ActivityEntry[];
  watchedSeries: WatchedSeriesEntry[];
}

export interface ActivityEntry {
  type: 'watch' | 'purchase' | 'login' | 'achievement' | 'gift';
  timestamp: string;
  details: string;
  pointsEarned?: number;
}

export interface WatchedSeriesEntry {
  seriesId: string;
  seriesTitle: string;
  episodesWatched: number;
  lastWatched: string;
  completed: boolean;
}

// ============================================
// STORAGE
// ============================================

const STORAGE_KEY = 'hoxbox_progress_memory';

export const saveProgress = (progress: UserProgress) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Failed to save progress:', error);
  }
};

export const loadProgress = (): UserProgress | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Failed to load progress:', error);
  }
  return null;
};

export const clearProgress = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear progress:', error);
  }
};

// ============================================
// DEFAULT STATE
// ============================================

export const createDefaultProgress = (userId: string, username: string): UserProgress => ({
  userId,
  username,
  createdAt: new Date().toISOString(),
  lastVisit: new Date().toISOString(),
  
  totalWatchTime: 0,
  totalEpisodesWatched: 0,
  totalSeriesWatched: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastWatchDate: '',
  
  totalCoinsEarned: 0,
  totalCoinsSpent: 0,
  currentBalance: 100, // Starting bonus
  
  totalItemsPurchased: 0,
  giftsGiven: 0,
  
  worldsVisited: [],
  favoriteWorld: null,
  worldPlayTime: {
    boy: 0,
    girl: 0,
    femboy: 0,
  },
  
  achievements: {
    firstLogin: false,
    firstWatch: false,
    firstPurchase: false,
    watched10Minutes: false,
    watched1Hour: false,
    watched10Hours: false,
    earned100Coins: false,
    earned1000Coins: false,
    spent100Coins: false,
    spent1000Coins: false,
    purchasedItem: false,
    giftedCharacter: false,
    streak3Days: false,
    streak7Days: false,
    streak30Days: false,
  },
  
  recentActivity: [],
  watchedSeries: [],
});

// ============================================
// PROGRESS TRACKER CLASS
// ============================================

export class ProgressTracker {
  private progress: UserProgress;
  private saveDebounce: NodeJS.Timeout | null = null;

  constructor(userId: string, username: string) {
    const saved = loadProgress();
    this.progress = saved && saved.userId === userId
      ? saved
      : createDefaultProgress(userId, username);
  }

  // Getters
  getProgress(): UserProgress {
    return this.progress;
  }

  getCurrentStreak(): number {
    return this.progress.currentStreak;
  }

  getTotalWatchTime(): number {
    return this.progress.totalWatchTime;
  }

  // Watch Tracking
  recordWatch(seriesId: string, seriesTitle: string, minutesWatched: number) {
    const now = new Date().toISOString();
    
    // Update stats
    this.progress.totalWatchTime += minutesWatched;
    this.progress.totalEpisodesWatched += 1;
    this.progress.lastWatchDate = now;
    
    // Update series tracking
    const seriesEntry = this.progress.watchedSeries.find(s => s.seriesId === seriesId);
    if (seriesEntry) {
      seriesEntry.episodesWatched += 1;
      seriesEntry.lastWatched = now;
    } else {
      this.progress.totalSeriesWatched += 1;
      this.progress.watchedSeries.push({
        seriesId,
        seriesTitle,
        episodesWatched: 1,
        lastWatched: now,
        completed: false,
      });
    }
    
    // Add activity
    this.addActivity('watch', `Watched ${seriesTitle} (${minutesWatched} min)`, minutesWatched * 2);
    
    // Check achievements
    this.checkWatchAchievements(minutesWatched);
    
    this.save();
  }

  // Login Tracking
  recordLogin() {
    const now = new Date();
    const lastVisit = new Date(this.progress.lastVisit);
    const daysSinceLastVisit = Math.floor((now.getTime() - lastVisit.getTime()) / (1000 * 60 * 60 * 24));
    
    // Update streak
    if (daysSinceLastVisit === 1) {
      this.progress.currentStreak += 1;
    } else if (daysSinceLastVisit > 1) {
      this.progress.currentStreak = 1;
    }
    
    // Update longest streak
    if (this.progress.currentStreak > this.progress.longestStreak) {
      this.progress.longestStreak = this.progress.currentStreak;
    }
    
    this.progress.lastVisit = now.toISOString();
    
    // Check streak achievements
    this.checkStreakAchievements();
    
    // Mark first login if needed
    if (!this.progress.achievements.firstLogin) {
      this.progress.achievements.firstLogin = true;
      this.addActivity('achievement', 'First login! Welcome!', 10);
    }
    
    this.addActivity('login', 'Logged in');
    this.save();
  }

  // Coin Tracking
  recordCoinsEarned(amount: number, reason: string) {
    this.progress.totalCoinsEarned += amount;
    this.progress.currentBalance += amount;
    this.addActivity('watch', `Earned ${amount} coins: ${reason}`, amount);
    this.checkCoinAchievements();
    this.save();
  }

  recordCoinsSpent(amount: number, item: string) {
    this.progress.totalCoinsSpent += amount;
    this.progress.currentBalance -= amount;
    this.addActivity('purchase', `Spent ${amount} coins on ${item}`, 0);
    this.checkPurchaseAchievements();
    this.save();
  }

  // Purchase Tracking
  recordPurchase(itemName: string, isGift: boolean = false) {
    this.progress.totalItemsPurchased += 1;
    
    if (isGift) {
      this.progress.giftsGiven += 1;
      this.progress.achievements.giftedCharacter = true;
      this.addActivity('gift', `Gave ${itemName} as a gift! 🎁`, 50);
    } else {
      this.addActivity('purchase', `Purchased ${itemName}`, 10);
    }
    
    if (!this.progress.achievements.firstPurchase) {
      this.progress.achievements.firstPurchase = true;
      this.addActivity('achievement', 'First purchase!', 25);
    }
    
    this.checkPurchaseAchievements();
    this.save();
  }

  // World Tracking
  recordWorldVisit(world: UniverseType, minutes: number) {
    if (!this.progress.worldsVisited.includes(world)) {
      this.progress.worldsVisited.push(world);
    }
    
    this.progress.worldPlayTime[world] = (this.progress.worldPlayTime[world] || 0) + minutes;
    
    // Update favorite world
    let maxTime = 0;
    let favorite: UniverseType | null = null;
    for (const [w, time] of Object.entries(this.progress.worldPlayTime)) {
      if (time > maxTime) {
        maxTime = time;
        favorite = w as UniverseType;
      }
    }
    this.progress.favoriteWorld = favorite;
    
    this.save();
  }

  // Activity Management
  private addActivity(type: ActivityEntry['type'], details: string, pointsEarned: number = 0) {
    this.progress.recentActivity.unshift({
      type,
      timestamp: new Date().toISOString(),
      details,
      pointsEarned,
    });
    
    // Keep only last 50 activities
    if (this.progress.recentActivity.length > 50) {
      this.progress.recentActivity = this.progress.recentActivity.slice(0, 50);
    }
  }

  // Achievement Checks
  private checkWatchAchievements(minutes: number) {
    const total = this.progress.totalWatchTime;
    
    if (total >= 10 && !this.progress.achievements.watched10Minutes) {
      this.progress.achievements.watched10Minutes = true;
      this.addActivity('achievement', 'Watched 10 minutes! 🎉', 20);
    }
    
    if (total >= 60 && !this.progress.achievements.watched1Hour) {
      this.progress.achievements.watched1Hour = true;
      this.addActivity('achievement', 'Watched 1 hour! ⭐', 50);
    }
    
    if (total >= 600 && !this.progress.achievements.watched10Hours) {
      this.progress.achievements.watched10Hours = true;
      this.addActivity('achievement', 'Watched 10 hours! 🏆', 200);
    }
    
    if (!this.progress.achievements.firstWatch && this.progress.totalEpisodesWatched >= 1) {
      this.progress.achievements.firstWatch = true;
      this.addActivity('achievement', 'First video watched! 🎬', 30);
    }
  }

  private checkCoinAchievements() {
    if (this.progress.totalCoinsEarned >= 100 && !this.progress.achievements.earned100Coins) {
      this.progress.achievements.earned100Coins = true;
      this.addActivity('achievement', 'Earned 100 coins! 💰', 20);
    }
    
    if (this.progress.totalCoinsEarned >= 1000 && !this.progress.achievements.earned1000Coins) {
      this.progress.achievements.earned1000Coins = true;
      this.addActivity('achievement', 'Earned 1000 coins! 💎', 100);
    }
  }

  private checkPurchaseAchievements() {
    if (this.progress.totalCoinsSpent >= 100 && !this.progress.achievements.spent100Coins) {
      this.progress.achievements.spent100Coins = true;
      this.addActivity('achievement', 'Spent 100 coins! 🛒', 20);
    }
    
    if (this.progress.totalCoinsSpent >= 1000 && !this.progress.achievements.spent1000Coins) {
      this.progress.achievements.spent1000Coins = true;
      this.addActivity('achievement', 'Spent 1000 coins! 💎', 100);
    }
    
    if (this.progress.totalItemsPurchased >= 1 && !this.progress.achievements.purchasedItem) {
      this.progress.achievements.purchasedItem = true;
    }
  }

  private checkStreakAchievements() {
    if (this.progress.currentStreak >= 3 && !this.progress.achievements.streak3Days) {
      this.progress.achievements.streak3Days = true;
      this.addActivity('achievement', '3 day streak! 🔥', 30);
    }
    
    if (this.progress.currentStreak >= 7 && !this.progress.achievements.streak7Days) {
      this.progress.achievements.streak7Days = true;
      this.addActivity('achievement', '7 day streak! 🔥🔥', 100);
    }
    
    if (this.progress.currentStreak >= 30 && !this.progress.achievements.streak30Days) {
      this.progress.achievements.streak30Days = true;
      this.addActivity('achievement', '30 day streak! LEGEND! 👑', 500);
    }
  }

  // Context Messages
  getContextMessage(): string {
    const now = new Date();
    const lastVisit = new Date(this.progress.lastVisit);
    const hoursSinceLastVisit = Math.floor((now.getTime() - lastVisit.getTime()) / (1000 * 60 * 60));
    
    // Time-based messages
    if (hoursSinceLastVisit < 1) {
      return "You're back! I just saw you~";
    } else if (hoursSinceLastVisit < 24) {
      return "Welcome back! I missed you!";
    } else if (hoursSinceLastVisit < 48) {
      return "Oh! You came back! I was waiting~";
    } else {
      return "Where have you been?! I was worried!";
    }
  }

  getStreakMessage(): string {
    if (this.progress.currentStreak === 0) {
      return "Let's start a new streak today!";
    } else if (this.progress.currentStreak < 3) {
      return `${this.progress.currentStreak} day streak! Keep going!`;
    } else if (this.progress.currentStreak < 7) {
      return `🔥 ${this.progress.currentStreak} day streak! You're on fire!`;
    } else if (this.progress.currentStreak < 30) {
      return `🔥🔥 ${this.progress.currentStreak} day streak! Amazing!`;
    } else {
      return `👑 ${this.progress.currentStreak} day streak! LEGENDARY!`;
    }
  }

  getWatchMessage(): string {
    const episodes = this.progress.totalEpisodesWatched;
    const hours = Math.floor(this.progress.totalWatchTime / 60);
    
    if (episodes === 0) {
      return "Ready to watch your first video?";
    } else if (episodes < 5) {
      return `You've watched ${episodes} videos! Great start!`;
    } else if (episodes < 20) {
      return `${episodes} videos! You're getting started!`;
    } else if (episodes < 50) {
      return `${episodes} videos! You're a real fan!`;
    } else {
      return `${episodes} videos, ${hours} hours! You're unstoppable!`;
    }
  }

  // Save with debounce
  private save() {
    if (this.saveDebounce) {
      clearTimeout(this.saveDebounce);
    }
    this.saveDebounce = setTimeout(() => {
      saveProgress(this.progress);
    }, 1000);
  }

  // Force save
  forceSave() {
    if (this.saveDebounce) {
      clearTimeout(this.saveDebounce);
    }
    saveProgress(this.progress);
  }
}

export default ProgressTracker;
/**
 * HOXBOX Growth System - Achievement Engine
 * Gamification milestones with rewards
 */

import React, { useState, useEffect } from 'react';

// ============================================
// ACHIEVEMENT TYPES
// ============================================

export type AchievementCategory = 
    | 'viewing'
    | 'coins'
    | 'unlock'
    | 'ads'
    | 'engagement'
    | 'streak';

export type AchievementRarity = 
    | 'bronze'
    | 'silver'
    | 'gold'
    | 'diamond'
    | 'legend';

export interface Achievement {
    id: string;
    name: string;
    description: string;
    icon: string;
    category: AchievementCategory;
    rarity: AchievementRarity;
    requirement: number;
    progress: number;
    isUnlocked: boolean;
    unlockedAt?: Date;
    rewards: {
        coins?: number;
        xp?: number;
        frame?: string;
        badge?: string;
        title?: string;
        decoration?: string;
    };
}

export interface AchievementProgress {
    userId: string;
    achievements: Map<string, number>; // achievementId -> progress
    unlockedAchievements: string[];
}

// ============================================
// ACHIEVEMENT DEFINITIONS
// ============================================

export const ACHIEVEMENTS: Achievement[] = [
    // Viewing Achievements
    {
        id: 'first-episode',
        name: 'First Steps',
        description: 'Watch your first episode',
        icon: '🎬',
        category: 'viewing',
        rarity: 'bronze',
        requirement: 1,
        progress: 0,
        isUnlocked: false,
        rewards: { coins: 50, xp: 100 }
    },
    {
        id: '10-episodes',
        name: 'Drama Enthusiast',
        description: 'Watch 10 episodes',
        icon: '📺',
        category: 'viewing',
        rarity: 'bronze',
        requirement: 10,
        progress: 0,
        isUnlocked: false,
        rewards: { coins: 200, xp: 500 }
    },
    {
        id: '100-episodes',
        name: 'Series Addict',
        description: 'Watch 100 episodes',
        icon: '🎥',
        category: 'viewing',
        rarity: 'silver',
        requirement: 100,
        progress: 0,
        isUnlocked: false,
        rewards: { coins: 1000, xp: 2000, frame: 'silver-cinema' }
    },
    {
        id: '1000-episodes',
        name: 'Legendary Viewer',
        description: 'Watch 1,000 episodes',
        icon: '👑',
        category: 'viewing',
        rarity: 'diamond',
        requirement: 1000,
        progress: 0,
        isUnlocked: false,
        rewards: { coins: 10000, xp: 20000, title: 'Legend Viewer', frame: 'legend-crown' }
    },
    // Coin Achievements
    {
        id: 'first-coins',
        name: 'Money Maker',
        description: 'Earn your first 1,000 coins',
        icon: '💰',
        category: 'coins',
        rarity: 'bronze',
        requirement: 1000,
        progress: 0,
        isUnlocked: false,
        rewards: { xp: 200 }
    },
    {
        id: '10k-coins',
        name: 'Wealthy',
        description: 'Earn 10,000 coins total',
        icon: '💎',
        category: 'coins',
        rarity: 'silver',
        requirement: 10000,
        progress: 0,
        isUnlocked: false,
        rewards: { xp: 1000, decoration: 'gold-aura' }
    },
    // Unlock Achievements
    {
        id: 'first-unlock',
        name: 'First Purchase',
        description: 'Unlock your first episode',
        icon: '🔓',
        category: 'unlock',
        rarity: 'bronze',
        requirement: 1,
        progress: 0,
        isUnlocked: false,
        rewards: { coins: 50, xp: 100 }
    },
    {
        id: '10-unlocks',
        name: 'Generous',
        description: 'Unlock 10 episodes',
        icon: '🎁',
        category: 'unlock',
        rarity: 'silver',
        requirement: 10,
        progress: 0,
        isUnlocked: false,
        rewards: { coins: 500, xp: 500, frame: 'golden-border' }
    },
    // Ad Achievements
    {
        id: 'first-ad',
        name: 'Ad Supporter',
        description: 'Watch your first ad',
        icon: '📢',
        category: 'ads',
        rarity: 'bronze',
        requirement: 1,
        progress: 0,
        isUnlocked: false,
        rewards: { coins: 10 }
    },
    {
        id: '100-ads',
        name: 'Ad VIP',
        description: 'Watch 100 ads',
        icon: '🏆',
        category: 'ads',
        rarity: 'gold',
        requirement: 100,
        progress: 0,
        isUnlocked: false,
        rewards: { coins: 1000, title: 'Ad Supporter' }
    },
    // Streak Achievements
    {
        id: '7-day-streak',
        name: 'Weekly Warrior',
        description: 'Login for 7 days in a row',
        icon: '🔥',
        category: 'streak',
        rarity: 'bronze',
        requirement: 7,
        progress: 0,
        isUnlocked: false,
        rewards: { coins: 200, xp: 300 }
    },
    {
        id: '30-day-streak',
        name: 'Monthly Master',
        description: 'Login for 30 days in a row',
        icon: '⭐',
        category: 'streak',
        rarity: 'diamond',
        requirement: 30,
        progress: 0,
        isUnlocked: false,
        rewards: { coins: 2000, xp: 5000, title: 'Monthly Master', frame: 'diamond-crown' }
    }
];

// ============================================
// ACHIEVEMENT ENGINE
// ============================================

export class AchievementEngine {
    private achievements: Map<string, number> = new Map();
    private unlocked: Set<string> = new Set();

    /**
     * Update progress for an achievement
     */
    updateProgress(achievementId: string, progress: number): { 
        updated: boolean; 
        isUnlocked: boolean; 
        rewards?: Achievement['rewards'];
    } {
        this.achievements.set(achievementId, progress);
        
        const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
        if (!achievement) return { updated: false, isUnlocked: false };

        const wasUnlocked = this.unlocked.has(achievementId);
        
        if (progress >= achievement.requirement && !wasUnlocked) {
            this.unlocked.add(achievementId);
            return { 
                updated: true, 
                isUnlocked: true, 
                rewards: achievement.rewards 
            };
        }

        return { updated: true, isUnlocked: wasUnlocked };
    }

    /**
     * Get all achievements with progress
     */
    getAchievements(): Achievement[] {
        return ACHIEVEMENTS.map(achievement => ({
            ...achievement,
            progress: this.achievements.get(achievement.id) || 0,
            isUnlocked: this.unlocked.has(achievement.id)
        }));
    }

    /**
     * Get unlocked achievements
     */
    getUnlockedAchievements(): Achievement[] {
        return this.getAchievements().filter(a => a.isUnlocked);
    }

    /**
     * Get achievement progress
     */
    getProgress(achievementId: string): number {
        return this.achievements.get(achievementId) || 0;
    }

    /**
     * Check if achievement is unlocked
     */
    isUnlocked(achievementId: string): boolean {
        return this.unlocked.has(achievementId);
    }

    /**
     * Get total XP from achievements
     */
    getTotalXPRewards(): number {
        return this.getUnlockedAchievements()
            .reduce((total, a) => total + (a.rewards.xp || 0), 0);
    }

    /**
     * Get total coin rewards
     */
    getTotalCoinRewards(): number {
        return this.getUnlockedAchievements()
            .reduce((total, a) => total + (a.rewards.coins || 0), 0);
    }
}

// ============================================
// ACHIEVEMENT CARD COMPONENT
// ============================================

interface AchievementCardProps {
    achievement: Achievement;
    onClick?: () => void;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({ 
    achievement, 
    onClick 
}) => {
    const rarityColors = {
        bronze: { bg: 'bg-amber-700', border: 'border-amber-600', text: 'text-amber-400' },
        silver: { bg: 'bg-gray-500', border: 'border-gray-400', text: 'text-gray-300' },
        gold: { bg: 'bg-yellow-600', border: 'border-yellow-500', text: 'text-yellow-400' },
        diamond: { bg: 'bg-cyan-600', border: 'border-cyan-500', text: 'text-cyan-300' },
        legend: { bg: 'bg-gradient-to-r from-purple-600 to-pink-600', border: 'border-purple-400', text: 'text-white' }
    }[achievement.rarity];

    const progressPercent = Math.min(100, (achievement.progress / achievement.requirement) * 100);

    return (
        <div 
            onClick={onClick}
            className={`
                relative rounded-xl p-4 cursor-pointer transition-all
                ${achievement.isUnlocked 
                    ? `${rarityColors.bg} ${rarityColors.border} border-2` 
                    : 'bg-gray-800 border border-gray-700 opacity-70'
                }
                hover:scale-[1.02]
            `}
        >
            {achievement.isUnlocked && (
                <div className="absolute top-2 right-2 text-green-400 text-xl">✓</div>
            )}

            <div className="text-3xl mb-2">{achievement.icon}</div>
            <h3 className={`font-bold ${rarityColors.text}`}>{achievement.name}</h3>
            <p className="text-xs text-gray-400 mt-1">{achievement.description}</p>

            {/* Progress bar */}
            <div className="mt-3">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{achievement.progress}/{achievement.requirement}</span>
                    <span>{Math.round(progressPercent)}%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                        className={`h-full transition-all ${rarityColors.bg}`}
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
            </div>

            {/* Rewards */}
            <div className="mt-3 flex flex-wrap gap-2">
                {achievement.rewards.coins && (
                    <span className="text-xs px-2 py-1 rounded bg-yellow-600/30 text-yellow-400">
                        💰 {achievement.rewards.coins}
                    </span>
                )}
                {achievement.rewards.xp && (
                    <span className="text-xs px-2 py-1 rounded bg-blue-600/30 text-blue-400">
                        XP {achievement.rewards.xp}
                    </span>
                )}
                {achievement.rewards.frame && (
                    <span className="text-xs px-2 py-1 rounded bg-purple-600/30 text-purple-400">
                        🎁 {achievement.rewards.frame}
                    </span>
                )}
            </div>
        </div>
    );
};

export default {
    AchievementEngine,
    AchievementCard,
    ACHIEVEMENTS
};
/**
 * HOXBOX Growth System - Daily Missions System
 * Gamified daily tasks with rewards
 */

import React, { useState, useEffect, useCallback } from 'react';

// ============================================
// MISSION TYPES
// ============================================

export type MissionDifficulty = 'easy' | 'medium' | 'hard';
export type MissionCategory = 'watch' | 'unlock' | 'ads' | 'engagement' | 'social';

export interface Mission {
    id: string;
    name: string;
    description: string;
    icon: string;
    category: MissionCategory;
    difficulty: MissionDifficulty;
    requirement: number;
    progress: number;
    isCompleted: boolean;
    isClaimed: boolean;
    expiresAt: Date;
    rewards: {
        coins?: number;
        xp?: number;
        item?: string;
    };
    theme?: 'boy' | 'girl' | 'femboy' | 'all';
}

// ============================================
// MISSION DEFINITIONS
// ============================================

const MISSION_TEMPLATES: Omit<Mission, 'progress' | 'isCompleted' | 'isClaimed' | 'expiresAt'>[] = [
    // Watch missions
    {
        id: 'watch-3-episodes',
        name: 'Binge Watcher',
        description: 'Watch 3 episodes today',
        icon: '📺',
        category: 'watch',
        difficulty: 'easy',
        requirement: 3,
        rewards: { coins: 100, xp: 150 }
    },
    {
        id: 'watch-5-episodes',
        name: 'Drama Fan',
        description: 'Watch 5 episodes today',
        icon: '🎬',
        category: 'watch',
        difficulty: 'medium',
        requirement: 5,
        rewards: { coins: 250, xp: 400 }
    },
    {
        id: 'watch-30-min',
        name: 'Marathon Mode',
        description: 'Watch for 30 minutes',
        icon: '⏱️',
        category: 'watch',
        difficulty: 'easy',
        requirement: 30,
        rewards: { coins: 80, xp: 100 }
    },
    // Unlock missions
    {
        id: 'unlock-1',
        name: 'First Step',
        description: 'Unlock 1 episode',
        icon: '🔓',
        category: 'unlock',
        difficulty: 'easy',
        requirement: 1,
        rewards: { coins: 50, xp: 75 }
    },
    {
        id: 'unlock-3',
        name: 'Generous Supporter',
        description: 'Unlock 3 episodes',
        icon: '🎁',
        category: 'unlock',
        difficulty: 'medium',
        requirement: 3,
        rewards: { coins: 200, xp: 300 }
    },
    // Ad missions
    {
        id: 'watch-ad',
        name: 'Ad Supporter',
        description: 'Watch 1 ad',
        icon: '📢',
        category: 'ads',
        difficulty: 'easy',
        requirement: 1,
        rewards: { coins: 20 }
    },
    {
        id: 'watch-5-ads',
        name: 'Ad Champion',
        description: 'Watch 5 ads',
        icon: '🏆',
        category: 'ads',
        difficulty: 'hard',
        requirement: 5,
        rewards: { coins: 150, xp: 200 }
    },
    // Engagement missions
    {
        id: 'login-today',
        name: 'Daily Login',
        description: 'Login today',
        icon: '👋',
        category: 'engagement',
        difficulty: 'easy',
        requirement: 1,
        rewards: { coins: 30, xp: 50 }
    },
    // Social missions
    {
        id: 'share-drama',
        name: 'Social Butterfly',
        description: 'Share a drama',
        icon: '📤',
        category: 'social',
        difficulty: 'medium',
        requirement: 1,
        rewards: { coins: 100, xp: 150 }
    }
];

// ============================================
// MISSION ENGINE
// ============================================

export class MissionEngine {
    private missions: Map<string, Mission> = new Map();
    private dailyReset: Date;

    constructor() {
        this.dailyReset = this.getNextResetTime();
        this.initializeDailyMissions();
    }

    private getNextResetTime(): Date {
        const now = new Date();
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);
        return tomorrow;
    }

    private initializeDailyMissions(): void {
        const now = new Date();
        
        // Select 5 random missions for the day
        const shuffled = [...MISSION_TEMPLATES].sort(() => 0.5 - Math.random());
        const dailyMissions = shuffled.slice(0, 5);

        dailyMissions.forEach(template => {
            const mission: Mission = {
                ...template,
                progress: 0,
                isCompleted: false,
                isClaimed: false,
                expiresAt: this.dailyReset
            };
            this.missions.set(mission.id, mission);
        });
    }

    /**
     * Update mission progress
     */
    updateProgress(missionId: string, progress: number): { 
        updated: boolean; 
        isCompleted: boolean;
    } {
        const mission = this.missions.get(missionId);
        if (!mission) return { updated: false, isCompleted: false };

        mission.progress = progress;
        
        if (progress >= mission.requirement && !mission.isCompleted) {
            mission.isCompleted = true;
            return { updated: true, isCompleted: true };
        }

        return { updated: true, isCompleted: false };
    }

    /**
     * Claim mission rewards
     */
    claimRewards(missionId: string): Mission['rewards'] | null {
        const mission = this.missions.get(missionId);
        if (!mission || !mission.isCompleted || mission.isClaimed) {
            return null;
        }

        mission.isClaimed = true;
        return mission.rewards;
    }

    /**
     * Get all missions
     */
    getMissions(): Mission[] {
        return Array.from(this.missions.values());
    }

    /**
     * Get active (incomplete) missions
     */
    getActiveMissions(): Mission[] {
        return this.getMissions().filter(m => !m.isCompleted);
    }

    /**
     * Get completed but unclaimed missions
     */
    getClaimableMissions(): Mission[] {
        return this.getMissions().filter(m => m.isCompleted && !m.isClaimed);
    }

    /**
     * Get claimed missions
     */
    getClaimedMissions(): Mission[] {
        return this.getMissions().filter(m => m.isClaimed);
    }

    /**
     * Check and reset daily missions if needed
     */
    checkDailyReset(): boolean {
        const now = new Date();
        if (now >= this.dailyReset) {
            this.dailyReset = this.getNextResetTime();
            this.initializeDailyMissions();
            return true;
        }
        return false;
    }

    /**
     * Get daily progress
     */
    getDailyProgress(): { completed: number; total: number; percentage: number } {
        const missions = this.getMissions();
        const completed = missions.filter(m => m.isCompleted).length;
        const total = missions.length;
        return {
            completed,
            total,
            percentage: total > 0 ? (completed / total) * 100 : 0
        };
    }
}

// ============================================
// MISSION CARD COMPONENT
// ============================================

interface MissionCardProps {
    mission: Mission;
    onClaim?: () => void;
}

export const MissionCard: React.FC<MissionCardProps> = ({ mission, onClaim }) => {
    const difficultyColors = {
        easy: 'bg-green-600',
        medium: 'bg-yellow-600',
        hard: 'bg-red-600'
    };

    const progressPercent = Math.min(100, (mission.progress / mission.requirement) * 100);

    return (
        <div className="relative bg-gray-800 rounded-xl p-4 border border-gray-700">
            {mission.isCompleted && !mission.isClaimed && (
                <div className="absolute top-2 right-2">
                    <button
                        onClick={onClaim}
                        className="px-3 py-1 rounded-full text-xs font-bold bg-green-500 text-white hover:bg-green-600"
                    >
                        CLAIM
                    </button>
                </div>
            )}

            {mission.isClaimed && (
                <div className="absolute top-2 right-2 text-green-400 text-xl">✓</div>
            )}

            <div className="flex items-start gap-3">
                <div className="text-3xl">{mission.icon}</div>
                <div className="flex-1">
                    <h3 className="font-bold text-white">{mission.name}</h3>
                    <p className="text-sm text-gray-400 mt-1">{mission.description}</p>
                </div>
            </div>

            {/* Progress */}
            <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{mission.progress}/{mission.requirement}</span>
                    <span className={`px-2 py-0.5 rounded ${difficultyColors[mission.difficulty]} text-white text-xs`}>
                        {mission.difficulty}
                    </span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                        className={`h-full transition-all ${mission.isCompleted ? 'bg-green-500' : 'bg-blue-500'}`}
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
            </div>

            {/* Rewards */}
            <div className="mt-3 flex items-center gap-2">
                {mission.rewards.coins && (
                    <span className="text-sm text-yellow-400 font-semibold">
                        💰 {mission.rewards.coins}
                    </span>
                )}
                {mission.rewards.xp && (
                    <span className="text-sm text-blue-400 font-semibold">
                        +{mission.rewards.xp} XP
                    </span>
                )}
            </div>

            {/* Time remaining */}
            {!mission.isClaimed && (
                <div className="mt-3 text-xs text-gray-500">
                    Resets in: {getTimeRemaining(mission.expiresAt)}
                </div>
            )}
        </div>
    );
};

// ============================================
// DAILY MISSION PROGRESS COMPONENT
// ============================================

interface DailyProgressProps {
    progress: { completed: number; total: number; percentage: number };
    theme: 'boy' | 'girl' | 'femboy';
}

export const DailyProgress: React.FC<DailyProgressProps> = ({ progress, theme }) => {
    const themeColors = {
        boy: '#00D4FF',
        girl: '#FF69B4',
        femboy: '#C084FC'
    };

    return (
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-white">Daily Missions</h3>
                <span className="text-lg font-bold" style={{ color: themeColors[theme] }}>
                    {progress.completed}/{progress.total}
                </span>
            </div>

            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                <div 
                    className="h-full transition-all"
                    style={{ 
                        width: `${progress.percentage}%`,
                        background: `linear-gradient(90deg, ${themeColors[theme]}, ${themeColors[theme]}80)`
                    }}
                />
            </div>

            <div className="mt-2 text-center text-sm text-gray-400">
                {progress.percentage}% Complete
            </div>

            {/* Bonus indicator */}
            {progress.completed === progress.total && (
                <div className="mt-3 text-center text-green-400 font-bold">
                    🎉 All Daily Missions Complete!
                </div>
            )}
        </div>
    );
};

// ============================================
// HELPERS
// ============================================

function getTimeRemaining(expiresAt: Date): string {
    const now = new Date();
    const diff = expiresAt.getTime() - now.getTime();
    
    if (diff <= 0) return 'Expired';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h ${minutes}m`;
}

export default {
    MissionEngine,
    MissionCard,
    DailyProgress,
    MISSION_TEMPLATES
};
/**
 * HOXBOX Growth System - XP & Level System
 * Account progression with unlocks
 */

import React, { useState, useEffect, useMemo } from 'react';

// ============================================
// XP TYPES
// ============================================

export interface UserLevel {
    level: number;
    xp: number;
    xpToNextLevel: number;
    title: string;
    unlockedItems: string[];
    theme: 'boy' | 'girl' | 'femboy';
}

export interface LevelConfig {
    level: number;
    minXP: number;
    maxXP: number;
    title: string;
    unlockedFrames: string[];
    unlockedTitles: string[];
    unlockedDecorations: string[];
}

// ============================================
// LEVEL CONFIGURATIONS
// ============================================

const BOY_LEVELS: LevelConfig[] = [
    { level: 1, minXP: 0, maxXP: 100, title: 'Newcomer', unlockedFrames: [], unlockedTitles: [], unlockedDecorations: [] },
    { level: 5, minXP: 400, maxXP: 1000, title: 'Spark', unlockedFrames: ['basic-frame'], unlockedTitles: [], unlockedDecorations: [] },
    { level: 10, minXP: 1000, maxXP: 2500, title: 'Charger', unlockedFrames: ['electric-frame'], unlockedTitles: ['Power User'], unlockedDecorations: [] },
    { level: 15, minXP: 2500, maxXP: 5000, title: 'Volt', unlockedFrames: [], unlockedTitles: [], unlockedDecorations: ['lightning-aura'] },
    { level: 20, minXP: 5000, maxXP: 10000, title: 'Surge', unlockedFrames: ['thunder-frame'], unlockedTitles: ['Thunder'], unlockedDecorations: [] },
    { level: 30, minXP: 10000, maxXP: 20000, title: 'Storm', unlockedFrames: [], unlockedTitles: [], unlockedDecorations: ['storm-aura'] },
    { level: 50, minXP: 20000, maxXP: 50000, title: 'Power', unlockedFrames: ['legend-frame'], unlockedTitles: ['Power Master'], unlockedDecorations: ['legend-aura'] },
    { level: 100, minXP: 50000, maxXP: Infinity, title: 'Legend', unlockedFrames: ['ultimate-frame'], unlockedTitles: ['Legendary'], unlockedDecorations: ['ultimate-aura'] }
];

const GIRL_LEVELS: LevelConfig[] = [
    { level: 1, minXP: 0, maxXP: 100, title: 'Newbie', unlockedFrames: [], unlockedTitles: [], unlockedDecorations: [] },
    { level: 5, minXP: 400, maxXP: 1000, title: 'Sweetie', unlockedFrames: ['basic-frame'], unlockedTitles: [], unlockedDecorations: [] },
    { level: 10, minXP: 1000, maxXP: 2500, title: 'Cutie', unlockedFrames: ['heart-frame'], unlockedTitles: ['Sweet'], unlockedDecorations: [] },
    { level: 15, minXP: 2500, maxXP: 5000, title: 'Princess', unlockedFrames: [], unlockedTitles: [], unlockedDecorations: ['flower-aura'] },
    { level: 20, minXP: 5000, maxXP: 10000, title: 'Duchess', unlockedFrames: ['royal-frame'], unlockedTitles: ['Royal'], unlockedDecorations: [] },
    { level: 30, minXP: 10000, maxXP: 20000, title: 'Queen', unlockedFrames: [], unlockedTitles: [], unlockedDecorations: ['queen-aura'] },
    { level: 50, minXP: 20000, maxXP: 50000, title: 'Empress', unlockedFrames: ['legend-frame'], unlockedTitles: ['Empress'], unlockedDecorations: ['legend-aura'] },
    { level: 100, minXP: 50000, maxXP: Infinity, title: 'Legend', unlockedFrames: ['ultimate-frame'], unlockedTitles: ['Legendary'], unlockedDecorations: ['ultimate-aura'] }
];

const FEMBOY_LEVELS: LevelConfig[] = [
    { level: 1, minXP: 0, maxXP: 100, title: 'Newcomer', unlockedFrames: [], unlockedTitles: [], unlockedDecorations: [] },
    { level: 5, minXP: 400, maxXP: 1000, title: 'Glitter', unlockedFrames: ['basic-frame'], unlockedTitles: [], unlockedDecorations: [] },
    { level: 10, minXP: 1000, maxXP: 2500, title: 'Shimmer', unlockedFrames: ['crystal-frame'], unlockedTitles: ['Shimmer'], unlockedDecorations: [] },
    { level: 15, minXP: 2500, maxXP: 5000, title: 'Sparkle', unlockedFrames: [], unlockedTitles: [], unlockedDecorations: ['dream-aura'] },
    { level: 20, minXP: 5000, maxXP: 10000, title: 'Gleam', unlockedFrames: ['ethereal-frame'], unlockedTitles: ['Ethereal'], unlockedDecorations: [] },
    { level: 30, minXP: 10000, maxXP: 20000, title: 'Radiant', unlockedFrames: [], unlockedTitles: [], unlockedDecorations: ['radiant-aura'] },
    { level: 50, minXP: 20000, maxXP: 50000, title: 'Majestic', unlockedFrames: ['legend-frame'], unlockedTitles: ['Majestic'], unlockedDecorations: ['legend-aura'] },
    { level: 100, minXP: 50000, maxXP: Infinity, title: 'Legend', unlockedFrames: ['ultimate-frame'], unlockedTitles: ['Legendary'], unlockedDecorations: ['ultimate-aura'] }
];

const LEVELS = {
    boy: BOY_LEVELS,
    girl: GIRL_LEVELS,
    femboy: FEMBOY_LEVELS
};

// ============================================
// XP ENGINE
// ============================================

export class XPEngine {
    private totalXP: number = 0;
    private theme: 'boy' | 'girl' | 'femboy' = 'femboy';

    setTheme(theme: 'boy' | 'girl' | 'femboy'): void {
        this.theme = theme;
    }

    /**
     * Add XP
     */
    addXP(amount: number): { 
        newTotal: number; 
        leveledUp: boolean; 
        newLevel: number;
        newUnlocks: string[];
    } {
        const oldLevel = this.getLevel();
        this.totalXP += amount;
        const newLevel = this.getLevel();
        const leveledUp = newLevel > oldLevel;
        const newUnlocks = leveledUp ? this.getUnlocksAtLevel(newLevel) : [];

        return {
            newTotal: this.totalXP,
            leveledUp,
            newLevel,
            newUnlocks
        };
    }

    /**
     * Get current level
     */
    getLevel(): number {
        const levels = LEVELS[this.theme];
        for (let i = levels.length - 1; i >= 0; i--) {
            if (this.totalXP >= levels[i].minXP) {
                return levels[i].level;
            }
        }
        return 1;
    }

    /**
     * Get XP to next level
     */
    getXPToNextLevel(): number {
        const levels = LEVELS[this.theme];
        const currentLevel = this.getLevel();
        const nextLevelConfig = levels.find(l => l.level === currentLevel + 1);
        
        if (!nextLevelConfig) return 0;
        
        const xpForCurrentLevel = this.getLevelXP();
        return nextLevelConfig.minXP - xpForCurrentLevel;
    }

    /**
     * Get progress to next level
     */
    getProgressToNextLevel(): { current: number; needed: number; percentage: number } {
        const levels = LEVELS[this.theme];
        const currentLevel = this.getLevel();
        const currentConfig = levels.find(l => l.level === currentLevel);
        const nextConfig = levels.find(l => l.level === currentLevel + 1);

        if (!currentConfig || !nextConfig) {
            return { current: 0, needed: 0, percentage: 100 };
        }

        const xpInLevel = this.totalXP - currentConfig.minXP;
        const xpNeeded = currentConfig.maxXP - currentConfig.minXP;
        const percentage = Math.min(100, (xpInLevel / xpNeeded) * 100);

        return {
            current: xpInLevel,
            needed: xpNeeded,
            percentage
        };
    }

    /**
     * Get level for current XP
     */
    getLevelXP(): number {
        return this.totalXP;
    }

    /**
     * Get title for current level
     */
    getTitle(): string {
        const levels = LEVELS[this.theme];
        const currentLevel = this.getLevel();
        const config = levels.find(l => l.level === currentLevel);
        return config?.title || 'Unknown';
    }

    /**
     * Get unlocked items at specific level
     */
    getUnlocksAtLevel(level: number): string[] {
        const levels = LEVELS[this.theme];
        const config = levels.find(l => l.level === level);
        if (!config) return [];

        return [
            ...config.unlockedFrames,
            ...config.unlockedTitles,
            ...config.unlockedDecorations
        ];
    }

    /**
     * Get all unlocked items for current level
     */
    getAllUnlockedItems(): string[] {
        const levels = LEVELS[this.theme];
        const currentLevel = this.getLevel();
        const allUnlocks: string[] = [];

        for (const config of levels) {
            if (config.level <= currentLevel) {
                allUnlocks.push(...config.unlockedFrames, ...config.unlockedTitles, ...config.unlockedDecorations);
            }
        }

        return [...new Set(allUnlocks)];
    }

    /**
     * Get XP needed for specific level
     */
    getXPForLevel(level: number): number {
        const levels = LEVELS[this.theme];
        const config = levels.find(l => l.level === level);
        return config?.minXP || 0;
    }

    /**
     * Get level distribution
     */
    getLevelDistribution(): Array<{ level: number; userCount: number }> {
        return BOY_LEVELS.map(l => ({ level: l.level, userCount: 0 }));
    }
}

// ============================================
// LEVEL DISPLAY COMPONENT
// ============================================

interface LevelDisplayProps {
    level: number;
    xp: number;
    theme: 'boy' | 'girl' | 'femboy';
}

export const LevelDisplay: React.FC<LevelDisplayProps> = ({ level, xp, theme }) => {
    const themeColors = {
        boy: '#00D4FF',
        girl: '#FF69B4',
        femboy: '#C084FC'
    };

    const engine = useMemo(() => {
        const e = new XPEngine();
        e.setTheme(theme);
        e.addXP(xp);
        return e;
    }, [theme, xp]);

    const progress = engine.getProgressToNextLevel();
    const title = engine.getTitle();

    return (
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center gap-4">
                {/* Level badge */}
                <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold"
                    style={{ 
                        background: `linear-gradient(135deg, ${themeColors[theme]}, ${themeColors[theme]}80)`,
                        boxShadow: `0 0 20px ${themeColors[theme]}50`
                    }}
                >
                    {level}
                </div>

                <div className="flex-1">
                    <h3 className="font-bold text-white text-lg">{title}</h3>
                    <p className="text-sm text-gray-400">{xp.toLocaleString()} XP Total</p>
                </div>
            </div>

            {/* Progress bar */}
            <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Level {level}</span>
                    <span>Level {level + 1}</span>
                </div>
                <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                        className="h-full rounded-full transition-all"
                        style={{ 
                            width: `${progress.percentage}%`,
                            background: `linear-gradient(90deg, ${themeColors[theme]}, ${themeColors[theme]}80)`
                        }}
                    />
                </div>
                <div className="text-center text-xs text-gray-500 mt-1">
                    {progress.current.toLocaleString()} / {progress.needed.toLocaleString()} XP
                </div>
            </div>
        </div>
    );
};

// ============================================
// XP GAIN ANIMATION
// ============================================

interface XPGainPopupProps {
    amount: number;
    onComplete?: () => void;
}

export const XPGainPopup: React.FC<XPGainPopupProps> = ({ amount, onComplete }) => {
    useEffect(() => {
        const timer = setTimeout(() => onComplete?.(), 2000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
            <div 
                className="text-4xl font-bold animate-bounce"
                style={{
                    color: '#C084FC',
                    textShadow: '0 0 20px rgba(192, 132, 252, 0.8)'
                }}
            >
                +{amount} XP ⚡
            </div>
        </div>
    );
};

export default {
    XPEngine,
    LevelDisplay,
    XPGainPopup,
    LEVELS
};
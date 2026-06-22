/**
 * HOXBOX Growth System - Smart Recommendation Engine
 * Personalizes content based on user behavior and preferences
 */

import React, { useState, useEffect, useMemo } from 'react';

// ============================================
// RECOMMENDATION TYPES
// ============================================

export type RecommendationType = 
    | 'recommended-for-you'
    | 'continue-watching'
    | 'trending-theme'
    | 'because-you-watched'
    | 'popular-boy'
    | 'popular-girl'
    | 'popular-femboy';

export interface RecommendationItem {
    id: string;
    type: 'drama' | 'episode';
    title: string;
    coverUrl: string;
    category: string;
    theme: 'boy' | 'girl' | 'femboy';
    matchScore: number;
    reason: string;
    watchCount: number;
    rating: number;
}

export interface UserProfile {
    userId: string;
    theme: 'boy' | 'girl' | 'femboy';
    watchHistory: string[];
    completedDramas: string[];
    favorites: string[];
    unlockHistory: string[];
    adViews: number;
    completionRate: number;
    preferences: {
        categories: string[];
        tags: string[];
    };
}

// ============================================
// RECOMMENDATION ENGINE
// ============================================

export class RecommendationEngine {
    private userProfile: UserProfile | null = null;
    private catalog: RecommendationItem[] = [];

    /**
     * Set user profile for personalized recommendations
     */
    setUserProfile(profile: UserProfile): void {
        this.userProfile = profile;
    }

    /**
     * Set content catalog
     */
    setCatalog(items: RecommendationItem[]): void {
        this.catalog = items;
    }

    /**
     * Get recommended for you
     */
    getRecommendedForYou(limit: number = 10): RecommendationItem[] {
        if (!this.userProfile) return [];

        const scores = this.catalog.map(item => {
            let score = 0;

            // Category match
            if (this.userProfile!.preferences.categories.includes(item.category)) {
                score += 30;
            }

            // Theme match
            if (item.theme === this.userProfile!.theme) {
                score += 25;
            }

            // Not watched
            if (!this.userProfile!.watchHistory.includes(item.id)) {
                score += 20;
            }

            // Not completed
            if (!this.userProfile!.completedDramas.includes(item.id)) {
                score += 15;
            }

            // High rating
            score += item.rating * 2;

            // Watch count (popularity boost)
            score += Math.min(item.watchCount / 1000, 10);

            return { item, score };
        });

        return scores
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map(s => ({
                ...s.item,
                matchScore: s.score,
                reason: 'Based on your preferences'
            }));
    }

    /**
     * Get continue watching
     */
    getContinueWatching(limit: number = 5): RecommendationItem[] {
        if (!this.userProfile) return [];

        return this.catalog
            .filter(item => this.userProfile!.watchHistory.includes(item.id))
            .filter(item => !this.userProfile!.completedDramas.includes(item.id))
            .sort((a, b) => b.rating - a.rating)
            .slice(0, limit)
            .map(item => ({
                ...item,
                matchScore: 85,
                reason: 'Continue your watch session'
            }));
    }

    /**
     * Get trending in user's theme
     */
    getTrendingInTheme(limit: number = 10): RecommendationItem[] {
        if (!this.userProfile) return [];

        return this.catalog
            .filter(item => item.theme === this.userProfile!.theme)
            .sort((a, b) => b.watchCount - a.watchCount)
            .slice(0, limit)
            .map(item => ({
                ...item,
                matchScore: item.watchCount / 100,
                reason: `Trending in ${this.userProfile!.theme} Mode`
            }));
    }

    /**
     * Get "Because you watched" recommendations
     */
    getBecauseYouWatched(dramaId: string, limit: number = 5): RecommendationItem[] {
        const watchedDrama = this.catalog.find(item => item.id === dramaId);
        if (!watchedDrama) return [];

        const similarCategory = watchedDrama.category;

        return this.catalog
            .filter(item => 
                item.category === similarCategory && 
                item.id !== dramaId &&
                !this.userProfile?.completedDramas.includes(item.id)
            )
            .sort((a, b) => b.rating - a.rating)
            .slice(0, limit)
            .map(item => ({
                ...item,
                matchScore: 80,
                reason: `Because you watched ${watchedDrama.title}`
            }));
    }

    /**
     * Get popular in specific theme
     */
    getPopularInTheme(theme: 'boy' | 'girl' | 'femboy', limit: number = 10): RecommendationItem[] {
        return this.catalog
            .filter(item => item.theme === theme)
            .sort((a, b) => b.watchCount - a.watchCount)
            .slice(0, limit)
            .map(item => ({
                ...item,
                matchScore: item.watchCount,
                reason: `Popular in ${theme} Mode`
            }));
    }

    /**
     * Get all recommendations as a feed
     */
    getFullFeed(): Record<RecommendationType, RecommendationItem[]> {
        return {
            'recommended-for-you': this.getRecommendedForYou(10),
            'continue-watching': this.getContinueWatching(5),
            'trending-theme': this.getTrendingInTheme(10),
            'because-you-watched': [], // Requires drama ID
            'popular-boy': this.getPopularInTheme('boy', 10),
            'popular-girl': this.getPopularInTheme('girl', 10),
            'popular-femboy': this.getPopularInTheme('femboy', 10)
        };
    }
}

// ============================================
// RECOMMENDATION CARD COMPONENT
// ============================================

interface RecommendationCardProps {
    item: RecommendationItem;
    onClick?: () => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ item, onClick }) => {
    const themeColors = {
        boy: { bg: 'bg-blue-600', text: 'text-blue-400' },
        girl: { bg: 'bg-pink-600', text: 'text-pink-400' },
        femboy: { bg: 'bg-purple-600', text: 'text-purple-400' }
    }[item.theme];

    return (
        <div 
            onClick={onClick}
            className="relative rounded-xl overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform"
        >
            <img 
                src={item.coverUrl} 
                alt={item.title}
                className="w-full h-48 object-cover"
            />
            
            {/* Theme badge */}
            <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold ${themeColors.bg} text-white`}>
                {item.theme === 'boy' ? '⚡' : item.theme === 'girl' ? '💖' : '💎'}
            </div>

            {/* Match score */}
            <div className="absolute bottom-2 left-2 px-2 py-1 rounded-lg bg-black/70 text-xs font-bold text-green-400">
                {Math.round(item.matchScore)}% match
            </div>

            {/* Info */}
            <div className="p-3 bg-gray-900">
                <h3 className="font-semibold text-white truncate">{item.title}</h3>
                <p className="text-xs text-gray-400 mt-1">{item.reason}</p>
                <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-gray-500">{item.category}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-500">{item.watchCount.toLocaleString()} views</span>
                </div>
            </div>
        </div>
    );
};

// ============================================
// RECOMMENDATION FEED
// ============================================

interface RecommendationFeedProps {
    recommendations: Record<RecommendationType, RecommendationItem[]>;
    onItemClick?: (item: RecommendationItem) => void;
}

export const RecommendationFeed: React.FC<RecommendationFeedProps> = ({ 
    recommendations, 
    onItemClick 
}) => {
    const sections = [
        { key: 'recommended-for-you' as RecommendationType, title: '🔥 For You', icon: '🎯' },
        { key: 'continue-watching' as RecommendationType, title: '▶️ Continue Watching', icon: '⏯️' },
        { key: 'trending-theme' as RecommendationType, title: '📈 Trending Now', icon: '🔥' },
        { key: 'popular-boy' as RecommendationType, title: '⚡ Boy Mode Popular', icon: '👔' },
        { key: 'popular-girl' as RecommendationType, title: '💖 Girl Mode Popular', icon: '🐱' },
        { key: 'popular-femboy' as RecommendationType, title: '💎 Femboy Mode Popular', icon: '🐈‍⬛' }
    ];

    return (
        <div className="space-y-8">
            {sections.map(section => {
                const items = recommendations[section.key];
                if (!items || items.length === 0) return null;

                return (
                    <div key={section.key}>
                        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <span>{section.icon}</span>
                            {section.title}
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                            {items.slice(0, 5).map(item => (
                                <RecommendationCard 
                                    key={item.id}
                                    item={item}
                                    onClick={() => onItemClick?.(item)}
                                />
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default {
    RecommendationEngine,
    RecommendationCard,
    RecommendationFeed
};
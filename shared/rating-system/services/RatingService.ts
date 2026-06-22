/**
 * HOXBOX Rating System - Core Service
 * Enterprise-grade rating business logic
 */

import {
    Rating,
    RatingCreate,
    RatingUpdate,
    RatingValue,
    DramaRatingSummary,
    EpisodeRatingSummary,
    TopRatedItem,
    FraudAlert,
    RatingAnalytics,
    FraudSeverity,
    RatingValidation,
    RatingValidationError,
    RatingTheme,
    RATING_SCORES
} from '../types/rating.types';

// ============================================
// RATING VALIDATION
// ============================================

export class RatingValidator {
    static validateCreate(data: Partial<RatingCreate>): RatingValidation {
        const errors: RatingValidationError[] = [];

        if (!data.userId) {
            errors.push({
                field: 'userId',
                code: 'USER_ID_REQUIRED',
                message: 'User ID is required'
            });
        }

        if (!data.episodeId) {
            errors.push({
                field: 'episodeId',
                code: 'EPISODE_ID_REQUIRED',
                message: 'Episode ID is required'
            });
        }

        if (!data.dramaId) {
            errors.push({
                field: 'dramaId',
                code: 'DRAMA_ID_REQUIRED',
                message: 'Drama ID is required'
            });
        }

        if (!data.ratingValue || data.ratingValue < 1 || data.ratingValue > 5) {
            errors.push({
                field: 'ratingValue',
                code: 'INVALID_RATING',
                message: 'Rating must be between 1 and 5'
            });
        }

        if (!data.deviceHash) {
            errors.push({
                field: 'deviceHash',
                code: 'DEVICE_HASH_REQUIRED',
                message: 'Device hash is required'
            });
        }

        if (!data.ipAddress) {
            errors.push({
                field: 'ipAddress',
                code: 'IP_REQUIRED',
                message: 'IP address is required'
            });
        }

        return {
            valid: errors.length === 0,
            errors
        };
    }
}

// ============================================
// RATING ENGINE
// ============================================

export class RatingEngine {
    private ratings: Map<string, Rating> = new Map();
    private userEpisodeRatings: Map<string, Set<string>> = new Map();
    private deviceEpisodeRatings: Map<string, Set<string>> = new Map();
    private ipEpisodeRatings: Map<string, Set<string>> = new Map();

    // Create a new rating
    async createRating(data: RatingCreate): Promise<Rating | null> {
        const validation = RatingValidator.validateCreate(data);
        if (!validation.valid) {
            return null;
        }

        // Check for duplicate user-episode
        const userKey = `${data.userId}:${data.episodeId}`;
        if (this.userEpisodeRatings.has(userKey)) {
            return null;
        }

        // Check for duplicate device-episode
        const deviceKey = `${data.deviceHash}:${data.episodeId}`;
        if (this.deviceEpisodeRatings.has(deviceKey)) {
            return null;
        }

        // Check for duplicate IP-episode
        const ipKey = `${data.ipAddress}:${data.episodeId}`;
        if (this.ipEpisodeRatings.has(ipKey)) {
            return null;
        }

        const rating: Rating = {
            id: this.generateId(),
            userId: data.userId,
            episodeId: data.episodeId,
            dramaId: data.dramaId,
            ratingValue: data.ratingValue,
            deviceHash: data.deviceHash,
            ipAddress: data.ipAddress,
            userAgent: data.userAgent,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        this.ratings.set(rating.id, rating);
        
        // Update indexes
        this.addToIndex(this.userEpisodeRatings, userKey, rating.id);
        this.addToIndex(this.deviceEpisodeRatings, deviceKey, rating.id);
        this.addToIndex(this.ipEpisodeRatings, ipKey, rating.id);

        return rating;
    }

    // Update existing rating
    async updateRating(data: RatingUpdate): Promise<Rating | null> {
        const existing = this.ratings.get(data.ratingId);
        if (!existing) return null;
        
        if (existing.userId !== data.userId) return null;
        
        if (data.ratingValue < 1 || data.ratingValue > 5) return null;

        const updated: Rating = {
            ...existing,
            ratingValue: data.ratingValue,
            updatedAt: new Date()
        };

        this.ratings.set(data.ratingId, updated);
        return updated;
    }

    // Delete rating
    async deleteRating(ratingId: string, userId: string): Promise<boolean> {
        const rating = this.ratings.get(ratingId);
        if (!rating) return false;
        if (rating.userId !== userId) return false;

        this.ratings.delete(ratingId);
        return true;
    }

    // Get episode ratings
    async getEpisodeRatings(episodeId: string): Promise<EpisodeRatingSummary> {
        const episodeRatings = Array.from(this.ratings.values())
            .filter(r => r.episodeId === episodeId);

        const distribution: Record<RatingValue, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        let totalScore = 0;

        episodeRatings.forEach(r => {
            distribution[r.ratingValue]++;
            totalScore += r.ratingValue;
        });

        const averageRating = episodeRatings.length > 0 
            ? totalScore / episodeRatings.length 
            : 0;

        return {
            episodeId,
            dramaId: episodeRatings[0]?.dramaId || '',
            totalRatings: episodeRatings.length,
            averageRating,
            ratingDistribution: distribution,
            velocity: this.calculateVelocity(episodeRatings),
            engagement: this.calculateEngagement(episodeRatings)
        };
    }

    // Get drama ratings
    async getDramaRatings(dramaId: string): Promise<DramaRatingSummary> {
        const dramaRatings = Array.from(this.ratings.values())
            .filter(r => r.dramaId === dramaId);

        const distribution: Record<RatingValue, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        const themeBreakdown: Record<RatingTheme, number> = { boy: 0, girl: 0, femboy: 0 };
        let totalScore = 0;

        dramaRatings.forEach(r => {
            distribution[r.ratingValue]++;
            totalScore += r.ratingValue;
        });

        const averageRating = dramaRatings.length > 0 
            ? totalScore / dramaRatings.length 
            : 0;

        return {
            dramaId,
            totalRatings: dramaRatings.length,
            averageRating,
            ratingDistribution: distribution,
            themeBreakdown,
            trend: this.calculateTrend(dramaRatings),
            lastUpdated: new Date()
        };
    }

    // Get top rated items
    async getTopRated(limit: number = 10): Promise<TopRatedItem[]> {
        const dramaGroups = new Map<string, Rating[]>();
        
        this.ratings.forEach(r => {
            const existing = dramaGroups.get(r.dramaId) || [];
            existing.push(r);
            dramaGroups.set(r.dramaId, existing);
        });

        const ratings = Array.from(dramaGroups.entries())
            .map(([dramaId, ratings]) => {
                const total = ratings.reduce((sum, r) => sum + r.ratingValue, 0);
                return {
                    id: dramaId,
                    type: 'drama' as const,
                    title: `Drama ${dramaId.slice(0, 8)}`,
                    coverUrl: '',
                    averageRating: total / ratings.length,
                    totalRatings: ratings.length,
                    theme: 'femboy' as RatingTheme,
                    trend: 'stable' as const
                };
            })
            .filter(r => r.totalRatings >= 10)
            .sort((a, b) => b.averageRating - a.averageRating)
            .slice(0, limit);

        return ratings;
    }

    // Helper methods
    private generateId(): string {
        return `rt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    private addToIndex(index: Map<string, Set<string>>, key: string, value: string): void {
        const existing = index.get(key) || new Set();
        existing.add(value);
        index.set(key, existing);
    }

    private calculateVelocity(ratings: Rating[]): number {
        if (ratings.length < 2) return 0;
        
        const sorted = ratings.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
        const first = sorted[0].createdAt.getTime();
        const last = sorted[sorted.length - 1].createdAt.getTime();
        const timeDiff = last - first;
        
        return timeDiff > 0 ? (ratings.length / timeDiff) * 3600000 : 0;
    }

    private calculateEngagement(ratings: Rating[]): number {
        if (ratings.length === 0) return 0;
        
        const uniqueUsers = new Set(ratings.map(r => r.userId)).size;
        const uniqueDevices = new Set(ratings.map(r => r.deviceHash)).size;
        
        return (uniqueUsers / ratings.length) * (uniqueDevices / ratings.length) * 100;
    }

    private calculateTrend(ratings: Rating[]): 'rising' | 'falling' | 'stable' {
        if (ratings.length < 10) return 'stable';
        
        const sorted = ratings.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
        const midpoint = Math.floor(sorted.length / 2);
        
        const firstHalf = sorted.slice(0, midpoint);
        const secondHalf = sorted.slice(midpoint);
        
        const firstAvg = firstHalf.reduce((sum, r) => sum + r.ratingValue, 0) / firstHalf.length;
        const secondAvg = secondHalf.reduce((sum, r) => sum + r.ratingValue, 0) / secondHalf.length;
        
        const diff = secondAvg - firstAvg;
        if (diff > 0.2) return 'rising';
        if (diff < -0.2) return 'falling';
        return 'stable';
    }
}

export default {
    RatingEngine,
    RatingValidator
};
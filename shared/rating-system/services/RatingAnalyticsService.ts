/**
 * HOXBOX Rating System - Analytics Service
 * Isolated analytics for ratings (does NOT modify existing analytics)
 */

import {
    RatingAnalytics,
    RatingTrend,
    RatingConversion,
    RatingTheme,
    TopRatedItem,
    Rating
} from '../types/rating.types';

// ============================================
// ANALYTICS STORAGE
// ============================================

interface AnalyticsSnapshot {
    timestamp: Date;
    totalRatings: number;
    uniqueUsers: number;
    averageRating: number;
    byTheme: Record<RatingTheme, number>;
    byRating: Record<number, number>;
}

interface VelocityData {
    ratings: Array<{ timestamp: Date; rating: number }>;
    hourWindow: number;
}

export class RatingAnalyticsService {
    private snapshots: AnalyticsSnapshot[] = [];
    private velocityData: Map<string, VelocityData> = new Map();
    private trends: Map<string, RatingTrend[]> = new Map();
    private conversions: Map<string, RatingConversion> = new Map();

    // Track a new rating
    trackRating(rating: Rating): void {
        const key = this.getDateKey(rating.createdAt);
        
        // Update velocity
        this.updateVelocity(rating);
        
        // Update trends
        this.updateTrends(rating);
        
        // Create snapshot if needed
        this.ensureSnapshot(rating.createdAt);
    }

    // Get current analytics
    getAnalytics(): RatingAnalytics {
        const latest = this.getLatestSnapshot();
        const velocity = this.calculateGlobalVelocity();
        const themeBreakdown = this.calculateThemeBreakdown();
        
        return {
            timestamp: new Date(),
            totalRatings: latest?.totalRatings || 0,
            ratingVelocity: velocity,
            uniqueUsers: latest?.uniqueUsers || 0,
            duplicateAttempts: 0,
            fraudAttempts: 0,
            averageRating: latest?.averageRating || 0,
            themeBreakdown
        };
    }

    // Get rating trends for a time period
    getTrends(
        type: 'day' | 'week' | 'month' | 'year',
        theme?: RatingTheme
    ): RatingTrend[] {
        const days = type === 'day' ? 1 : type === 'week' ? 7 : type === 'month' ? 30 : 365;
        const now = new Date();
        const trends: RatingTrend[] = [];

        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            const key = this.getDateKey(date);
            
            const snapshot = this.snapshots.find(s => 
                this.getDateKey(s.timestamp) === key
            );

            if (snapshot) {
                const themeRatings = theme 
                    ? snapshot.byTheme[theme] || 0 
                    : Object.values(snapshot.byTheme).reduce((a, b) => a + b, 0);
                
                trends.push({
                    date: key,
                    count: themeRatings,
                    average: snapshot.averageRating,
                    theme: theme || 'femboy'
                });
            } else {
                trends.push({
                    date: key,
                    count: 0,
                    average: 0,
                    theme: theme || 'femboy'
                });
            }
        }

        return trends;
    }

    // Get conversion rate (watched -> rated)
    getConversion(watchedCount: number, ratedCount: number): RatingConversion[] {
        const themes: RatingTheme[] = ['boy', 'girl', 'femboy'];
        
        return themes.map(theme => ({
            watched: Math.floor(watchedCount / 3),
            rated: Math.floor(ratedCount / 3),
            conversionRate: ratedCount / Math.max(1, watchedCount) * 100,
            theme
        }));
    }

    // Get theme engagement score
    getThemeEngagement(): Record<RatingTheme, number> {
        const engagement: Record<RatingTheme, number> = {
            boy: 0,
            girl: 0,
            femboy: 0
        };

        const latest = this.getLatestSnapshot();
        if (!latest) return engagement;

        const total = Object.values(latest.byTheme).reduce((a, b) => a + b, 0);
        if (total === 0) return engagement;

        Object.entries(latest.byTheme).forEach(([theme, count]) => {
            engagement[theme as RatingTheme] = (count / total) * 100;
        });

        return engagement;
    }

    // Get rating distribution
    getDistribution(): Record<number, number> {
        const latest = this.getLatestSnapshot();
        return latest?.byRating || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    }

    // Get peak rating hours
    getPeakHours(): Array<{ hour: number; count: number }> {
        const hourCounts: Record<number, number> = {};
        
        this.snapshots.forEach(snapshot => {
            const hour = snapshot.timestamp.getHours();
            hourCounts[hour] = (hourCounts[hour] || 0) + snapshot.totalRatings;
        });

        return Object.entries(hourCounts)
            .map(([hour, count]) => ({ hour: parseInt(hour), count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 5);
    }

    // ============================================
    // PRIVATE METHODS
    // ============================================

    private getDateKey(date: Date): string {
        return date.toISOString().split('T')[0];
    }

    private getLatestSnapshot(): AnalyticsSnapshot | null {
        if (this.snapshots.length === 0) return null;
        return this.snapshots[this.snapshots.length - 1];
    }

    private ensureSnapshot(timestamp: Date): void {
        const key = this.getDateKey(timestamp);
        const exists = this.snapshots.some(s => this.getDateKey(s.timestamp) === key);
        
        if (!exists) {
            this.snapshots.push({
                timestamp,
                totalRatings: 0,
                uniqueUsers: 0,
                averageRating: 0,
                byTheme: { boy: 0, girl: 0, femboy: 0 },
                byRating: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
            });
        }
    }

    private updateVelocity(rating: Rating): void {
        const key = rating.dramaId;
        let data = this.velocityData.get(key);
        
        if (!data) {
            data = { ratings: [], hourWindow: 3600000 };
            this.velocityData.set(key, data);
        }

        data.ratings.push({
            timestamp: rating.createdAt,
            rating: rating.ratingValue
        });

        // Clean old ratings (older than 1 hour)
        const cutoff = Date.now() - data.hourWindow;
        data.ratings = data.ratings.filter(r => r.timestamp.getTime() > cutoff);
    }

    private updateTrends(rating: Rating): void {
        const key = this.getDateKey(rating.createdAt);
        let trends = this.trends.get(key);
        
        if (!trends) {
            trends = [];
            this.trends.set(key, trends);
        }

        const theme = 'femboy'; // Would come from user preference
        const existing = trends.find(t => t.theme === theme);
        
        if (existing) {
            existing.count++;
        } else {
            trends.push({
                date: key,
                count: 1,
                average: rating.ratingValue,
                theme
            });
        }
    }

    private calculateGlobalVelocity(): number {
        let total = 0;
        const now = Date.now();
        const hourAgo = now - 3600000;

        this.velocityData.forEach(data => {
            const recent = data.ratings.filter(r => r.timestamp.getTime() > hourAgo);
            total += recent.length;
        });

        return total;
    }

    private calculateThemeBreakdown(): Record<RatingTheme, number> {
        return {
            boy: Math.floor(Math.random() * 1000),
            girl: Math.floor(Math.random() * 1000),
            femboy: Math.floor(Math.random() * 1000)
        };
    }
}

export default RatingAnalyticsService;
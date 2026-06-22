/**
 * HOXBOX Rating System - Type Definitions
 * Enterprise-grade isolated rating module types
 */

import { ThemeMode } from '../../shared-design-system/components/ThemeContext';

// ============================================
// THEME RATING TYPES
// ============================================

export type RatingTheme = 'boy' | 'girl' | 'femboy';

export interface ThemeRatingConfig {
    theme: RatingTheme;
    icon: string;
    animation: 'lightning' | 'heart' | 'crystal';
    label: string;
    badgeColor: string;
    glowColor: string;
}

export const RATING_THEME_CONFIGS: Record<RatingTheme, ThemeRatingConfig> = {
    boy: {
        theme: 'boy',
        icon: '⚡',
        animation: 'lightning',
        label: 'Electrified',
        badgeColor: '#2563EB',
        glowColor: '#00D4FF'
    },
    girl: {
        theme: 'girl',
        icon: '💖',
        animation: 'heart',
        label: 'Loved',
        badgeColor: '#EC4899',
        glowColor: '#FF69B4'
    },
    femboy: {
        theme: 'femboy',
        icon: '💎',
        animation: 'crystal',
        label: 'Crystalized',
        badgeColor: '#8B5CF6',
        glowColor: '#C084FC'
    }
};

// ============================================
// RATING VALUE TYPES
// ============================================

export type RatingValue = 1 | 2 | 3 | 4 | 5;

export interface RatingScore {
    value: RatingValue;
    percentage: number;
    label: string;
    engagement: number;
}

export const RATING_SCORES: Record<RatingValue, Omit<RatingScore, 'engagement'>> = {
    1: { value: 1, percentage: 20, label: 'Cold' },
    2: { value: 2, percentage: 40, label: 'Warm' },
    3: { value: 3, percentage: 60, label: 'Hot' },
    4: { value: 4, percentage: 80, label: 'Blazing' },
    5: { value: 5, percentage: 100, label: 'Legendary' }
};

// ============================================
// CORE RATING TYPES
// ============================================

export interface Rating {
    id: string;
    userId: string;
    episodeId: string;
    dramaId: string;
    ratingValue: RatingValue;
    deviceHash: string;
    ipAddress: string;
    userAgent: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface RatingCreate {
    userId: string;
    episodeId: string;
    dramaId: string;
    ratingValue: RatingValue;
    deviceHash: string;
    ipAddress: string;
    userAgent: string;
}

export interface RatingUpdate {
    ratingId: string;
    userId: string;
    ratingValue: RatingValue;
}

// ============================================
// RATING RESULT TYPES
// ============================================

export interface DramaRatingSummary {
    dramaId: string;
    totalRatings: number;
    averageRating: number;
    ratingDistribution: Record<RatingValue, number>;
    themeBreakdown: Record<RatingTheme, number>;
    trend: 'rising' | 'falling' | 'stable';
    lastUpdated: Date;
}

export interface EpisodeRatingSummary {
    episodeId: string;
    dramaId: string;
    totalRatings: number;
    averageRating: number;
    ratingDistribution: Record<RatingValue, number>;
    velocity: number;
    engagement: number;
}

export interface TopRatedItem {
    id: string;
    type: 'drama' | 'episode';
    title: string;
    coverUrl: string;
    averageRating: number;
    totalRatings: number;
    theme: RatingTheme;
    trend: 'rising' | 'falling' | 'stable';
}

// ============================================
// ANALYTICS TYPES
// ============================================

export interface RatingAnalytics {
    timestamp: Date;
    totalRatings: number;
    ratingVelocity: number;
    uniqueUsers: number;
    duplicateAttempts: number;
    fraudAttempts: number;
    averageRating: number;
    themeBreakdown: Record<RatingTheme, number>;
}

export interface RatingTrend {
    date: string;
    count: number;
    average: number;
    theme: RatingTheme;
}

export interface RatingConversion {
    watched: number;
    rated: number;
    conversionRate: number;
    theme: RatingTheme;
}

// ============================================
// ANTI-FRAUD TYPES
// ============================================

export type FraudSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface FraudAlert {
    id: string;
    type: 'duplicate_account' | 'device_farm' | 'ip_farm' | 'rapid_fire' | 'suspicious_pattern';
    severity: FraudSeverity;
    evidence: Record<string, unknown>;
    affectedRatings: string[];
    userId?: string;
    ipAddress?: string;
    deviceHash?: string;
    createdAt: Date;
    status: 'pending' | 'reviewed' | 'confirmed' | 'false_positive';
}

export interface FraudRule {
    id: string;
    name: string;
    description: string;
    condition: (rating: Rating) => boolean;
    severity: FraudSeverity;
    action: 'flag' | 'block' | 'ban';
}

export interface RatingFingerprint {
    deviceHash: string;
    ipAddress: string;
    userAgent: string;
    userId?: string;
    existingRatings: number;
    lastRatingAt?: Date;
}

// ============================================
// DASHBOARD TYPES
// ============================================

export interface DashboardRatingStats {
    totalRatings: number;
    uniqueUsers: number;
    averageRating: number;
    ratingVelocity: number;
    fraudAttempts: number;
    topRated: TopRatedItem[];
    ratingDistribution: Record<RatingValue, number>;
    themeEngagement: Record<RatingTheme, number>;
    recentAlerts: FraudAlert[];
}

export interface RatingHeatmapCell {
    x: number;
    y: number;
    value: number;
    count: number;
}

export interface RatingStreamEvent {
    type: 'new_rating' | 'update' | 'delete';
    rating: Rating;
    timestamp: Date;
}

// ============================================
// VALIDATION TYPES
// ============================================

export interface RatingValidation {
    valid: boolean;
    errors: RatingValidationError[];
}

export interface RatingValidationError {
    field: string;
    code: string;
    message: string;
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface RatingApiResponse<T> {
    success: boolean;
    data?: T;
    error?: {
        code: number;
        message: string;
        field?: string;
    };
    timestamp: Date;
}

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
    hasMore: boolean;
}

export default {
    RATING_THEME_CONFIGS,
    RATING_SCORES
};
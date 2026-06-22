/**
 * HOXBOX Rating System - Anti-Fraud Layer
 * Isolated fraud detection for ratings (does NOT modify existing anti-fraud)
 */

import {
    FraudAlert,
    FraudSeverity,
    FraudRule,
    RatingFingerprint,
    Rating,
    RatingTheme
} from '../types/rating.types';

// ============================================
// FRAUD RULES
// ============================================

const FRAUD_RULES: Omit<FraudRule, 'condition'>[] = [
    {
        id: 'RULE_001',
        name: 'Rapid Fire Ratings',
        description: 'More than 5 ratings in 1 minute from same user',
        severity: 'medium',
        action: 'flag'
    },
    {
        id: 'RULE_002',
        name: 'Device Farm Detection',
        description: 'More than 10 different users from same device hash',
        severity: 'high',
        action: 'block'
    },
    {
        id: 'RULE_003',
        name: 'IP Farm Detection',
        description: 'More than 20 different users from same IP range',
        severity: 'critical',
        action: 'block'
    },
    {
        id: 'RULE_004',
        name: 'Suspicious Pattern',
        description: 'All ratings are 5 stars with no variation',
        severity: 'low',
        action: 'flag'
    },
    {
        id: 'RULE_005',
        name: 'Bot-like Behavior',
        description: 'Ratings submitted at exact intervals',
        severity: 'high',
        action: 'flag'
    }
];

// ============================================
// FRAUD DETECTOR CLASS
// ============================================

export class RatingFraudDetector {
    private userRatings: Map<string, Rating[]> = new Map();
    private deviceRatings: Map<string, Rating[]> = new Map();
    private ipRatings: Map<string, Rating[]> = new Map();
    private alerts: FraudAlert[] = [];

    // Add a rating to tracking
    trackRating(rating: Rating): void {
        // Track by user
        const userRatings = this.userRatings.get(rating.userId) || [];
        userRatings.push(rating);
        this.userRatings.set(rating.userId, userRatings);

        // Track by device
        const deviceRatings = this.deviceRatings.get(rating.deviceHash) || [];
        deviceRatings.push(rating);
        this.deviceRatings.set(rating.deviceHash, deviceRatings);

        // Track by IP
        const ipRatings = this.ipRatings.get(rating.ipAddress) || [];
        ipRatings.push(rating);
        this.ipRatings.set(rating.ipAddress, ipRatings);
    }

    // Check a rating for fraud
    checkRating(rating: Rating): FraudAlert[] {
        const alerts: FraudAlert[] = [];

        // Rule 1: Rapid Fire
        const rapidFireAlert = this.checkRapidFire(rating);
        if (rapidFireAlert) alerts.push(rapidFireAlert);

        // Rule 2: Device Farm
        const deviceFarmAlert = this.checkDeviceFarm(rating);
        if (deviceFarmAlert) alerts.push(deviceFarmAlert);

        // Rule 3: IP Farm
        const ipFarmAlert = this.checkIPFarm(rating);
        if (ipFarmAlert) alerts.push(ipFarmAlert);

        // Rule 4: Suspicious Pattern
        const patternAlert = this.checkSuspiciousPattern(rating);
        if (patternAlert) alerts.push(patternAlert);

        // Rule 5: Bot-like Behavior
        const botAlert = this.checkBotLikeBehavior(rating);
        if (botAlert) alerts.push(botAlert);

        // Store alerts
        this.alerts.push(...alerts);

        return alerts;
    }

    // Check for duplicate ratings
    isDuplicate(
        userId: string,
        episodeId: string,
        deviceHash: string,
        ipAddress: string
    ): { duplicate: boolean; reason?: string } {
        // Check user-episode
        const userRatings = this.userRatings.get(userId) || [];
        if (userRatings.some(r => r.episodeId === episodeId)) {
            return { duplicate: true, reason: 'USER_ALREADY_RATED' };
        }

        // Check device-episode
        const deviceRatings = this.deviceRatings.get(deviceHash) || [];
        if (deviceRatings.some(r => r.episodeId === episodeId)) {
            return { duplicate: true, reason: 'DEVICE_ALREADY_RATED' };
        }

        // Check IP-episode
        const ipRatings = this.ipRatings.get(ipAddress) || [];
        if (ipRatings.some(r => r.episodeId === episodeId)) {
            return { duplicate: true, reason: 'IP_ALREADY_RATED' };
        }

        return { duplicate: false };
    }

    // Get all alerts
    getAlerts(): FraudAlert[] {
        return this.alerts;
    }

    // Get alerts by severity
    getAlertsBySeverity(severity: FraudSeverity): FraudAlert[] {
        return this.alerts.filter(a => a.severity === severity);
    }

    // Get alerts by status
    getAlertsByStatus(status: FraudAlert['status']): FraudAlert[] {
        return this.alerts.filter(a => a.status === status);
    }

    // Update alert status
    updateAlertStatus(alertId: string, status: FraudAlert['status']): void {
        const alert = this.alerts.find(a => a.id === alertId);
        if (alert) {
            alert.status = status;
        }
    }

    // Get fingerprint for a user/device
    getFingerprint(identifier: string, type: 'user' | 'device' | 'ip'): RatingFingerprint {
        let ratings: Rating[] = [];
        
        switch (type) {
            case 'user':
                ratings = this.userRatings.get(identifier) || [];
                break;
            case 'device':
                ratings = this.deviceRatings.get(identifier) || [];
                break;
            case 'ip':
                ratings = this.ipRatings.get(identifier) || [];
                break;
        }

        const sorted = ratings.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

        return {
            deviceHash: type === 'device' ? identifier : ratings[0]?.deviceHash || '',
            ipAddress: type === 'ip' ? identifier : ratings[0]?.ipAddress || '',
            userAgent: ratings[0]?.userAgent || '',
            userId: type === 'user' ? identifier : undefined,
            existingRatings: ratings.length,
            lastRatingAt: sorted[0]?.createdAt
        };
    }

    // Get fraud statistics
    getStatistics(): {
        totalAlerts: number;
        bySeverity: Record<FraudSeverity, number>;
        byStatus: Record<FraudAlert['status'], number>;
        totalChecked: number;
        fraudRate: number;
    } {
        const bySeverity: Record<FraudSeverity, number> = {
            low: 0, medium: 0, high: 0, critical: 0
        };
        const byStatus: Record<FraudAlert['status'], number> = {
            pending: 0, reviewed: 0, confirmed: 0, false_positive: 0
        };

        this.alerts.forEach(alert => {
            bySeverity[alert.severity]++;
            byStatus[alert.status]++;
        });

        const confirmed = byStatus.confirmed || 0;
        const total = Math.max(1, this.alerts.length);

        return {
            totalAlerts: this.alerts.length,
            bySeverity,
            byStatus,
            totalChecked: this.getTotalRatings(),
            fraudRate: (confirmed / total) * 100
        };
    }

    // ============================================
    // PRIVATE FRAUD CHECK METHODS
    // ============================================

    private checkRapidFire(rating: Rating): FraudAlert | null {
        const userRatings = this.userRatings.get(rating.userId) || [];
        const recentRatings = userRatings.filter(r => {
            const diff = rating.createdAt.getTime() - r.createdAt.getTime();
            return diff < 60000; // 1 minute
        });

        if (recentRatings.length >= 5) {
            return this.createAlert('rapid_fire', 'medium', {
                userId: rating.userId,
                recentCount: recentRatings.length,
                timeWindow: '1 minute'
            }, [rating.id]);
        }

        return null;
    }

    private checkDeviceFarm(rating: Rating): FraudAlert | null {
        const deviceRatings = this.deviceRatings.get(rating.deviceHash) || [];
        const uniqueUsers = new Set(deviceRatings.map(r => r.userId));

        if (uniqueUsers.size >= 10) {
            return this.createAlert('device_farm', 'high', {
                deviceHash: rating.deviceHash,
                uniqueUsers: uniqueUsers.size,
                ratings: deviceRatings.length
            }, deviceRatings.map(r => r.id));
        }

        return null;
    }

    private checkIPFarm(rating: Rating): FraudAlert | null {
        const ipRatings = this.ipRatings.get(rating.ipAddress) || [];
        const uniqueUsers = new Set(ipRatings.map(r => r.userId));

        if (uniqueUsers.size >= 20) {
            return this.createAlert('ip_farm', 'critical', {
                ipAddress: rating.ipAddress,
                uniqueUsers: uniqueUsers.size,
                ratings: ipRatings.length
            }, ipRatings.map(r => r.id));
        }

        return null;
    }

    private checkSuspiciousPattern(rating: Rating): FraudAlert | null {
        const userRatings = this.userRatings.get(rating.userId) || [];
        const recentRatings = userRatings.slice(-10);

        if (recentRatings.length >= 10) {
            const allFiveStars = recentRatings.every(r => r.ratingValue === 5);
            
            if (allFiveStars) {
                return this.createAlert('suspicious_pattern', 'low', {
                    userId: rating.userId,
                    pattern: 'All 5-star ratings',
                    count: recentRatings.length
                }, recentRatings.map(r => r.id));
            }
        }

        return null;
    }

    private checkBotLikeBehavior(rating: Rating): FraudAlert | null {
        const userRatings = this.userRatings.get(rating.userId) || [];
        const recentRatings = userRatings.slice(-5);

        if (recentRatings.length >= 5) {
            const intervals: number[] = [];
            for (let i = 1; i < recentRatings.length; i++) {
                const diff = recentRatings[i - 1].createdAt.getTime() - 
                             recentRatings[i].createdAt.getTime();
                intervals.push(diff);
            }

            // Check if all intervals are identical (within 100ms)
            const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
            const variance = intervals.reduce((sum, i) => sum + Math.pow(i - avgInterval, 2), 0);
            
            if (variance < 10000) { // Very low variance
                return this.createAlert('suspicious_pattern', 'high', {
                    userId: rating.userId,
                    pattern: 'Exact timing intervals',
                    intervalMs: avgInterval
                }, recentRatings.map(r => r.id));
            }
        }

        return null;
    }

    private createAlert(
        type: FraudAlert['type'],
        severity: FraudSeverity,
        evidence: Record<string, unknown>,
        affectedRatings: string[]
    ): FraudAlert {
        return {
            id: `fraud_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            type,
            severity,
            evidence,
            affectedRatings,
            createdAt: new Date(),
            status: 'pending'
        };
    }

    private getTotalRatings(): number {
        return this.userRatings.size;
    }
}

export default RatingFraudDetector;
/**
 * HOXBOX Rating System - API Routes
 * REST API endpoints for rating operations
 */

import { Router, Request, Response } from 'express';
import { RatingEngine, RatingValidator } from '../services/RatingService';
import { RatingFraudDetector } from '../anti-fraud/RatingFraudDetector';
import { RatingAnalyticsService } from '../services/RatingAnalyticsService';
import {
    RatingApiResponse,
    RatingValue,
    TopRatedItem,
    DashboardRatingStats,
    FraudAlert
} from '../types/rating.types';
import { logger } from '../../../utils/logger';

// ============================================
// ROUTER SETUP
// ============================================

const router = Router();
const ratingEngine = new RatingEngine();
const fraudDetector = new RatingFraudDetector();
const analyticsService = new RatingAnalyticsService();

// ============================================
// HELPERS
// ============================================

function sendSuccess<T>(res: Response, data: T, status = 200): void {
    res.status(status).json({
        success: true,
        data,
        timestamp: new Date()
    });
}

function sendError(res: Response, code: number, message: string, field?: string): void {
    res.status(code).json({
        success: false,
        error: { code, message, field },
        timestamp: new Date()
    });
}

function getClientIP(req: Request): string {
    return req.ip || req.headers['x-forwarded-for']?.toString() || '127.0.0.1';
}

// ============================================
// CREATE RATING
// ============================================

router.post('/api/v2/ratings/create', async (req: Request, res: Response) => {
    try {
        const { userId, episodeId, dramaId, ratingValue, deviceHash, theme } = req.body;

        // Validate input
        const validation = RatingValidator.validateCreate({
            userId,
            episodeId,
            dramaId,
            ratingValue: ratingValue as RatingValue,
            deviceHash,
            ipAddress: getClientIP(req),
            userAgent: req.headers['user-agent'] || 'unknown'
        });

        if (!validation.valid) {
            return sendError(res, 400, validation.errors[0].message, validation.errors[0].field);
        }

        // Check for duplicates
        const isDuplicate = fraudDetector.isDuplicate(
            userId,
            episodeId,
            deviceHash,
            getClientIP(req)
        );

        if (isDuplicate.duplicate) {
            fraudDetector.trackRating({
                id: '',
                userId,
                episodeId,
                dramaId,
                ratingValue: ratingValue as RatingValue,
                deviceHash,
                ipAddress: getClientIP(req),
                userAgent: req.headers['user-agent'] || 'unknown',
                createdAt: new Date(),
                updatedAt: new Date()
            });
            return sendError(res, 409, `Already rated: ${isDuplicate.reason}`);
        }

        // Create rating
        const rating = await ratingEngine.createRating({
            userId,
            episodeId,
            dramaId,
            ratingValue: ratingValue as RatingValue,
            deviceHash,
            ipAddress: getClientIP(req),
            userAgent: req.headers['user-agent'] || 'unknown'
        });

        if (!rating) {
            return sendError(res, 500, 'Failed to create rating');
        }

        // Track for fraud
        fraudDetector.trackRating(rating);
        
        // Track analytics
        analyticsService.trackRating(rating);

        // Check for fraud
        const fraudAlerts = fraudDetector.checkRating(rating);

        return sendSuccess(res, {
            rating,
            fraudAlerts: fraudAlerts.length > 0 ? fraudAlerts : undefined
        }, 201);

    } catch (error) {
        logger.error('RatingAPI', 'Rating create error:', error);
        sendError(res, 500, 'Internal server error');
    }
});

// ============================================
// UPDATE RATING
// ============================================

router.put('/api/v2/ratings/update', async (req: Request, res: Response) => {
    try {
        const { ratingId, userId, ratingValue } = req.body;

        if (!ratingId || !userId || !ratingValue) {
            return sendError(res, 400, 'Missing required fields');
        }

        if (ratingValue < 1 || ratingValue > 5) {
            return sendError(res, 400, 'Rating must be between 1 and 5');
        }

        const rating = await ratingEngine.updateRating({
            ratingId,
            userId,
            ratingValue: ratingValue as RatingValue
        });

        if (!rating) {
            return sendError(res, 404, 'Rating not found or unauthorized');
        }

        return sendSuccess(res, { rating });

    } catch (error) {
        logger.error('RatingAPI', 'Rating update error:', error);
        sendError(res, 500, 'Internal server error');
    }
});

// ============================================
// DELETE RATING
// ============================================

router.delete('/api/v2/ratings/:ratingId', async (req: Request, res: Response) => {
    try {
        const { ratingId } = req.params;
        const { userId } = req.body;

        if (!userId) {
            return sendError(res, 400, 'User ID required');
        }

        const deleted = await ratingEngine.deleteRating(ratingId, userId);

        if (!deleted) {
            return sendError(res, 404, 'Rating not found or unauthorized');
        }

        return sendSuccess(res, { message: 'Rating deleted successfully' });

    } catch (error) {
        logger.error('RatingAPI', 'Rating delete error:', error);
        sendError(res, 500, 'Internal server error');
    }
});

// ============================================
// GET EPISODE RATINGS
// ============================================

router.get('/api/v2/ratings/episode/:episodeId', async (req: Request, res: Response) => {
    try {
        const { episodeId } = req.params;

        const summary = await ratingEngine.getEpisodeRatings(episodeId);

        return sendSuccess(res, summary);

    } catch (error) {
        logger.error('RatingAPI', 'Episode ratings error:', error);
        sendError(res, 500, 'Internal server error');
    }
});

// ============================================
// GET DRAMA RATINGS
// ============================================

router.get('/api/v2/ratings/drama/:dramaId', async (req: Request, res: Response) => {
    try {
        const { dramaId } = req.params;

        const summary = await ratingEngine.getDramaRatings(dramaId);

        return sendSuccess(res, summary);

    } catch (error) {
        logger.error('RatingAPI', 'Drama ratings error:', error);
        sendError(res, 500, 'Internal server error');
    }
});

// ============================================
// GET TOP RATED
// ============================================

router.get('/api/v2/ratings/top-rated', async (req: Request, res: Response) => {
    try {
        const limit = parseInt(req.query.limit as string) || 10;

        const topRated = await ratingEngine.getTopRated(limit);

        return sendSuccess(res, topRated);

    } catch (error) {
        logger.error('RatingAPI', 'Top rated error:', error);
        sendError(res, 500, 'Internal server error');
    }
});

// ============================================
// GET THEME BREAKDOWN
// ============================================

router.get('/api/v2/ratings/theme-breakdown', async (req: Request, res: Response) => {
    try {
        const engagement = analyticsService.getThemeEngagement();
        const distribution = analyticsService.getDistribution();

        return sendSuccess(res, {
            engagement,
            distribution
        });

    } catch (error) {
        logger.error('RatingAPI', 'Theme breakdown error:', error);
        sendError(res, 500, 'Internal server error');
    }
});

// ============================================
// GET RATING ANALYTICS
// ============================================

router.get('/api/v2/ratings/analytics', async (req: Request, res: Response) => {
    try {
        const analytics = analyticsService.getAnalytics();
        const trends = analyticsService.getTrends('week');
        const peaks = analyticsService.getPeakHours();

        return sendSuccess(res, {
            ...analytics,
            trends,
            peakHours: peaks
        });

    } catch (error) {
        logger.error('RatingAPI', 'Analytics error:', error);
        sendError(res, 500, 'Internal server error');
    }
});

// ============================================
// GET FRAUD ALERTS
// ============================================

router.get('/api/v2/ratings/fraud-alerts', async (req: Request, res: Response) => {
    try {
        const { severity, status } = req.query;

        let alerts = fraudDetector.getAlerts();

        if (severity) {
            alerts = alerts.filter(a => a.severity === severity);
        }

        if (status) {
            alerts = alerts.filter(a => a.status === status);
        }

        const stats = fraudDetector.getStatistics();

        return sendSuccess(res, {
            alerts,
            statistics: stats
        });

    } catch (error) {
        logger.error('RatingAPI', 'Fraud alerts error:', error);
        sendError(res, 500, 'Internal server error');
    }
});

// ============================================
// UPDATE FRAUD ALERT STATUS
// ============================================

router.put('/api/v2/ratings/fraud-alerts/:alertId', async (req: Request, res: Response) => {
    try {
        const { alertId } = req.params;
        const { status } = req.body;

        if (!['pending', 'reviewed', 'confirmed', 'false_positive'].includes(status)) {
            return sendError(res, 400, 'Invalid status');
        }

        fraudDetector.updateAlertStatus(alertId, status);

        return sendSuccess(res, { message: 'Alert updated successfully' });

    } catch (error) {
        logger.error('RatingAPI', 'Update alert error:', error);
        sendError(res, 500, 'Internal server error');
    }
});

// ============================================
// GET DASHBOARD STATS
// ============================================

router.get('/api/v2/ratings/dashboard', async (req: Request, res: Response) => {
    try {
        const topRated = await ratingEngine.getTopRated(20);
        const analytics = analyticsService.getAnalytics();
        const engagement = analyticsService.getThemeEngagement();
        const fraudStats = fraudDetector.getStatistics();
        const fraudAlerts = fraudDetector.getAlerts().slice(0, 10);

        const stats: DashboardRatingStats = {
            totalRatings: analytics.totalRatings,
            uniqueUsers: analytics.uniqueUsers,
            averageRating: analytics.averageRating,
            ratingVelocity: analytics.ratingVelocity,
            fraudAttempts: fraudStats.totalAlerts,
            topRated,
            ratingDistribution: analyticsService.getDistribution() as any,
            themeEngagement: engagement,
            recentAlerts: fraudAlerts
        };

        return sendSuccess(res, stats);

    } catch (error) {
        logger.error('RatingAPI', 'Dashboard stats error:', error);
        sendError(res, 500, 'Internal server error');
    }
});

export default router;
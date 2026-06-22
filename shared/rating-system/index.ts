/**
 * HOXBOX Rating System - Main Export
 * Enterprise-grade isolated rating module
 */

// Types
export * from './types/rating.types';

// Services
export { RatingEngine, RatingValidator } from './services/RatingService';
export { RatingAnalyticsService } from './services/RatingAnalyticsService';

// Anti-Fraud
export { RatingFraudDetector } from './anti-fraud/RatingFraudDetector';

// APIs
export { default as RatingRoutes } from './apis/RatingRoutes';

// Database
export { FULL_SCHEMA } from './database/rating.schema';

// Components - Theme Rating Badge
export { ThemeRatingBadge } from './components/ThemeRatingBadge';

// Components - Boy Mode
export { LightningRating } from './components/boy/LightningRating';

// Components - Girl Mode
export { HeartRating } from './components/girl/HeartRating';

// Components - Femboy Mode
export { CrystalRating } from './components/femboy/CrystalRating';

// Dashboard
export { RatingIntelligenceCenter } from './components/dashboard/RatingIntelligenceCenter';

// Default export
const RatingSystem = {
    version: '1.0.0',
    module: 'rating-system',
    themes: ['boy', 'girl', 'femboy'],
    RatingEngine,
    RatingAnalyticsService,
    RatingFraudDetector
};

export default RatingSystem;
/**
 * HOXBOX Growth System - Main Export
 * Enterprise-grade growth, retention, and engagement modules
 */

// Analytics
export { 
    HeatmapAnalyticsService, 
    HeatmapVisualizer, 
    RetentionChart,
    calculateHeatLevel 
} from './analytics/HeatmapAnalytics';

// Recommendations
export { 
    RecommendationEngine, 
    RecommendationCard, 
    RecommendationFeed 
} from './recommendations/RecommendationEngine';

// Achievements
export { 
    AchievementEngine, 
    AchievementCard, 
    ACHIEVEMENTS 
} from './achievements/AchievementSystem';

// Missions
export { 
    MissionEngine, 
    MissionCard, 
    DailyProgress,
    MISSION_TEMPLATES 
} from './missions/MissionSystem';

// XP System
export { 
    XPEngine, 
    LevelDisplay, 
    XPGainPopup,
    LEVELS 
} from './xp-system/XPSystem';

// Version info
export const GrowthSystemVersion = '1.0.0';

export default {
    version: GrowthSystemVersion,
    modules: [
        'analytics',
        'recommendations',
        'achievements',
        'missions',
        'xp-system'
    ]
};
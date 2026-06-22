/**
 * HOXBOX Rating System - Database Schema
 * PostgreSQL/SQLite compatible schema definitions
 */

-- ============================================
-- RATINGS TABLE
-- ============================================

export const CREATE_RATINGS_TABLE = `
CREATE TABLE IF NOT EXISTS ratings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    episode_id UUID NOT NULL,
    drama_id UUID NOT NULL,
    rating_value INTEGER NOT NULL CHECK (rating_value BETWEEN 1 AND 5),
    device_hash VARCHAR(255) NOT NULL,
    ip_address INET NOT NULL,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Unique constraints for fraud prevention
    CONSTRAINT unique_user_episode UNIQUE (user_id, episode_id),
    CONSTRAINT unique_device_episode UNIQUE (device_hash, episode_id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_ratings_episode ON ratings(episode_id);
CREATE INDEX IF NOT EXISTS idx_ratings_drama ON ratings(drama_id);
CREATE INDEX IF NOT EXISTS idx_ratings_user ON ratings(user_id);
CREATE INDEX IF NOT EXISTS idx_ratings_device ON ratings(device_hash);
CREATE INDEX IF NOT EXISTS idx_ratings_ip ON ratings(ip_address);
CREATE INDEX IF NOT EXISTS idx_ratings_created ON ratings(created_at DESC);
`;

-- ============================================
-- RATING FRAUD ALERTS TABLE
-- ============================================

export const CREATE_FRAUD_ALERTS_TABLE = `
CREATE TABLE IF NOT EXISTS rating_fraud_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type VARCHAR(50) NOT NULL,
    severity VARCHAR(20) NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
    evidence JSONB NOT NULL DEFAULT '{}',
    affected_ratings JSONB NOT NULL DEFAULT '[]',
    user_id UUID,
    ip_address INET,
    device_hash VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'confirmed', 'false_positive')),
    reviewed_by UUID,
    reviewed_at TIMESTAMP WITH TIME ZONE,
    notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_fraud_alerts_status ON rating_fraud_alerts(status);
CREATE INDEX IF NOT EXISTS idx_fraud_alerts_type ON rating_fraud_alerts(type);
CREATE INDEX IF NOT EXISTS idx_fraud_alerts_created ON rating_fraud_alerts(created_at DESC);
`;

-- ============================================
-- RATING ANALYTICS TABLE
-- ============================================

export const CREATE_RATING_ANALYTICS_TABLE = `
CREATE TABLE IF NOT EXISTS rating_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date DATE NOT NULL,
    hour INTEGER NOT NULL CHECK (hour BETWEEN 0 AND 23),
    episode_id UUID,
    drama_id UUID,
    total_ratings INTEGER NOT NULL DEFAULT 0,
    unique_users INTEGER NOT NULL DEFAULT 0,
    unique_devices INTEGER NOT NULL DEFAULT 0,
    unique_ips INTEGER NOT NULL DEFAULT 0,
    average_rating DECIMAL(3,2),
    rating_velocity DECIMAL(10,2),
    theme_breakdown JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE (date, hour, episode_id),
    UNIQUE (date, hour, drama_id)
);

CREATE INDEX IF NOT EXISTS idx_rating_analytics_date ON rating_analytics(date DESC);
CREATE INDEX IF NOT EXISTS idx_rating_analytics_episode ON rating_analytics(episode_id);
CREATE INDEX IF NOT EXISTS idx_rating_analytics_drama ON rating_analytics(drama_id);
`;

-- ============================================
-- RATING THEME ENGAGEMENT TABLE
-- ============================================

export const CREATE_THEME_ENGAGEMENT_TABLE = `
CREATE TABLE IF NOT EXISTS rating_theme_engagement (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    theme VARCHAR(20) NOT NULL CHECK (theme IN ('boy', 'girl', 'femboy')),
    date DATE NOT NULL,
    total_ratings INTEGER NOT NULL DEFAULT 0,
    unique_users INTEGER NOT NULL DEFAULT 0,
    average_rating DECIMAL(3,2),
    engagement_score DECIMAL(10,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE (theme, date)
);

CREATE INDEX IF NOT EXISTS idx_theme_engagement_theme ON rating_theme_engagement(theme);
CREATE INDEX IF NOT EXISTS idx_theme_engagement_date ON rating_theme_engagement(date DESC);
`;

-- ============================================
-- FULL SCHEMA SQL
-- ============================================

export const FULL_SCHEMA = `
-- ============================================
-- HOXBOX RATING SYSTEM - FULL DATABASE SCHEMA
-- ============================================

-- Drop tables if exists (for fresh install)
DROP TABLE IF EXISTS rating_theme_engagement CASCADE;
DROP TABLE IF EXISTS rating_analytics CASCADE;
DROP TABLE IF EXISTS rating_fraud_alerts CASCADE;
DROP TABLE IF EXISTS ratings CASCADE;

-- ============================================
-- RATINGS TABLE
-- ============================================

CREATE TABLE ratings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    episode_id UUID NOT NULL,
    drama_id UUID NOT NULL,
    rating_value INTEGER NOT NULL CHECK (rating_value BETWEEN 1 AND 5),
    device_hash VARCHAR(255) NOT NULL,
    ip_address INET NOT NULL,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Unique constraints for fraud prevention
    CONSTRAINT unique_user_episode UNIQUE (user_id, episode_id),
    CONSTRAINT unique_device_episode UNIQUE (device_hash, episode_id)
);

-- Indexes for performance
CREATE INDEX idx_ratings_episode ON ratings(episode_id);
CREATE INDEX idx_ratings_drama ON ratings(drama_id);
CREATE INDEX idx_ratings_user ON ratings(user_id);
CREATE INDEX idx_ratings_device ON ratings(device_hash);
CREATE INDEX idx_ratings_ip ON ratings(ip_address);
CREATE INDEX idx_ratings_created ON ratings(created_at DESC);

-- ============================================
-- RATING FRAUD ALERTS TABLE
-- ============================================

CREATE TABLE rating_fraud_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type VARCHAR(50) NOT NULL,
    severity VARCHAR(20) NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
    evidence JSONB NOT NULL DEFAULT '{}',
    affected_ratings JSONB NOT NULL DEFAULT '[]',
    user_id UUID,
    ip_address INET,
    device_hash VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'confirmed', 'false_positive')),
    reviewed_by UUID,
    reviewed_at TIMESTAMP WITH TIME ZONE,
    notes TEXT
);

CREATE INDEX idx_fraud_alerts_status ON rating_fraud_alerts(status);
CREATE INDEX idx_fraud_alerts_type ON rating_fraud_alerts(type);
CREATE INDEX idx_fraud_alerts_created ON rating_fraud_alerts(created_at DESC);

-- ============================================
-- RATING ANALYTICS TABLE
-- ============================================

CREATE TABLE rating_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date DATE NOT NULL,
    hour INTEGER NOT NULL CHECK (hour BETWEEN 0 AND 23),
    episode_id UUID,
    drama_id UUID,
    total_ratings INTEGER NOT NULL DEFAULT 0,
    unique_users INTEGER NOT NULL DEFAULT 0,
    unique_devices INTEGER NOT NULL DEFAULT 0,
    unique_ips INTEGER NOT NULL DEFAULT 0,
    average_rating DECIMAL(3,2),
    rating_velocity DECIMAL(10,2),
    theme_breakdown JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_rating_analytics_date ON rating_analytics(date DESC);
CREATE INDEX idx_rating_analytics_episode ON rating_analytics(episode_id);
CREATE INDEX idx_rating_analytics_drama ON rating_analytics(drama_id);

-- ============================================
-- RATING THEME ENGAGEMENT TABLE
-- ============================================

CREATE TABLE rating_theme_engagement (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    theme VARCHAR(20) NOT NULL CHECK (theme IN ('boy', 'girl', 'femboy')),
    date DATE NOT NULL,
    total_ratings INTEGER NOT NULL DEFAULT 0,
    unique_users INTEGER NOT NULL DEFAULT 0,
    average_rating DECIMAL(3,2),
    engagement_score DECIMAL(10,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE (theme, date)
);

CREATE INDEX idx_theme_engagement_theme ON rating_theme_engagement(theme);
CREATE INDEX idx_theme_engagement_date ON rating_theme_engagement(date DESC);
`;

// ============================================
// DATABASE MIGRATION TRACKER
-- ============================================

export const MIGRATION_TRACKER = `
CREATE TABLE IF NOT EXISTS rating_migrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,
    applied_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
`;

export default {
    CREATE_RATINGS_TABLE,
    CREATE_FRAUD_ALERTS_TABLE,
    CREATE_RATING_ANALYTICS_TABLE,
    CREATE_THEME_ENGAGEMENT_TABLE,
    FULL_SCHEMA,
    MIGRATION_TRACKER
};
-- ============================================
-- HOXBOX - Supabase Production Schema
-- Complete Database Schema for Production
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- ENUMS
-- ============================================

CREATE TYPE world_type AS ENUM ('classic', 'boy', 'girl', 'femboy');
CREATE TYPE user_role AS ENUM ('user', 'premium', 'admin', 'moderator');
CREATE TYPE transaction_type AS ENUM ('earned', 'spent', 'bonus', 'refund');
CREATE TYPE transaction_source AS ENUM ('watch', 'daily_bonus', 'ad', 'purchase', 'referral', 'admin_give', 'store_purchase');
CREATE TYPE series_status AS ENUM ('ongoing', 'completed', 'upcoming');
CREATE TYPE episode_status AS ENUM ('locked', 'unlocked', 'watched', 'completed');

-- ============================================
-- TABLES
-- ============================================

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    avatar_url TEXT,
    current_world world_type DEFAULT 'classic',
    role user_role DEFAULT 'user',
    is_guest BOOLEAN DEFAULT FALSE,
    guest_token VARCHAR(255) UNIQUE,
    email_verified BOOLEAN DEFAULT FALSE,
    phone_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    last_login_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT TRUE,
    metadata JSONB DEFAULT '{}'
);

-- User Coins Balance
CREATE TABLE user_coins (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    balance BIGINT DEFAULT 0 CHECK (balance >= 0),
    total_earned BIGINT DEFAULT 0,
    total_spent BIGINT DEFAULT 0,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT positive_balance CHECK (balance >= 0)
);

-- Coin Transactions
CREATE TABLE coin_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type transaction_type NOT NULL,
    source transaction_source NOT NULL,
    amount BIGINT NOT NULL,
    balance_after BIGINT NOT NULL,
    description TEXT,
    reference_id UUID,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_coin_transactions_user ON coin_transactions(user_id, created_at DESC);

-- Watch Sessions
CREATE TABLE watch_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    episode_id UUID NOT NULL,
    series_id UUID NOT NULL,
    started_at TIMESTAMPTZ DEFAULT NOW(),
    ended_at TIMESTAMPTZ,
    duration_seconds INTEGER DEFAULT 0,
    coins_earned BIGINT DEFAULT 0,
    is_completed BOOLEAN DEFAULT FALSE
);

-- Series Table
CREATE TABLE series (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    title_ar VARCHAR(255),
    description TEXT,
    thumbnail_url TEXT,
    banner_url TEXT,
    world world_type NOT NULL,
    status series_status DEFAULT 'ongoing',
    rating DECIMAL(3,2) DEFAULT 0.00,
    rating_count INTEGER DEFAULT 0,
    total_episodes INTEGER DEFAULT 0,
    total_views BIGINT DEFAULT 0,
    release_year INTEGER,
    genres TEXT[],
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_series_world ON series(world);

-- Episodes Table
CREATE TABLE episodes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    series_id UUID NOT NULL REFERENCES series(id) ON DELETE CASCADE,
    episode_number INTEGER NOT NULL,
    season_number INTEGER DEFAULT 1,
    title VARCHAR(255) NOT NULL,
    thumbnail_url TEXT,
    video_url TEXT NOT NULL,
    duration_seconds INTEGER DEFAULT 0,
    status episode_status DEFAULT 'locked',
    unlock_cost BIGINT DEFAULT 0,
    view_count BIGINT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_episodes_series ON episodes(series_id);

-- User Watch Progress
CREATE TABLE user_watch_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    episode_id UUID NOT NULL REFERENCES episodes(id) ON DELETE CASCADE,
    progress_seconds INTEGER DEFAULT 0,
    is_completed BOOLEAN DEFAULT FALSE,
    last_watched_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, episode_id)
);

-- User Watchlist
CREATE TABLE user_watchlist (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    series_id UUID NOT NULL REFERENCES series(id) ON DELETE CASCADE,
    added_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, series_id)
);

-- Store Items
CREATE TABLE store_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    emoji VARCHAR(10) NOT NULL,
    category VARCHAR(50) NOT NULL,
    rarity VARCHAR(20) NOT NULL,
    price BIGINT NOT NULL,
    world world_type,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Owned Items
CREATE TABLE user_owned_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    item_id UUID NOT NULL REFERENCES store_items(id) ON DELETE CASCADE,
    purchased_at TIMESTAMPTZ DEFAULT NOW(),
    is_equipped BOOLEAN DEFAULT FALSE,
    UNIQUE(user_id, item_id)
);

-- Daily Bonus Claims
CREATE TABLE daily_bonus_claims (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    claimed_at TIMESTAMPTZ DEFAULT NOW(),
    bonus_amount BIGINT NOT NULL,
    streak_count INTEGER DEFAULT 1,
    UNIQUE(user_id, DATE(claimed_at))
);

-- Achievements
CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(10) NOT NULL,
    requirement_type VARCHAR(50) NOT NULL,
    requirement_value INTEGER NOT NULL,
    reward_coins BIGINT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE
);

-- User Earned Achievements
CREATE TABLE user_achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    achievement_id UUID NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
    earned_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, achievement_id)
);

-- Notifications
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    body TEXT,
    data JSONB DEFAULT '{}',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id, is_read, created_at DESC);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Update timestamp trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER series_updated_at BEFORE UPDATE ON series FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Add coins function
CREATE OR REPLACE FUNCTION add_coins(
    p_user_id UUID,
    p_amount BIGINT,
    p_type transaction_type,
    p_source transaction_source,
    p_description TEXT DEFAULT NULL
) RETURNS BIGINT AS $$
DECLARE
    v_new_balance BIGINT;
BEGIN
    UPDATE user_coins 
    SET balance = balance + p_amount,
        total_earned = total_earned + CASE WHEN p_amount > 0 THEN p_amount ELSE 0 END,
        updated_at = NOW()
    WHERE user_id = p_user_id
    RETURNING balance INTO v_new_balance;

    INSERT INTO coin_transactions (user_id, type, source, amount, balance_after, description)
    VALUES (p_user_id, p_type, p_source, p_amount, v_new_balance, p_description);

    RETURN v_new_balance;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Spend coins function
CREATE OR REPLACE FUNCTION spend_coins(
    p_user_id UUID,
    p_amount BIGINT,
    p_source transaction_source,
    p_description TEXT DEFAULT NULL
) RETURNS BIGINT AS $$
DECLARE
    v_balance BIGINT;
    v_new_balance BIGINT;
BEGIN
    SELECT balance INTO v_balance FROM user_coins WHERE user_id = p_user_id;
    IF v_balance < p_amount THEN
        RAISE EXCEPTION 'Insufficient balance';
    END IF;

    UPDATE user_coins 
    SET balance = balance - p_amount,
        total_spent = total_spent + p_amount,
        updated_at = NOW()
    WHERE user_id = p_user_id
    RETURNING balance INTO v_new_balance;

    INSERT INTO coin_transactions (user_id, type, source, amount, balance_after, description)
    VALUES (p_user_id, 'spent', p_source, -p_amount, v_new_balance, p_description);

    RETURN v_new_balance;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_coins ENABLE ROW LEVEL SECURITY;
ALTER TABLE coin_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY users_select ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY users_update ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY user_coins_select ON user_coins FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY coin_transactions_select ON coin_transactions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY notifications_select ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY notifications_update ON notifications FOR UPDATE USING (auth.uid() = user_id);

-- Public read access
CREATE POLICY series_select ON series FOR SELECT TO anon USING (true);
CREATE POLICY episodes_select ON episodes FOR SELECT TO anon USING (true);
CREATE POLICY store_items_select ON store_items FOR SELECT TO anon USING (is_active = true);
CREATE POLICY achievements_select ON achievements FOR SELECT TO anon USING (is_active = true);

-- ============================================
-- SEED DATA
-- ============================================

INSERT INTO store_items (name, description, emoji, category, rarity, price) VALUES
('Sparkle', 'Magical sparkle effect', '✨', 'effects', 'common', 100),
('Rainbow', 'Colorful rainbow trail', '🌈', 'effects', 'rare', 250),
('Fire', 'Blazing fire effect', '🔥', 'effects', 'epic', 500),
('Crystal', 'Crystal shimmer', '💎', 'effects', 'epic', 750),
('Crown', 'Royal crown effect', '👑', 'effects', 'legendary', 1000),
('Classic Frame', 'Simple elegant frame', '🖼️', 'frames', 'common', 150),
('Neon Frame', 'Glowing neon border', '💡', 'frames', 'rare', 300),
('Golden Frame', 'Luxurious gold border', '🥇', 'frames', 'epic', 600),
('First Watch', 'Watch your first episode', '🎬', 'badges', 'common', 0),
('Marathon Runner', 'Watch 10 episodes', '🏃', 'badges', 'rare', 200),
('Happy', 'Happy reaction sticker', '😊', 'stickers', 'common', 50),
('Love', 'Love reaction sticker', '😍', 'stickers', 'common', 50);

INSERT INTO achievements (name, description, icon, requirement_type, requirement_value, reward_coins) VALUES
('First Steps', 'Watch your first episode', '🎬', 'episodes_watched', 1, 10),
('Binge Starter', 'Watch 5 episodes', '📺', 'episodes_watched', 5, 50),
('Coin Collector', 'Earn 500 coins', '🪙', 'coins_earned', 500, 100),
('Daily Visitor', 'Login for 7 days', '📅', 'login_streak', 7, 100);
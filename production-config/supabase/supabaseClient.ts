/**
 * HOXBOX - Supabase Production Client
 * Real Supabase integration replacing Mock
 */

import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

// Environment variables - MUST be set in production
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Validate configuration
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Supabase configuration missing!');
  console.error('Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY');
}

// Create Supabase client
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// ============================================
// TYPE DEFINITIONS
// ============================================

export type User = Database['public']['Tables']['users']['Row'];
export type UserCoin = Database['public']['Tables']['user_coins']['Row'];
export type CoinTransaction = Database['public']['Tables']['coin_transactions']['Row'];
export type Series = Database['public']['Tables']['series']['Row'];
export type Episode = Database['public']['Tables']['episodes']['Row'];
export type StoreItem = Database['public']['Tables']['store_items']['Row'];
export type Achievement = Database['public']['Tables']['achievements']['Row'];
export type Notification = Database['public']['Tables']['notifications']['Row'];

// ============================================
// AUTH SERVICE
// ============================================

export const authService = {
  // Sign up with email
  async signUp(email: string, password: string, username: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username },
      },
    });
    return { data, error };
  },

  // Sign in
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  },

  // Sign in as guest
  async signInAsGuest() {
    const guestToken = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const { data, error } = await supabase.auth.signInAnonymously();
    if (!error && data.user) {
      // Update user with guest token
      await supabase
        .from('users')
        .update({ guest_token: guestToken, is_guest: true })
        .eq('id', data.user.id);
      
      // Create initial coins
      await supabase.from('user_coins').insert({
        user_id: data.user.id,
        balance: 100, // Starting bonus
        total_earned: 100,
      });
    }
    return { data, error };
  },

  // Sign out
  async signOut() {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  // Get current session
  getSession() {
    return supabase.auth.getSession();
  },

  // Listen to auth changes
  onAuthStateChange(callback: (event: string, session: any) => void) {
    return supabase.auth.onAuthStateChange(callback);
  },

  // Reset password
  async resetPassword(email: string) {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email);
    return { data, error };
  },

  // Update password
  async updatePassword(newPassword: string) {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    return { data, error };
  },
};

// ============================================
// USER SERVICE
// ============================================

export const userService = {
  // Get user profile
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single();
    return { data, error };
  },

  // Update user profile
  async updateProfile(userId: string, updates: Partial<User>) {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    return { data, error };
  },

  // Update avatar
  async updateAvatar(userId: string, avatarUrl: string) {
    return this.updateProfile(userId, { avatar_url: avatarUrl });
  },

  // Switch world
  async switchWorld(userId: string, world: string) {
    const { data, error } = await supabase
      .from('users')
      .update({ current_world: world })
      .eq('id', userId)
      .select()
      .single();
    return { data, error };
  },

  // Get user coins
  async getCoins(userId: string) {
    const { data, error } = await supabase
      .from('user_coins')
      .select('*')
      .eq('user_id', userId)
      .single();
    return { data, error };
  },

  // Get coin transactions
  async getTransactions(userId: string, limit = 50) {
    const { data, error } = await supabase
      .from('coin_transactions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    return { data, error };
  },
};

// ============================================
// COIN SERVICE
// ============================================

export const coinService = {
  // Add coins
  async addCoins(
    userId: string,
    amount: number,
    source: 'watch' | 'daily_bonus' | 'ad' | 'purchase' | 'referral' | 'admin_give',
    description?: string
  ) {
    // Use database function for atomic operation
    const { data, error } = await supabase.rpc('add_coins', {
      p_user_id: userId,
      p_amount: amount,
      p_type: 'earned',
      p_source: source,
      p_description: description,
    });
    return { data, error };
  },

  // Spend coins
  async spendCoins(
    userId: string,
    amount: number,
    source: 'store_purchase',
    description?: string,
    referenceId?: string
  ) {
    const { data, error } = await supabase.rpc('spend_coins', {
      p_user_id: userId,
      p_amount: amount,
      p_source: source,
      p_description: description,
    });
    return { data, error };
  },

  // Check daily bonus eligibility
  async checkDailyBonus(userId: string) {
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('daily_bonus_claims')
      .select('*')
      .eq('user_id', userId)
      .gte('claimed_at', today)
      .limit(1);

    return {
      canClaim: !data || data.length === 0,
      error,
    };
  },

  // Claim daily bonus
  async claimDailyBonus(userId: string) {
    // Check eligibility
    const { canClaim } = await this.checkDailyBonus(userId);
    if (!canClaim) {
      return { error: new Error('Daily bonus already claimed today') };
    }

    // Add coins
    const bonusAmount = 50;
    await this.addCoins(userId, bonusAmount, 'daily_bonus', 'Daily login bonus');

    // Record claim
    const { error } = await supabase.from('daily_bonus_claims').insert({
      user_id: userId,
      bonus_amount: bonusAmount,
    });

    return { data: { amount: bonusAmount }, error };
  },
};

// ============================================
// SERIES SERVICE
// ============================================

export const seriesService = {
  // Get all series
  async getAll(world?: string) {
    let query = supabase.from('series').select('*').order('rating', { ascending: false });
    
    if (world) {
      query = query.eq('world', world);
    }
    
    const { data, error } = await query;
    return { data, error };
  },

  // Get featured series
  async getFeatured() {
    const { data, error } = await supabase
      .from('series')
      .select('*')
      .eq('is_featured', true)
      .limit(10);
    return { data, error };
  },

  // Get series by ID
  async getById(seriesId: string) {
    const { data, error } = await supabase
      .from('series')
      .select(`
        *,
        episodes (*)
      `)
      .eq('id', seriesId)
      .single();
    return { data, error };
  },

  // Get episodes
  async getEpisodes(seriesId: string) {
    const { data, error } = await supabase
      .from('episodes')
      .select('*')
      .eq('series_id', seriesId)
      .order('season_number')
      .order('episode_number');
    return { data, error };
  },

  // Search series
  async search(query: string) {
    const { data, error } = await supabase
      .from('series')
      .select('*')
      .ilike('title', `%${query}%`);
    return { data, error };
  },
};

// ============================================
// WATCH SERVICE
// ============================================

export const watchService = {
  // Start watch session
  async startSession(userId: string, episodeId: string, seriesId: string) {
    const { data, error } = await supabase
      .from('watch_sessions')
      .insert({
        user_id: userId,
        episode_id: episodeId,
        series_id: seriesId,
      })
      .select()
      .single();
    return { data, error };
  },

  // End watch session and calculate coins
  async endSession(sessionId: string, durationSeconds: number) {
    // Calculate coins earned (10 coins per minute)
    const coinsEarned = Math.floor(durationSeconds / 6);
    const isCompleted = durationSeconds >= 180; // 3 minutes minimum

    const { data: session } = await supabase
      .from('watch_sessions')
      .update({
        ended_at: new Date().toISOString(),
        duration_seconds: durationSeconds,
        coins_earned: coinsEarned,
        is_completed: isCompleted,
      })
      .eq('id', sessionId)
      .select()
      .single();

    // Add coins if completed
    if (isCompleted && session) {
      await coinService.addCoins(
        session.user_id,
        coinsEarned,
        'watch',
        `Watched ${Math.floor(durationSeconds / 60)} minutes`
      );
    }

    return { data: session, error: null };
  },

  // Update watch progress
  async updateProgress(userId: string, episodeId: string, progressSeconds: number) {
    const isCompleted = progressSeconds >= 180; // 3 minutes minimum

    const { data, error } = await supabase
      .from('user_watch_progress')
      .upsert({
        user_id: userId,
        episode_id: episodeId,
        progress_seconds: progressSeconds,
        is_completed: isCompleted,
        last_watched_at: new Date().toISOString(),
        completed_at: isCompleted ? new Date().toISOString() : null,
      })
      .select()
      .single();
    return { data, error };
  },

  // Get watch progress
  async getProgress(userId: string, episodeId: string) {
    const { data, error } = await supabase
      .from('user_watch_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('episode_id', episodeId)
      .single();
    return { data, error };
  },
};

// ============================================
// STORE SERVICE
// ============================================

export const storeService = {
  // Get all items
  async getItems(category?: string) {
    let query = supabase.from('store_items').select('*').eq('is_active', true);
    
    if (category) {
      query = query.eq('category', category);
    }
    
    const { data, error } = await query;
    return { data, error };
  },

  // Get user's owned items
  async getOwnedItems(userId: string) {
    const { data, error } = await supabase
      .from('user_owned_items')
      .select(`
        *,
        store_items (*)
      `)
      .eq('user_id', userId);
    return { data, error };
  },

  // Purchase item
  async purchaseItem(userId: string, itemId: string) {
    // Get item price
    const { data: item, error: itemError } = await supabase
      .from('store_items')
      .select('price')
      .eq('id', itemId)
      .single();

    if (itemError || !item) {
      return { error: new Error('Item not found') };
    }

    // Check balance
    const { data: coins, error: coinsError } = await userService.getCoins(userId);
    if (coinsError || !coins) {
      return { error: new Error('Could not check balance') };
    }

    if (coins.balance < item.price) {
      return { error: new Error('Insufficient coins') };
    }

    // Spend coins
    const { error: spendError } = await coinService.spendCoins(
      userId,
      item.price,
      'store_purchase',
      `Purchased ${itemId}`
    );

    if (spendError) {
      return { error: spendError };
    }

    // Add item to user
    const { data, error } = await supabase
      .from('user_owned_items')
      .insert({
        user_id: userId,
        item_id: itemId,
      })
      .select()
      .single();

    return { data, error };
  },
};

// ============================================
// NOTIFICATION SERVICE
// ============================================

export const notificationService = {
  // Get notifications
  async getAll(userId: string, limit = 50) {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    return { data, error };
  },

  // Mark as read
  async markAsRead(notificationId: string) {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId);
    return { error };
  },

  // Mark all as read
  async markAllAsRead(userId: string) {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('user_id', userId)
      .eq('is_read', false);
    return { error };
  },

  // Subscribe to new notifications
  subscribe(userId: string, callback: (notification: Notification) => void) {
    return supabase
      .channel('notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => callback(payload.new as Notification)
      )
      .subscribe();
  },
};

// ============================================
// EXPORTS
// ============================================

export default supabase;
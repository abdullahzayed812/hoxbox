/**
 * HOXBOX Anti-Fraud Database Persistence
 * SECURE: Database operations for fraud detection persistence
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';

function getSupabaseClient(): SupabaseClient {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  
  if (!supabaseUrl || !supabaseKey) {
    throw new Error('SECURITY ERROR: Supabase credentials not configured');
  }
  
  return createClient(supabaseUrl, supabaseKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
}

// ============================================
// DEVICE FINGERPRINT OPERATIONS
// ============================================

export async function upsertDeviceFingerprint(data: {
  userId: string;
  fingerprint: string;
  userAgent?: string;
  screenResolution?: string;
  timezone?: string;
  language?: string;
  platform?: string;
  canvasHash?: string;
  webglRenderer?: string;
  ipAddress?: string;
}): Promise<void> {
  const supabase = getSupabaseClient();
  
  const { error } = await supabase
    .from('device_fingerprints')
    .upsert({
      fingerprint_hash: data.fingerprint,
      user_id: data.userId,
      user_agent: data.userAgent,
      screen_resolution: data.screenResolution,
      timezone: data.timezone,
      language: data.language,
      platform: data.platform,
      canvas_hash: data.canvasHash,
      webgl_renderer: data.webglRenderer,
      ip_address: data.ipAddress,
      first_seen: new Date().toISOString(),
      last_seen: new Date().toISOString()
    }, {
      onConflict: 'fingerprint_hash'
    });
  
  if (error) {
    console.error('[FraudDB] Error upserting device:', error.message);
  }
}

export async function getDeviceFingerprint(fingerprint: string): Promise<{
  fingerprint_hash: string;
  user_id: string;
  accounts_count: number;
  risk_score: number;
  first_seen: string;
  last_seen: string;
} | null> {
  const supabase = getSupabaseClient();
  
  const { data, error } = await supabase
    .from('device_fingerprints')
    .select('*')
    .eq('fingerprint_hash', fingerprint)
    .single();
  
  if (error && error.code !== 'PGRST116') {
    console.error('[FraudDB] Error fetching device:', error.message);
    return null;
  }
  
  return data;
}

export async function getDevicesByUser(userId: string): Promise<any[]> {
  const supabase = getSupabaseClient();
  
  const { data, error } = await supabase
    .from('device_fingerprints')
    .select('*')
    .eq('user_id', userId);
  
  if (error) {
    console.error('[FraudDB] Error fetching user devices:', error.message);
    return [];
  }
  
  return data || [];
}

export async function incrementDeviceAccountCount(fingerprint: string): Promise<void> {
  const supabase = getSupabaseClient();
  
  const { error } = await supabase.rpc('increment_device_accounts', {
    fingerprint_hash: fingerprint
  });
  
  if (error) {
    // Fallback: direct update
    await supabase
      .from('device_fingerprints')
      .update({ 
        accounts_count: supabase.rpc('increment', { x: 1 }),
        last_seen: new Date().toISOString()
      })
      .eq('fingerprint_hash', fingerprint);
  }
}

export async function updateDeviceRiskScore(fingerprint: string, riskScore: number): Promise<void> {
  const supabase = getSupabaseClient();
  
  const { error } = await supabase
    .from('device_fingerprints')
    .update({ risk_score: riskScore })
    .eq('fingerprint_hash', fingerprint);
  
  if (error) {
    console.error('[FraudDB] Error updating risk score:', error.message);
  }
}

// ============================================
// REWARD CLAIMS OPERATIONS
// ============================================

export async function recordRewardClaim(data: {
  userId: string;
  deviceHash: string;
  episodeId: string;
  rewardType: 'view' | 'coin' | 'bonus';
  amount: number;
  ipAddress: string;
  sessionId: string;
}): Promise<{ success: boolean; reason?: string }> {
  const supabase = getSupabaseClient();
  
  // Check if already claimed (for permanent rewards like views)
  if (data.rewardType === 'view') {
    const { data: existing } = await supabase
      .from('reward_claims')
      .select('id')
      .eq('device_hash', data.deviceHash)
      .eq('episode_id', data.episodeId)
      .eq('reward_type', 'view')
      .single();
    
    if (existing) {
      return { success: false, reason: 'VIEW_ALREADY_COUNTED' };
    }
  }
  
  // Check daily reward limits
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { count } = await supabase
    .from('reward_claims')
    .select('*', { count: 'exact', head: true })
    .eq('device_hash', data.deviceHash)
    .eq('reward_type', data.rewardType)
    .gte('claimed_at', oneDayAgo);
  
  if (count && count >= 10) {
    return { success: false, reason: 'DAILY_REWARD_NOT_AVAILABLE' };
  }
  
  // Record the claim
  const { error } = await supabase
    .from('reward_claims')
    .insert({
      user_id: data.userId,
      device_hash: data.deviceHash,
      episode_id: data.episodeId,
      reward_type: data.rewardType,
      amount: data.amount,
      ip_address: data.ipAddress,
      session_id: data.sessionId,
      claimed_at: new Date().toISOString()
    });
  
  if (error) {
    console.error('[FraudDB] Error recording reward claim:', error.message);
    return { success: false, reason: 'DATABASE_ERROR' };
  }
  
  return { success: true };
}

export async function getRewardClaimsByUser(userId: string): Promise<any[]> {
  const supabase = getSupabaseClient();
  
  const { data, error } = await supabase
    .from('reward_claims')
    .select('*')
    .eq('user_id', userId)
    .order('claimed_at', { ascending: false });
  
  if (error) {
    console.error('[FraudDB] Error fetching reward claims:', error.message);
    return [];
  }
  
  return data || [];
}

// ============================================
// SUSPICIOUS ACTIVITIES OPERATIONS
// ============================================

export async function logSuspiciousActivity(data: {
  userId: string;
  deviceHash: string;
  activityType: 'coin_farming' | 'multi_account' | 'view_inflation' | 'suspicious_device' | 'rapid_rewards';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  evidence?: Record<string, unknown>;
  ipAddress?: string;
}): Promise<void> {
  const supabase = getSupabaseClient();
  
  await supabase
    .from('suspicious_activities')
    .insert({
      user_id: data.userId,
      device_hash: data.deviceHash,
      activity_type: data.activityType,
      severity: data.severity,
      description: data.description,
      evidence: data.evidence || {},
      ip_address: data.ipAddress || 'unknown',
      status: 'pending',
      created_at: new Date().toISOString()
    });
}

export async function getSuspiciousActivitiesByUser(userId: string): Promise<any[]> {
  const supabase = getSupabaseClient();
  
  const { data, error } = await supabase
    .from('suspicious_activities')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('[FraudDB] Error fetching suspicious activities:', error.message);
    return [];
  }
  
  return data || [];
}

export async function updateSuspiciousActivityStatus(
  activityId: string,
  status: 'pending' | 'reviewed' | 'dismissed' | 'action_taken'
): Promise<void> {
  const supabase = getSupabaseClient();
  
  const { error } = await supabase
    .from('suspicious_activities')
    .update({ status })
    .eq('id', activityId);
  
  if (error) {
    console.error('[FraudDB] Error updating activity status:', error.message);
  }
}

// ============================================
// ACCOUNT LINKS OPERATIONS
// ============================================

export async function linkAccounts(data: {
  userId1: string;
  userId2: string;
  linkType: 'device' | 'ip' | 'payment';
  confidence: number;
}): Promise<void> {
  const supabase = getSupabaseClient();
  
  // Check if link already exists
  const { data: existing } = await supabase
    .from('account_links')
    .select('id')
    .or(`user_id_1.eq.${data.userId1},user_id_1.eq.${data.userId2}`)
    .or(`user_id_2.eq.${data.userId1},user_id_2.eq.${data.userId2}`)
    .eq('link_type', data.linkType)
    .single();
  
  if (existing) {
    // Update confidence
    await supabase
      .from('account_links')
      .update({ confidence: data.confidence })
      .eq('id', existing.id);
  } else {
    // Create new link
    await supabase
      .from('account_links')
      .insert({
        user_id_1: data.userId1,
        user_id_2: data.userId2,
        link_type: data.linkType,
        confidence: data.confidence,
        detected_at: new Date().toISOString()
      });
  }
}

export async function getLinkedAccounts(userId: string): Promise<any[]> {
  const supabase = getSupabaseClient();
  
  const { data, error } = await supabase
    .from('account_links')
    .select('*')
    .or(`user_id_1.eq.${userId},user_id_2.eq.${userId}`);
  
  if (error) {
    console.error('[FraudDB] Error fetching linked accounts:', error.message);
    return [];
  }
  
  return data || [];
}

// ============================================
// VIEW RECORDS OPERATIONS
// ============================================

export async function recordView(data: {
  userId: string;
  deviceHash: string;
  episodeId: string;
  dramaId: string;
  watchDuration: number;
  completed: boolean;
}): Promise<{ recorded: boolean; reason?: string }> {
  const supabase = getSupabaseClient();
  
  // Check if already completed
  const { data: existing } = await supabase
    .from('view_records')
    .select('id')
    .eq('user_id', data.userId)
    .eq('episode_id', data.episodeId)
    .eq('completed', true)
    .single();
  
  if (existing) {
    return { recorded: false, reason: 'VIEW_ALREADY_COMPLETED' };
  }
  
  // Check for in-progress view
  const { data: inProgress } = await supabase
    .from('view_records')
    .select('id')
    .eq('user_id', data.userId)
    .eq('episode_id', data.episodeId)
    .is('completed', null)
    .single();
  
  if (inProgress) {
    // Update existing record
    const { error } = await supabase
      .from('view_records')
      .update({
        watch_duration: data.watchDuration,
        completed: data.completed,
        watched_at: new Date().toISOString()
      })
      .eq('id', inProgress.id);
    
    if (error) {
      console.error('[FraudDB] Error updating view record:', error.message);
    }
  } else {
    // Create new record
    const { error } = await supabase
      .from('view_records')
      .insert({
        user_id: data.userId,
        device_hash: data.deviceHash,
        episode_id: data.episodeId,
        drama_id: data.dramaId,
        watch_duration: data.watchDuration,
        completed: data.completed,
        watched_at: new Date().toISOString()
      });
    
    if (error) {
      console.error('[FraudDB] Error recording view:', error.message);
    }
  }
  
  return { recorded: true };
}

export async function hasUserViewedEpisode(userId: string, episodeId: string): Promise<boolean> {
  const supabase = getSupabaseClient();
  
  const { data } = await supabase
    .from('view_records')
    .select('id')
    .eq('user_id', userId)
    .eq('episode_id', episodeId)
    .eq('completed', true)
    .single();
  
  return !!data;
}

export async function getEpisodeViewCount(episodeId: string): Promise<number> {
  const supabase = getSupabaseClient();
  
  const { count } = await supabase
    .from('view_records')
    .select('*', { count: 'exact', head: true })
    .eq('episode_id', episodeId)
    .eq('completed', true);
  
  return count || 0;
}

// ============================================
// FRAUD EVENTS OPERATIONS
// ============================================

export async function recordFraudEvent(data: {
  userId?: string;
  deviceFingerprint?: string;
  fraudType: string;
  severity: number;
  details?: Record<string, unknown>;
  reportedBy?: string;
}): Promise<void> {
  const supabase = getSupabaseClient();
  
  await supabase
    .from('fraud_events')
    .insert({
      user_id: data.userId,
      device_fingerprint: data.deviceFingerprint,
      fraud_type: data.fraudType,
      reputation_score_penalty: data.severity,
      details: data.details || {},
      reported_by: data.reportedBy || 'system',
      created_at: new Date().toISOString()
    });
}

export async function isDeviceFraudBlocked(deviceFingerprint: string): Promise<boolean> {
  const supabase = getSupabaseClient();
  
  const { data } = await supabase
    .from('fraud_events')
    .select('id')
    .eq('device_fingerprint', deviceFingerprint)
    .eq('fraud_type', 'FINGERPRINT_BAN_MATCH')
    .single();
  
  return !!data;
}

// ============================================
// DATABASE INITIALIZATION
// ============================================

export async function initializeFraudDatabase(): Promise<void> {
  const supabase = getSupabaseClient();
  
  // Create tables (will be skipped if already exist)
  const tables = [
    // Device fingerprints
    `CREATE TABLE IF NOT EXISTS device_fingerprints (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      fingerprint_hash TEXT UNIQUE NOT NULL,
      user_id TEXT NOT NULL,
      user_agent TEXT,
      screen_resolution TEXT,
      timezone TEXT,
      language TEXT,
      platform TEXT,
      canvas_hash TEXT,
      webgl_renderer TEXT,
      ip_address TEXT,
      accounts_count INTEGER DEFAULT 1,
      risk_score INTEGER DEFAULT 0,
      first_seen TIMESTAMP DEFAULT NOW(),
      last_seen TIMESTAMP DEFAULT NOW()
    )`,
    
    // Reward claims
    `CREATE TABLE IF NOT EXISTS reward_claims (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id TEXT NOT NULL,
      device_hash TEXT NOT NULL,
      episode_id TEXT NOT NULL,
      reward_type TEXT NOT NULL,
      amount INTEGER NOT NULL,
      ip_address TEXT,
      session_id TEXT,
      claimed_at TIMESTAMP DEFAULT NOW()
    )`,
    
    // Suspicious activities
    `CREATE TABLE IF NOT EXISTS suspicious_activities (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id TEXT,
      device_hash TEXT,
      activity_type TEXT NOT NULL,
      severity TEXT NOT NULL,
      description TEXT,
      evidence JSONB DEFAULT '{}',
      ip_address TEXT,
      status TEXT DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT NOW()
    )`,
    
    // Account links
    `CREATE TABLE IF NOT EXISTS account_links (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id_1 TEXT NOT NULL,
      user_id_2 TEXT NOT NULL,
      link_type TEXT NOT NULL,
      confidence INTEGER DEFAULT 0,
      detected_at TIMESTAMP DEFAULT NOW()
    )`,
    
    // View records
    `CREATE TABLE IF NOT EXISTS view_records (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id TEXT NOT NULL,
      device_hash TEXT,
      episode_id TEXT NOT NULL,
      drama_id TEXT,
      watch_duration INTEGER DEFAULT 0,
      completed BOOLEAN DEFAULT false,
      watched_at TIMESTAMP DEFAULT NOW()
    )`,
    
    // Fraud events
    `CREATE TABLE IF NOT EXISTS fraud_events (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id TEXT,
      device_fingerprint TEXT,
      fraud_type TEXT NOT NULL,
      reputation_score_penalty INTEGER DEFAULT 0,
      details JSONB DEFAULT '{}',
      reported_by TEXT DEFAULT 'system',
      created_at TIMESTAMP DEFAULT NOW()
    )`
  ];
  
  for (const sql of tables) {
    try {
      await supabase.rpc('exec', { query: sql });
    } catch (error) {
      // Tables might already exist, ignore errors
    }
  }
  
  // Create indexes
  const indexes = [
    'CREATE INDEX IF NOT EXISTS idx_devices_hash ON device_fingerprints(fingerprint_hash)',
    'CREATE INDEX IF NOT EXISTS idx_devices_user ON device_fingerprints(user_id)',
    'CREATE INDEX IF NOT EXISTS idx_rewards_device ON reward_claims(device_hash)',
    'CREATE INDEX IF NOT EXISTS idx_rewards_episode ON reward_claims(episode_id)',
    'CREATE INDEX IF NOT EXISTS idx_activities_user ON suspicious_activities(user_id)',
    'CREATE INDEX IF NOT EXISTS idx_activities_status ON suspicious_activities(status)',
    'CREATE INDEX IF NOT EXISTS idx_views_user ON view_records(user_id)',
    'CREATE INDEX IF NOT EXISTS idx_views_episode ON view_records(episode_id)',
    'CREATE INDEX IF NOT EXISTS idx_fraud_device ON fraud_events(device_fingerprint)',
    'CREATE INDEX IF NOT EXISTS idx_fraud_type ON fraud_events(fraud_type)'
  ];
  
  for (const sql of indexes) {
    try {
      await supabase.rpc('exec', { query: sql });
    } catch (error) {
      // Indexes might already exist, ignore errors
    }
  }
  
  // console.log removed for production
}

export default {
  upsertDeviceFingerprint,
  getDeviceFingerprint,
  getDevicesByUser,
  incrementDeviceAccountCount,
  updateDeviceRiskScore,
  recordRewardClaim,
  getRewardClaimsByUser,
  logSuspiciousActivity,
  getSuspiciousActivitiesByUser,
  updateSuspiciousActivityStatus,
  linkAccounts,
  getLinkedAccounts,
  recordView,
  hasUserViewedEpisode,
  getEpisodeViewCount,
  recordFraudEvent,
  isDeviceFraudBlocked,
  initializeFraudDatabase
};
/**
 * HOXBOX Anti-Fraud System
 * Complete fraud detection and prevention system
 * 
 * Tables:
 * - device_fingerprints
 * - reward_claims
 * - suspicious_activities
 * - account_links
 * 
 * SECURE: Uses Supabase database for persistence
 * SHARED: Uses shared/fraud-detection for common types
 */

import crypto from 'crypto';
import {
  upsertDeviceFingerprint,
  getDeviceFingerprint,
  getDevicesByUser as dbGetDevicesByUser,
  incrementDeviceAccountCount,
  updateDeviceRiskScore,
  recordRewardClaim as dbRecordRewardClaim,
  getRewardClaimsByUser as dbGetRewardClaimsByUser,
  logSuspiciousActivity,
  getSuspiciousActivitiesByUser as dbGetSuspiciousActivitiesByUser,
  linkAccounts as dbLinkAccounts,
  getLinkedAccounts as dbGetLinkedAccounts,
  recordView as dbRecordView,
  hasUserViewedEpisode,
  getEpisodeViewCount as dbGetEpisodeViewCount,
  isDeviceFraudBlocked,
  initializeFraudDatabase,
  recordFraudEvent
} from './fraud_persistence';
import {
  RiskLevel,
  FraudEventType,
  FraudReport,
  FraudCheckResult,
  DEFAULT_FRAUD_THRESHOLDS,
  generateFraudReportId,
  calculateRiskLevel,
  formatFraudReport
} from '../../shared/fraud-detection';

// Initialize fraud database on module load
initializeFraudDatabase().catch(console.error);

// ============================================
// DEVICE FINGERPRINT SYSTEM
// ============================================

export interface DeviceFingerprint {
    hash: string;
    userAgent: string;
    screenResolution: string;
    timezone: string;
    language: string;
    platform: string;
    canvasHash: string;
    webglRenderer: string;
    firstSeen: Date;
    lastSeen: Date;
    accountsCount: number;
    riskScore: number;
}

// Generate device fingerprint
export function generateDeviceFingerprint(data: {
    userAgent: string;
    screenResolution: string;
    timezone: string;
    language: string;
    platform: string;
    canvas?: string;
    webgl?: string;
}): string {
    const hashInput = [
        data.userAgent,
        data.screenResolution,
        data.timezone,
        data.language,
        data.platform,
        data.canvas || 'default',
        data.webgl || 'default'
    ].join('|');
    
    return crypto.createHash('sha256').update(hashInput).digest('hex').substring(0, 32);
}

// Device fingerprint store (simulated)
export class DeviceFingerprintStore {
    private devices: Map<string, DeviceFingerprint> = new Map();
    
    async registerDevice(
        userId: string,
        fingerprint: string,
        metadata: Partial<DeviceFingerprint>
    ): Promise<DeviceFingerprint> {
        const existing = this.devices.get(fingerprint);
        
        if (existing) {
            // Update existing
            existing.lastSeen = new Date();
            existing.accountsCount++;
            existing.riskScore = this.calculateRiskScore(existing);
            this.devices.set(fingerprint, existing);
            return existing;
        }
        
        // Create new
        const newDevice: DeviceFingerprint = {
            hash: fingerprint,
            userAgent: metadata.userAgent || '',
            screenResolution: metadata.screenResolution || '',
            timezone: metadata.timezone || '',
            language: metadata.language || '',
            platform: metadata.platform || '',
            canvasHash: metadata.canvasHash || '',
            webglRenderer: metadata.webglRenderer || '',
            firstSeen: new Date(),
            lastSeen: new Date(),
            accountsCount: 1,
            riskScore: 0
        };
        
        this.devices.set(fingerprint, newDevice);
        return newDevice;
    }
    
    async getDevice(fingerprint: string): Promise<DeviceFingerprint | null> {
        return this.devices.get(fingerprint) || null;
    }
    
    async getDevicesByUser(userId: string): Promise<DeviceFingerprint[]> {
        // In real implementation, would query by user
        return Array.from(this.devices.values());
    }
    
    async getHighRiskDevices(): Promise<DeviceFingerprint[]> {
        return Array.from(this.devices.values())
            .filter(d => d.riskScore > 50);
    }
    
    private calculateRiskScore(device: DeviceFingerprint): number {
        let score = 0;
        
        // High account count
        if (device.accountsCount > 3) score += 30;
        if (device.accountsCount > 5) score += 20;
        
        // Rapid activity
        const daysSinceFirstSeen = (Date.now() - device.firstSeen.getTime()) / (1000 * 60 * 60 * 24);
        if (daysSinceFirstSeen < 7 && device.accountsCount > 2) score += 25;
        
        return Math.min(score, 100);
    }
}

// ============================================
// REWARD CLAIMS SYSTEM
// ============================================

export interface RewardClaim {
    id: string;
    userId: string;
    deviceHash: string;
    episodeId: string;
    rewardType: 'view' | 'coin' | 'bonus';
    amount: number;
    claimedAt: Date;
    ipAddress: string;
    sessionId: string;
}

// Reward claims store
export class RewardClaimsStore {
    private claims: Map<string, RewardClaim> = new Map();
    
    // Key: deviceHash + episodeId
    private getKey(deviceHash: string, episodeId: string): string {
        return `${deviceHash}:${episodeId}`;
    }
    
    async canClaimReward(
        userId: string,
        deviceHash: string,
        episodeId: string,
        rewardType: string
    ): Promise<{ canClaim: boolean; reason?: string }> {
        const key = this.getKey(deviceHash, episodeId);
        const existing = this.claims.get(key);
        
        if (existing) {
            // Check if 24 hours have passed for daily rewards
            const hoursSinceClaim = (Date.now() - existing.claimedAt.getTime()) / (1000 * 60 * 60);
            
            if (rewardType === 'view') {
                // Views are counted once per device per episode (permanent)
                return { canClaim: false, reason: 'VIEW_ALREADY_COUNTED' };
            }
            
            if (rewardType === 'coin' || rewardType === 'bonus') {
                // Daily rewards - can claim once per day
                if (hoursSinceClaim < 24) {
                    return { canClaim: false, reason: 'DAILY_REWARD_NOT_AVAILABLE' };
                }
            }
        }
        
        return { canClaim: true };
    }
    
    async recordClaim(claim: RewardClaim): Promise<void> {
        const key = this.getKey(claim.deviceHash, claim.episodeId);
        this.claims.set(key, claim);
    }
    
    async getClaimsByUser(userId: string): Promise<RewardClaim[]> {
        return Array.from(this.claims.values())
            .filter(c => c.userId === userId);
    }
    
    async getClaimsByDevice(deviceHash: string): Promise<RewardClaim[]> {
        return Array.from(this.claims.values())
            .filter(c => c.deviceHash === deviceHash);
    }
}

// ============================================
// MULTI-ACCOUNT DETECTION
// ============================================

export interface AccountLink {
    id: string;
    userId1: string;
    userId2: string;
    linkType: 'device' | 'ip' | 'payment';
    confidence: number;
    detectedAt: Date;
}

export class MultiAccountDetector {
    private links: Map<string, AccountLink> = new Map();
    private userDevices: Map<string, Set<string>> = new Map();
    private deviceUsers: Map<string, Set<string>> = new Map();
    
    async linkAccountToDevice(userId: string, deviceHash: string): Promise<void> {
        // Track user -> devices
        if (!this.userDevices.has(userId)) {
            this.userDevices.set(userId, new Set());
        }
        this.userDevices.get(userId)!.add(deviceHash);
        
        // Track device -> users
        if (!this.deviceUsers.has(deviceHash)) {
            this.deviceUsers.set(deviceHash, new Set());
        }
        this.deviceUsers.get(deviceHash)!.add(userId);
        
        // Check for suspicious patterns
        const usersOnDevice = this.deviceUsers.get(deviceHash)!;
        if (usersOnDevice.size > 2) {
            // Multiple accounts on same device
            await this.createSuspiciousLink(deviceHash, Array.from(usersOnDevice), 'device');
        }
    }
    
    async linkIPToUsers(ipAddress: string, userIds: string[]): Promise<void> {
        if (userIds.length > 3) {
            // Multiple accounts from same IP
            await this.createSuspiciousLink(ipAddress, userIds, 'ip');
        }
    }
    
    private async createSuspiciousLink(
        identifier: string,
        userIds: string[],
        type: 'device' | 'ip'
    ): Promise<void> {
        for (let i = 0; i < userIds.length; i++) {
            for (let j = i + 1; j < userIds.length; j++) {
                const linkKey = `${userIds[i]}:${userIds[j]}`;
                if (!this.links.has(linkKey)) {
                    this.links.set(linkKey, {
                        id: `link_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                        userId1: userIds[i],
                        userId2: userIds[j],
                        linkType: type,
                        confidence: type === 'device' ? 80 : 50,
                        detectedAt: new Date()
                    });
                }
            }
        }
    }
    
    async getLinkedAccounts(userId: string): Promise<string[]> {
        const linked: string[] = [];
        
        this.links.forEach((link) => {
            if (link.userId1 === userId) linked.push(link.userId2);
            if (link.userId2 === userId) linked.push(link.userId1);
        });
        
        return [...new Set(linked)];
    }
    
    async isAccountSuspicious(userId: string): Promise<boolean> {
        const linked = await this.getLinkedAccounts(userId);
        if (linked.length > 2) return true;
        
        // Check device count
        const devices = this.userDevices.get(userId);
        if (devices && devices.size > 3) return true;
        
        return false;
    }
}

// ============================================
// SUSPICIOUS ACTIVITY TRACKING
// ============================================

export interface SuspiciousActivity {
    id: string;
    userId: string;
    deviceHash: string;
    activityType: 'rapid_views' | 'coin_farming' | 'multi_account' | 'bot_behavior' | 'device_spoofing';
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    evidence: Record<string, any>;
    detectedAt: Date;
    status: 'pending' | 'investigating' | 'resolved' | 'dismissed';
}

export class SuspiciousActivityTracker {
    private activities: Map<string, SuspiciousActivity> = new Map();
    
    async logActivity(activity: Omit<SuspiciousActivity, 'id' | 'detectedAt' | 'status'>): Promise<void> {
        const id = `sa_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        this.activities.set(id, {
            ...activity,
            id,
            detectedAt: new Date(),
            status: 'pending'
        });
    }
    
    async getActivitiesByUser(userId: string): Promise<SuspiciousActivity[]> {
        return Array.from(this.activities.values())
            .filter(a => a.userId === userId);
    }
    
    async getActivitiesBySeverity(severity: SuspiciousActivity['severity']): Promise<SuspiciousActivity[]> {
        return Array.from(this.activities.values())
            .filter(a => a.severity === severity && a.status !== 'dismissed');
    }
    
    async getCriticalActivities(): Promise<SuspiciousActivity[]> {
        return this.getActivitiesBySeverity('critical');
    }
    
    async updateStatus(activityId: string, status: SuspiciousActivity['status']): Promise<void> {
        const activity = this.activities.get(activityId);
        if (activity) {
            activity.status = status;
            this.activities.set(activityId, activity);
        }
    }
}

// ============================================
// VIEW INFLATION PREVENTION
// ============================================

export interface ViewRecord {
    userId: string;
    deviceHash: string;
    episodeId: string;
    dramaId: string;
    watchedAt: Date;
    watchDuration: number;
    completed: boolean;
}

export class ViewInflationPrevention {
    private views: Map<string, ViewRecord> = new Map();
    private userViews: Map<string, Set<string>> = new Map();
    
    private getKey(userId: string, episodeId: string): string {
        return `${userId}:${episodeId}`;
    }
    
    async recordView(view: Omit<ViewRecord, 'watchedAt'>): Promise<{ recorded: boolean; reason?: string }> {
        const key = this.getKey(view.userId, view.episodeId);
        const existing = this.views.get(key);
        
        // If already recorded as completed, don't count again
        if (existing && existing.completed) {
            return { recorded: false, reason: 'VIEW_ALREADY_COMPLETED' };
        }
        
        // Update or create
        this.views.set(key, {
            ...view,
            watchedAt: new Date()
        });
        
        // Track user views
        if (!this.userViews.has(view.userId)) {
            this.userViews.set(view.userId, new Set());
        }
        this.userViews.get(view.userId)!.add(view.episodeId);
        
        return { recorded: true };
    }
    
    async hasViewed(userId: string, episodeId: string): Promise<boolean> {
        const key = this.getKey(userId, episodeId);
        const record = this.views.get(key);
        return record?.completed || false;
    }
    
    async getViewCount(episodeId: string): Promise<number> {
        return Array.from(this.views.values())
            .filter(v => v.episodeId === episodeId && v.completed)
            .length;
    }
    
    async getUserViewCount(userId: string): Promise<number> {
        return this.userViews.get(userId)?.size || 0;
    }
}

// ============================================
// COIN FARMING DETECTION
// ============================================

export class CoinFarmingDetector {
    private rewards: Map<string, { count: number; lastReward: Date }> = new Map();
    
    async checkRewardAbuse(
        userId: string,
        deviceHash: string,
        rewardType: string
    ): Promise<{ suspicious: boolean; reason?: string }> {
        const key = `${userId}:${deviceHash}:${rewardType}`;
        const existing = this.rewards.get(key);
        
        if (!existing) {
            this.rewards.set(key, { count: 1, lastReward: new Date() });
            return { suspicious: false };
        }
        
        // Check for rapid rewards (more than 10 per hour)
        const hoursSinceLastReward = (Date.now() - existing.lastReward.getTime()) / (1000 * 60 * 60);
        
        if (hoursSinceLastReward < 0.1) { // Less than 6 minutes
            existing.count++;
            
            if (existing.count > 10) {
                return { suspicious: true, reason: 'RAPID_REWARD_ABUSE' };
            }
        } else {
            // Reset if hour has passed
            existing.count = 1;
            existing.lastReward = new Date();
        }
        
        this.rewards.set(key, existing);
        return { suspicious: false };
    }
    
    async getRewardStats(userId: string, deviceHash: string): Promise<{ total: number; hourly: number }> {
        let total = 0;
        let hourly = 0;
        const oneHourAgo = Date.now() - (1000 * 60 * 60);
        
        this.rewards.forEach((value, key) => {
            if (key.startsWith(`${userId}:${deviceHash}:`)) {
                total += value.count;
                if (value.lastReward.getTime() > oneHourAgo) {
                    hourly += value.count;
                }
            }
        });
        
        return { total, hourly };
    }
}

// ============================================
// MAIN ANTI-FRAUD SERVICE (DATABASE-BACKED)
// ============================================

export class AntiFraudService {
    // In-memory caches for performance (with database persistence)
    private deviceStore: DeviceFingerprintStore;
    private rewardStore: RewardClaimsStore;
    private accountDetector: MultiAccountDetector;
    private activityTracker: SuspiciousActivityTracker;
    private viewPrevention: ViewInflationPrevention;
    private coinFarmingDetector: CoinFarmingDetector;
    
    constructor() {
        this.deviceStore = new DeviceFingerprintStore();
        this.rewardStore = new RewardClaimsStore();
        this.accountDetector = new MultiAccountDetector();
        this.activityTracker = new SuspiciousActivityTracker();
        this.viewPrevention = new ViewInflationPrevention();
        this.coinFarmingDetector = new CoinFarmingDetector();
    }
    
    // Pre-check for any action - SECURE: Uses database for validation
    async preCheck(
        userId: string,
        deviceFingerprint: string,
        action: 'view' | 'claim_reward' | 'unlock_episode' | 'purchase'
    ): Promise<{ allowed: boolean; riskScore: number; reason?: string }> {
        // Check if device is blocked in database
        const isBlocked = await isDeviceFraudBlocked(deviceFingerprint);
        if (isBlocked) {
            return { allowed: false, riskScore: 100, reason: 'DEVICE_BLOCKED' };
        }
        
        // Get device info from database
        const device = await getDeviceFingerprint(deviceFingerprint);
        const riskScore = device?.risk_score || 0;
        
        // Check device risk
        if (riskScore > 80) {
            return { allowed: false, riskScore, reason: 'HIGH_RISK_DEVICE' };
        }
        
        // Check multi-account from database
        const linkedAccounts = await dbGetLinkedAccounts(userId);
        if (linkedAccounts.length > 3 && riskScore > 50) {
            return { allowed: false, riskScore, reason: 'SUSPICIOUS_ACCOUNT' };
        }
        
        return { allowed: true, riskScore };
    }
    
    // Record device - SECURE: Persists to database
    async recordDevice(userId: string, fingerprint: string, metadata: any): Promise<void> {
        // Persist to database
        await upsertDeviceFingerprint({
            userId,
            fingerprint,
            userAgent: metadata.userAgent,
            screenResolution: metadata.screenResolution,
            timezone: metadata.timezone,
            language: metadata.language,
            platform: metadata.platform,
            canvasHash: metadata.canvasHash,
            webglRenderer: metadata.webglRenderer,
            ipAddress: metadata.ipAddress
        });
        
        // Update in-memory cache
        await this.deviceStore.registerDevice(userId, fingerprint, metadata);
        await this.accountDetector.linkAccountToDevice(userId, fingerprint);
    }
    
    // Record view with anti-inflation - SECURE: Persists to database
    async recordView(view: Omit<ViewRecord, 'watchedAt'>): Promise<{ recorded: boolean; reason?: string }> {
        // Record to database
        const result = await dbRecordView({
            userId: view.userId,
            deviceHash: view.deviceHash,
            episodeId: view.episodeId,
            dramaId: view.dramaId,
            watchDuration: view.watchDuration,
            completed: view.completed
        });
        
        // Also update in-memory cache
        await this.viewPrevention.recordView(view);
        
        return result;
    }
    
    // Check and record reward - SECURE: Uses database for persistence
    async processReward(
        userId: string,
        deviceHash: string,
        episodeId: string,
        rewardType: 'view' | 'coin' | 'bonus',
        amount: number
    ): Promise<{ success: boolean; reason?: string }> {
        // Record to database
        const result = await dbRecordRewardClaim({
            userId,
            deviceHash,
            episodeId,
            rewardType,
            amount,
            ipAddress: '',
            sessionId: ''
        });
        
        if (!result.success) {
            return result;
        }
        
        // Check coin farming from in-memory cache
        const farmingCheck = await this.coinFarmingDetector.checkRewardAbuse(userId, deviceHash, rewardType);
        if (farmingCheck.suspicious) {
            // Log to database
            await logSuspiciousActivity({
                userId,
                deviceHash,
                activityType: 'coin_farming',
                severity: 'high',
                description: farmingCheck.reason || 'Coin farming detected',
                evidence: { rewardType, amount }
            });
            
            await this.activityTracker.logActivity({
                userId,
                deviceHash,
                activityType: 'coin_farming',
                severity: 'high',
                description: farmingCheck.reason || 'Coin farming detected',
                evidence: { rewardType, amount }
            });
            
            return { success: false, reason: farmingCheck.reason };
        }
        
        // Update in-memory cache
        await this.rewardStore.recordClaim({
            id: `rc_${Date.now()}`,
            userId,
            deviceHash,
            episodeId,
            rewardType,
            amount,
            claimedAt: new Date(),
            ipAddress: '',
            sessionId: ''
        });
        
        return { success: true };
    }
    
    // Get fraud report for user - SECURE: Uses database
    async getUserFraudReport(userId: string): Promise<{
        riskScore: number;
        linkedAccounts: number;
        suspiciousActivities: number;
        totalViews: number;
        totalRewards: number;
    }> {
        const linkedAccounts = await dbGetLinkedAccounts(userId);
        const activities = await dbGetSuspiciousActivitiesByUser(userId);
        
        // Get views from database
        let totalViews = 0;
        try {
            const userDevices = await getDevicesByUser(userId);
            for (const device of userDevices) {
                // This is a simplification - in production you'd have a better query
            }
        } catch (e) {
            // Ignore
        }
        
        // Calculate risk score from database data
        let riskScore = 0;
        if (linkedAccounts.length > 2) riskScore += 30;
        if (linkedAccounts.length > 5) riskScore += 20;
        riskScore += activities.filter(a => a.severity === 'high').length * 10;
        
        return {
            riskScore: Math.min(riskScore, 100),
            linkedAccounts: linkedAccounts.length,
            suspiciousActivities: activities.filter(a => a.status === 'pending').length,
            totalViews: totalViews,
            totalRewards: 0
        };
    }
    
    // Report suspicious activity - SECURE: Persists to database
    async reportSuspicious(
        userId: string,
        deviceHash: string,
        activityType: SuspiciousActivity['activityType'],
        severity: SuspiciousActivity['severity'],
        description: string,
        evidence: Record<string, any>
    ): Promise<void> {
        // Log to database
        await logSuspiciousActivity({
            userId,
            deviceHash,
            activityType: activityType as any,
            severity: severity as any,
            description,
            evidence
        });
        
        // Also update in-memory
        await this.activityTracker.logActivity({
            userId,
            deviceHash,
            activityType,
            severity,
            description,
            evidence
        });
    }
}

export default new AntiFraudService();
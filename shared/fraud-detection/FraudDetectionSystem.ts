/**
 * HOXBOX FRAUD DETECTION SYSTEM V1
 * Multi-layer anti-abuse protection
 */

export interface FraudSignal {
    type: SignalType;
    severity: number; // 0-100
    evidence: Record<string, any>;
    timestamp: number;
}

export enum SignalType {
    // Account Signals
    MULTIPLE_ACCOUNTS = 'multiple_accounts',
    ACCOUNT_CREATION_PATTERN = 'account_creation_pattern',
    SESSION_ANOMALY = 'session_anomaly',
    
    // Device Signals
    DEVICE_REUSE = 'device_reuse',
    EMULATOR_DETECTED = 'emulator_detected',
    ROOT_DETECTED = 'root_detected',
    
    // Behavioral Signals
    RAPID_ACTIONS = 'rapid_actions',
    COORDINATED_BEHAVIOR = 'coordinated_behavior',
    BOT_LIKE_PATTERN = 'bot_like_pattern',
    
    // Engagement Signals
    FAKE_VIEWS = 'fake_views',
    FAKE_LIKES = 'fake_likes',
    FAKE_SHARES = 'fake_shares',
    FAKE_RATINGS = 'fake_ratings',
    
    // Reward Signals
    COIN_FARMING = 'coin_farming',
    REWARD_ABUSE = 'reward_abuse',
    
    // Rate Signals
    RATE_LIMIT_EXCEEDED = 'rate_limit_exceeded',
    SUSPICIOUS_FREQUENCY = 'suspicious_frequency'
}

export interface RiskProfile {
    userId: string;
    deviceId: string;
    riskScore: number;
    signals: FraudSignal[];
    isTrusted: boolean;
    lastVerified: number;
    accountAge: number;
    actionCount: number;
}

export interface AbuseReport {
    id: string;
    userId: string;
    type: SignalType;
    severity: number;
    evidence: Record<string, any>;
    action: 'warning' | 'suspension' | 'ban';
    timestamp: number;
}

class FraudDetectionSystem {
    private riskProfiles: Map<string, RiskProfile> = new Map();
    private rateLimits: Map<string, number[]> = new Map();
    private sessionTracking: Map<string, Date[]> = new Map();
    
    private readonly RATE_WINDOW = 60000; // 1 minute
    private readonly MAX_ACTIONS_PER_MINUTE = 30;
    private readonly MAX_LIKES_PER_HOUR = 200;
    private readonly MAX_VIEWS_PER_DAY = 500;
    private readonly MAX_REWARDS_PER_DAY = 50;

    constructor() {
        this.loadProfiles();
    }

    // Load profiles from storage
    private loadProfiles(): void {
        const stored = localStorage.getItem('hoxbox_fraud_profiles');
        if (stored) {
            try {
                const data = JSON.parse(stored);
                Object.entries(data).forEach(([key, value]) => {
                    this.riskProfiles.set(key, value as RiskProfile);
                });
            } catch (e) {
                console.error('Failed to load fraud profiles:', e);
            }
        }
    }

    // Save profiles to storage
    private saveProfiles(): void {
        const data: Record<string, RiskProfile> = {};
        this.riskProfiles.forEach((value, key) => {
            data[key] = value;
        });
        localStorage.setItem('hoxbox_fraud_profiles', JSON.stringify(data));
    }

    // Get user ID
    private getUserId(): string {
        return localStorage.getItem('hoxbox_user_id') || 'anonymous';
    }

    // Get device fingerprint
    private getDeviceFingerprint(): string {
        const components = [
            navigator.userAgent,
            screen.width,
            screen.height,
            navigator.language,
            new Date().getTimezoneOffset()
        ];
        return btoa(components.join('|')).substring(0, 32);
    }

    // Calculate risk score
    private calculateRiskScore(signals: FraudSignal[]): number {
        let score = 0;
        signals.forEach(signal => {
            score += signal.severity;
        });
        return Math.min(100, score);
    }

    // Check for abuse
    async checkAction(action: string, metadata: Record<string, any> = {}): Promise<{
        allowed: boolean;
        riskScore: number;
        signals: FraudSignal[];
    }> {
        const userId = this.getUserId();
        const deviceId = this.getDeviceFingerprint();
        const profileKey = `${userId}_${deviceId}`;

        // Get or create profile
        let profile = this.riskProfiles.get(profileKey) || this.createProfile(userId, deviceId);

        // Run all checks
        const signals: FraudSignal[] = [];

        // Rate limit check
        const rateCheck = this.checkRateLimit(userId, action);
        if (rateCheck.blocked) {
            signals.push(rateCheck.signal!);
        }

        // Rapid actions check
        const rapidCheck = this.checkRapidActions(userId);
        if (rapidCheck.signal) signals.push(rapidCheck.signal);

        // Device reuse check
        const deviceCheck = this.checkDeviceReuse(deviceId, userId);
        if (deviceCheck.signal) signals.push(deviceCheck.signal);

        // Account age check
        const ageCheck = this.checkAccountAge(profile);
        if (ageCheck.signal) signals.push(ageCheck.signal);

        // Behavioral pattern check
        const behaviorCheck = this.checkBehavioralPattern(profile, action);
        if (behaviorCheck.signal) signals.push(behaviorCheck.signal);

        // Calculate final risk score
        const riskScore = this.calculateRiskScore(signals);
        profile.riskScore = riskScore;
        profile.signals = signals;
        profile.actionCount++;
        profile.lastVerified = Date.now();

        this.riskProfiles.set(profileKey, profile);
        this.saveProfiles();

        // Determine if action is allowed
        const allowed = riskScore < 70;

        // Dispatch event
        window.dispatchEvent(new CustomEvent('hoxbox_fraud_check', {
            detail: { allowed, riskScore, signals }
        }));

        return { allowed, riskScore, signals };
    }

    // Check rate limit
    private checkRateLimit(userId: string, action: string): {
        blocked: boolean;
        signal?: FraudSignal;
    } {
        const key = `${userId}_${action}`;
        const now = Date.now();
        
        let timestamps = this.rateLimits.get(key) || [];
        timestamps = timestamps.filter(t => now - t < this.RATE_WINDOW);
        
        if (timestamps.length >= this.MAX_ACTIONS_PER_MINUTE) {
            return {
                blocked: true,
                signal: {
                    type: SignalType.RATE_LIMIT_EXCEEDED,
                    severity: 80,
                    evidence: { action, count: timestamps.length },
                    timestamp: now
                }
            };
        }
        
        timestamps.push(now);
        this.rateLimits.set(key, timestamps);
        
        return { blocked: false };
    }

    // Check rapid actions
    private checkRapidActions(userId: string): { signal?: FraudSignal } {
        const key = `rapid_${userId}`;
        const now = Date.now();
        
        let timestamps = this.sessionTracking.get(key) || [];
        timestamps = timestamps.filter(t => now - t < 1000); // 1 second window
        
        if (timestamps.length >= 5) {
            return {
                signal: {
                    type: SignalType.RAPID_ACTIONS,
                    severity: 60,
                    evidence: { actions: timestamps.length },
                    timestamp: now
                }
            };
        }
        
        timestamps.push(now);
        this.sessionTracking.set(key, timestamps);
        
        return {};
    }

    // Check device reuse
    private checkDeviceReuse(deviceId: string, currentUserId: string): { signal?: FraudSignal } {
        const deviceUsers = localStorage.getItem(`hoxbox_device_users_${deviceId}`);
        const users = deviceUsers ? JSON.parse(deviceUsers) : [];
        
        if (!users.includes(currentUserId)) {
            if (users.length >= 3) {
                return {
                    signal: {
                        type: SignalType.DEVICE_REUSE,
                        severity: 70,
                        evidence: { userCount: users.length },
                        timestamp: Date.now()
                    }
                };
            }
            users.push(currentUserId);
            localStorage.setItem(`hoxbox_device_users_${deviceId}`, JSON.stringify(users));
        }
        
        return {};
    }

    // Check account age
    private checkAccountAge(profile: RiskProfile): { signal?: FraudSignal } {
        const accountAge = (Date.now() - profile.accountAge) / (1000 * 60 * 60); // hours
        
        // Very new account with high activity
        if (accountAge < 1 && profile.actionCount > 50) {
            return {
                signal: {
                    type: SignalType.ACCOUNT_CREATION_PATTERN,
                    severity: 50,
                    evidence: { accountAge, actionCount: profile.actionCount },
                    timestamp: Date.now()
                }
            };
        }
        
        return {};
    }

    // Check behavioral pattern
    private checkBehavioralPattern(profile: RiskProfile, action: string): { signal?: FraudSignal } {
        // Bot-like pattern: same action repeated exactly at same interval
        const key = `pattern_${profile.userId}_${action}`;
        const timestamps = JSON.parse(localStorage.getItem(key) || '[]');
        
        if (timestamps.length >= 5) {
            const intervals = [];
            for (let i = 1; i < timestamps.length; i++) {
                intervals.push(timestamps[i] - timestamps[i-1]);
            }
            
            // Check if intervals are suspiciously similar (bot behavior)
            const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
            const variance = intervals.reduce((sum, interval) => 
                sum + Math.pow(interval - avgInterval, 2), 0) / intervals.length;
            
            if (variance < 100 && avgInterval < 2000) {
                return {
                    signal: {
                        type: SignalType.BOT_LIKE_PATTERN,
                        severity: 85,
                        evidence: { variance, avgInterval },
                        timestamp: Date.now()
                    }
                };
            }
        }
        
        timestamps.push(Date.now());
        localStorage.setItem(key, JSON.stringify(timestamps.slice(-10)));
        
        return {};
    }

    // Create new profile
    private createProfile(userId: string, deviceId: string): RiskProfile {
        return {
            userId,
            deviceId,
            riskScore: 0,
            signals: [],
            isTrusted: false,
            lastVerified: Date.now(),
            accountAge: Date.now(),
            actionCount: 0
        };
    }

    // Verify view is real
    async verifyView(seriesId: string, episodeNumber: number): Promise<boolean> {
        const userId = this.getUserId();
        const key = `view_${userId}_${seriesId}_${episodeNumber}_${new Date().toDateString()}`;
        
        const viewsToday = parseInt(localStorage.getItem(key) || '0');
        
        if (viewsToday >= this.MAX_VIEWS_PER_DAY) {
            window.dispatchEvent(new CustomEvent('hoxbox_fraud_alert', {
                detail: { type: SignalType.FAKE_VIEWS, severity: 'high' }
            }));
            return false;
        }
        
        localStorage.setItem(key, (viewsToday + 1).toString());
        return true;
    }

    // Verify like is real
    async verifyLike(seriesId: string): Promise<boolean> {
        const userId = this.getUserId();
        const key = `likes_${userId}`;
        
        const likesToday = parseInt(localStorage.getItem(key) || '0');
        
        if (likesToday >= this.MAX_LIKES_PER_HOUR) {
            window.dispatchEvent(new CustomEvent('hoxbox_fraud_alert', {
                detail: { type: SignalType.FAKE_LIKES, severity: 'high' }
            }));
            return false;
        }
        
        localStorage.setItem(key, (likesToday + 1).toString());
        return true;
    }

    // Verify reward claim
    async verifyRewardClaim(rewardType: string): Promise<boolean> {
        const userId = this.getUserId();
        const key = `rewards_${userId}_${new Date().toDateString()}`;
        
        const rewardsToday = parseInt(localStorage.getItem(key) || '0');
        
        if (rewardsToday >= this.MAX_REWARDS_PER_DAY) {
            window.dispatchEvent(new CustomEvent('hoxbox_fraud_alert', {
                detail: { type: SignalType.REWARD_ABUSE, severity: 'critical' }
            }));
            return false;
        }
        
        localStorage.setItem(key, (rewardsToday + 1).toString());
        return true;
    }

    // Get risk profile
    getRiskProfile(): RiskProfile {
        const userId = this.getUserId();
        const deviceId = this.getDeviceFingerprint();
        const profileKey = `${userId}_${deviceId}`;
        
        return this.riskProfiles.get(profileKey) || this.createProfile(userId, deviceId);
    }

    // Check if user is trusted
    isTrusted(): boolean {
        const profile = this.getRiskProfile();
        return profile.isTrusted || profile.riskScore < 20;
    }

    // Mark as trusted
    markAsTrusted(): void {
        const profile = this.getRiskProfile();
        profile.isTrusted = true;
        profile.riskScore = 0;
        profile.signals = [];
        
        const userId = this.getUserId();
        const deviceId = this.getDeviceFingerprint();
        this.riskProfiles.set(`${userId}_${deviceId}`, profile);
        this.saveProfiles();
    }

    // Get abuse reports
    getAbuseReports(): AbuseReport[] {
        const stored = localStorage.getItem('hoxbox_abuse_reports');
        return stored ? JSON.parse(stored) : [];
    }

    // Report abuse
    reportAbuse(type: SignalType, evidence: Record<string, any>): void {
        const report: AbuseReport = {
            id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            userId: this.getUserId(),
            type,
            severity: this.getRiskProfile().riskScore,
            evidence,
            action: this.getRiskProfile().riskScore > 80 ? 'ban' : 
                   this.getRiskProfile().riskScore > 50 ? 'suspension' : 'warning',
            timestamp: Date.now()
        };
        
        const reports = this.getAbuseReports();
        reports.push(report);
        localStorage.setItem('hoxbox_abuse_reports', JSON.stringify(reports));
    }

    // Reset fraud data
    reset(): void {
        this.riskProfiles.clear();
        this.rateLimits.clear();
        this.sessionTracking.clear();
        localStorage.removeItem('hoxbox_fraud_profiles');
    }
}

export const fraudDetection = new FraudDetectionSystem();
export default fraudDetection;
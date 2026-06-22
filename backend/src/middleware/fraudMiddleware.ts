/**
 * HOXBOX - Anti-Fraud Middleware
 * Complete integration of Anti-Fraud system with Express
 */

import { Request, Response, NextFunction } from 'express';
import { 
  AntiFraudService,
  DeviceFingerprintStore,
  RewardClaimsStore
} from '../fraud/comprehensive-anti-fraud';

// Initialize fraud system
const fraudService = new AntiFraudService();
const deviceStore = new DeviceFingerprintStore();
const rewardStore = new RewardClaimsStore();

// Extend Express Request to include fraud context
declare global {
  namespace Express {
    interface Request {
      fraudContext?: FraudContext;
    }
  }
}

interface FraudContext {
  deviceHash?: string;
  userId?: string;
  ipAddress?: string;
  riskScore?: number;
  riskLevel?: string;
  blocked?: boolean;
  reason?: string;
}

// ============================================
// FRAUD DETECTION MIDDLEWARE
// ============================================

/**
 * Main fraud detection middleware
 * Runs before all protected routes
 */
export const fraudDetectionMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Extract client info
    const clientIP = getClientIP(req);
    const deviceHash = getDeviceHash(req);
    const userAgent = req.headers['user-agent'] || 'unknown';
    
    // Initialize fraud context
    const fraudContext: FraudContext = {
      deviceHash,
      ipAddress: clientIP,
    };

    // Skip fraud check for public endpoints
    const publicPaths = ['/api/health', '/api/auth/login', '/api/auth/register'];
    if (publicPaths.includes(req.path)) {
      req.fraudContext = fraudContext;
      return next();
    }

    // Get user ID if authenticated
    const userId = (req as any).user?.id || 'anonymous';

    // Run pre-check
    const preCheck = await fraudService.preCheck(
      userId,
      deviceHash,
      determineActionType(req.path)
    );

    // Attach fraud context to request
    req.fraudContext = {
      ...fraudContext,
      userId,
      riskScore: preCheck.riskScore,
      riskLevel: preCheck.riskScore > 80 ? 'HIGH' : preCheck.riskScore > 50 ? 'MEDIUM' : 'LOW',
      blocked: !preCheck.allowed,
      reason: preCheck.reason,
    };

    // If blocked, return error
    if (!preCheck.allowed) {
      console.warn(`[FRAUD] Blocked: ${preCheck.reason} for user ${userId}`);
      return res.status(403).json({
        success: false,
        error: {
          code: 'FRAUD_BLOCKED',
          message: 'Action blocked due to suspicious activity.',
          reason: preCheck.reason,
        },
        timestamp: new Date().toISOString(),
      });
    }

    next();
  } catch (error) {
    console.error('[FRAUD] Middleware error:', error);
    // Fail open - allow request but log error
    next();
  }
};

// ============================================
// REWARD VALIDATION MIDDLEWARE
// ============================================

/**
 * Validates reward claims before processing
 */
export const rewardValidationMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = (req as any).user?.id;
    const deviceHash = getDeviceHash(req);
    const ipAddress = getClientIP(req);
    const episodeId = req.body?.episodeId || req.query?.episodeId as string;
    const rewardType = req.body?.rewardType || 'view';

    if (!userId || !episodeId) {
      return next();
    }

    // Check if reward can be claimed
    const canClaim = await rewardStore.canClaimReward(
      userId,
      deviceHash,
      episodeId,
      rewardType
    );

    if (!canClaim.canClaim) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'REWARD_ALREADY_CLAIMED',
          message: canClaim.reason || 'Reward already claimed for this content.',
        },
      });
    }

    // Attach validation result to request
    (req as any).rewardValidation = canClaim;

    next();
  } catch (error) {
    console.error('[FRAUD] Reward validation error:', error);
    next();
  }
};

// ============================================
// ANTI-SYBIL MIDDLEWARE
// ============================================

/**
 * Prevents Sybil attacks during account creation
 */
export const antiSybilMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  // Only run on registration
  if (!req.path.includes('/auth/register')) {
    return next();
  }

  try {
    const clientIP = getClientIP(req);
    const deviceHash = getDeviceHash(req);
    const userAgent = req.headers['user-agent'] || 'unknown';

    // Check for suspicious registration patterns
    const email = req.body?.email;
    
    // Record device for multi-account detection
    await deviceStore.registerDevice(email, deviceHash, {
      userAgent,
    });

    // Get linked accounts count
    const devices = await deviceStore.getDevicesByUser(email);
    const accountsCount = devices.length;

    // If too many accounts from same device, block
    if (accountsCount > 3) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'SYBIL_DETECTED',
          message: 'Too many accounts detected from this device.',
        },
      });
    }

    next();
  } catch (error) {
    console.error('[FRAUD] Anti-Sybil error:', error);
    next();
  }
};

// ============================================
// HELPER FUNCTIONS
// ============================================

function getClientIP(req: Request): string {
  const forwardedFor = req.headers['x-forwarded-for'];
  if (forwardedFor) {
    const ips = Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor;
    return ips.split(',')[0].trim();
  }
  
  const realIP = req.headers['x-real-ip'];
  if (realIP) {
    return Array.isArray(realIP) ? realIP[0] : realIP;
  }
  
  return req.connection?.remoteAddress || 
         req.socket?.remoteAddress || 
         '0.0.0.0';
}

function getDeviceHash(req: Request): string {
  // Try various device identifiers
  const deviceId = req.headers['x-device-id'] as string ||
                   req.headers['x-fingerprint'] as string ||
                   req.cookies?.deviceId ||
                   req.headers['user-agent'] as string ||
                   'unknown';
  
  // Hash the device identifier for privacy
  const crypto = require('crypto');
  return crypto.createHash('sha256').update(deviceId).digest('hex').substring(0, 32);
}

function determineActionType(path: string): 'view' | 'claim_reward' | 'unlock_episode' | 'purchase' {
  if (path.includes('/view') || path.includes('/watch')) return 'view';
  if (path.includes('/like')) return 'view';
  if (path.includes('/share')) return 'view';
  if (path.includes('/check-in') || path.includes('/coin') || path.includes('/reward')) return 'claim_reward';
  if (path.includes('/unlock')) return 'unlock_episode';
  if (path.includes('/purchase')) return 'purchase';
  return 'view';
}

// ============================================
// FRAUD STATUS ENDPOINT
// ============================================

/**
 * Get fraud status for current device
 */
export const fraudStatusHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const deviceHash = getDeviceHash(req);
    const device = await deviceStore.getDevice(deviceHash);

    res.json({
      success: true,
      data: {
        deviceHash,
        riskScore: device?.riskScore || 0,
        accountsCount: device?.accountsCount || 0,
        firstSeen: device?.firstSeen,
        lastSeen: device?.lastSeen,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Failed to get fraud status.',
      },
    });
  }
};

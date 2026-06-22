/**
 * HOXBOX Shared - Fraud Detection System
 * Central fraud detection types and shared utilities
 * This module defines the shared fraud detection interface used by:
 * - Backend: backend/fraud/comprehensive-anti-fraud.ts
 * - iOS: ios-app/HoxBoxSwiftUI/Security/SecurityIntelDefender.swift
 */

// ============================================
// RISK LEVELS
// ============================================

export enum RiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

// ============================================
// FRAUD EVENT TYPES
// ============================================

export enum FraudEventType {
  // Authentication events
  LOGIN_ATTEMPT = 'login_attempt',
  LOGIN_SUCCESS = 'login_success',
  LOGIN_FAILED = 'login_failed',
  LOGOUT_SUCCESS = 'logout_success',
  
  // Token events
  TOKEN_REFRESH = 'token_refresh',
  TOKEN_EXPIRED = 'token_expired',
  TOKEN_INVALID = 'token_invalid',
  
  // Security events
  BRUTE_FORCE = 'brute_force',
  JAILBREAK_DETECTED = 'jailbreak_detected',
  DATA_TAMPERING = 'data_tampering',
  SUSPICIOUS_ACTIVITY = 'suspicious_activity',
  
  // Payment events
  PAYMENT_SUSPICIOUS = 'payment_suspicious',
  COIN_MANIPULATION = 'coin_manipulation',
  REFUND_ABUSE = 'refund_abuse',
  
  // Content events
  CONTENT_SPAM = 'content_spam',
  RATING_MANIPULATION = 'rating_manipulation',
  REVIEW_BOMBING = 'review_bombing'
}

// ============================================
// FRAUD REPORT INTERFACE
// ============================================

export interface FraudReport {
  id: string;
  userId: string | null;
  type: FraudEventType | string;
  description: string;
  severity: RiskLevel;
  timestamp: string;
  metadata?: Record<string, string>;
  ipAddress?: string;
  deviceId?: string;
}

// ============================================
// FRAUD CHECK RESULT
// ============================================

export interface FraudCheckResult {
  allowed: boolean;
  riskLevel: RiskLevel;
  reason?: string;
  action?: 'allow' | 'block' | 'review' | 'challenge';
}

// ============================================
// THRESHOLD CONFIGURATIONS
// ============================================

export interface FraudThresholds {
  maxLoginAttempts: number;
  lockoutDurationSeconds: number;
  maxActionsPerMinute: number;
  maxActionsPerHour: number;
  maxCoinsPerTransaction: number;
  maxDailyTransactions: number;
  maxRatingsPerHour: number;
  minTimeBetweenRatings: number;
}

export const DEFAULT_FRAUD_THRESHOLDS: FraudThresholds = {
  maxLoginAttempts: 5,
  lockoutDurationSeconds: 300,
  maxActionsPerMinute: 100,
  maxActionsPerHour: 1000,
  maxCoinsPerTransaction: 10000,
  maxDailyTransactions: 50,
  maxRatingsPerHour: 10,
  minTimeBetweenRatings: 60
};

// ============================================
// SHARED FRAUD DETECTION UTILITIES
// ============================================

export function generateFraudReportId(): string {
  return `fraud_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function calculateRiskLevel(violationCount: number): RiskLevel {
  if (violationCount >= 5) return RiskLevel.CRITICAL;
  if (violationCount >= 3) return RiskLevel.HIGH;
  if (violationCount >= 1) return RiskLevel.MEDIUM;
  return RiskLevel.LOW;
}

export function isWithinTimeWindow(timestamp: Date | string, windowMinutes: number): boolean {
  const ts = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
  const now = new Date();
  const diffMinutes = (now.getTime() - ts.getTime()) / (1000 * 60);
  return diffMinutes <= windowMinutes;
}

export function formatFraudReport(report: FraudReport): string {
  return `[FRAUD-${report.severity.toUpperCase()}] ${report.type}: ${report.description} (User: ${report.userId || 'N/A'}, Time: ${report.timestamp})`;
}

export function checkJailbreakIndicators(): string[] {
  return [
    '/Applications/Cydia.app',
    '/Library/MobileSubstrate/MobileSubstrate.dylib',
    '/bin/bash',
    '/usr/sbin/sshd',
    '/etc/apt',
    '/private/var/lib/apt/',
    '/private/var/lib/cydia',
    '/private/var/stash',
    '/usr/libexec/cydia',
    '/usr/bin/cycript',
    '/usr/local/bin/cycript',
    '/usr/lib/libcycript.dylib'
  ];
}

export default {
  RiskLevel,
  FraudEventType,
  FraudReport,
  FraudCheckResult,
  FraudThresholds,
  DEFAULT_FRAUD_THRESHOLDS,
  generateFraudReportId,
  calculateRiskLevel,
  isWithinTimeWindow,
  formatFraudReport,
  checkJailbreakIndicators
};
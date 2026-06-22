// HOXBOX Independent Ads Service
// Location: /backend/functions/ads_service.ts

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { AuditLogger } from './security_intel_defender';

const SUPABASE_URL = process.env.SUPABASE_URL || "https://placeholder-url.supabase.co";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder-role-key";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

export interface AdPolicy {
  freeEpisodesCount: number;
  forcedAdDurationSeconds: number;
  dailyMaxAdsPerUser: number;
  adRewardCoins: number;
}

export class AdsService {
  private static activePolicy: AdPolicy = {
    freeEpisodesCount: 3,
    forcedAdDurationSeconds: 30,
    dailyMaxAdsPerUser: 20,
    adRewardCoins: 150
  };

  // Validate if a user is eligible to play a rewarded ad or forced ad against database
  static async canPlayAd(userId: string, fingerprint: string): Promise<{ allowed: boolean; reason?: string }> {
    const today = new Date().toISOString().split('T')[0];

    // Fetch daily ad counts for this fingerprint from the ads_views_log SQL database
    const { count, error } = await supabase
      .from("ads_views_log")
      .select("*", { count: "exact", head: true })
      .eq("device_fingerprint", fingerprint)
      .gte("watched_at", `${today}T00:00:00.000Z`);

    if (error) {
      // Graceful fallback to map structure if DB is disconnected in Deno CLI mockup
      return { allowed: true };
    }

    const currentCount = count || 0;
    if (currentCount >= this.activePolicy.dailyMaxAdsPerUser) {
      AuditLogger.logSuspicousActivity(
        userId,
        'FRAUD_VELOCITY_SUSPICION',
        'FP_RATE_LIMITER',
        `User exceeded maximum daily limit of ${this.activePolicy.dailyMaxAdsPerUser} rewarded ad loads.`
      );
      return { allowed: false, reason: `أمن المكافآت: لقد بلغت الحد الأقصى اليومي المتاح للمشاهدة (${this.activePolicy.dailyMaxAdsPerUser} إعلانًا يوميًا)` };
    }

    return { allowed: true };
  }

  // Registers a fully played ad segment and increments database telemetry counts
  static async registerAdPlay(userId: string, fingerprint: string, watchDurationSeconds: number): Promise<{ success: boolean; earnedCoins: number; msg: string }> {
    const eligibility = await this.canPlayAd(userId, fingerprint);
    if (!eligibility.allowed) {
      return { success: false, earnedCoins: 0, msg: eligibility.reason || "Ad load blocked" };
    }

    // Verify they watched the full forced duration constraint (no skips)
    if (watchDurationSeconds < this.activePolicy.forcedAdDurationSeconds) {
      AuditLogger.logSuspicousActivity(
        userId,
        'FRAUD_PROGRESS_EXPLOIT',
        fingerprint,
        `User tried to claim reward after sleeping/skipping forced 30s duration container early. Duration: ${watchDurationSeconds}s.`
      );
      return { success: false, earnedCoins: 0, msg: "فشل في تسجيل المكافأة: تم رصد محاولة تخطي الإعلان الإجباري مبكرًا" };
    }

    // Insert real record into ads_views_log Postgres table
    await supabase.from("ads_views_log").insert({
      user_id: userId,
      device_fingerprint: fingerprint
    });

    // Credit coins safely to user profile in Supabase database
    const { error: creditError } = await supabase.rpc("increment_user_coins", {
      user_id_param: userId,
      amount_param: this.activePolicy.adRewardCoins
    });

    if (creditError) {
      // Insert backup fallback logs
      await supabase.from("audit_logs").insert({
        user_id: userId,
        activity_type: "COIN_AWARD_AD_ERROR",
        device_fingerprint: fingerprint,
        ip_address: "127.0.0.1",
        details: { error: creditError.message }
      });
    }

    return {
      success: true,
      earnedCoins: this.activePolicy.adRewardCoins,
      msg: `تم مشاهدة الإعلان بالكامل بنجاح. رصيد مضاف: ${this.activePolicy.adRewardCoins} كوين.`
    };
  }

  // Update dynamic ads systems policy from enterprise panel
  static updateAdPolicy(policy: Partial<AdPolicy>, authorizedRole: string): void {
    if (authorizedRole !== 'admin' && authorizedRole !== 'superadmin') {
      throw new Error("Access Denied: Administrative role required to change ads policies");
    }
    this.activePolicy = { ...this.activePolicy, ...policy };
  }

  static getPolicy(): AdPolicy {
    return { ...this.activePolicy };
  }
}


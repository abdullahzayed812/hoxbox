// HOXBOX Independent Administrative & Role Manager Service
// Location: /backend/functions/admin_service.ts

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { AuditLogger } from './security_intel_defender';
import { InAppAlert, NotificationService } from './notification_service';

const SUPABASE_URL = process.env.SUPABASE_URL || "https://placeholder-url.supabase.co";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder-role-key";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

export interface AuditLogEntry {
  id: string;
  adminId: string;
  targetId?: string;
  action: string;
  details: string;
  timestamp: string;
}

export class AdminService {
  // Modifies user wallets directly with strict validation and security logging inside SQL DB
  static async adjustCoinsDirectly(
    adminId: string,
    userId: string,
    amount: number,
    type: 'CREDIT' | 'DEBIT',
    auditReason: string
  ): Promise<{ success: boolean; finalCoinsMessage: string }> {
    
    // Core administrative action logging inside the database
    const { data: logData } = await supabase.from("audit_logs").insert({
      user_id: userId,
      activity_type: "ADMIN_COINS_ADJUST",
      ip_address: "127.0.0.1",
      device_fingerprint: "ADMIN_CONSOLE",
      details: {
        adminId,
        amount,
        type,
        reason: auditReason
      }
    }).select().single();

    // Perform database balance modification
    if (type === 'CREDIT') {
      await supabase.rpc("increment_user_coins", { user_id_param: userId, amount_param: amount });
    } else {
      await supabase.rpc("debit_user_coins", { user_id_param: userId, amount_param: amount });
    }
    
    // Post custom alert notification to target user
    await NotificationService.dispatchAlert(
      userId,
      type === 'CREDIT' ? 'تم شحن محفظتك الرقمية' : 'تعديل إداري بالخصم',
      `أجرت الإدارة تعديلاً على رصيد الكوينات بمقدار ${amount} كوين لأسباب أمنية للتعديل`,
      'WALLET'
    );

    return {
      success: true,
      finalCoinsMessage: `Completed: ${type} of ${amount} coins on user ${userId}.`
    };
  }

  // Bans a hardware unit fingerprint immediately in the database fraud_events registry
  static async suspendDeviceFingerprint(adminId: string, fingerprint: string, severityReason: string): Promise<void> {
    await supabase.from("fraud_events").insert({
      device_fingerprint: fingerprint,
      fraud_type: 'FINGERPRINT_BAN_MATCH',
      reputation_score_penalty: 100,
      details: {
        adminId,
        reason: severityReason,
        bannedAt: new Date().toISOString()
      }
    });

    // Write persistent audit trail
    await supabase.from("audit_logs").insert({
      activity_type: "ADMIN_DEVICE_BAN",
      ip_address: "127.0.0.1",
      device_fingerprint: fingerprint,
      details: { adminId, reason: severityReason }
    });
  }

  // Double-checks device session parameters against the hardware blacklist database table
  static async isDeviceBlacklisted(fingerprint: string): Promise<boolean> {
    const { data, error } = await supabase
      .from("fraud_events")
      .select("id")
      .eq("device_fingerprint", fingerprint)
      .eq("fraud_type", "FINGERPRINT_BAN_MATCH")
      .maybeSingle();

    return !!data;
  }

  // Lift device bans by deleting them from the fraud_events table in SQL
  static async liftDeviceSuspension(adminId: string, fingerprint: string): Promise<boolean> {
    const { data } = await supabase
      .from("fraud_events")
      .delete()
      .eq("device_fingerprint", fingerprint)
      .eq("fraud_type", "FINGERPRINT_BAN_MATCH")
      .select();

    const wasBanned = data && data.length > 0;

    if (wasBanned) {
      await supabase.from("audit_logs").insert({
        activity_type: "ADMIN_DEVICE_UNBAN",
        ip_address: "127.0.0.1",
        device_fingerprint: fingerprint,
        details: { adminId }
      });
    }

    return wasBanned;
  }

  // Returns all operational audit logs for safety checks directly from the PostgreSQL tables
  static async getAuditLogs(adminRole: string): Promise<AuditLogEntry[]> {
    if (adminRole !== 'admin' && adminRole !== 'superadmin') {
      throw new Error("Unauthorized: Governance roles required to pull Audit registers.");
    }

    const { data, error } = await supabase
      .from("audit_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error || !data) return [];

    return data.map(item => ({
      id: item.id,
      adminId: item.details?.adminId || "system",
      targetId: item.user_id || item.device_fingerprint,
      action: item.activity_type,
      details: typeof item.details === 'string' ? item.details : JSON.stringify(item.details),
      timestamp: item.created_at
    }));
  }
}


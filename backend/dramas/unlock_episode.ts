// SECTION 3: Supabase Edge Function: unlock-episode/index.ts
// Handles secure episode unlocking. Enforces maximum 20 ad unlocks per user per day.

import { serve } from "https://deno.land/std@0.177.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? ""
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

interface UnlockRequest {
  userId: string;
  dramaId: number;
  episodeIndex: number;
  unlockBy: 'COINS' | 'AD';
  deviceFingerprint: string;
}

serve(async (req) => {
  const ip = req.headers.get("x-real-ip") || "0.0.0.0"

  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST",
        "Access-Control-Allow-Headers": "Authorization, Content-Type",
      }
    })
  }

  try {
    const payload: UnlockRequest = await req.json()
    const { userId, dramaId, episodeIndex, unlockBy, deviceFingerprint } = payload

    if (!userId || !dramaId || !episodeIndex || !unlockBy || !deviceFingerprint) {
      return new Response(JSON.stringify({ error: "Missing required parameters" }), {
        status: 400, headers: { "Content-Type": "application/json" }
      })
    }

    // 1. FREE Episodes Check
    if (episodeIndex <= 3) {
      return new Response(JSON.stringify({ unlocked: true, message: "Episode is free" }), {
        headers: { "Content-Type": "application/json" }
      })
    }

    // 2. AD-Based Unlock checks (Max 20 per day limit)
    if (unlockBy === "AD") {
      const today = new Date().toISOString().split('T')[0] // YYYY-MM-DD
      
      // Count today's ads across this user OR this device fingerprint to prevent Sybil/Account-rotation evasion
      const { data: adsCount, error: countErr } = await supabase
        .rpc("get_daily_ads_count", { 
          user_id_param: userId, 
          device_param: deviceFingerprint,
          date_param: today 
        })

      if (countErr) {
        return new Response(JSON.stringify({ error: "Failed to verify ad limit limits: " + countErr.message }), {
          status: 500, headers: { "Content-Type": "application/json" }
        })
      }

      if (adsCount >= 20) {
        return new Response(JSON.stringify({ 
          error: "Limit exceeded: Maximum 20 ads per day are allowed." 
        }), {
          status: 403, headers: { "Content-Type": "application/json" }
        })
      }

      // Log the ad view
      await supabase.from("ads_views_log").insert({
        user_id: userId,
        device_fingerprint: deviceFingerprint
      })
    } 
    // 3. COINS-Based Unlock Check
    else if (unlockBy === "COINS") {
      // Validate cost (1000 coins)
      const { data: profile, error: profileErr } = await supabase
        .from("profiles")
        .select("wallet_coins")
        .eq("id", userId)
        .single()

      if (profileErr || !profile) {
        return new Response(JSON.stringify({ error: "User profile not found" }), {
          status: 404, headers: { "Content-Type": "application/json" }
        })
      }

      if (profile.wallet_coins < 1000) {
        return new Response(JSON.stringify({ error: "Insufficient wallet balance. Need 1000 coins." }), {
          status: 400, headers: { "Content-Type": "application/json" }
        })
      }

      // Debit coins safely
      const { error: debitErr } = await supabase.rpc("debit_user_coins", {
        user_id_param: userId,
        amount_param: 1000
      })

      if (debitErr) {
        return new Response(JSON.stringify({ error: "Failed to debit coins: " + debitErr.message }), {
          status: 500, headers: { "Content-Type": "application/json" }
        })
      }
    }

    // 4. Record Episode Unlock
    const { error: insertErr } = await supabase
      .from("unlocked_episodes")
      .insert({
        user_id: userId,
        drama_id: dramaId,
        episode_index: episodeIndex,
        unlocked_by: unlockBy
      })

    if (insertErr) {
      // If already unlocked, ignore and return success
      if (insertErr.code !== "23505") { // unique_violation code
        return new Response(JSON.stringify({ error: "Failed to record unlock" }), {
          status: 500, headers: { "Content-Type": "application/json" }
        })
      }
    }

    // Write audit trail
    await supabase.from("audit_logs").insert({
      user_id: userId,
      activity_type: `EPISODE_UNLOCK_${unlockBy}`,
      ip_address: ip,
      device_fingerprint: deviceFingerprint,
      details: { dramaId, episodeIndex, unlockBy }
    })

    return new Response(JSON.stringify({ 
      unlocked: true, 
      message: `Episode ${episodeIndex} securely unlocked via ${unlockBy}` 
    }), {
      headers: { "Content-Type": "application/json" }
    })

  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500, headers: { "Content-Type": "application/json" }
    })
  }
})

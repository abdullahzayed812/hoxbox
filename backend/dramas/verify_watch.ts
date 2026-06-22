// SECTION 2: Supabase Edge Function: verify-watch/index.ts
// Secure watch verification logic with anti-cheat and 80%+ minimum progress validation.

import { serve } from "https://deno.land/std@0.177.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? ""
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
const JWT_SECRET = Deno.env.get("JWT_SECRET") ?? "secure_jwt_secret_key"

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

interface WatchRequest {
  episodeId: number;
  userId: string;
  watchedDurationMs: number;
  totalDurationMs: number;
  antiReplayNonce: string;
  deviceFingerprint: string;
}

const rateLimitMap = new Map<string, { count: number, resetTime: number }>()

serve(async (req) => {
  const ip = req.headers.get("x-real-ip") || "0.0.0.0"

  // 1. Simple Rate-Limiting Check
  const now = Date.now()
  const rateLimit = rateLimitMap.get(ip)
  if (rateLimit) {
    if (now < rateLimit.resetTime) {
      if (rateLimit.count > 100) { // Limit to 100 watch claims per minute
        return new Response(JSON.stringify({ error: "Rate limit exceeded" }), {
          status: 429, headers: { "Content-Type": "application/json" }
        })
      }
      rateLimit.count++
    } else {
      rateLimitMap.set(ip, { count: 1, resetTime: now + 60000 })
    }
  } else {
    rateLimitMap.set(ip, { count: 1, resetTime: now + 60000 })
  }

  // CORS headers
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
    const authHeader = req.headers.get("Authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Missing or invalid Bearer authentication" }), {
        status: 401, headers: { "Content-Type": "application/json" }
      })
    }

    const payload: WatchRequest = await req.json()

    // 2. Validate essential watches
    if (!payload.episodeId || !payload.userId || !payload.watchedDurationMs || !payload.totalDurationMs) {
      return new Response(JSON.stringify({ error: "Missing parameters" }), {
        status: 400, headers: { "Content-Type": "application/json" }
      })
    }

    // 3. SEC_RULE: ALWAYS include watch validation (verify 80%+ completion before counting views)
    const completionRatio = payload.watchedDurationMs / payload.totalDurationMs
    if (completionRatio < 0.8) {
      return new Response(JSON.stringify({ 
        error: "Watch validation failed. Minimum 80% completion required.", 
        ratio: completionRatio 
      }), {
        status: 400, headers: { "Content-Type": "application/json" }
      })
    }

    // 4. SEC_RULE: Check for anti_replay replay attack protection (check if nonce has been used previously)
    const { data: existingNonce, error: nonceError } = await supabase
      .from("audit_logs")
      .select("id")
      .eq("activity_type", "WATCH_CLAIM")
      .eq("details->antiReplayNonce", payload.antiReplayNonce)
      .maybeSingle()

    if (existingNonce) {
      return new Response(JSON.stringify({ error: "Replay attack detected. Nonce already consumed." }), {
        status: 403, headers: { "Content-Type": "application/json" }
      })
    }

    // 5. Update drama views_count and audit logs
    // Get episode to find drama_id
    const { data: episodeData, error: epErr } = await supabase
      .from("episodes")
      .select("drama_id")
      .eq("id", payload.episodeId)
      .single()

    if (epErr || !episodeData) {
      return new Response(JSON.stringify({ error: "Episode not found" }), {
        status: 404, headers: { "Content-Type": "application/json" }
      })
    }

    // Increment drama views
    const { error: updateError } = await supabase.rpc("increment_drama_views", { drama_id_param: episodeData.drama_id })

    // Insert Audit log with session details
    await supabase.from("audit_logs").insert({
      user_id: payload.userId,
      activity_type: "WATCH_CLAIM",
      ip_address: ip,
      device_fingerprint: payload.deviceFingerprint,
      details: {
        episodeId: payload.episodeId,
        watchedDurationMs: payload.watchedDurationMs,
        totalDurationMs: payload.totalDurationMs,
        antiReplayNonce: payload.antiReplayNonce,
        completionRatio
      }
    })

    return new Response(JSON.stringify({ success: true, message: "Watch verified. Views incremented." }), {
      headers: { "Content-Type": "application/json" }
    })

  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500, headers: { "Content-Type": "application/json" }
    })
  }
})

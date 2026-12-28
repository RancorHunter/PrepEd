import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.89.0";

const origins = new Set(["https://preped.onrender.com","http://localhost:3000","http://127.0.0.1:3000","http://localhost:4173","http://127.0.0.1:4173","http://localhost:5173","http://127.0.0.1:5173"]);
const headers = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && origins.has(origin) ? origin : "https://preped.onrender.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin"
});
const reply = (status: number, body: Record<string, unknown>, origin: string | null) =>
  new Response(JSON.stringify(body), { status, headers: { ...headers(origin), "Content-Type": "application/json", "Cache-Control": "no-store" } });

Deno.serve(async request => {
  const origin = request.headers.get("origin");
  if (origin && !origins.has(origin)) return reply(403, { error: "Origin not allowed." }, origin);
  if (request.method === "OPTIONS") return new Response("ok", { headers: headers(origin) });
  if (request.method !== "POST") return reply(405, { error: "Method not allowed." }, origin);
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 4096) return reply(413, { error: "Request too large." }, origin);
    const body = JSON.parse(raw);
    const password = String(body.password ?? "");
    const bearer = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];
    const apikey = request.headers.get("apikey");
    const url = Deno.env.get("SUPABASE_URL");
    const keys = Deno.env.get("SUPABASE_SECRET_KEYS");
    const secret = keys ? JSON.parse(keys)?.default : Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!password || !bearer || !apikey || !url || !secret) return reply(401, { error: "Sign in again and enter your current password." }, origin);
    const client = createClient(url, apikey, { auth: { autoRefreshToken: false, persistSession: false } });
    const { data: identity, error: identityError } = await client.auth.getUser(bearer);
    if (identityError || !identity.user?.id || !identity.user.email) return reply(401, { error: "Sign in again to create a recovery code." }, origin);
    const { data: verified, error: verifyError } = await client.auth.signInWithPassword({ email: identity.user.email, password });
    if (verifyError || verified.user?.id !== identity.user.id || !verified.session?.access_token) return reply(401, { error: "Current password was not accepted." }, origin);
    const admin = createClient(url, secret, { auth: { autoRefreshToken: false, persistSession: false } });
    // Password verification creates a short-lived Auth session. Revoke only
    // that temporary session; preserve the caller's authenticated device
    // session while rotating the recovery code.
    const { error: temporarySessionError } = await admin.auth.admin.signOut(
      verified.session.access_token,
      "local"
    );
    if (temporarySessionError) return reply(503, { error: "Could not safely complete password verification. Try again." }, origin);
    const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-real-ip")
      || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const { data: limitRows, error: limitError } = await admin.rpc("consume_registration_attempt", {
      // Keep account-recovery attempts in their own per-IP bucket; registration has a separate limit.
      p_ip: "recovery:" + ip, p_max_attempts: 5, p_window_seconds: 900
    });
    if (limitError) return reply(503, { error: "Recovery-code service is temporarily unavailable." }, origin);
    const limit = Array.isArray(limitRows) ? limitRows[0] : limitRows;
    if (!limit?.allowed) return reply(429, { error: "Too many recovery-code requests. Try again later." }, origin);
    const bytes = crypto.getRandomValues(new Uint8Array(24));
    const recoveryCode = btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(recoveryCode));
    const hash = Array.from(new Uint8Array(digest)).map(value => value.toString(16).padStart(2, "0")).join("");
    const { error: storeError } = await admin.rpc("store_account_recovery_code", { p_user_id: identity.user.id, p_code_hash: hash });
    if (storeError) return reply(503, { error: "Could not create a recovery code. Try again later." }, origin);
    return reply(200, { recoveryCode }, origin);
  } catch {
    return reply(500, { error: "Could not create a recovery code." }, origin);
  }
});

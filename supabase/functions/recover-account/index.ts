import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.89.0";

const allowedOrigins = new Set(["https://preped.onrender.com","http://localhost:3000","http://127.0.0.1:3000","http://localhost:4173","http://127.0.0.1:4173","http://localhost:5173","http://127.0.0.1:5173"]);
const cors = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://preped.onrender.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin"
});
const reply = (status: number, body: Record<string, unknown>, origin: string | null) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(origin), "Content-Type": "application/json", "Cache-Control": "no-store" } });

async function isKnownCompromisedPassword(password: string): Promise<boolean> {
  const digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(password));
  const hash = Array.from(new Uint8Array(digest)).map(value => value.toString(16).padStart(2, "0")).join("").toUpperCase();
  const response = await fetch("https://api.pwnedpasswords.com/range/" + hash.slice(0, 5), {
    headers: { "Add-Padding": "true", "User-Agent": "PrepEd password screening" },
    signal: AbortSignal.timeout(5000)
  });
  if (!response.ok) throw new Error("Password screening service unavailable");
  const suffix = hash.slice(5);
  const matches = (await response.text()).split(/\r?\n/);
  return matches.some(line => {
    const [candidate, count] = line.trim().split(":");
    return candidate?.toUpperCase() === suffix && Number(count) > 0;
  });
}

Deno.serve(async request => {
  const origin = request.headers.get("origin");
  if (origin && !allowedOrigins.has(origin)) return reply(403, { error: "Origin not allowed." }, origin);
  if (request.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (request.method !== "POST") return reply(405, { error: "Method not allowed." }, origin);
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 4096) return reply(413, { error: "Request too large." }, origin);
    const body = JSON.parse(raw);
    const username = String(body.username ?? "").trim().toLowerCase();
    const recoveryCode = String(body.recoveryCode ?? "");
    const password = String(body.newPassword ?? "");
    if (!/^[a-z0-9][a-z0-9_]{2,23}$/.test(username) || !/^[A-Za-z0-9_-]{32}$/.test(recoveryCode)
      || password.length < 10 || new TextEncoder().encode(password).length > 72) {
      return reply(400, { error: "Unable to verify recovery details. Check the username, recovery code, and password requirements." }, origin);
    }
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const secretKeys = Deno.env.get("SUPABASE_SECRET_KEYS");
    const secret = secretKeys ? JSON.parse(secretKeys)?.default : Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !secret) return reply(503, { error: "Account recovery is temporarily unavailable." }, origin);
    const admin = createClient(supabaseUrl, secret, { auth: { autoRefreshToken: false, persistSession: false } });
    const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-real-ip")
      || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const { data: limitRows, error: limitError } = await admin.rpc("consume_registration_attempt", {
      p_ip: ip, p_max_attempts: 5, p_window_seconds: 900
    });
    if (limitError) return reply(503, { error: "Account recovery is temporarily unavailable." }, origin);
    const limit = Array.isArray(limitRows) ? limitRows[0] : limitRows;
    if (!limit?.allowed) return reply(429, { error: "Unable to verify recovery details. Try again later." }, origin);
    let compromised: boolean;
    try {
      compromised = await isKnownCompromisedPassword(password);
    } catch {
      return reply(503, { error: "Password security screening is temporarily unavailable. Please try again." }, origin);
    }
    if (compromised) return reply(400, { error: "Choose a password that has not appeared in known data breaches." }, origin);
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(recoveryCode));
    const hash = Array.from(new Uint8Array(digest)).map(value => value.toString(16).padStart(2, "0")).join("");
    const { data: userId, error: consumeError } = await admin.rpc("consume_account_recovery_code", {
      p_username: username, p_code_hash: hash
    });
    if (consumeError || !userId) return reply(400, { error: "Unable to verify recovery details. Check the username and recovery code." }, origin);
    const { error: updateError } = await admin.auth.admin.updateUserById(userId, { password });
    if (updateError) {
      // Restore the one-time code only when Auth returns a definitive client
      // rejection. A timeout or server error is ambiguous: the password may
      // already have changed, so do not risk making the same code reusable.
      const status = Number((updateError as { status?: number }).status);
      if (status >= 400 && status < 500) {
        const { error: restoreError } = await admin.rpc("store_account_recovery_code", {
          p_user_id: userId, p_code_hash: hash
        });
        if (!restoreError) {
          return reply(503, { error: "The password could not be changed. Your recovery code remains valid; try again." }, origin);
        }
      }
      return reply(503, { error: "The recovery attempt could not be completed safely. Contact PrepEd support before retrying." }, origin);
    }

    // The Admin signOut endpoint requires a user's JWT, not a user ID.
    // Establish a short-lived session with the new password solely to obtain
    // a valid JWT, then revoke every refresh-token session for that identity.
    const apikey = request.headers.get("apikey") || Deno.env.get("SUPABASE_ANON_KEY");
    if (!apikey) return reply(503, { error: "Password changed. Sign in again; session revocation could not be completed." }, origin);
    const { data: account, error: accountError } = await admin.auth.admin.getUserById(userId);
    const email = account?.user?.email;
    if (accountError || !email) return reply(503, { error: "Password changed. Sign in again; session revocation could not be completed." }, origin);
    const verifier = createClient(supabaseUrl, apikey, { auth: { autoRefreshToken: false, persistSession: false } });
    const { data: resetSession, error: signInError } = await verifier.auth.signInWithPassword({ email, password });
    if (signInError || !resetSession.session?.access_token) {
      return reply(503, { error: "Password changed. Sign in again; session revocation could not be completed." }, origin);
    }
    const { error: revokeError } = await admin.auth.admin.signOut(resetSession.session.access_token, "global");
    if (revokeError) return reply(503, { error: "Password changed. Sign in again; session revocation could not be completed." }, origin);
    return reply(200, { recovered: true }, origin);
  } catch {
    return reply(400, { error: "Unable to complete account recovery." }, origin);
  }
});

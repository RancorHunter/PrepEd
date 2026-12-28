import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.89.0";

const EMAIL_DOMAIN = "users.preped.invalid";
const allowedOrigins = new Set([
  "https://preped.onrender.com",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
  "http://localhost:5173",
  "http://127.0.0.1:5173"
]);
const corsHeaders = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://preped.onrender.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Expose-Headers": "Retry-After",
  "Vary": "Origin"
});

function json(
  status: number,
  body: Record<string, unknown>,
  origin: string | null,
  extraHeaders: Record<string, string> = {}
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders(origin),
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...extraHeaders
    }
  });
}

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

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("origin");
  if (origin && !allowedOrigins.has(origin)) {
    return json(403, { error: "This application origin is not allowed." }, origin);
  }
  if (request.method === "OPTIONS") {
    return new Response("ok", {
      headers: { ...corsHeaders(origin), "Cache-Control": "no-store" }
    });
  }
  if (request.method !== "POST") return json(405, { error: "Method not allowed." }, origin);

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 4096) return json(413, { error: "Registration request is too large." }, origin);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");
    const secretKeys = secretKeysRaw ? JSON.parse(secretKeysRaw) : null;
    const serviceRoleKey = secretKeys?.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) throw new Error("The secure account service is not configured.");

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });

    // Supabase's edge proxy supplies the client address. Only a keyed HMAC of
    // this value is persisted by Postgres; the source address is never stored.
    const ip = request.headers.get("cf-connecting-ip")
      || request.headers.get("x-real-ip")
      || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      || "unknown";
    const { data: rateLimitRows, error: rateLimitError } = await admin.rpc(
      "consume_registration_attempt",
      { p_ip: ip, p_max_attempts: 5, p_window_seconds: 900 }
    );
    if (rateLimitError) {
      return json(503, { error: "Account registration is temporarily unavailable." }, origin);
    }
    const rateLimit = Array.isArray(rateLimitRows) ? rateLimitRows[0] : rateLimitRows;
    if (!rateLimit?.allowed) {
      const retryAfter = Math.max(1, Number(rateLimit?.retry_after_seconds) || 900);
      return json(
        429,
        { error: "Too many registration attempts. Please try again later." },
        origin,
        { "Retry-After": String(retryAfter) }
      );
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).length > 4096) {
      return json(413, { error: "Registration request is too large." }, origin);
    }
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return json(400, { error: "Provide a valid registration request." }, origin);
    }

    const username = String(body?.username ?? "").trim().toLowerCase();
    const password = String(body?.password ?? "");
    if (!/^[a-z0-9][a-z0-9_]{2,23}$/.test(username)) {
      return json(400, {
        error: "Choose a username with 3–24 letters, numbers, or underscores. It must start with a letter or number."
      }, origin);
    }
    const passwordBytes = new TextEncoder().encode(password).length;
    if (password.length < 10 || passwordBytes > 72) {
      return json(400, { error: "Use at least 10 characters and no more than 72 UTF-8 bytes." }, origin);
    }
    let compromised: boolean;
    try {
      compromised = await isKnownCompromisedPassword(password);
    } catch {
      return json(503, { error: "Password security screening is temporarily unavailable. Please try again." }, origin);
    }
    if (compromised) {
      return json(400, { error: "Choose a password that has not appeared in known data breaches." }, origin);
    }

    const { data, error } = await admin.auth.admin.createUser({
      email: username + "@" + EMAIL_DOMAIN,
      password,
      email_confirm: true,
      user_metadata: { username },
      app_metadata: { username }
    });
    if (error) {
      const duplicate = /already|exists|duplicate/i.test(error.message);
      const message = duplicate
        ? "That username is already taken."
        : "Unable to create this account. Please check your details and try again.";
      return json(duplicate ? 409 : 400, { error: message }, origin);
    }
    const recoveryBytes = crypto.getRandomValues(new Uint8Array(24));
    const recoveryCode = btoa(String.fromCharCode(...recoveryBytes))
      .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    const recoveryDigest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(recoveryCode));
    const recoveryHash = Array.from(new Uint8Array(recoveryDigest))
      .map(value => value.toString(16).padStart(2, "0")).join("");
    const { error: recoveryStoreError } = await admin.rpc(
      "store_account_recovery_code",
      { p_user_id: data.user.id, p_code_hash: recoveryHash }
    );
    if (recoveryStoreError) {
      await admin.auth.admin.deleteUser(data.user.id);
      return json(503, { error: "Account recovery could not be initialized. Please try again." }, origin);
    }
    return json(201, { created: true, userId: data.user.id, recoveryCode }, origin);
  } catch (_error) {
    return json(500, { error: "Account registration is temporarily unavailable." }, origin);
  }
});

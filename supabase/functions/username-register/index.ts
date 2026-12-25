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
const attempts = new Map();
const corsHeaders = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://preped.onrender.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin"
});

function json(status: number, body: Record<string, unknown>, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("origin");
  if (origin && !allowedOrigins.has(origin)) return json(403, { error: "This application origin is not allowed." }, origin);
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (request.method !== "POST") return json(405, { error: "Method not allowed." }, origin);

  if (Number(request.headers.get("content-length") || 0) > 4096) return json(413, { error: "Registration request is too large." }, origin);
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((timestamp) => now - timestamp < 15 * 60_000);
  if (attempts.size > 1000) {
    for (const [key, timestamps] of attempts) {
      if (!timestamps.some((timestamp) => now - timestamp < 15 * 60_000)) attempts.delete(key);
    }
  }
  if (recent.length >= 5) return json(429, { error: "Too many registration attempts. Please try again later." }, origin);
  recent.push(now);
  attempts.set(ip, recent);

  try {
    const body = await request.json();
    const username = String(body?.username ?? "").trim().toLowerCase();
    const password = String(body?.password ?? "");
    if (!/^[a-z0-9][a-z0-9_]{2,23}$/.test(username)) {
      return json(400, { error: "Choose a username with 3–24 letters, numbers, or underscores. It must start with a letter or number." }, origin);
    }
    const passwordBytes = new TextEncoder().encode(password).length;
    if (password.length < 10 || passwordBytes > 72) {
      return json(400, { error: "Use a password between 10 and 72 bytes." }, origin);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");
    const secretKeys = secretKeysRaw ? JSON.parse(secretKeysRaw) : null;
    const serviceRoleKey = secretKeys?.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) throw new Error("The secure account service is not configured.");

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });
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
    return json(201, { created: true, userId: data.user.id }, origin);
  } catch (_error) {
    return json(500, { error: "Account registration is temporarily unavailable." }, origin);
  }
});

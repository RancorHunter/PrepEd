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

Deno.serve(async request => {
  const origin = request.headers.get("origin");
  if (origin && !allowedOrigins.has(origin)) return reply(403, { error: "Origin not allowed." }, origin);
  if (request.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (request.method !== "POST") return reply(405, { error: "Method not allowed." }, origin);
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 4096) return reply(413, { error: "Request too large." }, origin);
    const body = JSON.parse(raw);
    const password = String(body.password ?? "");
    if (!password) return reply(400, { error: "Enter your current password to confirm deletion." }, origin);
    const authorization = request.headers.get("authorization") ?? "";
    const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
    const apikey = request.headers.get("apikey");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const secretKeys = Deno.env.get("SUPABASE_SECRET_KEYS");
    const secret = secretKeys ? JSON.parse(secretKeys)?.default : Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!token || !apikey || !supabaseUrl || !secret) return reply(401, { error: "Sign in again to delete your account." }, origin);
    const publicClient = createClient(supabaseUrl, apikey, {
      global: { headers: { Authorization: "Bearer " + token } },
      auth: { autoRefreshToken: false, persistSession: false }
    });
    const { data: identity, error: identityError } = await publicClient.auth.getUser(token);
    if (identityError || !identity.user?.id) return reply(401, { error: "Sign in again to delete your account." }, origin);
    const admin = createClient(supabaseUrl, secret, { auth: { autoRefreshToken: false, persistSession: false } });
    const { data: adminResult, error: lookupError } = await admin.auth.admin.getUserById(identity.user.id);
    const email = adminResult?.user?.email;
    if (lookupError || !email) return reply(401, { error: "Unable to verify account credentials." }, origin);
    const { data: verified, error: verifyError } = await publicClient.auth.signInWithPassword({ email, password });
    if (verifyError || verified.user?.id !== identity.user.id) return reply(401, { error: "Current password was not accepted." }, origin);
    // The Admin signOut endpoint accepts the authenticated user's JWT, not
    // the Auth user ID. Revoke every refresh-token session before deletion.
    const { error: revokeError } = await admin.auth.admin.signOut(token, "global");
    if (revokeError) return reply(503, { error: "Could not revoke account sessions. Account was not deleted." }, origin);
    const { error: deleteError } = await admin.auth.admin.deleteUser(identity.user.id);
    if (deleteError) return reply(503, { error: "Account deletion failed. Contact PrepEd support." }, origin);
    return reply(200, { deleted: true }, origin);
  } catch {
    return reply(500, { error: "Account deletion is temporarily unavailable." }, origin);
  }
});

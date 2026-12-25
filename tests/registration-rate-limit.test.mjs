import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("username registration uses an atomic persistent database limiter, not per-instance memory", async () => {
  const edge = await readFile(new URL("../supabase/functions/username-register/index.ts", import.meta.url), "utf8");
  const migration = await readFile(new URL("../supabase/migrations/20261225190000_registration_rate_limit.sql", import.meta.url), "utf8");

  assert.match(edge, /admin\.rpc\(\s*"consume_registration_attempt"/);
  assert.match(edge, /p_max_attempts:\s*5/);
  assert.match(edge, /p_window_seconds:\s*900/);
  assert.match(edge, /status\s*:\s*429|json\(\s*429/);
  assert.match(edge, /"Retry-After"/);
  assert.doesNotMatch(edge, /new Map\s*\(/);
  assert.doesNotMatch(edge, /attempts\.get\s*\(/);

  assert.match(migration, /create schema if not exists private/i);
  assert.match(migration, /extensions\.hmac/i);
  assert.match(migration, /gen_random_bytes\(32\)/i);
  assert.match(migration, /on conflict\s*\(ip_hash\) do update/i);
  assert.match(migration, /enable row level security/i);
  assert.match(migration, /revoke all on function[\s\S]*from public, anon, authenticated, service_role/i);
  assert.match(migration, /grant execute[\s\S]*to service_role/i);
});

test("registration limiter fails closed if its database RPC is unavailable", async () => {
  const edge = await readFile(new URL("../supabase/functions/username-register/index.ts", import.meta.url), "utf8");
  assert.match(edge, /if \(rateLimitError\)[\s\S]*?return json\(503/);
  assert.match(edge, /if \(!rateLimit\?\.allowed\)[\s\S]*?json\(\s*429/);
});

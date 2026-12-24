import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [html, render, theme] = await Promise.all([
  readFile(new URL("../fnp.html", import.meta.url), "utf8"),
  readFile(new URL("../render.yaml", import.meta.url), "utf8"),
  readFile(new URL("../js/theme-toggle.js", import.meta.url), "utf8")
]);

test("FNP page uses an external theme module without inline scripts", () => {
  assert.match(html, /<script type="module" src="\.\/js\/theme-toggle\.js"><\/script>/);
  assert.doesNotMatch(html, /<script(?:\s[^>]*)?>\s*[^<]/i);
  assert.match(theme, /localStorage\.getItem\(key\)/);
  assert.match(theme, /localStorage\.setItem\(key, next\)/);
  assert.match(theme, /aria-label/);
});

test("Render CSP restricts scripts and framing while allowing required Supabase auth", () => {
  const match = render.match(/name: Content-Security-Policy\s+value: "([^"]+)"/);
  assert.ok(match, "CSP response header must be configured");
  const policy = match[1];
  assert.match(policy, /default-src 'self'/);
  assert.match(policy, /script-src 'self' https:\/\/esm\.sh/);
  assert.doesNotMatch(policy, /script-src[^;]*'unsafe-inline'/);
  assert.match(policy, /connect-src[^;]*https:\/\/ljawmtymhkdqgbkudzmi\.supabase\.co/);
  assert.match(policy, /connect-src[^;]*wss:\/\/ljawmtymhkdqgbkudzmi\.supabase\.co/);
  assert.match(policy, /object-src 'none'/);
  assert.match(policy, /base-uri 'self'/);
  assert.match(policy, /frame-ancestors 'none'/);
  assert.match(policy, /form-action 'self'/);
});

test("core learner controls expose accessible names, focus, and live feedback", async () => {
  const app = await readFile(new URL("../js/fnp-app.js", import.meta.url), "utf8");
  assert.match(html, /<dialog[^>]*aria-labelledby="authDialogTitle"/);
  assert.match(html, /<h2 id="authDialogTitle">Continue with email<\/h2>/);
  assert.match(html, /<label[^>]*for="authEmail"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /:focus-visible/);
  assert.match(app, /aria-pressed/);
  assert.match(app, /aria-live/);
});

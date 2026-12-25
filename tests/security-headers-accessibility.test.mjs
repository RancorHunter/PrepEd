import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

test("production CSP permits only the page's exact inline bootstrap script", async () => {
  const html = await readFile(new URL("../fnp.html", import.meta.url), "utf8");
  const config = await readFile(new URL("../infra/render-production.yaml", import.meta.url), "utf8");
  const csp = config.match(/name: Content-Security-Policy\s+value: "([^"]+)"/)?.[1];
  assert.ok(csp, "production Render blueprint declares a CSP");
  assert.match(csp, /script-src 'self'[^;]*https:\/\/esm\.sh/);
  assert.doesNotMatch(csp, /script-src[^;]*'unsafe-inline'/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /base-uri 'self'/);
  assert.match(csp, /frame-ancestors 'none'/);

  const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(match => !/\bsrc\s*=/.test(match[1]));
  for (const match of inlineScripts) {
    const hash = createHash("sha256").update(match[2]).digest("base64");
    assert.ok(csp.includes("'sha256-" + hash + "'"), "every inline script has an exact CSP hash");
  }
});

test("production response-header policy includes baseline browser protections", async () => {
  const config = await readFile(new URL("../infra/render-production.yaml", import.meta.url), "utf8");
  for (const header of ["Strict-Transport-Security", "X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy", "Permissions-Policy"]) {
    assert.ok(config.includes("name: " + header), header + " is configured");
  }
  assert.match(config, /value: max-age=31536000; includeSubDomains/);
  assert.match(config, /value: DENY/);
  assert.match(config, /value: nosniff/);
});

test("interactive controls have visible keyboard focus indicators in light and dark themes", async () => {
  const html = await readFile(new URL("../fnp.html", import.meta.url), "utf8");
  assert.match(html, /--focus:#286b96/);
  assert.match(html, /--focus:#a9cde5/);
  assert.match(html, /button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible\{outline:3px solid var\(--focus\);outline-offset:2px\}/);
  assert.match(html, /<html lang="en">/);
});

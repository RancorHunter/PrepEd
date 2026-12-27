import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const axe = require("axe-core");
const baseURL = process.env.PREPED_URL || "http://127.0.0.1:4173";
if (baseURL === "https://preped.onrender.com") {
  const response = await fetch(baseURL + "/fnp.html");
  const markup = await response.text();
  if (!markup.includes('<h1 id="stem" class="stem">')) {
    console.log("Production is still serving the pre-audit release; live axe scan will run after the PR is deployed.");
    process.exit(0);
  }
}
const browser = await chromium.launch({ headless: true });

const sdk = `let user = null;
const readUser = () => localStorage.getItem("preped:e2e-auth") === "1"
  ? { id: "e2e-user", app_metadata: { username: "e2e_learner" }, user_metadata: { username: "e2e_learner" } }
  : null;
export function createClient() {
  user = readUser();
  let listener = null;
  const session = () => user ? { access_token: "test-access", refresh_token: "test-refresh", user } : null;
  const auth = {
    onAuthStateChange(fn) {
      listener = fn;
      queueMicrotask(() => listener?.("INITIAL_SESSION", session()));
      return { data: { subscription: { unsubscribe() {} } } };
    },
    async getSession() { user = readUser(); return { data: { session: session() }, error: null }; },
    async signOut() { user = null; return { error: null }; }
  };
  const from = () => ({ select() { return this; }, eq() { return this; }, async maybeSingle() { return { data: null, error: null }; }, async upsert() { return { error: null }; } });
  return { auth, from };
}`;

async function routeSupabase(context) {
  await context.route("https://esm.sh/@supabase/supabase-js@2.89.0", route =>
    route.fulfill({
      status: 200,
      contentType: "application/javascript",
      headers: { "Access-Control-Allow-Origin": "*" },
      body: sdk
    })
  );
  // Serve axe from a same-origin URL so the production CSP can stay strict.
  await context.route("**/__axe__/axe.min.js", route =>
    route.fulfill({
      status: 200,
      contentType: "application/javascript",
      headers: { "Cache-Control": "no-store" },
      body: axe.source
    })
  );
}

async function audit(page, label) {
  await page.addScriptTag({ url: baseURL + "/__axe__/axe.min.js" });
  const result = await page.evaluate(async () => axe.run(document, {
    runOnly: {
      type: "tag",
      values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]
    }
  }));
  const violations = result.violations.map(item => ({
    id: item.id,
    impact: item.impact,
    description: item.description,
    nodes: item.nodes.map(node => ({
      target: node.target,
      summary: node.failureSummary
    }))
  }));
  if (violations.length) {
    console.error(JSON.stringify({ label, violations }, null, 2));
  }
  assert.equal(violations.length, 0, label + " must have no axe WCAG 2.1 AA violations");
  console.log(label + ": " + result.passes.length + " rules passed; 0 violations.");
}

try {
  // Unauthenticated sign-in gate and account dialog.
  const guestContext = await browser.newContext({ viewport: { width: 1365, height: 900 } });
  await routeSupabase(guestContext);
  const guestPage = await guestContext.newPage();
  await guestPage.goto(baseURL + "/fnp.html", { waitUntil: "networkidle" });
  await guestPage.locator("#authDialog[open]").waitFor({ timeout: 15000 });
  await audit(guestPage, "Unauthenticated account gate");
  await guestContext.close();

  // Authenticated learner home and active question view.
  const learnerContext = await browser.newContext({ viewport: { width: 1365, height: 900 } });
  await routeSupabase(learnerContext);
  await learnerContext.addInitScript(() => localStorage.setItem("preped:e2e-auth", "1"));
  const page = await learnerContext.newPage();
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.goto(baseURL + "/fnp.html?certification=aanpcb-fnp-c", { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelector("#bankCount")?.textContent?.trim() === "1093", null, { timeout: 30000 });
  await audit(page, "Authenticated learner home");

  await page.locator('[data-mode="quick"]').click();
  await page.locator("#position").waitFor({ timeout: 10000 });
  await audit(page, "Active question view");

  await page.setViewportSize({ width: 390, height: 844 });
  await audit(page, "Mobile active question view");
  await page.setViewportSize({ width: 1365, height: 900 });

  // Complete the short session and audit its results screen.
  for (let index = 0; index < 10; index++) {
    await page.locator("#options .option").first().click();
    await page.locator("#submit").click();
    await page.locator("#next").click();
  }
  await page.locator("#results.show").waitFor({ timeout: 15000 });
  await audit(page, "Session results view");

  // Open a subject detail view and verify its page-level heading.
  await page.locator("#newSession").click();
  await page.locator("#categories button").first().click();
  await page.locator("#subjectDetail:not([hidden])").waitFor({ timeout: 10000 });
  await audit(page, "Subject detail view");

  // Audit the unreleased CCRN bank only on the local PR build. Never request
  // preview=drafts from the production host; the normal release route remains guarded.
  if (baseURL.includes("127.0.0.1")) {
    await page.goto(baseURL + "/fnp.html?preview=drafts&certification=ccrn-adult-direct-care", { waitUntil: "networkidle" });
    await page.waitForFunction(() => document.querySelector("#bankCount")?.textContent?.trim() === "600", null, { timeout: 30000 });
    await audit(page, "CCRN Adult draft subject browser");

    await page.locator("#categories button").first().click();
    await page.locator("#subjectDetail:not([hidden])").waitFor({ timeout: 10000 });
    await audit(page, "CCRN Adult draft subject detail");

    await page.locator("#startSubject").click();
    await page.locator("#questionArea.active").waitFor({ timeout: 10000 });
    await audit(page, "CCRN Adult draft active question");

    await page.setViewportSize({ width: 390, height: 844 });
    await audit(page, "CCRN Adult draft mobile question view");
    await page.setViewportSize({ width: 1365, height: 900 });
  }

  // Barkley is an active certification route, so audit its learner views in
  // both local and production accessibility passes.
  await page.goto(baseURL + "/fnp.html?certification=barkley-prep", { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelector("#bankCount")?.textContent?.trim() === "553", null, { timeout: 30000 });
  await audit(page, "Barkley subject browser");

  await page.locator("#categories button").first().click();
  await page.locator("#subjectDetail:not([hidden])").waitFor({ timeout: 10000 });
  await audit(page, "Barkley subject detail");

  await page.locator("#startSubject").click();
  await page.locator("#questionArea.active").waitFor({ timeout: 10000 });
  await audit(page, "Barkley active question");

  await page.setViewportSize({ width: 390, height: 844 });
  await audit(page, "Barkley mobile question view");
  await page.setViewportSize({ width: 1365, height: 900 });

  assert.deepEqual(pageErrors, [], "the audited learner pages should not throw browser runtime errors");
  await learnerContext.close();
} finally {
  await browser.close();
}

import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseURL = process.env.PREPED_URL || "http://127.0.0.1:4173";
const sdk = `let user = null;
const readUser = () => localStorage.getItem("preped:e2e-auth") === "1"
  ? { id: "e2e-user", app_metadata: { username: localStorage.getItem("preped:e2e-username") || "e2e_learner" }, user_metadata: { username: localStorage.getItem("preped:e2e-username") || "e2e_learner" } }
  : null;
export function createClient() {
  user = readUser();
  let listener = null;
  const session = () => user ? { access_token: "test-access", refresh_token: "test-refresh", user } : null;
  const auth = {
    onAuthStateChange(fn) { listener = fn; return { data: { subscription: { unsubscribe() {} } } }; },
    async getSession() { user = readUser(); return { data: { session: session() }, error: null }; },
    async signInWithPassword({ email, password }) {
      if (password === "wrong-password") return { data: { user: null, session: null }, error: { message: "Invalid login credentials" } };
      const username = email.split("@")[0];
      user = { id: "e2e-user", app_metadata: { username }, user_metadata: { username } };
      localStorage.setItem("preped:e2e-auth", "1");
      localStorage.setItem("preped:e2e-username", username);
      listener?.("SIGNED_IN", session());
      return { data: { user, session: session() }, error: null };
    },
    async signOut() { user = null; localStorage.removeItem("preped:e2e-auth"); localStorage.removeItem("preped:e2e-username"); listener?.("SIGNED_OUT", null); return { error: null }; }
  };
  const from = () => ({ select() { return this; }, eq() { return this; }, async maybeSingle() { return { data: null, error: null }; }, async upsert() { return { error: null }; } });
  return { auth, from };
}`;
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();
const errors = [];
page.on("pageerror", error => errors.push(error.message));
let registration = null;
try {
  await context.route("https://esm.sh/@supabase/supabase-js@2.89.0", route => route.fulfill({ status: 200, contentType: "application/javascript", headers: { "Access-Control-Allow-Origin": "*" }, body: sdk }));
  await context.route("**/functions/v1/username-register", async route => {
    if (route.request().method() === "OPTIONS") {
      await route.fulfill({ status: 200, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "apikey, content-type" } });
      return;
    }
    registration = route.request().postDataJSON();
    await route.fulfill({ status: 201, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "apikey, content-type" }, body: JSON.stringify({ created: true }) });
  });
  await page.goto(baseURL + "/fnp.html#access_token=fake-access&refresh_token=fake-refresh&type=magiclink", { waitUntil: "networkidle" });
  await page.locator("#authDialog[open]").waitFor();
  await page.locator("#authMessage").filter({ hasText: "old email sign-in link" }).waitFor();
  assert.equal(new URL(page.url()).hash, "", "legacy magic-link credentials are removed from the browser URL");
  await page.goto(baseURL + "/fnp.html", { waitUntil: "networkidle" });
  await page.locator("#authDialog[open]").waitFor();
  assert.equal(await page.locator("#learnerApp").isHidden(), true, "learner features are blocked before authentication");
  assert.equal(await page.locator("#learnerHeaderControls").isHidden(), true, "certification navigation is protected before authentication");
  assert.equal(await page.locator("#authGate").isVisible(), true, "unauthenticated visitors see the account gate");
  assert.equal(await page.locator("#authEmail").count(), 0, "email is not required");
  await page.locator("#authModeToggle").click();
  assert.equal(await page.locator("#authTitle").textContent(), "Create your PrepEd account");
  await page.locator("#authUsername").fill("  Test_Learner  ");
  await page.locator("#authPassword").fill("valid-password-for-test");
  await page.locator("#authSubmit").click();
  await page.waitForFunction(() => !document.querySelector("#learnerApp")?.hidden);
  assert.deepEqual(registration, { username: "test_learner", password: "valid-password-for-test" });
  assert.equal(await page.locator("#accountOpen").textContent(), "test_learner");
  assert.equal(await page.locator("#learnerHeaderControls").isVisible(), true, "certification navigation unlocks after authentication");
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForFunction(() => !document.querySelector("#learnerApp")?.hidden);
  assert.equal(await page.locator("#accountOpen").textContent(), "test_learner", "session restores after reload");
  await page.locator("#accountOpen").click();
  await page.locator("#signOut").click();
  await page.waitForFunction(() => document.querySelector("#learnerApp")?.hidden);
  assert.equal(await page.locator("#authGate").isVisible(), true, "logout returns to the protected gate");
  assert.equal(await page.locator("#authDialog[open]").count(), 1);
  assert.equal(await page.locator("#authTitle").textContent(), "Welcome back", "logout returns the learner to the login screen");
  await page.locator("#authUsername").fill("test_learner");
  await page.locator("#authPassword").fill("wrong-password");
  await page.locator("#authSubmit").click();
  await page.locator("#authMessage").filter({ hasText: "Invalid login credentials" }).waitFor();
  assert.equal(await page.locator("#learnerApp").isHidden(), true, "invalid credentials do not unlock learner features");
  await page.locator("#authPassword").fill("valid-password-for-test");
  await page.locator("#authSubmit").click();
  await page.waitForFunction(() => !document.querySelector("#learnerApp")?.hidden);
  assert.equal(await page.locator("#accountOpen").textContent(), "test_learner", "an existing learner can sign in again");
  assert.deepEqual(errors, [], "authentication screens have no browser runtime errors");
  process.stdout.write("Username-auth browser checks passed (Supabase network calls mocked).\\n");
} finally {
  await context.close();
  await browser.close();
}

import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseURL = process.env.PREPED_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1365, height: 900 } });
const pageErrors = [];

await context.route("https://esm.sh/@supabase/supabase-js@2.89.0", route => route.fulfill({
  status: 200,
  contentType: "application/javascript",
  headers: { "Access-Control-Allow-Origin": "*" },
  body: `let user=null;const readUser=()=>localStorage.getItem("preped:e2e-auth")==="1"?{id:"e2e-user",app_metadata:{username:"e2e_learner"},user_metadata:{username:"e2e_learner"}}:null;export function createClient(){user=readUser();let listener=null;const session=()=>user?{access_token:"test-access",refresh_token:"test-refresh",user}:null;const auth={onAuthStateChange(fn){listener=fn;return{data:{subscription:{unsubscribe(){}}}}},async getSession(){user=readUser();return{data:{session:session()},error:null}},async signOut(){user=null;localStorage.removeItem("preped:e2e-auth");listener?.("SIGNED_OUT",null);return{error:null}}};const from=()=>({select(){return this},eq(){return this},async maybeSingle(){return{data:null,error:null}},async upsert(){return{error:null}}});return{auth,from}}`
}));
await context.addInitScript(() => { localStorage.setItem("preped:e2e-auth", "1"); });
const page = await context.newPage();
page.on("pageerror", error => pageErrors.push(error.message));

try {
  await page.goto(baseURL + "/fnp.html?certification=ccrn-adult-direct-care&preview=drafts", { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelector("#bankCount")?.textContent?.trim() === "600", null, { timeout: 30000 });
  assert.equal(await page.locator("#examSelect").inputValue(), "ccrn-adult-direct-care");
  assert.equal(await page.locator("#categories .cat").count(), 6, "the six CCRN blueprint domains are available");
  assert.equal(await page.locator("#examSelect").isDisabled(), false);
  await page.locator('[data-mode="mock"]').click();
  await page.waitForFunction(() => document.querySelector("#position")?.textContent?.trim() === "1 / 150");
  assert.match(await page.locator("#timer").textContent(), /Time (180:00|179:59)/);
  assert.equal(await page.locator("#examSelect").isDisabled(), true);

  const seen = new Set();
  let scored = 0;
  let simulatedPretest = 0;
  for (let index = 0; index < 150; index++) {
    const mode = await page.locator("#modePill").textContent();
    if (mode.includes("SIMULATED PRETEST")) simulatedPretest += 1;
    else scored += 1;
    const questionId = await page.locator("#stem").getAttribute("data-question-id");
    assert.ok(questionId, "each mock item has a question ID");
    seen.add(questionId);

    if (index === 0) {
      await page.locator(".option").first().click();
      await page.locator("#submit").click();
      assert.equal(await page.locator("#feedback.show").count(), 0, "mock exam hides explanations after an answer is submitted");
      assert.equal(await page.locator(".option.correct").count(), 0, "mock exam does not reveal the correct option");
      assert.equal(await page.locator(".option.wrong").count(), 0, "mock exam does not reveal whether the selected option is wrong");
    }
    await page.locator("#next").click();
    if (index === 149) await page.locator("#results.show").waitFor();
  }

  assert.equal(seen.size, 150, "the mock contains 150 distinct questions");
  assert.equal(scored, 125, "the mock contains 125 scored items");
  assert.equal(simulatedPretest, 25, "the mock contains 25 explicitly simulated pretest items");
  assert.match(await page.locator("#resultSummary").textContent(), /across 125 scored questions/);
  assert.equal(await page.locator("#reviewMockExam").isVisible(), true);

  await page.locator("#reviewMockExam").click();
  await page.locator("#feedback.show").waitFor();
  assert.equal(await page.locator(".option.correct").count(), 1, "correct answers are revealed in final review");
  assert.match(await page.locator("#feedback").textContent(), /Correct answer/);
  while (await page.locator("#questionArea.active").count()) await page.locator("#next").click();
  assert.equal(await page.locator("#results.show").count(), 1, "review returns to exam results");

  const persisted = await page.evaluate(() => ({
    attempts: JSON.parse(localStorage.getItem("preped:fnp:v1:progress:ccrn-adult-direct-care") || '{"attempts":[]}').attempts,
    history: JSON.parse(localStorage.getItem("preped:fnp:v1:examHistory:ccrn-adult-direct-care") || "[]")
  }));
  assert.equal(persisted.attempts.length, 125, "only scored items are written to learner progress");
  assert.equal(persisted.history.length, 1, "completed CCRN mock is recorded in exam history");
  assert.equal(persisted.history[0].examTotalItems, 150);
  assert.equal(persisted.history[0].scoredItems, 125);
  assert.equal(persisted.history[0].simulatedPretestItems, 25);
  assert.deepEqual(pageErrors, [], "CCRN preview should not produce browser runtime errors");
} finally {
  await browser.close();
}

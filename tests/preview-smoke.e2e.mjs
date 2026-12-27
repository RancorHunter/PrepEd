import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseUrl = (process.env.PREPED_URL || "https://preped-integration-preview.onrender.com").replace(/\/$/, "");
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
const pageErrors = [];
page.on("pageerror", error => pageErrors.push(error.message));

const expectedFnp = ["Cardiovascular","Respiratory and Infectious Disease","Endocrine, Metabolic, and Hematology","Gastrointestinal and Hepatobiliary","Women's Health, Pregnancy, and Pediatrics","Neurology and Psychiatry","Musculoskeletal and Rheumatology","Renal and Genitourinary","Dermatology and HEENT","Geriatrics, Prevention, Professional Practice, and Mixed Cases","Advanced Pharmacology and Medication Safety","Integrated Multisystem Cases","Population Health, Screening, and Prevention"];
const expectedCmc = ["I. Cardiovascular Conditions","II. Non-Cardiovascular Conditions","III. Therapeutic Interventions","IV. Monitoring and Diagnostics"];
const expectedCcrn = ["Cardiovascular","Respiratory","Endocrine, Hematology/Immunology, GI, Renal/GU, Integumentary","Musculoskeletal, Neurological, Behavioral/Psychosocial","Multisystem","Professional Caring and Ethical Practice"];

async function exposeLearnerForUnauthenticatedRegression(target) {
  await target.waitForFunction(() => {
    const app = document.querySelector("#learnerApp");
    const dialog = document.querySelector("#authDialog");
    const account = document.querySelector("#accountOpen");
    const message = document.querySelector("#authMessage")?.textContent || "";
    return Boolean((app && !app.hidden) || dialog?.open || account?.disabled || (account && account.textContent.trim() !== "Sign in") || /could not initialize/i.test(message));
  }, null, { timeout: 15000 });
  await target.evaluate(() => {
    const gate = document.querySelector("#authGate");
    const app = document.querySelector("#learnerApp");
    const controls = document.querySelector("#learnerHeaderControls");
    const dialog = document.querySelector("#authDialog");
    if (gate) gate.hidden = true;
    if (app) app.hidden = false;
    if (controls) controls.hidden = false;
    if (dialog?.open) dialog.close();
  });
}
async function waitForBankCountOn(target, expected) {
  await target.waitForFunction(value => document.querySelector("#bankCount")?.textContent?.trim() === String(value), expected, { timeout: 120000 });
  await exposeLearnerForUnauthenticatedRegression(target);
}
async function waitForBankCount(expected) {
  await waitForBankCountOn(page, expected);
}
async function subjectNames() {
  return page.locator("#categories .cat span").allTextContents();
}
async function verifySubjectNavigation(certification, expectedCount, previewDrafts = false, expectedSubjects = null) {
  const previewQuery = previewDrafts ? "preview=drafts&" : "";
  await page.goto(baseUrl + "/fnp.html?" + previewQuery + "certification=" + certification, { waitUntil: "domcontentloaded" });
  await waitForBankCount(expectedCount);
  if (expectedSubjects) assert.deepEqual(await subjectNames(), expectedSubjects, certification + " displays the official blueprint domain list");
  assert.equal(await page.locator("#contentPlanTitle").count(), 0, certification + " has no legacy content-plan panel");
  assert.equal(await page.locator("#presetTests").count(), 0, certification + " has no inherited focused-test catalog");
  assert.equal(await page.locator("#status").count(), 0, certification + " has no obsolete status banner");
  assert.equal(await page.locator("#bankLoadedMessage").count(), 0, certification + " has no bank-loaded message");
  assert.equal(await page.locator("#draftStatus").count(), 0, certification + " has no Barkley draft-status message");
  const subjects = page.locator("#categories .cat");
  const subjectCount = await subjects.count();
  assert.ok(subjectCount > 0, certification + " exposes subject buttons");
  const subjectFractions = await subjects.locator(".subject-progress").allTextContents();
  assert.equal(subjectFractions.length, subjectCount, certification + " displays one completion counter for every subject");
  assert.ok(subjectFractions.every(value => /^\d+\/\d+$/.test(value)), certification + " subject counters use completed/available fractions");
  assert.equal(
    subjectFractions.reduce((sum, value) => sum + Number(value.split("/")[1]), 0),
    expectedCount,
    certification + " subject denominators reconcile to the full eligible question bank"
  );
  const first = subjects.first();
  assert.equal(await first.evaluate(element => element.tagName), "BUTTON", certification + " subject is a real button");
  for (let index = 0; index < subjectCount; index++) {
    await subjects.nth(index).click();
    await page.locator("#subjectDetail").waitFor({ state: "visible", timeout: 15000 });
    assert.ok((await page.locator("#subjectTitle").textContent()).trim().length > 0, certification + " opens a named subject detail screen");
    assert.ok((await page.locator("#subjectQuestionCount").textContent()).match(/\d+ questions currently available/), certification + " shows the selected subject's available question count");
    assert.equal(await page.locator("#questionArea.active").count(), 0, certification + " waits for the explicit Start action");
    await page.locator("#backToSubjects").click();
    await page.locator("#subjectBrowser").waitFor({ state: "visible", timeout: 15000 });
  }
  await first.click();
  await page.locator("#subjectDetail").waitFor({ state: "visible", timeout: 15000 });
  await page.locator("#startSubject").click();
  await page.locator("#questionArea.active").waitFor({ timeout: 15000 });
  assert.match(await page.locator("#position").textContent(), /^1 \/ \d+$/, certification + " starts questions inside the selected subject");
  await page.locator("#exitSession").click();
  await page.locator("#subjectDetail").waitFor({ state: "visible", timeout: 15000 });
  await page.locator("#backToSubjects").click();
  await page.locator("#subjectBrowser").waitFor({ state: "visible", timeout: 15000 });
  await page.evaluate(() => localStorage.clear()); // prevent the next certification smoke case from auto-restoring this test session
}

async function verifyQuickQuestion(certification, expectedCount, previewDrafts = false) {
  const previewQuery = previewDrafts ? "preview=drafts&" : "";
  await page.goto(baseUrl + "/fnp.html?" + previewQuery + "certification=" + certification, { waitUntil: "domcontentloaded" });
  await waitForBankCount(expectedCount);
  await page.locator('[data-mode="quick"]').click();
  await page.locator("#questionArea.active").waitFor({ timeout: 30000 });
  await page.locator(".option").first().click();
  await page.locator("#submit").click();
  await page.waitForFunction(() => {
    const feedback = document.querySelector("#feedback");
    return feedback && feedback.textContent.trim().length > 30;
  }, null, { timeout: 30000 });
  assert.ok(await page.locator("#next").isVisible(), certification + " feedback and next-question controls render");
  console.log(certification + ": question load and answer feedback passed");
}

try {
  const initialResponse = await page.goto(baseUrl + "/fnp.html?certification=aanpcb-fnp-c", { waitUntil: "domcontentloaded" });
  if (baseUrl === "https://preped.onrender.com") {
    const liveMarkup = await page.locator("html").evaluate(element => element.outerHTML);
    if (liveMarkup.includes("--focus:#286b96")) {
      const headers = initialResponse?.headers() || {};
      const csp = headers["content-security-policy"] || "";
      assert.ok(csp, "the new production release serves its Content Security Policy header");
      assert.match(csp, /script-src 'self'[^;]*'sha256-[^']+'/);
      assert.doesNotMatch(csp, /script-src[^;]*'unsafe-inline'/);
      for (const name of ["strict-transport-security", "x-content-type-options", "x-frame-options", "referrer-policy", "permissions-policy"]) {
        assert.ok(headers[name], "production response includes " + name);
      }
    }
  }
  await waitForBankCount(1093);
  assert.deepEqual(await subjectNames(), expectedFnp, "AANPCB displays its complete subject list without the content-plan panel");
  assert.equal(await page.locator("h2").filter({hasText:/content plan/i}).count(), 0);

  await page.locator("#examSelect").selectOption("ancc-fnp-bc");
  await waitForBankCount(1093);
  assert.deepEqual(await subjectNames(), expectedFnp, "ANCC selector updates to the shared FNP subject list");

  await page.locator("#examSelect").selectOption("cmc");
  await waitForBankCount(1030);
  assert.deepEqual(await subjectNames(), expectedCmc, "CMC selector updates to its four study domains");

  await page.locator("#examSelect").selectOption("barkley-prep");
  await waitForBankCount(553);
  const barkleySubjects = await subjectNames();
  assert.equal(barkleySubjects.length, 15, "Barkley exposes all 15 subjects without count ratios");

  await verifySubjectNavigation("aanpcb-fnp-c", 1093);
  await verifySubjectNavigation("ancc-fnp-bc", 1093);
  await verifySubjectNavigation("cmc", 1030);
  await verifySubjectNavigation("barkley-prep", 553);

  await verifyQuickQuestion("aanpcb-fnp-c", 1093);
  await verifyQuickQuestion("ancc-fnp-bc", 1093);
  await verifyQuickQuestion("cmc", 1030);
  await verifyQuickQuestion("barkley-prep", 553);

  if (baseUrl.includes("127.0.0.1")) {
    // CCRN remains draft-only: exercise it in local preview mode, never expose
    // draft content through the normal production route.
    await verifySubjectNavigation("ccrn-adult-direct-care", 600, true, expectedCcrn);
    await verifyQuickQuestion("ccrn-adult-direct-care", 600, true);
    const localCcrnAsset = await page.request.get(baseUrl + "/data/ccrn/questions.json");
    assert.equal(localCcrnAsset.status(), 200, "the explicit local preview build includes the CCRN question asset");
    const localCcrnPayload = await localCcrnAsset.json();
    assert.equal(localCcrnPayload.questions.length, 600, "the local preview asset contains exactly 600 CCRN questions");
    await page.evaluate(() => localStorage.clear());
    await page.goto(baseUrl + "/fnp.html?preview=drafts&certification=ccrn-adult-direct-care", { waitUntil: "domcontentloaded" });
    await waitForBankCount(600);
    await page.locator("#examSelect").selectOption("aanpcb-fnp-c");
    await waitForBankCount(1093);
    await page.locator("#examSelect").selectOption("ccrn-adult-direct-care");
    await waitForBankCount(600);
    await page.goto(baseUrl + "/fnp.html?preview=drafts", { waitUntil: "domcontentloaded" });
    await waitForBankCount(600);
    assert.equal(await page.locator("#examSelect").inputValue(), "ccrn-adult-direct-care",
      "the selected CCRN certification is restored after reload without a certification query parameter");
    await page.evaluate(() => localStorage.clear());
    await page.goto(baseUrl + "/fnp.html?certification=ccrn-adult-direct-care", { waitUntil: "networkidle" });
    assert.notEqual(await page.locator("#bankCount").textContent().then(value => value.trim()), "600",
      "the normal local route does not expose draft-only CCRN questions");
    assert.equal(await page.locator("#questionArea.active").count(), 0,
      "the normal local route cannot start a draft-only CCRN session");
    console.log("ccrn-adult-direct-care: preview, navigation, feedback, switching, persistence, and default release guard passed");
  } else {
    await page.evaluate(() => localStorage.clear());
    await page.goto(baseUrl + "/fnp.html?preview=drafts&certification=ccrn-adult-direct-care", { waitUntil: "networkidle" });
    assert.notEqual(await page.locator("#bankCount").textContent().then(value => value.trim()), "600",
      "the preview=drafts query cannot expose unreleased CCRN questions on the production host");
    const productionCcrnAsset = await page.request.get(baseUrl + "/data/ccrn/questions.json");
    assert.ok([403, 404].includes(productionCcrnAsset.status()),
      "the production static site does not publish the unreleased CCRN question JSON asset");
    console.log("ccrn-adult-direct-care: production preview query and direct JSON asset access did not expose the draft bank");
  }

  // Verify Graphite & Ice Blue dark mode toggles and persists across reloads.
  await page.goto(baseUrl + "/fnp.html?certification=aanpcb-fnp-c", { waitUntil: "domcontentloaded" });
  await waitForBankCount(1093);
  const themeToggle = page.locator("#themeToggle");
  assert.equal(await themeToggle.isVisible(), true, "the global theme toggle is visible");
  await themeToggle.click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
  await page.reload({ waitUntil: "domcontentloaded" });
  await waitForBankCount(1093);
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark", "dark mode persists after reload");
  await page.locator("#themeToggle").click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === "light");
  await page.reload({ waitUntil: "domcontentloaded" });
  await waitForBankCount(1093);
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light", "light mode persists after reload");

  // Verify that the primary study flow is fully keyboard-operable.
  await page.goto(baseUrl + "/fnp.html?certification=aanpcb-fnp-c", { waitUntil: "domcontentloaded" });
  await waitForBankCount(1093);
  const quickMode = page.locator('[data-mode="quick"]');
  await quickMode.focus();
  assert.equal(await quickMode.evaluate(element => element.tagName), "BUTTON");
  await page.keyboard.press("Enter");
  await page.locator("#questionArea.active").waitFor({ timeout: 30000 });
  const keyboardOption = page.locator(".option").first();
  await keyboardOption.focus();
  assert.equal(await keyboardOption.evaluate(element => element.tagName), "BUTTON");
  await page.keyboard.press("Enter");
  assert.match(await keyboardOption.getAttribute("class"), /selected/, "Enter selects the focused answer");
  await page.locator("#submit").focus();
  await page.keyboard.press("Enter");
  await page.locator("#feedback.show").waitFor({ timeout: 30000 });
  await page.locator("#next").focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.querySelector("#position")?.textContent?.trim().startsWith("2 /"));

  // Simulate blocked progress storage, verify the learner is informed, then
  // restore storage and verify the next answer persists and survives reload.
  const storagePage = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const storagePageErrors = [];
  storagePage.on("pageerror", error => storagePageErrors.push(error.message));
  const storageConsoleErrors = [];
  storagePage.on("console", message => { if (message.type() === "error") storageConsoleErrors.push(message.text()); });
  await storagePage.addInitScript(() => {
    const originalSetItem = Storage.prototype.setItem;
    let failProgressWrites = true;
    window.setPrepedProgressWriteFailure = value => { failProgressWrites = Boolean(value); };
    Storage.prototype.setItem = function(key, value) {
      if (failProgressWrites && key.startsWith("preped:fnp:v1:progress:")) {
        throw new Error("simulated storage quota failure");
      }
      return originalSetItem.call(this, key, value);
    };
  });
  try {
    await storagePage.goto(baseUrl + "/fnp.html?certification=aanpcb-fnp-c", { waitUntil: "domcontentloaded" });
    await waitForBankCountOn(storagePage, 1093);
    await storagePage.locator('[data-mode="quick"]').click();
    await storagePage.locator("#questionArea.active").waitFor({ timeout: 30000 });
    await storagePage.locator(".option").first().click();
    await storagePage.locator("#submit").click();
    await storagePage.waitForTimeout(100);
    assert.ok(storageConsoleErrors.some(message => /could not be saved/i.test(message)), "storage failures are logged without restoring the removed status banner");
    await storagePage.evaluate(() => window.setPrepedProgressWriteFailure(false));
    await storagePage.locator("#next").click();
    await storagePage.locator(".option").first().click();
    await storagePage.locator("#submit").click();
    await storagePage.waitForFunction(() => {
      const saved = JSON.parse(localStorage.getItem("preped:fnp:v1:progress:aanpcb-fnp-c") || "null");
      return saved?.attempts?.length === 1;
    });
    await storagePage.reload({ waitUntil: "domcontentloaded" });
    await waitForBankCountOn(storagePage, 1093);
    assert.equal(await storagePage.evaluate(() => {
      const saved = JSON.parse(localStorage.getItem("preped:fnp:v1:progress:aanpcb-fnp-c") || "null");
      return saved?.attempts?.length || 0;
    }), 1, "saved progress survives reload after storage recovers");
    assert.deepEqual(storagePageErrors, [], "storage failures are handled without uncaught browser errors");
  } finally {
    await storagePage.close();
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseUrl + "/fnp.html?certification=cmc", { waitUntil: "domcontentloaded" });
  await waitForBankCount(1030);
  const mobileLayoutFits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  assert.equal(mobileLayoutFits, true, "mobile layout has no horizontal page overflow");
  assert.deepEqual(pageErrors, [], "no uncaught browser page errors");
  console.log("Hosted preview smoke checks passed for FNP, CMC, Barkley, and mobile layout.");
} finally {
  await browser.close();
}

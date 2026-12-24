import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseUrl = (process.env.PREPED_URL || "https://preped-integration-preview.onrender.com").replace(/\/$/, "");
const candidateFeatures = !baseUrl.includes("preped.onrender.com");
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
const pageErrors = [];
page.on("pageerror", error => pageErrors.push(error.message));

const expectedFnp = ["Cardiovascular","Respiratory and Infectious Disease","Endocrine, Metabolic, and Hematology","Gastrointestinal and Hepatobiliary","Women's Health, Pregnancy, and Pediatrics","Neurology and Psychiatry","Musculoskeletal and Rheumatology","Renal and Genitourinary","Dermatology and HEENT","Geriatrics, Prevention, Professional Practice, and Mixed Cases","Advanced Pharmacology and Medication Safety","Integrated Multisystem Cases","Population Health, Screening, and Prevention"];
const expectedCmc = ["I. Cardiovascular Conditions","II. Non-Cardiovascular Conditions","III. Therapeutic Interventions","IV. Monitoring and Diagnostics"];

async function waitForBankCountOn(target, expected) {
  await target.waitForFunction(value => document.querySelector("#bankCount")?.textContent?.trim() === String(value), expected, { timeout: 120000 });
}
async function waitForBankCount(expected) {
  await waitForBankCountOn(page, expected);
}

async function assertVisibleTextContrast(target, label) {
  const failures = await target.evaluate(() => {
    const parse = value => {
      const match = value.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
      return match ? [Number(match[1]), Number(match[2]), Number(match[3]), match[4] === undefined ? 1 : Number(match[4])] : null;
    };
    const luminance = rgb => {
      const channels = rgb.slice(0, 3).map(value => {
        const v = value / 255;
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
    };
    const ratio = (a, b) => {
      const x = luminance(a), y = luminance(b);
      return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    };
    const selectors = ["body", ".brand", ".eyebrow", ".muted", ".mode", ".primary", ".secondary", ".pill", ".stem", ".option", ".feedback", ".timer", ".cat"];
    const failures = [];
    for (const selector of selectors) {
      const element = [...document.querySelectorAll(selector)].find(node => {
        const style = getComputedStyle(node), rect = node.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none";
      });
      if (!element) continue;
      const style = getComputedStyle(element);
      const foreground = parse(style.color);
      if (!foreground || foreground[3] < 0.99) continue;
      let node = element, background = null;
      while (node) {
        const candidate = parse(getComputedStyle(node).backgroundColor);
        if (candidate && candidate[3] > 0.01) { background = candidate; break; }
        node = node.parentElement;
      }
      if (!background || background[3] < 0.99) continue;
      const large = Number.parseFloat(style.fontSize) >= 24 || (Number.parseFloat(style.fontSize) >= 18.66 && Number(style.fontWeight) >= 700);
      const minimum = large ? 3 : 4.5;
      const actual = ratio(foreground, background);
      if (actual + 0.01 < minimum) failures.push({ selector, actual: Number(actual.toFixed(2)), required: minimum });
    }
    return failures;
  });
  assert.deepEqual(failures, [], label + " visible text meets sampled WCAG AA contrast thresholds");
}
async function subjectNames() {
  return page.locator("#categories .cat span").allTextContents();
}
async function verifySubjectNavigation(certification, expectedCount) {
  await page.goto(baseUrl + "/fnp.html?certification=" + certification, { waitUntil: "domcontentloaded" });
  await waitForBankCount(expectedCount);
  assert.equal(await page.locator("#contentPlanTitle").count(), 0, certification + " has no legacy content-plan panel");
  assert.equal(await page.locator("#presetTests").count(), 0, certification + " has no inherited focused-test catalog");
  assert.equal(await page.locator("#status").count(), 0, certification + " has no obsolete status banner");
  assert.equal(await page.locator("#bankLoadedMessage").count(), 0, certification + " has no bank-loaded message");
  assert.equal(await page.locator("#draftStatus").count(), 0, certification + " has no Barkley draft-status message");
  const subjects = page.locator("#categories .cat");
  const subjectCount = await subjects.count();
  assert.ok(subjectCount > 0, certification + " exposes subject buttons");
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

async function verifyQuickQuestion(certification, expectedCount) {
  const bankLoadStartedAt = Date.now();
  await page.goto(baseUrl + "/fnp.html?certification=" + certification, { waitUntil: "domcontentloaded" });
  await waitForBankCount(expectedCount);
  const bankReadyMs = Date.now() - bankLoadStartedAt;
  await assertVisibleTextContrast(page, certification + " light theme");
  assert.ok(bankReadyMs < 30000, certification + " question bank becomes ready within the 30-second load budget");
  console.log(certification + ": bank ready in " + bankReadyMs + "ms");
  await page.locator('[data-mode="quick"]').click();
  await page.locator("#questionArea.active").waitFor({ timeout: 30000 });
  await page.locator(".option").first().click();
  if (candidateFeatures) {
    assert.equal(await page.locator(".option").first().getAttribute("aria-pressed"), "true", certification + " exposes the selected answer state to assistive technology");
  }
  await page.locator("#submit").click();
  if (candidateFeatures) {
    assert.equal(await page.locator("#feedback").getAttribute("aria-live"), "polite", certification + " announces answer feedback to assistive technology");
  }
  await page.waitForFunction(() => {
    const feedback = document.querySelector("#feedback");
    return feedback && feedback.textContent.trim().length > 30;
  }, null, { timeout: 30000 });
  assert.ok(await page.locator("#next").isVisible(), certification + " feedback and next-question controls render");
  console.log(certification + ": question load and answer feedback passed");
}

try {
  await page.goto(baseUrl + "/fnp.html?certification=aanpcb-fnp-c", { waitUntil: "domcontentloaded" });
  await waitForBankCount(1093);
  if (candidateFeatures) {
    await page.locator('[data-mode="missed"]').click();
    assert.match(await page.locator("#appMessage").textContent(), /No eligible questions/, "empty Missed Questions explains why no session started");
    await page.locator('[data-mode="weakest"]').click();
    assert.match(await page.locator("#appMessage").textContent(), /Answer some questions first/, "Weakest Subject explains its attempt-history requirement");
    await page.locator("#conceptTerm").fill("");
    await page.locator('[data-mode="concept"]').click();
    assert.match(await page.locator("#appMessage").textContent(), /Enter a clinical concept/, "Concept Quiz explains its required search term");
  }
  const runtimeConsoleErrors = [];
  const failedRequests = [];
  page.on("console", message => { if (message.type() === "error") runtimeConsoleErrors.push(message.text()); });
  page.on("requestfailed", request => failedRequests.push({ url: request.url(), error: request.failure()?.errorText }));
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
  await assertVisibleTextContrast(page, "FNP-C dark theme");
  await page.locator("#themeToggle").click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === "light");
  await page.reload({ waitUntil: "domcontentloaded" });
  await waitForBankCount(1093);
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light", "light mode persists after reload");
  await assertVisibleTextContrast(page, "FNP-C light theme after reload");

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
  assert.deepEqual(runtimeConsoleErrors, [], "no unexpected browser console errors across certification views");
  assert.deepEqual(failedRequests, [], "no failed network requests across certification views");

  if (candidateFeatures) {
    // A failed initial FNP metadata fetch must be recoverable by changing views
    // and returning to either FNP certification.
    const fnpRecoveryPage = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    let failFnpMetadataOnce = true;
    await fnpRecoveryPage.route("**/data/fnp/metadata.json", async route => {
      if (failFnpMetadataOnce) {
        failFnpMetadataOnce = false;
        await route.fulfill({ status: 503, body: "simulated temporary metadata failure" });
        return;
      }
      await route.continue();
    });
    await fnpRecoveryPage.goto(baseUrl + "/fnp.html?certification=aanpcb-fnp-c", { waitUntil: "domcontentloaded" });
    await fnpRecoveryPage.waitForFunction(() => /Unable to load \.\/data\/fnp\/metadata\.json/.test(document.querySelector("#appMessage")?.textContent || ""));
    await fnpRecoveryPage.locator("#examSelect").selectOption("cmc");
    await waitForBankCountOn(fnpRecoveryPage, 1030);
    await fnpRecoveryPage.locator("#examSelect").selectOption("ancc-fnp-bc");
    await waitForBankCountOn(fnpRecoveryPage, 1093);
    await fnpRecoveryPage.locator('[data-mode="quick"]').click();
    await fnpRecoveryPage.locator("#questionArea.active").waitFor({ timeout: 30000 });
    assert.equal(await fnpRecoveryPage.locator("#position").textContent(), "1 / 10", "FNP question modes recover after a failed initial metadata request");
    await fnpRecoveryPage.close();
  
    // A transient bank-load failure must recover after selecting another view
    // and retrying the original certification.
    const recoveryPage = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    let failCmcOnce = true;
    await recoveryPage.route("**/content/cmc/batches/batch-001.json", async route => {
      if (failCmcOnce) {
        failCmcOnce = false;
        await route.fulfill({ status: 503, body: "simulated temporary CMC batch failure" });
        return;
      }
      await route.continue();
    });
    await recoveryPage.goto(baseUrl + "/fnp.html?certification=aanpcb-fnp-c", { waitUntil: "domcontentloaded" });
    await waitForBankCountOn(recoveryPage, 1093);
    await recoveryPage.locator("#examSelect").selectOption("cmc");
    await recoveryPage.waitForFunction(() => /Unable to load CMC batch 001/.test(document.querySelector("#appMessage")?.textContent || ""));
    await recoveryPage.locator("#examSelect").selectOption("aanpcb-fnp-c");
    await waitForBankCountOn(recoveryPage, 1093);
    await recoveryPage.locator('[data-mode="quick"]').click();
    await recoveryPage.locator("#questionArea.active").waitFor({ timeout: 30000 });
    assert.equal(await recoveryPage.locator("#position").textContent(), "1 / 10", "a successful certification switch clears a prior load error and restores study mode");
    await recoveryPage.locator("#exitSession").click();
    await recoveryPage.locator("#examSelect").selectOption("cmc");
    await waitForBankCountOn(recoveryPage, 1030);
    assert.equal(await recoveryPage.locator("#appMessage").textContent(), "", "a successful bank retry clears the load error");
    await recoveryPage.close();
  
    // A delayed failure from an abandoned certification request must not poison
    // the newly selected certification or leave its study modes disabled.
    const racePage = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    let delayedCmcAbort = false;
    await racePage.route("**/content/cmc/batches/batch-001.json", async route => {
      if (!delayedCmcAbort) {
        delayedCmcAbort = true;
        await new Promise(resolve => setTimeout(resolve, 600));
        await route.abort();
        return;
      }
      await route.continue();
    });
    await racePage.goto(baseUrl + "/fnp.html?certification=aanpcb-fnp-c", { waitUntil: "domcontentloaded" });
    await waitForBankCountOn(racePage, 1093);
    await racePage.locator("#examSelect").selectOption("cmc");
    await racePage.locator("#examSelect").selectOption("barkley-prep");
    await waitForBankCountOn(racePage, 553);
    await racePage.waitForTimeout(800);
    assert.equal(await racePage.locator("#examSelect").inputValue(), "barkley-prep", "a delayed CMC request cannot change the selected Barkley certification");
    assert.equal(await racePage.locator("#bankCount").textContent(), "553", "a delayed CMC request cannot overwrite the Barkley bank");
    assert.equal(await racePage.locator("#appMessage").textContent(), "", "an abandoned CMC request cannot show a stale load error");
    await racePage.locator('[data-mode="quick"]').click();
    await racePage.locator("#questionArea.active").waitFor({ timeout: 30000 });
    assert.equal(await racePage.locator("#position").textContent(), "1 / 10", "Barkley study modes remain usable after a stale request fails");
    await racePage.close();
  
  
  }

  console.log("Hosted preview smoke checks passed for FNP, CMC, Barkley, and mobile layout.");
} finally {
  await browser.close();
}

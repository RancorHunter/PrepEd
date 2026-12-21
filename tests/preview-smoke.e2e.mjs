import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseUrl = (process.env.PREPED_URL || "https://preped-integration-preview.onrender.com").replace(/\/$/, "");
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
const pageErrors = [];
page.on("pageerror", error => pageErrors.push(error.message));

const expectedFnp = ["128","84","96","102","133","84","75","84","74","41","58","59","66"];
const expectedCmc = ["211","216","453","145"];

async function waitForBankCount(expected) {
  await page.waitForFunction(value => document.querySelector("#bankCount")?.textContent?.trim() === String(value), expected, { timeout: 120000 });
}
async function categoryCounts() {
  return page.locator("#categories .cat b").allTextContents();
}
async function verifyQuickQuestion(certification, expectedCount) {
  await page.goto(baseUrl + "/fnp.html?certification=" + certification, { waitUntil: "domcontentloaded" });
  await waitForBankCount(expectedCount);
  await page.locator('[data-mode="quick"]').click();
  await page.locator("#questionArea.active").waitFor({ timeout: 30000 });
  await page.locator("#options .option").first().click();
  await page.locator("#submit").click();
  await page.waitForFunction(() => {
    const feedback = document.querySelector("#feedback");
    return feedback && feedback.textContent.trim().length > 30;
  }, null, { timeout: 30000 });
  assert.ok(await page.locator("#next").isVisible(), certification + " feedback and next-question controls render");
  console.log(certification + ": question load and answer feedback passed");
}

try {
  await page.goto(baseUrl + "/fnp.html?certification=aanpcb-fnp-c", { waitUntil: "domcontentloaded" });
  await waitForBankCount(1065);
  assert.deepEqual(await categoryCounts(), expectedFnp, "AANPCB content plan displays complete FNP inventory totals");
  assert.equal(await page.locator("#contentPlanNote").isVisible(), true);

  await page.locator("#examSelect").selectOption("ancc-fnp-bc");
  await waitForBankCount(1065);
  assert.deepEqual(await categoryCounts(), expectedFnp, "ANCC selector updates while preserving complete FNP inventory totals");

  await page.locator("#examSelect").selectOption("cmc");
  await waitForBankCount(1025);
  assert.deepEqual(await categoryCounts(), expectedCmc, "CMC selector updates to actual AACN domain counts");

  await page.locator("#examSelect").selectOption("barkley-prep");
  await waitForBankCount(550);
  const barkleyCounts = (await categoryCounts()).map(value => Number(value));
  assert.ok(barkleyCounts.length > 0 && barkleyCounts.every(Number.isFinite));
  assert.equal(barkleyCounts.reduce((sum, value) => sum + value, 0), 550, "Barkley subject totals reconcile to the loaded bank");

  await verifyQuickQuestion("aanpcb-fnp-c", 1065);
  await verifyQuickQuestion("ancc-fnp-bc", 1065);
  await verifyQuickQuestion("cmc", 1025);
  await verifyQuickQuestion("barkley-prep", 550);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseUrl + "/fnp.html?certification=cmc", { waitUntil: "domcontentloaded" });
  await waitForBankCount(1025);
  const mobileLayoutFits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  assert.equal(mobileLayoutFits, true, "mobile layout has no horizontal page overflow");
  assert.deepEqual(pageErrors, [], "no uncaught browser page errors");
  console.log("Hosted preview smoke checks passed for FNP, CMC, Barkley, and mobile layout.");
} finally {
  await browser.close();
}

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildCoverageReport } from "../scripts/audit-cmc-blueprint-coverage.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = relative => JSON.parse(fs.readFileSync(path.join(root, relative), "utf8"));

test("CMC blueprint reflects the current AACN test plan and topic hierarchy", () => {
  const blueprint = read("data/cmc/blueprint.json");
  assert.equal(blueprint.source.effectiveDate, "2026-11-19");
  assert.equal(blueprint.source.url, "https://www.aacn.org/~/media/aacn-website/certification/get-certified/cmc-test-plan.pdf");
  assert.equal(blueprint.topicAreas.length, 17);
  assert.ok(blueprint.testableNursingActions.recognizeAndManage.includes("Oxygen therapy delivery devices"));
  assert.ok(blueprint.testableNursingActions.recognizeAndManage.includes("Thoracentesis"));
});

test("CMC bank covers newly explicit 2026 blueprint topics", () => {
  const questions = [];
  for (let number = 1; number <= 21; number++) {
    const batch = read("content/cmc/batches/batch-" + String(number).padStart(3, "0") + ".json");
    questions.push(...(Array.isArray(batch) ? batch : batch.questions));
  }
  const report = buildCoverageReport(questions);
  assert.equal(report.questionCount, 1029);
  assert.deepEqual(report.gaps, []);
});

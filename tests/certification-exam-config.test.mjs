import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { allocateDomainQuotas } from "../js/exam-engine.js";

async function readBlueprint(file) {
  return JSON.parse(await readFile(new URL("../data/fnp/blueprints/" + file, import.meta.url), "utf8"));
}

test("AANPCB FNP-C mock exam uses 150 items, 135 scored, 15 pretest, and 180 minutes", async () => {
  const blueprint = await readBlueprint("aanpcb-fnp-c.json");
  assert.deepEqual(blueprint.exam, { totalItems: 150, scoredItems: 135, pretestItems: 15, durationMinutes: 180 });
  assert.equal(blueprint.domains.reduce((sum, domain) => sum + domain.scoredItems, 0), 135);
  assert.equal(blueprint.ageDistribution.reduce((sum, age) => sum + age.scoredItems, 0), 135);
});

test("ANCC FNP-BC mock exam uses 175 items, 150 scored, 25 pretest, and 210 minutes", async () => {
  const blueprint = await readBlueprint("ancc-fnp-bc.json");
  assert.deepEqual(blueprint.exam, { totalItems: 175, scoredItems: 150, pretestItems: 25, durationMinutes: 210 });
  assert.equal(blueprint.domains.reduce((sum, domain) => sum + domain.scoredItems, 0), 150);
});

test("CMC core blueprint includes all 1,029 questions and all former supplemental IDs", async () => {
  const blueprint = JSON.parse(await readFile(new URL("../data/cmc/blueprint.json", import.meta.url), "utf8"));
  assert.equal(blueprint.questionBank.coreQuestions, 1029);
  assert.equal(blueprint.questionBank.supplementalQuestions, 0);
  assert.equal(blueprint.questionBank.supplementalExcludedFromBlueprint, false);
  assert.equal(blueprint.domains.reduce((sum, domain) => sum + domain.bankQuestions, 0), 1029);
  assert.equal(blueprint.domains.reduce((sum, domain) => sum + domain.scoredItems, 0), 1000);
  assert.deepEqual(blueprint.domains.map(domain => domain.publishedPercent), [21, 21, 44, 14]);
  assert.deepEqual(blueprint.domains.map(domain => domain.bankQuestions), [209, 209, 460, 151]);
  assert.deepEqual(allocateDomainQuotas(blueprint.domains, 75), {
    "cardiovascular-conditions": 16,
    "non-cardiovascular-conditions": 16,
    "therapeutic-interventions": 33,
    "monitoring-and-diagnostics": 10
  });
});

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { allocateDomainQuotas } from "../js/exam-engine.js";
import { scoreAttempt } from "../js/question-engine.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = p => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const sum = items => items.reduce((n, item) => n + item.scoredItems, 0);

test("planned category allocation totals 1,000 across 13 categories", () => {
  const metadata = read("data/fnp/metadata.json");
  assert.equal(metadata.categories.length, 13);
  assert.equal(metadata.categories.reduce((n, c) => n + c.targetCount, 0), 1000);
  for (const category of metadata.categories) assert.ok(fs.existsSync(path.join(root, category.file)));
});

test("AANPCB blueprint totals 135 scored and 150 total items", () => {
  const blueprint = read("data/fnp/blueprints/aanpcb-fnp-c.json");
  assert.equal(sum(blueprint.domains), 135);
  assert.equal(sum(blueprint.ageDistribution), 135);
  assert.equal(blueprint.exam.totalItems, 150);
  assert.equal(blueprint.exam.pretestItems, 15);
});

test("current ANCC blueprint totals 150 scored and 175 total items", () => {
  const blueprint = read("data/fnp/blueprints/ancc-fnp-bc.json");
  assert.equal(sum(blueprint.domains), 150);
  assert.deepEqual(blueprint.domains.map(x => x.scoredItems), [26, 25, 29, 50, 20]);
  assert.equal(blueprint.exam.totalItems, 175);
  assert.equal(blueprint.exam.pretestItems, 25);
});

test("largest-remainder domain allocation preserves requested count", () => {
  assert.deepEqual(allocateDomainQuotas([
    { id: "one", scoredItems: 2 }, { id: "two", scoredItems: 1 }, { id: "three", scoredItems: 1 }
  ], 10), { one: 5, two: 3, three: 2 });
});

test("all authored questions have unique IDs and file-matching subject taxonomy", () => {
  const metadata = read("data/fnp/metadata.json"), ids = new Set();
  for (const category of metadata.categories) {
    const questions = read(category.file);
    assert.ok(Array.isArray(questions));
    for (const question of questions) {
      assert.match(question.questionId, /^FNP-[A-Z0-9-]+-[0-9]{4}$/);
      assert.ok(!ids.has(question.questionId), "duplicate " + question.questionId);
      ids.add(question.questionId);
      assert.equal(question.taxonomy.subjectId, category.id);
    }
  }
});

test("scoreAttempt calculates raw practice score and preserves unanswered items", () => {
  const items = [
    { questionId: "Q1", correctOptionId: "B" },
    { questionId: "Q2", correctOptionId: "A" }
  ];
  const score = scoreAttempt(items, { Q1: "B" });
  assert.equal(score.correct, 1);
  assert.equal(score.incorrect, 1);
  assert.equal(score.percent, 50);
  assert.equal(score.outcomes[1].selectedOptionId, null);
});

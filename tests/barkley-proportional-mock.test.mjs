import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildProportionalMockExam } from "../js/exam-engine.js";
import { getBarkleySubjectCategories } from "../js/barkley-subjects.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const questions = Array.from({ length: 13 }, (_, index) =>
  JSON.parse(fs.readFileSync(path.join(root, "data/barkley/batches", "batch-" + String(index + 1).padStart(2, "0") + ".json"), "utf8"))
).flat();
const subjects = getBarkleySubjectCategories(questions);
function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

test("Barkley proportional mock allocation uses actual bank counts and totals exactly 100", () => {
  const mock = buildProportionalMockExam(questions, subjects, { random: seeded(1) });
  assert.equal(questions.length, 553);
  assert.equal(mock.totalItems, 100);
  assert.equal(mock.items.length, 100);
  assert.equal(mock.scoredItems, 100);
  assert.equal(mock.simulatedPretestItems, 0);
  assert.equal(mock.durationMinutes, 100, "Barkley mock exam is timed for 100 minutes");
  assert.equal(mock.subjectDistribution.reduce((sum, item) => sum + item.bankCount, 0), 553);
  assert.equal(mock.subjectDistribution.reduce((sum, item) => sum + item.mockCount, 0), 100);
  assert.deepEqual(mock.subjectDistribution.map(item => item.bankCount), [54, 23, 29, 26, 29, 25, 26, 32, 48, 61, 47, 39, 29, 45, 40], "subject inventory totals match the audited Barkley taxonomy");
  const expectedCounts = [10, 4, 5, 5, 5, 5, 5, 6, 9, 11, 8, 7, 5, 8, 7];
  assert.deepEqual(mock.subjectDistribution.map(item => item.mockCount), expectedCounts,
    "the 100 questions follow each section's share of the 553-question Barkley bank using largest-remainder rounding");
  for (const subject of mock.subjectDistribution) {
    const expected = questions.filter(question => question.taxonomy.subjectId === subject.id).length;
    assert.equal(subject.bankCount, expected, subject.id + " bank count");
    assert.equal(subject.percentage, Math.round(expected / 553 * 10000) / 100, subject.id + " percentage");
    assert.ok(subject.mockCount >= 1, subject.id + " must be represented");
  }
});

test("each Barkley mock contains 100 distinct eligible source questions with the allocated subject mix", () => {
  const mock = buildProportionalMockExam(questions, subjects, { random: seeded(42) });
  const ids = mock.items.map(item => item.question.questionId);
  assert.equal(new Set(ids).size, 100);
  const bankIds = new Set(questions.map(question => question.questionId));
  assert.ok(ids.every(id => bankIds.has(id)));
  for (const subject of mock.subjectDistribution) {
    assert.equal(mock.items.filter(item => item.question.taxonomy.subjectId === subject.id).length, subject.mockCount, subject.id);
  }
  assert.deepEqual(mock.items.map(item => item.position), Array.from({ length: 100 }, (_, index) => index + 1));
  assert.ok(mock.items.every(item => item.scoring === "scored"));
});

test("Barkley mock selections and order can vary between exam starts", () => {
  const first = buildProportionalMockExam(questions, subjects, { random: seeded(7) });
  const second = buildProportionalMockExam(questions, subjects, { random: seeded(8) });
  assert.notDeepEqual(
    first.items.map(item => item.question.questionId),
    second.items.map(item => item.question.questionId)
  );
});

test("Barkley proportional allocator rejects duplicate IDs, missing subjects, and unrepresentable sections", () => {
  assert.throws(() => buildProportionalMockExam([questions[0], questions[0]], subjects), /duplicate question ID/);
  assert.throws(() => buildProportionalMockExam([{ ...questions[0], taxonomy: { subjectId: "unknown" } }], subjects), /unrecognized subject/);
  const skewed = Array.from({ length: 100 }, (_, index) => ({
    ...questions[0],
    questionId: "SKEW-" + index,
    taxonomy: { subjectId: index === 0 ? "cardiovascular" : "dermatology" }
  }));
  assert.throws(() => buildProportionalMockExam(skewed, [
    { id: "cardiovascular", label: "Cardiovascular" },
    { id: "dermatology", label: "Dermatology" }
  ], { totalItems: 2 }), /cannot represent every Barkley subject/);
});

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { filterQuestions } from "../js/question-engine.js";
import { BARKLEY_SUBJECTS, getBarkleySubjectCategories, getBarkleySubjectQuestions } from "../js/barkley-subjects.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const questions = Array.from({ length: 11 }, (_, index) =>
  JSON.parse(fs.readFileSync(path.join(root, "data/barkley/batches", "batch-" + String(index + 1).padStart(2, "0") + ".json"), "utf8"))
).flat();

test("Barkley subject navigation always exposes all 15 named subjects, including zero-count subjects", () => {
  const categories = getBarkleySubjectCategories(questions);
  assert.equal(BARKLEY_SUBJECTS.length, 15);
  assert.deepEqual(categories.map(({ id }) => id), BARKLEY_SUBJECTS.map(({ id }) => id));
  assert.equal(categories.reduce((sum, category) => sum + category.authoredCount, 0), 541);
});

test("Barkley subject counts and selected-subject results match the actual bank", () => {
  const categories = getBarkleySubjectCategories(questions);
  for (const category of categories) {
    const direct = getBarkleySubjectQuestions(questions, category.id);
    const filtered = filterQuestions(questions.map(question => ({
      ...question, reviewStatus: "draft"
    })), { examId: "barkley-prep", reviewStatuses: ["draft"], subjectIds: [category.id] });
    assert.equal(direct.length, category.authoredCount, category.id + " direct count");
    assert.deepEqual(new Set(filtered.map(question => question.questionId)), new Set(direct.map(question => question.questionId)), category.id + " filter results");
  }
});

test("Barkley subject navigation rejects invalid or inconsistent subject mappings", () => {
  const invalid = [{ questionId: "BARKLEY-TEST", taxonomy: { subjectId: "not-a-subject" }, examMappings: { barkleyPrep: { eligible: true, contentDomain: "not-a-subject" } } }];
  assert.throws(() => getBarkleySubjectCategories(invalid), /invalid subject/);
  const mismatch = [{ questionId: "BARKLEY-TEST", taxonomy: { subjectId: "cardiovascular" }, examMappings: { barkleyPrep: { eligible: true, contentDomain: "respiratory-infectious" } } }];
  assert.throws(() => getBarkleySubjectCategories(mismatch), /mapping mismatch/);
});

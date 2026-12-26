import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { loadCcrnQuestionBank } from "../js/ccrn-question-adapter.js";

const bankPath = path.resolve("data/ccrn/questions.json");
const payload = JSON.parse(fs.readFileSync(bankPath, "utf8"));
const fetchImpl = async () => ({ ok: true, json: async () => payload });

test("integrated CCRN runtime bank contains 600 sequential draft questions", async () => {
  const bank = await loadCcrnQuestionBank({
    fetchImpl,
    expectedCount: 600,
    reviewStatuses: ["draft_needs_evidence_based_verification"]
  });
  assert.equal(bank.length, 600);
  assert.equal(bank[0].questionId, "CCRN-ADULT-0001");
  assert.equal(bank[599].questionId, "CCRN-ADULT-0600");
  assert.ok(bank.every(question => question.reviewStatus === "draft_needs_evidence_based_verification"));
  const pulmonaryEdema = bank.find(question => question.questionId === "CCRN-ADULT-0075");
  assert.equal(pulmonaryEdema.taxonomy.subtopic, "Hypertensive emergency with acute pulmonary edema");
  assert.match(pulmonaryEdema.taxonomy.learningObjective, /acute pulmonary edema.*hypertensive target-organ injury/i);
  const stableAvBlock = bank.find(question => question.questionId === "CCRN-ADULT-0041");
  assert.match(stableAvBlock.clinicalPearl, /perfusion.*continuous ECG.*pacing capability/i);
  assert.match(stableAvBlock.taxonomy.learningObjective, /perfusing 2:1 AV block/i);
});

test("unverified CCRN runtime questions are rejected by default release loading", async () => {
  await assert.rejects(loadCcrnQuestionBank({ fetchImpl, expectedCount: 600 }), /not eligible for the current review status/);
});

test("integrated CCRN runtime bank has a balanced answer key and mapped distractors", async () => {
  const bank = await loadCcrnQuestionBank({
    fetchImpl,
    expectedCount: 600,
    reviewStatuses: ["draft_needs_evidence_based_verification"]
  });
  const counts = bank.reduce((out, question) => {
    out[question.correctOptionId] += 1;
    assert.equal(question.rationale.distractors.length, 3);
    assert.ok(question.rationale.distractors.every(item => item.optionId !== question.correctOptionId));
    return out;
  }, { A: 0, B: 0, C: 0, D: 0 });
  assert.deepEqual(counts, { A: 150, B: 150, C: 150, D: 150 });
});

test("runtime bank exactly matches the 51 authoritative section batches", () => {
  const sectionDir = path.resolve("data/ccrn/sections");
  const sourceQuestions = fs.readdirSync(sectionDir)
    .filter(file => file.endsWith(".json"))
    .flatMap(file => JSON.parse(fs.readFileSync(path.join(sectionDir, file), "utf8")).questions);
  assert.equal(sourceQuestions.length, 600);
  const runtimeById = new Map(payload.questions.map(question => [question.questionId, question]));
  assert.equal(runtimeById.size, 600);
  for (const sourceQuestion of sourceQuestions) {
    assert.deepEqual(runtimeById.get(sourceQuestion.questionId), sourceQuestion, sourceQuestion.questionId + " differs from runtime bank");
  }
});

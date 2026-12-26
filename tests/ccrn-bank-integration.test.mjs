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

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = path => JSON.parse(fs.readFileSync(new URL(path, import.meta.url), "utf8"));
const required = ["questionId", "certificationApplicability", "reviewDisposition", "originalReviewFindings", "correctnessAssessment", "rationaleAssessment", "distractorAssessments", "referenceVerification", "blueprintAlignment", "duplicateScreening", "difficultyAndConstruction", "formattingAndCompleteness", "corrections", "outstandingIssues"];

test("FNP expanded audit register covers each shared question once and both certification blueprints", () => {
  const register = read("../data/audits/fnp-individual-audit-register.json");
  assert.equal(register.sourceQuestionCount, 1086);
  assert.equal(register.records.length, 1086);
  assert.equal(new Set(register.records.map(q => q.questionId)).size, 1086);
  for (const q of register.records) {
    for (const key of required) assert.ok(Object.hasOwn(q, key), q.questionId + " missing " + key);
    assert.deepEqual(q.certificationApplicability, ["aanpcb-fnp-c", "ancc-fnp-bc"]);
    assert.equal(q.reviewDisposition, "FURTHER_REVIEW_REQUIRED");
    assert.ok(q.blueprintAlignment.aanpcb && q.blueprintAlignment.ancc);
  }
});

test("CMC expanded audit register covers all 1,026 unique questions", () => {
  const register = read("../data/audits/cmc-individual-audit-register.json");
  assert.equal(register.sourceQuestionCount, 1026);
  assert.equal(register.records.length, 1026);
  assert.equal(new Set(register.records.map(q => q.questionId)).size, 1026);
  for (const q of register.records) {
    for (const key of required) assert.ok(Object.hasOwn(q, key), q.questionId + " missing " + key);
    assert.deepEqual(q.certificationApplicability, ["cmc"]);
    assert.equal(q.reviewDisposition, "FURTHER_REVIEW_REQUIRED");
  }
});

test("Barkley expanded register preserves the prior audit and tracks all 550 questions", () => {
  const register = read("../data/audits/barkley-expanded-audit-register.json");
  assert.equal(register.records.length, 550);
  assert.equal(new Set(register.records.map(q => q.questionId)).size, 550);
  for (const q of register.records) {
    assert.ok(q.priorAudit && q.priorAudit.disposition);
    assert.ok(q.expandedReview && q.outstandingIssues.length);
    assert.equal(q.reviewDisposition, "FURTHER_REVIEW_REQUIRED");
  }
});

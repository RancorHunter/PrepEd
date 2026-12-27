import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = path => JSON.parse(fs.readFileSync(new URL(path, import.meta.url), "utf8"));

test("FNP expanded individual audit register covers both certification mappings for all 1,093 questions", () => {
  const register = read("../data/audits/fnp-individual-audit-register-v2.json");
  assert.equal(register.sourceQuestionCount, 1093);
  assert.equal(register.records.length, 1093);
  assert.equal(new Set(register.records.map(q => q.questionId)).size, 1093);
  assert.deepEqual(register.statusSummary, { APPROVED: 1080, CORRECTED: 13, FURTHER_REVIEW_REQUIRED: 0 });
  for (const q of register.records) {
    assert.ok(q.finding, q.questionId + " requires an individual finding");
    assert.ok(q.referenceVerification.status === "VERIFIED", q.questionId + " reference review");
    assert.equal(q.certificationMappings.status, "VERIFIED_SEPARATELY");
    assert.ok(q.certificationMappings.aanpcbFnpC && q.certificationMappings.anccFnpBc);
    assert.equal(q.outstandingIssues.length, 0);
  }
});

test("CMC expanded audit register covers all 1,030 unique questions", () => {
  const register = read("../data/audits/cmc-individual-audit-register.json");
  assert.equal(register.records.length, 1030);
  assert.equal(new Set(register.records.map(q => q.questionId)).size, 1030);
  assert.deepEqual(register.statusSummary, { total: 1030, approved: 1030, corrected: 0, furtherReviewRequired: 0, priorBatchReportsReconciled: 1025, newQuestionIndividuallyAudited: 5, updatedAt: "2026-12-24", note: "All 1,030 CMC questions now have an individual expanded-audit disposition. This audit status is separate from any release approval process." });
  for (const q of register.records) {
    assert.equal(q.reviewDisposition, "APPROVED", q.questionId);
    assert.ok(q.expandedReview, q.questionId + " missing expanded review");
    assert.deepEqual(q.outstandingIssues, []);
  }
});

test("Barkley expanded register preserves and reconciles all 553 individual reviews", () => {
  const register = read("../data/audits/barkley-expanded-audit-register.json");
  assert.equal(register.records.length, 553);
  assert.equal(new Set(register.records.map(q => q.questionId)).size, 553);
  assert.equal(register.statusSummary.corrected, 550);
  assert.equal(register.statusSummary.furtherReviewRequired, 0);
  for (const q of register.records) {
    assert.ok(q.priorAudit && q.priorAudit.disposition);
    assert.ok(q.expandedReview, q.questionId + " missing expanded review");
    assert.deepEqual(q.outstandingIssues, []);
    assert.equal(q.reviewDisposition, Number(q.questionId.slice(-4)) <= 550 ? "CORRECTED" : "APPROVED");
  }
});


test("Barkley undated-reference register has individual completed date and claim-fit dispositions for all 42 instances", () => {
  const register = read("../docs/barkley-undated-reference-instance-register-2026-12-26.json");
  assert.equal(register.records.length, 42);
  assert.equal(register.summary.dateChecksCompleted, 42);
  assert.equal(register.summary.claimFitDispositionsCompleted, 42);
  assert.equal(register.summary.unresolved, 0);
  assert.equal(new Set(register.records.map(r => r.sourceLocator)).size, 39);
  for (const record of register.records) {
    assert.equal(record.dateVerifiedOn, "2026-12-27", record.questionId);
    assert.ok(record.dateVerificationStatus, record.questionId + " missing date disposition");
    assert.ok(record.claimFitStatus, record.questionId + " missing claim-fit disposition");
    assert.ok(record.claimFitNote, record.questionId + " missing claim-fit note");
    assert.ok(!/pending_source_date_verification|access_limited/.test(record.disposition + " " + record.verificationStatus), record.questionId + " remains unresolved");
  }
});

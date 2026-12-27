import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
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
  const cardiovascular = bank.filter(question => question.taxonomy.subjectId === "cardiovascular");
  assert.equal(cardiovascular.length, 78);
  assert.ok(cardiovascular.every(question => !/^Recognize cardiovascular deterioration and prioritize evidence-based nursing assessment and intervention/i.test(question.taxonomy.learningObjective)), "cardiovascular learning objectives must be item-specific");
  const pulmonaryEdema = bank.find(question => question.questionId === "CCRN-ADULT-0075");
  assert.equal(pulmonaryEdema.taxonomy.subtopic, "Hypertensive emergency with acute pulmonary edema");
  assert.match(pulmonaryEdema.taxonomy.learningObjective, /acute pulmonary edema.*hypertensive target-organ injury/i);
  const stableAvBlock = bank.find(question => question.questionId === "CCRN-ADULT-0041");
  assert.match(stableAvBlock.clinicalPearl, /perfusing patient.*continuous ECG.*pacing capability/i);
  assert.match(stableAvBlock.taxonomy.learningObjective, /perfusing 2:1 AV block/i);
  for (const id of ["CCRN-ADULT-0003", "CCRN-ADULT-0012"]) {
    const question = bank.find(item => item.questionId === id);
    assert.ok(question.references.some(reference => reference.url === "https://doi.org/10.1016/j.jacc.2025.02.018"));
    assert.ok(question.references.every(reference => reference.year !== 2017));
  }
  const nivFailure = bank.find(question => question.questionId === "CCRN-ADULT-0013");
  assert.ok(nivFailure.references.some(reference => reference.url === "https://doi.org/10.1093/ajrccm/aamag302"));
  assert.ok(nivFailure.references.every(reference => reference.year !== 2017));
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

test("renal AKI distractor explanation and RRT clinical pearl remain aligned", () => {
  const aki = payload.questions.find(q => q.questionId === "CCRN-ADULT-0166");
  const obstruction = aki.rationale.distractors.find(item => item.optionId === "D");
  assert.match(obstruction.whyIncorrect, /postrenal obstruction.*ureteral stone/i);
  assert.doesNotMatch(obstruction.whyIncorrect, /central DI/i);
  const rrt = payload.questions.find(q => q.questionId === "CCRN-ADULT-0218");
  assert.match(rrt.clinicalPearl, /refractory pulmonary edema.*persistent hyperkalemia/i);
  assert.match(rrt.clinicalPearl, /hemodynamic instability/i);
  assert.doesNotMatch(rrt.clinicalPearl, /suprapubic fullness|bladder volume/i);
  assert.equal(Object.hasOwn(rrt, "pearl"), false);
});

test("CCRN clinical-review ledger has a completed outcome for all 600 questions", () => {
  const ledger = JSON.parse(fs.readFileSync(path.resolve("data/ccrn/clinical-quality-review-ledger.json"), "utf8"));
  const runtimeRaw = fs.readFileSync(bankPath, "utf8");
  const runtimeGitBlobSha = createHash("sha1")
    .update(`blob ${Buffer.byteLength(runtimeRaw)}\0`)
    .update(runtimeRaw)
    .digest("hex");
  assert.equal(ledger.bankBlobSha, runtimeGitBlobSha, "clinical-review ledger must identify the exact current runtime bank blob");
  assert.equal(ledger.questions.length, 600);
  const outcomes = ledger.questions.reduce((counts, question) => {
    counts[question.clinicalReviewOutcome] = (counts[question.clinicalReviewOutcome] || 0) + 1;
    return counts;
  }, {});
  assert.deepEqual(outcomes, {
    retained_after_editorial_review: 472,
    revised_and_rechecked: 128
  });
  assert.ok(ledger.questions.every(question => question.clinicalEditorialReview === "complete"));
  assert.ok(ledger.questions.every(question => question.referenceClaimReview === "complete"));
});


test("publisher-reconciled CCRN sources replace archived or superseded references", () => {
  const byId = new Map(payload.questions.map(question => [question.questionId, question]));
  const myxedema = "https://doi.org/10.1530/ETJ-26-0044";
  const thyroidStorm = "https://doi.org/10.1530/ETJ-26-0043";
  const q0199 = byId.get("CCRN-ADULT-0199");
  const q0255 = byId.get("CCRN-ADULT-0255");
  const q0254 = byId.get("CCRN-ADULT-0254");
  assert.ok(q0199.references.some(reference => reference.url === myxedema));
  assert.ok(q0255.references.some(reference => reference.url === myxedema));
  assert.ok(q0254.references.some(reference => reference.url === thyroidStorm));
  for (const id of ["CCRN-ADULT-0199", "CCRN-ADULT-0255"]) {
    assert.ok(byId.get(id).references.every(reference => !/2014.*hypothyroidism/i.test(reference.title)));
  }
  assert.ok(q0254.references.every(reference => reference.year >= 2026));
  const dialysis = byId.get("CCRN-ADULT-0209");
  assert.match(dialysis.stem, /catheter hub and dialysis circuit/i);
  assert.ok(dialysis.references.some(reference => reference.url.includes("kidney.org") && reference.title.includes("KDOQI")));
  assert.equal(dialysis.references.length, 1);
  assert.ok(dialysis.references.every(reference => !reference.url.includes("1093/cid/cis803")));
  const capShock = byId.get("CCRN-ADULT-0095");
  assert.equal(capShock.references.length, 1);
  assert.ok(capShock.references[0].title.includes("Surviving Sepsis Campaign") && capShock.references[0].year === 2026);
  assert.ok(!capShock.references.some(reference => /pneumonia/i.test(reference.title)));
});


test("clinical-quality ledger accounts for every runtime reference instance", () => {
  const ledgerPath = path.resolve("data/ccrn/clinical-quality-review-ledger.json");
  const ledger = JSON.parse(fs.readFileSync(ledgerPath, "utf8"));
  assert.equal(ledger.questions.length, payload.questions.length);
  const ledgerById = new Map(ledger.questions.map(question => [question.questionId, question]));
  let totalReferences = 0;
  for (const question of payload.questions) {
    const reviewed = ledgerById.get(question.questionId);
    assert.ok(reviewed, `missing ledger record for ${question.questionId}`);
    const runtimeUrls = question.references.map(reference => reference.url).sort();
    const ledgerUrls = reviewed.references.map(reference => reference.url).sort();
    assert.deepEqual(ledgerUrls, runtimeUrls, `reference inventory mismatch for ${question.questionId}`);
    totalReferences += runtimeUrls.length;
  }
  assert.equal(ledger.referenceInstanceCount, totalReferences);
  assert.equal(ledger.uniqueReferenceUrlCount, new Set(payload.questions.flatMap(q => q.references.map(r => r.url))).size);
  const bankBytes = fs.readFileSync(bankPath);
  const blobHeader = Buffer.from(`blob ${bankBytes.length}\0`);
  const bankBlobSha = createHash("sha1").update(Buffer.concat([blobHeader, bankBytes])).digest("hex");
  assert.equal(ledger.bankBlobSha, bankBlobSha);
});

test("every CCRN reference has complete identity, claim-fit, currency, and verification evidence", () => {
  const ledger = JSON.parse(fs.readFileSync(path.resolve("data/ccrn/clinical-quality-review-ledger.json"), "utf8"));
  const references = ledger.questions.flatMap(question => question.references || []);
  assert.equal(references.length, 740);
  for (const reference of references) {
    for (const field of ["sourceIdentityStatus", "claimSupportStatus", "currencyStatus", "verificationBasis", "verificationNote"]) {
      assert.equal(typeof reference[field], "string", `${reference.url} missing ${field}`);
      assert.ok(reference[field].trim(), `${reference.url} has empty ${field}`);
    }
  }

  const capReference = ledger.questions.find(question => question.questionId === "CCRN-ADULT-0149")
    .references.find(reference => reference.url === "https://doi.org/10.1164/rccm.202507-1692ST");
  assert.match(capReference.verificationNote, /severe CAP/i);
  assert.match(capReference.verificationNote, /corticosteroids/i);
  assert.doesNotMatch(capReference.verificationNote, /Surviving Sepsis Campaign/i);

  const sepsisReference = ledger.questions.find(question => question.questionId === "CCRN-ADULT-0095")
    .references.find(reference => reference.url.includes("surviving-sepsis-campaign-international-guidelines"));
  assert.match(sepsisReference.verificationNote, /Surviving Sepsis Campaign/i);
});

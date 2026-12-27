import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = path => JSON.parse(fs.readFileSync(new URL(path, import.meta.url), "utf8"));

test("Barkley undated-reference register maps exactly to all current bank citations", () => {
  const questions = Array.from({ length: 13 }, (_, index) => {
    const batch = read(`../data/barkley/batches/batch-${String(index + 1).padStart(2, "0")}.json`);
    return batch.questions || batch;
  }).flat();

  const references = questions.flatMap(question =>
    (question.references || []).map((referenceText, referenceIndex) => ({
      questionId: question.questionId,
      referenceIndex,
      referenceText
    }))
  );
  const undated = references.filter(reference => !/\b(?:19|20)\d{2}\b/.test(reference.referenceText));
  const register = read("../docs/barkley-undated-reference-instance-register-2026-12-26.json");

  assert.equal(questions.length, 553);
  assert.equal(references.length, 774);
  assert.equal(undated.length, 42);
  assert.equal(register.records.length, 42);
  assert.equal(register.summary.totalUndatedInstances, 42);
  assert.equal(register.summary.dateChecksCompleted, 42);
  assert.equal(register.summary.claimFitDispositionsCompleted, 42);
  assert.equal(register.summary.unresolved, 0);
  for (const record of register.records) {
    assert.ok(record.dateVerificationStatus, `${record.questionId} missing publisher-date disposition`);
    assert.ok(record.claimFitStatus, `${record.questionId} missing claim-fit disposition`);
    assert.ok(record.disposition, `${record.questionId} missing source disposition`);
    assert.ok(record.verificationStatus, `${record.questionId} missing verification status`);
  }

  const missingRegisterEntries = undated.filter(reference =>
    !register.records.some(record =>
      record.questionId === reference.questionId &&
      record.referenceIndex === reference.referenceIndex &&
      reference.referenceText.includes(record.sourceLocator)
    )
  );
  const staleRegisterEntries = register.records.filter(record =>
    !references.some(reference =>
      reference.questionId === record.questionId &&
      reference.referenceIndex === record.referenceIndex &&
      reference.referenceText.includes(record.sourceLocator)
    )
  );

  assert.deepEqual(missingRegisterEntries, [], "every undated bank citation must have one matching register entry");
  assert.deepEqual(staleRegisterEntries, [], "every register entry must match a current bank citation");
});

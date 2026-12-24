import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = relative => JSON.parse(fs.readFileSync(path.join(root, relative), "utf8"));
const batches = Array.from({ length: 21 }, (_, index) => {
  const number = String(index + 1).padStart(3, "0");
  const batch = read("content/cmc/batches/batch-" + number + ".json");
  return Array.isArray(batch) ? batch : batch.questions;
});
const questions = batches.flat();
const auditFiles = [
  read("data/cmc/reference-audit-batches-001-010.json"),
  read("data/cmc/reference-audit-batches-011-021.json")
];
const normalizeUrl = value => {
  const url = new URL(value);
  url.hash = "";
  url.hostname = url.hostname.toLowerCase();
  if (url.hostname === "doi.org") url.pathname = url.pathname.toLowerCase();
  while (url.pathname.length > 1 && url.pathname.endsWith("/")) {
    url.pathname = url.pathname.slice(0, -1);
  }
  const normalized = url.toString();
  return normalized.endsWith("/") ? normalized.slice(0, -1) : normalized;
};
const sourceByUrl = new Map();
for (const source of auditFiles.flatMap(file => file.sources || [])) {
  const key = normalizeUrl(source.url);
  const existing = sourceByUrl.get(key);
  if (!existing) sourceByUrl.set(key, source);
  else {
    const notes = [existing.reviewNotes, source.reviewNotes].filter(Boolean);
    const reviewed = source.reviewNotes ? source : existing;
    sourceByUrl.set(key, { ...existing, ...source, currencyStatus: reviewed.currencyStatus, reviewNotes: [...new Set(notes)].join(" | ") });
  }
}

test("all pre-2022 CMC references map to completed source-currency reviews", () => {
  const older = questions.flatMap(question => (question.references || [])
    .filter(reference => Number.isInteger(reference.year) && reference.year < 2022)
    .map(reference => ({ questionId: question.id, reference })));
  assert.equal(older.length, 284);
  for (const { questionId, reference } of older) {
    const source = sourceByUrl.get(normalizeUrl(reference.url));
    assert.ok(source, questionId + " source audit record exists for " + reference.url);
    assert.ok(source.currencyStatus, questionId + " has a currency disposition");
    assert.ok(source.reviewNotes?.trim(), questionId + " has review notes");
    assert.doesNotMatch(source.currencyStatus, /pending|unreviewed/i, questionId + " is not pending");
  }
});

test("CMC reference inventory and source-year corrections reconcile", () => {
  const summary = read("data/cmc/reference-audit.json");
  const references = questions.flatMap(question => question.references || []);
  assert.equal(questions.length, 1026);
  assert.equal(references.length, 1164);
  assert.equal(new Set(references.map(reference => normalizeUrl(reference.url))).size, 361);
  assert.equal(summary.referenceInstances, 1164);
  assert.equal(summary.uniqueNormalizedUrls, 361);
  assert.equal(summary.pre2022ReferenceInstances, 284);
  assert.equal(summary.pendingCurrencyReviewSourceGroups, 0);
  assert.equal(summary.pendingCurrencyReviewReferenceInstances, 0);
  assert.equal(auditFiles[0].pre2022ReferenceInstances, 135);
  assert.equal(auditFiles[1].pre2022ReferenceInstances, 149);
});

test("CMC targeted guideline references use their exact current sources and publication years", () => {
  const byId = new Map(questions.map(question => [question.id, question]));
  for (const id of ["CMC-0371", "CMC-0419"]) {
    assert.ok(byId.get(id).references.some(reference => reference.url.includes("aaos.org/quality/quality-programs/acute-compartment-syndrome") && reference.year === 2025), id);
  }
  for (const id of ["CMC-0420", "CMC-0439", "CMC-0472"]) {
    assert.ok(byId.get(id).references.some(reference => reference.url === "https://pva.org/wp-content/uploads/2023/06/Autonomic-Dysreflexia-CG_Part-2_final.pdf" && reference.year === 2023), id);
  }
  for (const id of ["CMC-0962", "CMC-0970"]) {
    assert.ok(byId.get(id).references.some(reference => reference.url === "https://doi.org/10.1161/CIR.0000000000001323" && reference.year === 2025), id);
  }
  assert.ok(byId.get("CMC-1011").references.some(reference => reference.url === "https://doi.org/10.1161/CIR.0000000000000947" && reference.year === 2021));
});

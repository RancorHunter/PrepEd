import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const batchDir = path.join(root, "data/barkley/batches");
const registerPath = path.join(root, "data/barkley/clinical-review/audit-register.json");
const questions = [];
for (let i = 1; i <= 13; i++) {
  const file = path.join(batchDir, `batch-${String(i).padStart(2, "0")}.json`);
  const batch = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!Array.isArray(batch)) throw new Error(`Batch ${i} is not an array`);
  questions.push(...batch);
}
const register = JSON.parse(fs.readFileSync(registerPath, "utf8"));
const errors = [];
const seen = new Set();
const normalizedStems = new Map();
for (const q of questions) {
  const expectedId = `BARKLEY-${String(q.number).padStart(4, "0")}`;
  if (q.questionId !== expectedId) errors.push(`${q.questionId}: expected ID ${expectedId}`);
  if (seen.has(q.questionId)) errors.push(`${q.questionId}: duplicate ID`);
  seen.add(q.questionId);
  if (!q.stem?.trim()) errors.push(`${q.questionId}: missing stem`);
  if (!q.topic?.trim()) errors.push(`${q.questionId}: missing topic`);
  if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`${q.questionId}: must have exactly four options`);
  const optionIds = (q.options || []).map(o => o.id);
  if (new Set(optionIds).size !== 4 || !["A","B","C","D"].every(id => optionIds.includes(id))) errors.push(`${q.questionId}: option IDs must be A-D exactly once`);
  if (!optionIds.includes(q.correctOptionId)) errors.push(`${q.questionId}: correct answer is not one of A-D`);
  const wrong = ["A","B","C","D"].filter(id => id !== q.correctOptionId);
  const distractors = q.rationale?.distractors || [];
  if (!q.rationale?.correctAnswer?.trim()) errors.push(`${q.questionId}: missing correct rationale`);
  if (distractors.length !== 3 || wrong.some(id => !distractors.some(d => d.optionId === id && d.whyIncorrect?.trim()))) errors.push(`${q.questionId}: incomplete/mis-mapped distractor explanations`);
  if (!q.clinicalPearl?.trim()) errors.push(`${q.questionId}: missing clinical pearl`);
  if (!Array.isArray(q.references) || q.references.length === 0) errors.push(`${q.questionId}: missing references`);
  if (!q.taxonomy?.subjectId || q.examMappings?.barkleyPrep?.contentDomain !== q.taxonomy.subjectId || q.examMappings?.barkleyPrep?.eligible !== true) errors.push(`${q.questionId}: subject/exam mapping mismatch`);
  const stemKey = q.stem?.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (stemKey) {
    if (normalizedStems.has(stemKey)) errors.push(`${q.questionId}: exact normalized stem duplicate of ${normalizedStems.get(stemKey)}`);
    else normalizedStems.set(stemKey, q.questionId);
  }
}
if (questions.length !== 553) errors.push(`Expected 553 questions; found ${questions.length}`);
if (seen.size !== questions.length) errors.push("Question IDs are not unique");
const ledger = new Map((register.questions || []).map(q => [q.questionId, q]));
if (register.inventoryCount !== questions.length) errors.push("Audit register inventoryCount does not match question inventory");
if (ledger.size !== questions.length) errors.push(`Audit register must contain one record per question; found ${ledger.size}`);
for (const q of questions) {
  const a = ledger.get(q.questionId);
  if (!a) { errors.push(`${q.questionId}: missing audit record`); continue; }
  if (a.number !== q.number || a.subjectId !== q.taxonomy.subjectId) errors.push(`${q.questionId}: audit record identity/taxonomy mismatch`);
  if (a.topic !== q.topic) errors.push(`${q.questionId}: audit record topic mismatch`);
  if (["verified_without_changes","corrected_and_verified"].includes(a.disposition)) {
    const required = ["clinical_accuracy","answer_key","four_options","correct_rationale","three_distractor_explanations","clinical_pearl","primary_reference_support","subject_mapping","clarity","educational_value"];
    if (required.some(s => !a.auditScope?.includes(s))) errors.push(`${q.questionId}: verified disposition missing audit scope`);
    if (!Array.isArray(q.references) || !q.references.some(r => typeof r === "string" && (r.includes("http://") || r.includes("https://")))) errors.push(`${q.questionId}: verified disposition lacks traceable URL reference`);
    if (a.unresolved?.length) errors.push(`${q.questionId}: verified disposition has unresolved findings`);
  }
}
const counts = {};
for (const a of ledger.values()) counts[a.disposition] = (counts[a.disposition] || 0) + 1;
console.log(JSON.stringify({total:questions.length,uniqueIds:seen.size,auditRecords:ledger.size,dispositions:counts,structuralErrors:errors.length},null,2));
if (errors.length) { console.error(errors.join("\n")); process.exitCode = 1; }

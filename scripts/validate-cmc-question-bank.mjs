import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = relative => JSON.parse(fs.readFileSync(path.join(root, relative), "utf8"));
const blueprint = read("data/cmc/blueprint.json");
const domainCounts = new Map(blueprint.domains.map(domain => [domain.id, 0]));
const ids = new Set();
const stems = new Map();
const errors = [];
let total = 0;

for (let batchNumber = 1; batchNumber <= 21; batchNumber++) {
  const name = "batch-" + String(batchNumber).padStart(3, "0") + ".json";
  const batch = read("content/cmc/batches/" + name);
  const questions = Array.isArray(batch) ? batch : batch.questions;
  if (!Array.isArray(questions)) {
    errors.push(name + ": missing questions array");
    continue;
  }
  const expectedBatchCount = batchNumber === 21 ? 25 : 50;
  if (questions.length !== expectedBatchCount) errors.push(name + ": expected " + expectedBatchCount + " questions, found " + questions.length);
  if (batch.batch !== undefined && batch.batch !== batchNumber) errors.push(name + ": batch number metadata mismatch");

  for (const question of questions) {
    total++;
    const id = question.id || "(missing)";
    const match = /^CMC-(\d{4})$/.exec(id);
    if (!match || ids.has(id)) errors.push("Missing, malformed, or duplicate CMC ID: " + id);
    else if (Number(match[1]) !== total) errors.push(id + ": expected sequential ID CMC-" + String(total).padStart(4, "0"));
    ids.add(id);

    if (!domainCounts.has(question.domain)) errors.push(id + ": unknown blueprint domain " + question.domain);
    else domainCounts.set(question.domain, domainCounts.get(question.domain) + 1);

    const normalizedStem = String(question.stem || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (normalizedStem.length < 20) errors.push(id + ": missing or unusually short stem");
    if (stems.has(normalizedStem)) errors.push(id + ": exact normalized stem duplicates " + stems.get(normalizedStem));
    stems.set(normalizedStem, id);

    const optionIds = ["A", "B", "C", "D"];
    if (!question.options || optionIds.some(option => typeof question.options[option] !== "string" || !question.options[option].trim())) errors.push(id + ": requires four non-empty A-D options");
    if (!optionIds.includes(question.correctAnswer)) errors.push(id + ": invalid correctAnswer");
    if (typeof question.rationale !== "string" || question.rationale.trim().length < 20) errors.push(id + ": missing or incomplete correct-answer rationale");
    if (typeof question.distractorRationales !== "string" || question.distractorRationales.trim().length < 20) errors.push(id + ": missing distractor explanations");
    else {
      const explained = new Set();
      for (const match of question.distractorRationales.matchAll(/(?:^|\s)([A-D])\s*:/g)) explained.add(match[1]);
      for (const option of optionIds.filter(option => option !== question.correctAnswer)) {
        if (!explained.has(option)) errors.push(id + ": missing distractor explanation for option " + option);
      }
    }
    if (typeof question.clinicalPearl !== "string" || question.clinicalPearl.trim().length < 10) errors.push(id + ": missing clinical pearl");
    if (!Array.isArray(question.references) || !question.references.length) errors.push(id + ": missing references");
    else for (const reference of question.references) {
      if (!reference.title || !/^https?:\/\//.test(reference.url || "") || !Number.isInteger(reference.year)) errors.push(id + ": invalid reference metadata");
    }
    if (!question.subcategory || !question.clinicalReviewStatus || !question.authoringStatus) errors.push(id + ": missing subcategory or review/authoring status");
  }
}

if (total !== 1025) errors.push("Expected 1,025 CMC questions, found " + total);
for (const domain of blueprint.domains) {
  const actual = domainCounts.get(domain.id) || 0;
  if (actual !== domain.bankQuestions) errors.push(domain.id + ": blueprint records " + domain.bankQuestions + " bank questions, found " + actual);
}
const domainSummary = blueprint.domains.map(domain => ({ domain: domain.label, expected: domain.bankQuestions, actual: domainCounts.get(domain.id) || 0 }));
console.log("CMC question-bank validation: " + total + " questions across " + domainCounts.size + " blueprint domains.");
for (const domain of domainSummary) console.log(domain.domain + ": " + domain.actual);
if (errors.length) {
  console.error("CMC validation found " + errors.length + " issue(s):");
  for (const error of errors.slice(0, 100)) console.error("- " + error);
  if (errors.length > 100) console.error("- ... " + (errors.length - 100) + " additional issue(s)");
  process.exitCode = 1;
} else {
  console.log("CMC structural, ID, exact-stem, reference, rationale, and domain-count checks passed.");
}

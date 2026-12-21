import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeCmcQuestion } from "../js/cmc-question-adapter.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = relative => JSON.parse(fs.readFileSync(path.join(root, relative), "utf8"));
const blueprint = read("data/cmc/blueprint.json");
const domainCounts = new Map(blueprint.domains.map(domain => [domain.id, 0]));
const domainIdByLabel = new Map(blueprint.domains.map(domain => [domain.label, domain.id]));
const ids = new Set();
const stems = new Map();
const errors = [];
const warnings = [];
let total = 0;

for (let batchNumber = 1; batchNumber <= 21; batchNumber++) {
  const name = "batch-" + String(batchNumber).padStart(3, "0") + ".json";
  const batch = read("content/cmc/batches/" + name);
  const questions = Array.isArray(batch) ? batch : batch.questions;
  if (!Array.isArray(questions)) {
    errors.push(name + ": missing questions array");
    continue;
  }
  const expectedBatchCount = batchNumber === 21 ? 26 : 50;
  if (questions.length !== expectedBatchCount) errors.push(name + ": expected " + expectedBatchCount + " questions, found " + questions.length);
  if (batch.batch !== undefined && batch.batch !== batchNumber) errors.push(name + ": batch number metadata mismatch");

  for (const question of questions) {
    total++;
    const id = question.id || "(missing)";
    const match = /^CMC-(\d{4})$/.exec(id);
    if (!match || ids.has(id)) errors.push("Missing, malformed, or duplicate CMC ID: " + id);
    else if (Number(match[1]) !== total) errors.push(id + ": expected sequential ID CMC-" + String(total).padStart(4, "0"));
    ids.add(id);

    if (!domainIdByLabel.has(question.domain)) errors.push(id + ": unknown blueprint domain " + question.domain);
    else {
      const domainId = domainIdByLabel.get(question.domain);
      domainCounts.set(domainId, domainCounts.get(domainId) + 1);
    }

    const normalizedStem = String(question.stem || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (normalizedStem.length < 20) errors.push(id + ": missing or unusually short stem");
    if (stems.has(normalizedStem)) {
      const pair = [stems.get(normalizedStem), id].sort().join("|");
      if (knownDuplicateStemPairs.has(pair)) warnings.push("Documented exact-stem duplicate retained for manual adjudication: " + pair);
      else errors.push(id + ": unregistered exact normalized stem duplicate " + stems.get(normalizedStem));
    }
    stems.set(normalizedStem, id);

    const optionIds = ["A", "B", "C", "D"];
    if (!question.options || optionIds.some(option => typeof question.options[option] !== "string" || !question.options[option].trim())) errors.push(id + ": requires four non-empty A-D options");
    if (!optionIds.includes(question.correctAnswer)) errors.push(id + ": invalid correctAnswer");
    if (typeof question.rationale !== "string" || question.rationale.trim().length < 20) errors.push(id + ": missing or incomplete correct-answer rationale");
    try {
      normalizeCmcQuestion(question);
    } catch (error) {
      errors.push(id + ": learner adapter validation failed: " + error.message);
    }
    if (typeof question.clinicalPearl !== "string" || question.clinicalPearl.trim().length < 10) errors.push(id + ": missing clinical pearl");
    if (!Array.isArray(question.references) || !question.references.length) errors.push(id + ": missing references");
    else for (const reference of question.references) {
      if (!reference.title || !/^https?:\/\//.test(reference.url || "")) errors.push(id + ": invalid reference metadata (title or URL missing)");
      else if (reference.year === undefined || reference.year === null) warnings.push(id + ": reference publication year missing — currency review required: " + reference.title);
      else if (reference.year < 2022) warnings.push(id + ": pre-2022 reference requires individual currency review: " + reference.title);
      else if (!Number.isInteger(reference.year)) errors.push(id + ": invalid reference publication year");
    }
    if (!question.subcategory || !question.clinicalReviewStatus || !question.authoringStatus) errors.push(id + ": missing subcategory or review/authoring status");
  }
}

if (total !== 1026) errors.push("Expected 1,026 CMC questions, found " + total);
if (blueprint.questionBank?.coreQuestions !== total || blueprint.questionBank?.totalSourceQuestions !== total) errors.push("CMC blueprint questionBank totals do not reconcile to the source bank");
if (!blueprint.source?.url || blueprint.source?.effectiveDate !== "2026-11-19") errors.push("CMC blueprint source/effective date is missing or outdated");
const topicDomainIds = new Set((blueprint.topicAreas || []).map(topic => topic.domainId));
for (const domain of blueprint.domains) if (!topicDomainIds.has(domain.id)) errors.push(domain.id + ": missing topic-area mapping in current CMC blueprint");
if (!blueprint.testableNursingActions || !Array.isArray(blueprint.testableNursingActions.recognizeAndManage)) errors.push("CMC blueprint testable nursing actions are missing");
for (const domain of blueprint.domains) {
  const actual = domainCounts.get(domain.id) || 0;
  if (actual !== domain.bankQuestions) errors.push(domain.id + ": blueprint records " + domain.bankQuestions + " bank questions, found " + actual);
}
const domainSummary = blueprint.domains.map(domain => ({ domain: domain.label, expected: domain.bankQuestions, actual: domainCounts.get(domain.id) || 0 }));
console.log("CMC question-bank validation: " + total + " questions across " + domainCounts.size + " blueprint domains.");
for (const domain of domainSummary) console.log(domain.domain + ": " + domain.actual);
if (warnings.length) {
  console.warn("CMC validation recorded " + warnings.length + " review warning(s):");
  for (const warning of warnings.slice(0, 100)) console.warn("- " + warning);
  if (warnings.length > 100) console.warn("- ... " + (warnings.length - 100) + " additional review warning(s)");
}
if (errors.length) {
  console.error("CMC validation found " + errors.length + " issue(s):");
  for (const error of errors.slice(0, 100)) console.error("- " + error);
  if (errors.length > 100) console.error("- ... " + (errors.length - 100) + " additional issue(s)");
  process.exitCode = 1;
} else {
  console.log("CMC structural, ID, exact-stem, reference, rationale, and domain-count checks passed.");
}

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeCmcQuestion } from "../js/cmc-question-adapter.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = relative => JSON.parse(fs.readFileSync(path.join(root, relative), "utf8"));
const blueprint = read("data/cmc/blueprint.json");
const referenceAuditFiles = [
  read("data/cmc/reference-audit-batches-001-010.json"),
  read("data/cmc/reference-audit-batches-011-021.json")
];
const referenceAuditSummary = read("data/cmc/reference-audit.json");
const normalizeReferenceUrl = value => {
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
const referenceAuditByUrl = new Map();
for (const source of referenceAuditFiles.flatMap(file => file.sources || [])) {
  const key = normalizeReferenceUrl(source.url);
  const existing = referenceAuditByUrl.get(key);
  if (!existing) referenceAuditByUrl.set(key, source);
  else {
    const notes = [existing.reviewNotes, source.reviewNotes].filter(Boolean);
    const reviewedSource = source.reviewNotes ? source : existing;
    referenceAuditByUrl.set(key, {
      ...existing,
      ...source,
      currencyStatus: reviewedSource.currencyStatus,
      reviewNotes: [...new Set(notes)].join(" | ")
    });
  }
}

const domainCounts = new Map(blueprint.domains.map(domain => [domain.id, 0]));
const domainIdByLabel = new Map(blueprint.domains.map(domain => [domain.label, domain.id]));
const ids = new Set();
const stems = new Map();
const errors = [];
let total = 0;
let referenceInstanceCount = 0;
let pre2022ReferenceInstances = 0;
let auditedPre2022ReferenceInstances = 0;
const normalizedReferenceUrls = new Set();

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
    const suffix = id.startsWith("CMC-") ? id.slice(4) : "";
    const validSuffix = suffix.length === 4 && [...suffix].every(character => character >= "0" && character <= "9");
    if (!validSuffix || ids.has(id)) errors.push("Missing, malformed, or duplicate CMC ID: " + id);
    else if (Number(suffix) !== total) errors.push(id + ": expected sequential ID CMC-" + String(total).padStart(4, "0"));
    ids.add(id);

    if (!domainIdByLabel.has(question.domain)) errors.push(id + ": unknown blueprint domain " + question.domain);
    else {
      const domainId = domainIdByLabel.get(question.domain);
      domainCounts.set(domainId, domainCounts.get(domainId) + 1);
    }

    const normalizedStem = String(question.stem || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (normalizedStem.length < 20) errors.push(id + ": missing or unusually short stem");
    if (stems.has(normalizedStem)) {
      errors.push(id + ": exact normalized stem duplicate " + stems.get(normalizedStem));
    } else {
      stems.set(normalizedStem, id);
    }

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
      const validUrl = typeof reference.url === "string" && (reference.url.startsWith("https://") || reference.url.startsWith("http://"));
      if (!reference.title || !validUrl) {
        errors.push(id + ": invalid reference metadata (title or URL missing)");
      } else {
        referenceInstanceCount++;
        const normalizedUrl = normalizeReferenceUrl(reference.url);
        normalizedReferenceUrls.add(normalizedUrl);
        if (!Number.isInteger(reference.year)) {
          errors.push(id + ": missing or invalid reference publication year");
        } else if (reference.year < 2022) {
          pre2022ReferenceInstances++;
          const sourceAudit = referenceAuditByUrl.get(normalizedUrl);
          if (!sourceAudit) {
            errors.push(id + ": pre-2022 reference is missing from the CMC source-currency audit: " + reference.title);
          } else if (!sourceAudit.currencyStatus || !sourceAudit.reviewNotes || !sourceAudit.reviewNotes.trim() || /pending|unreviewed/i.test(sourceAudit.currencyStatus)) {
            errors.push(id + ": pre-2022 reference has no completed source-currency disposition: " + reference.title);
          } else {
            auditedPre2022ReferenceInstances++;
          }
        }
      }
    }
    if (!question.subcategory || !question.clinicalReviewStatus || !question.authoringStatus) errors.push(id + ": missing subcategory or review/authoring status");
  }
}

if (total !== 1026) errors.push("Expected 1,026 CMC questions, found " + total);
if (referenceInstanceCount !== 1164) errors.push("Expected 1,164 CMC reference instances, found " + referenceInstanceCount);
if (pre2022ReferenceInstances !== 284) errors.push("Expected 284 pre-2022 CMC reference instances, found " + pre2022ReferenceInstances);
if (auditedPre2022ReferenceInstances !== pre2022ReferenceInstances) errors.push("Not all pre-2022 CMC references have completed currency-review records");
if (referenceAuditSummary.referenceInstances !== referenceInstanceCount) errors.push("CMC root reference-audit instance total does not match the question bank");
if (referenceAuditSummary.pre2022ReferenceInstances !== pre2022ReferenceInstances) errors.push("CMC root reference-audit pre-2022 total does not match the question bank");
if (referenceAuditSummary.uniqueNormalizedUrls !== normalizedReferenceUrls.size) errors.push("CMC root reference-audit normalized URL total does not match the question bank");
if (referenceAuditSummary.pendingCurrencyReviewSourceGroups !== 0 || referenceAuditSummary.pendingCurrencyReviewReferenceInstances !== 0) errors.push("CMC source-currency audit still contains pending items");
if (referenceAuditFiles[0].pre2022ReferenceInstances + referenceAuditFiles[1].pre2022ReferenceInstances !== pre2022ReferenceInstances) errors.push("CMC source-currency audit shard pre-2022 totals do not reconcile");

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
console.log("CMC reference currency audit: " + pre2022ReferenceInstances + " pre-2022 reference instances; " + auditedPre2022ReferenceInstances + " matched to completed source reviews; " + (pre2022ReferenceInstances - auditedPre2022ReferenceInstances) + " unresolved.");
for (const domain of domainSummary) console.log(domain.domain + ": " + domain.actual);
if (errors.length) {
  console.error("CMC validation found " + errors.length + " issue(s):");
  for (const error of errors.slice(0, 100)) console.error("- " + error);
  if (errors.length > 100) console.error("- ... " + (errors.length - 100) + " additional issue(s)");
  process.exitCode = 1;
} else {
  console.log("CMC structural, ID, exact-stem, reference, rationale, domain-count, and source-currency audit checks passed.");
}

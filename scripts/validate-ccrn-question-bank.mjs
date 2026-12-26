import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sectionDir = path.join(root, "data", "ccrn", "sections");
const blueprint = JSON.parse(fs.readFileSync(path.join(root, "data", "ccrn", "blueprint.json"), "utf8"));
const expected = blueprint.bankTarget.total;
const files = fs.readdirSync(sectionDir).filter(name => name.endsWith(".json")).sort();
const questions = [];
const errors = [];
const olderReferenceCount = { before2022: 0, before2020: 0 };
const seenIds = new Set();
const seenNumbers = new Set();
const seenTitles = new Map();
const seenStems = new Map();
const answerCounts = { A: 0, B: 0, C: 0, D: 0 };
const domainCounts = Object.fromEntries(blueprint.domains.map(domain => [domain.id, 0]));

function fail(question, message) {
  errors.push(`${question?.questionId || "FILE"}: ${message}`);
}
function nonempty(value) {
  return typeof value === "string" && value.trim().length > 0;
}

for (const filename of files) {
  const fullPath = path.join(sectionDir, filename);
  let payload;
  try {
    payload = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  } catch (error) {
    errors.push(`${filename}: invalid JSON (${error.message})`);
    continue;
  }
  if (!Array.isArray(payload.questions)) {
    errors.push(`${filename}: missing questions array`);
    continue;
  }
  for (const q of payload.questions) {
    questions.push(q);
    const idMatch = /^CCRN-ADULT-(\d{4})$/.exec(q.questionId || "");
    if (!idMatch) fail(q, "invalid questionId format");
    const idNumber = idMatch ? Number(idMatch[1]) : NaN;
    if (q.number !== idNumber) fail(q, "questionId and number disagree");
    if (!Number.isInteger(q.number) || q.number < 1 || q.number > expected) fail(q, "number outside 1-600");
    if (seenIds.has(q.questionId)) fail(q, "duplicate questionId");
    if (seenNumbers.has(q.number)) fail(q, "duplicate question number");
    seenIds.add(q.questionId);
    seenNumbers.add(q.number);

    if (!nonempty(q.title) || q.title.length < 8) fail(q, "missing or short title");
    if (!nonempty(q.stem) || q.stem.length < 40) fail(q, "missing or short clinical stem");
    if (!Array.isArray(q.options) || q.options.length !== 4) {
      fail(q, "must have exactly four options");
    } else {
      const optionIds = q.options.map(option => option.id);
      if (new Set(optionIds).size !== 4 || !["A", "B", "C", "D"].every(id => optionIds.includes(id))) fail(q, "option IDs must be unique A-D");
      if (q.options.some(option => !nonempty(option.text) || option.text.trim().length < 10)) fail(q, "every option must contain meaningful text (at least 10 characters)");
    }
    if (!["A", "B", "C", "D"].includes(q.correctOptionId)) fail(q, "invalid correctOptionId");
    else answerCounts[q.correctOptionId] += 1;
    if (!q.options?.some(option => option.id === q.correctOptionId)) fail(q, "correct answer option is missing");

    if (!nonempty(q.rationale?.correctAnswer) || q.rationale.correctAnswer.length < 40) fail(q, "correct-answer rationale must contain at least 40 characters");
    const distractors = q.rationale?.distractors;
    if (!Array.isArray(distractors) || distractors.length !== 3) {
      fail(q, "must contain exactly three distractor explanations");
    } else {
      const distractorIds = distractors.map(item => item.optionId);
      if (new Set(distractorIds).size !== 3) fail(q, "distractor option IDs must be unique");
      for (const item of distractors) {
        if (!["A", "B", "C", "D"].includes(item.optionId) || item.optionId === q.correctOptionId) fail(q, "distractor mapping includes invalid/correct option");
        if (!q.options?.some(option => option.id === item.optionId)) fail(q, `distractor ${item.optionId} has no matching option`);
        if (!nonempty(item.whyIncorrect) || item.whyIncorrect.length < 35) fail(q, `distractor ${item.optionId} explanation is too short`);
        const distractorOption = q.options?.find(option => option.id === item.optionId);
        if (distractorOption && item.whyIncorrect.trim() === distractorOption.text.trim()) fail(q, `distractor ${item.optionId} explanation merely repeats the option without explaining why it is incorrect`);
      }
      if (["A", "B", "C", "D"].some(id => id !== q.correctOptionId && !distractorIds.includes(id))) fail(q, "one or more wrong options lack an explanation");
    }

    if (!nonempty(q.clinicalPearl) || q.clinicalPearl.length < 20) fail(q, "clinicalPearl must contain at least 20 characters");
    if (!Array.isArray(q.references) || q.references.length < 1) {
      fail(q, "at least one reference is required");
    } else {
      for (const reference of q.references) {
        if (!nonempty(reference.title) || !nonempty(reference.organization)) fail(q, "reference title/organization missing");
        if (typeof reference.url === "string" && /\s/.test(reference.url)) fail(q, "reference URL contains whitespace");
        if (!Number.isInteger(reference.year) || reference.year < 1900) fail(q, "reference year is invalid");
        if (Number.isInteger(reference.year) && reference.year < 2022) olderReferenceCount.before2022 += 1;
        if (Number.isInteger(reference.year) && reference.year < 2020) olderReferenceCount.before2020 += 1;
        try {
          const url = new URL(reference.url);
          if (!["http:", "https:"].includes(url.protocol)) fail(q, "reference URL must use HTTP(S)");
        } catch {
          fail(q, "reference URL is invalid");
        }
      }
    }

    const taxonomy = q.taxonomy || {};
    if (!blueprint.domains.some(domain => domain.id === taxonomy.subjectId)) fail(q, "unknown blueprint subjectId");
    else domainCounts[taxonomy.subjectId] += 1;
    if (!nonempty(taxonomy.subtopic) || !nonempty(taxonomy.clinicalJudgment) || !nonempty(taxonomy.learningObjective) || taxonomy.learningObjective.length < 20) fail(q, "taxonomy requires subtopic, clinical judgment, and learning objective");
    if (!["easy", "moderate", "hard"].includes(taxonomy.difficulty)) fail(q, "difficulty must be easy, moderate, or hard");

    const mapping = q.examMappings?.ccrnAdultDirectCare;
    const expectedPlan = taxonomy.subjectId === "professional-caring-ethical-practice" ? "Professional Caring and Ethical Practice" : "Clinical Judgment";
    if (mapping?.eligible !== true || mapping.domain !== taxonomy.subjectId || mapping.examPlanCategory !== expectedPlan) fail(q, "CCRN exam mapping does not match blueprint domain/plan");
    if (!["draft_needs_evidence_based_verification", "evidence_based_verified", "release_approved"].includes(q.reviewStatus)) fail(q, "invalid reviewStatus");
    if (!["complete_draft", "needs_revision"].includes(q.authoringStatus)) fail(q, "invalid authoringStatus");

    const titleKey = q.title?.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (titleKey && seenTitles.has(titleKey)) fail(q, `duplicate title also used by ${seenTitles.get(titleKey)}`);
    if (titleKey) seenTitles.set(titleKey, q.questionId);
    const stemKey = q.stem?.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (stemKey && seenStems.has(stemKey)) fail(q, `duplicate stem also used by ${seenStems.get(stemKey)}`);
    if (stemKey) seenStems.set(stemKey, q.questionId);
  }
}


const stopWords = new Set("a an the and or but to of in on at for from with without after before during is are was were has have had which what when who how why this that these those patient nurse team should must can may will do does did as by be it their its his her they them into over under".split(" "));
const stemSets = questions.map(question => new Set((question.stem || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(word => word.length > 2 && !stopWords.has(word))));
for (let i = 0; i < stemSets.length; i++) {
  for (let j = i + 1; j < stemSets.length; j++) {
    const left = stemSets[i], right = stemSets[j];
    let intersection = 0;
    for (const word of left) if (right.has(word)) intersection += 1;
    const union = left.size + right.size - intersection;
    if (union && intersection / union >= 0.78) {
      errors.push(`near-duplicate stems: ${questions[i].questionId} and ${questions[j].questionId}`);
    }
  }
}

if (questions.length !== expected) errors.push(`expected ${expected} questions, found ${questions.length}`);

const runtimePath = path.join(root, "data", "ccrn", "questions.json");
let runtime;
try {
  runtime = JSON.parse(fs.readFileSync(runtimePath, "utf8"));
  const runtimeQuestions = Array.isArray(runtime) ? runtime : runtime.questions;
  if (!Array.isArray(runtimeQuestions)) {
    errors.push("runtime questions.json is missing its question array");
  } else {
    const runtimeById = new Map(runtimeQuestions.map(question => [question.questionId, question]));
    if (runtimeQuestions.length !== questions.length) errors.push(`runtime bank has ${runtimeQuestions.length} questions; section files have ${questions.length}`);
    for (const question of questions) {
      const loaded = runtimeById.get(question.questionId);
      if (!loaded) errors.push(`${question.questionId}: missing from runtime questions.json`);
      else if (JSON.stringify(loaded) !== JSON.stringify(question)) errors.push(`${question.questionId}: runtime question is stale versus section source`);
    }
  }
} catch (error) {
  errors.push(`runtime questions.json could not be read: ${error.message}`);
}

for (let number = 1; number <= expected; number++) {
  if (!seenNumbers.has(number)) errors.push(`missing question number ${number}`);
}
for (const domain of blueprint.domains) {
  if (domainCounts[domain.id] !== domain.targetQuestions) errors.push(`${domain.id}: expected ${domain.targetQuestions}, found ${domainCounts[domain.id]}`);
}
for (const letter of ["A", "B", "C", "D"]) {
  if (answerCounts[letter] !== expected / 4) errors.push(`answer key ${letter}: expected ${expected / 4}, found ${answerCounts[letter]}`);
}

console.log(JSON.stringify({
  files: files.length,
  questions: questions.length,
  uniqueIds: seenIds.size,
  uniqueNumbers: seenNumbers.size,
  domainCounts,
  answerCounts,
  olderReferenceCount,
  errors: errors.length,
  errorDetails: errors.slice(0, 100)
}, null, 2));

if (errors.length) process.exitCode = 1;

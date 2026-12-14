import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = relative => JSON.parse(fs.readFileSync(path.join(root, relative), "utf8"));
const sum = (items, field) => items.reduce((total, item) => total + item[field], 0);
const errors = [], warnings = [], metadata = read("data/fnp/metadata.json");
const ids = new Set(), stems = new Map();
const aanpcbAgeGroups = ["newborn", "infant", "toddler", "child", "adolescent", "young-adult", "middle-adult", "older-adult"];
function inferredPrepEdAgeGroup(stem) {
  const match = stem.match(/\b(\d+)\s*-\s*(day|week|month|year)-old\b/i);
  if (!match) return null;
  const age = Number(match[1]), unit = match[2].toLowerCase();
  if (unit === "day") return age <= 28 ? "newborn" : "infant";
  if (unit === "week") return age <= 4 ? "newborn" : "infant";
  if (unit === "month") return age < 12 ? "infant" : age < 48 ? "toddler" : "child";
  if (age < 1) return "newborn";
  if (age < 4) return "toddler";
  if (age < 12) return "child";
  if (age < 20) return "adolescent";
  if (age < 40) return "young-adult";
  if (age < 65) return "middle-adult";
  return "older-adult";
}
let totalQuestions = 0;

if (metadata.initialMilestoneCount !== 1000 || metadata.maximumQuestionCount !== null || typeof metadata.expansionPolicy !== "string" || !metadata.expansionPolicy.includes("No fixed maximum")) errors.push("Question-bank expansion policy must preserve the 1,000-item milestone without imposing a maximum.");
if (!fs.existsSync(path.join(root, metadata.schema))) errors.push("Missing question schema: " + metadata.schema);
if (sum(metadata.categories, "targetCount") !== metadata.initialMilestoneCount) errors.push("Category baseline targets must sum to initialMilestoneCount.");

for (const category of metadata.categories) {
  if (!fs.existsSync(path.join(root, category.file))) {
    errors.push("Missing question file: " + category.file);
    continue;
  }
  const questions = read(category.file);
  if (!Array.isArray(questions)) {
    errors.push(category.file + " must contain a JSON array.");
    continue;
  }
  totalQuestions += questions.length;
  if (category.authoredCount !== questions.length) errors.push(category.id + ": metadata authoredCount " + category.authoredCount + " does not match file count " + questions.length);
  if (questions.length < category.targetCount) warnings.push(category.id + ": " + questions.length + "/" + category.targetCount + " authored.");

  for (const q of questions) {
    const id = q.questionId ?? "(missing)";
    if (!/^FNP-[A-Z0-9-]+-[0-9]{4}$/.test(id) || ids.has(id)) errors.push("Missing, malformed, or duplicate question ID: " + id);
    ids.add(id);
    const normalizedStem = (q.stem ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (normalizedStem.length && stems.has(normalizedStem)) errors.push("Duplicate stem: " + id + " duplicates " + stems.get(normalizedStem));
    stems.set(normalizedStem, id);
    if (q.schemaVersion !== "1.1.0" || typeof q.stem !== "string" || q.stem.length < 20) errors.push(id + ": invalid schema version or stem.");
    if (q.taxonomy?.subjectId !== category.id) errors.push(id + ": taxonomy subjectId does not match file category " + category.id + ".");
    const ageTags = (q.taxonomy?.ageGroups ?? []).filter(age => aanpcbAgeGroups.includes(age));
    if (q.examMappings?.aanpcbFnpC?.eligible && ageTags.length !== 1) errors.push(id + ": AANPCB-eligible questions require exactly one published age-group tag.");
    const inferredAge = inferredPrepEdAgeGroup(q.stem ?? "");
    if (inferredAge && ageTags[0] !== inferredAge) errors.push(id + ": age-group tag does not match the vignette age under PrepEd's documented practice-simulation convention.");
    const options = q.options ?? [];
    if (options.length !== 4 || new Set(options.map(x => x.id)).size !== 4 ||
        !["A", "B", "C", "D"].every(letter => options.some(x => x.id === letter && x.text?.trim()))) {
      errors.push(id + ": exactly four distinct A-D options are required.");
    }
    if (!["A", "B", "C", "D"].includes(q.correctOptionId)) errors.push(id + ": invalid correctOptionId.");
    const distractors = q.rationale?.distractors ?? [];
    const expectedWrong = ["A", "B", "C", "D"].filter(letter => letter !== q.correctOptionId);
    if (!q.rationale?.correctAnswer || distractors.length !== 3 ||
        new Set(distractors.map(d => d.optionId)).size !== 3 ||
        expectedWrong.some(letter => !distractors.some(d => d.optionId === letter && d.whyIncorrect)) ||
        distractors.some(d => d.optionId === q.correctOptionId || !expectedWrong.includes(d.optionId))) {
      errors.push(id + ": rationale must explain the correct answer and all three distractors.");
    }
    if (!q.clinicalPearl || q.clinicalPearl.length < 10 || !q.rationale?.correctAnswer || q.rationale.correctAnswer.length < 20 ||
        !q.taxonomy?.subtopic ||
        !Array.isArray(q.taxonomy?.bodySystems) || !q.taxonomy.bodySystems.length ||
        q.taxonomy.bodySystems.some(system => typeof system !== "string" || !system.trim()) ||
        !Array.isArray(q.taxonomy?.ageGroups) || !q.taxonomy.ageGroups.length ||
        q.taxonomy.ageGroups.some(age => typeof age !== "string" || !age.trim()) ||
        !["easy", "moderate", "hard"].includes(q.taxonomy?.difficulty)) errors.push(id + ": incomplete rationale, clinical pearl, or taxonomy; bodySystems and ageGroups must be non-empty string arrays.");
    if (!q.references?.length || q.references.some(r => !r.title || !r.organization || !/^https?:\/\//.test(r.url) || !Number.isInteger(r.year) || !/^\d{4}-\d{2}-\d{2}$/.test(r.accessedOn ?? ""))) errors.push(id + ": missing or invalid reference metadata.");
    if (!metadata.reviewStatuses.includes(q.reviewStatus)) errors.push(id + ": invalid reviewStatus.");
    const ancc = q.anccClassifications;
    if (!ancc || !Array.isArray(ancc.bodySystems) || !ancc.bodySystems.length ||
        !Array.isArray(ancc.ageGroups) || !ancc.ageGroups.length ||
        !Array.isArray(ancc.drugAgents) ||
        [...ancc.bodySystems, ...ancc.ageGroups, ...ancc.drugAgents].some(value => typeof value !== "string" || !value.trim())) {
      errors.push(id + ": incomplete ANCC classification metadata.");
    }
    for (const [key, domainKey, allowed] of [
      ["aanpcbFnpC", "practiceDomain", ["assess", "diagnose", "plan", "evaluate"]],
      ["anccFnpBc", "contentDomain", ["assessment", "diagnosis", "planning", "implementation", "evaluation"]]
    ]) {
      const mapping = q.examMappings?.[key];
      if (!mapping || typeof mapping.eligible !== "boolean" ||
          (mapping.eligible ? !allowed.includes(mapping[domainKey]) : mapping[domainKey] !== null)) {
        errors.push(id + ": invalid " + key + " domain mapping.");
      }
    }
  }
}

for (const [file, expected] of [
  ["data/fnp/blueprints/aanpcb-fnp-c.json", 135],
  ["data/fnp/blueprints/ancc-fnp-bc.json", 150]
]) {
  const blueprint = read(file);
  if (sum(blueprint.domains, "scoredItems") !== expected || blueprint.exam.scoredItems !== expected ||
      blueprint.exam.totalItems !== blueprint.exam.scoredItems + blueprint.exam.pretestItems) {
    errors.push(file + ": blueprint counts are inconsistent.");
  }
}
if (sum(read("data/fnp/blueprints/aanpcb-fnp-c.json").ageDistribution, "scoredItems") !== 135) {
  errors.push("AANPCB age-group counts must total 135.");
}
if (totalQuestions < metadata.initialMilestoneCount) warnings.push("Total authored questions: " + totalQuestions + "/" + metadata.initialMilestoneCount + " initial milestone.");
for (const warning of warnings) console.warn("WARN:", warning);
for (const error of errors) console.error("ERROR:", error);
if (errors.length) process.exitCode = 1;
else console.log("Question-bank structure valid: " + totalQuestions + " questions. Clinical accuracy and clinical review are not assessed.");

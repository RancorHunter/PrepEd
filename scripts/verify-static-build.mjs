import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");

async function exists(relativePath) {
  try {
    await fs.access(path.join(output, relativePath));
    return true;
  } catch {
    return false;
  }
}

const requiredFiles = [
  "index.html",
  "fnp.html",
  "js/fnp-app.js",
  "js/library-app.js",
  "css/fnp.css",
  "css/library.css",
  "data/fnp/metadata.json",
  "data/fnp/questions.json",
  "data/fnp/blueprints/aanpcb-fnp-c.json",
  "data/fnp/blueprints/ancc-fnp-bc.json"
];

for (const file of requiredFiles) {
  if (!(await exists(file))) throw new Error(`Static build is missing required file: ${file}`);
}

const metadata = JSON.parse(
  await fs.readFile(path.join(output, "data/fnp/metadata.json"), "utf8")
);
if (!Array.isArray(metadata.categories) || metadata.categories.length !== 13) {
  throw new Error("Static build must include all 13 FNP question categories.");
}

const questions = JSON.parse(
  await fs.readFile(path.join(output, "data/fnp/questions.json"), "utf8")
);
if (!Array.isArray(questions)) throw new Error("Master question bank must be an array.");
const ids = new Set(questions.map(question => question.questionId));
if (ids.size !== questions.length) throw new Error("Master question bank contains duplicate or missing IDs.");
let totalQuestions = 0;
for (const category of metadata.categories) {
  const count = questions.filter(question => question.taxonomy?.subjectId === category.id).length;
  if (count !== category.actualCount) throw new Error(`Static build category count mismatch for ${category.id}.`);
  totalQuestions += count;
}
if (totalQuestions !== questions.length) throw new Error("Static build category totals do not equal the master record count.");

const excludedPaths = [
  "data/fnp/source-archive",
  "data/fnp/coverage-inventory.json",
  "data/fnp/reference-audit.json"
];
for (const excluded of excludedPaths) {
  if (await exists(excluded)) {
    throw new Error(`Internal audit/archive material must not be published: ${excluded}`);
  }
}

console.log(
  `Static build verified: ${totalQuestions} questions in one master JSON across 13 categories; internal archives and audit snapshots excluded.`
);

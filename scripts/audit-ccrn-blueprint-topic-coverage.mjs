import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const blueprint = JSON.parse(fs.readFileSync(path.join(root, "data/ccrn/blueprint.json"), "utf8"));
const bankPayload = JSON.parse(fs.readFileSync(path.join(root, "data/ccrn/questions.json"), "utf8"));
const questions = Array.isArray(bankPayload) ? bankPayload : bankPayload.questions;
const audit = fs.readFileSync(path.join(root, "data/ccrn/blueprint-topic-coverage-audit.md"), "utf8");
const errors = [];
const questionById = new Map((questions || []).map(q => [q.questionId, q]));
const expected = new Map();
for (const domain of blueprint.domains) {
  for (const topic of domain.officialTopics || []) {
    const key = `${domain.label}||${topic}`;
    if (expected.has(key)) errors.push(`Blueprint repeats topic: ${key}`);
    expected.set(key, domain.label);
  }
}
const rows = audit.split(/\r?\n/).filter(line =>
  line.startsWith("| ") && !line.startsWith("|---") && !line.includes("Blueprint domain")
);
const seen = new Set();
let supportMappings = 0;
let crossDomainMappings = 0;
let adequateRows = 0;
for (const line of rows) {
  const cells = line.split("|").slice(1, -1).map(cell => cell.trim());
  if (cells.length !== 4) {
    errors.push(`Malformed coverage row: ${line}`);
    continue;
  }
  const [domain, topic, idCell, assessment] = cells;
  const key = `${domain}||${topic}`;
  if (!expected.has(key)) errors.push(`Topic/domain not found in official blueprint: ${key}`);
  if (seen.has(key)) errors.push(`Duplicate coverage row: ${key}`);
  seen.add(key);
  if (!assessment.startsWith("Adequately covered")) errors.push(`${topic}: unresolved coverage status (${assessment})`);
  else adequateRows += 1;
  const ids = [...idCell.matchAll(/CCRN-ADULT-\d{4}/g)].map(match => match[0]);
  if (!ids.length) errors.push(`${topic}: no supporting question IDs`);
  if (new Set(ids).size !== ids.length) errors.push(`${topic}: duplicate supporting question ID`);
  for (const id of ids) {
    supportMappings += 1;
    const question = questionById.get(id);
    if (!question) errors.push(`${topic}: supporting question ${id} is absent from runtime bank`);
    else if (question.taxonomy?.subjectId !== blueprint.domains.find(d => d.label === domain)?.id) crossDomainMappings += 1;
  }
}
for (const key of expected.keys()) if (!seen.has(key)) errors.push(`Missing official blueprint topic: ${key}`);
if (rows.length !== expected.size) errors.push(`Expected ${expected.size} coverage rows, found ${rows.length}`);
if (!Array.isArray(questions) || questions.length !== blueprint.bankTarget.total) {
  errors.push(`Expected ${blueprint.bankTarget.total} runtime questions, found ${questions?.length ?? 0}`);
}
const result = {
  blueprintTopics: expected.size,
  coverageRows: rows.length,
  topicsAdequatelyCovered: adequateRows,
  supportMappings,
  crossDomainMappings,
  runtimeQuestions: questions?.length ?? 0,
  errors: errors.length,
  errorDetails: errors.slice(0, 100)
};
console.log(JSON.stringify(result, null, 2));
if (errors.length) process.exitCode = 1;

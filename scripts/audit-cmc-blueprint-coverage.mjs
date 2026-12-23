import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = relative => JSON.parse(fs.readFileSync(path.join(root, relative), "utf8"));

export function buildCoverageReport(questions) {
  const rules = [
    ["scad", "SCAD", /SCAD|spontaneous coronary artery dissection/i, 1],
    ["cardiac-arrest", "Cardiac arrest", /cardiac arrest|pulseless electrical activity|asystole|ventricular fibrillation|pulseless ventricular tachycardia/i, 1],
    ["sleep-apnea", "Sleep apnea", /sleep apnea|obstructive sleep/i, 1],
    ["delirium", "Delirium", /delirium/i, 1],
    ["vads", "Ventricular assist devices", /LVAD|Impella|VAD|ventricular assist device|mechanical circulatory support/i, 1],
    ["pleural-chest-tubes", "Pleural chest tubes and drains", /pleural chest tubes and drains|water-seal chamber|pleural chest tube|intercostal drain/i, 1],
    ["oxygen-delivery-devices", "Oxygen therapy delivery devices", /oxygen delivery device|Venturi mask|high-flow nasal cannula|non-rebreather mask/i, 1],
    ["cardiac-rehabilitation", "Cardiac rehabilitation", /cardiac rehabilitation|cardiac rehab/i, 1],
    ["cardiac-mri-ct", "Cardiac MRI and CT", /cardiac MRI|cardiac CT|CMR/i, 1],
    ["non-cardiac-chest-pain", "Non-cardiac chest pain", /non.?cardiac chest pain/i, 1],
    ["substance-use", "Substance use disorder", /substance use|cocaine|alcohol withdrawal|opioid use|opioid withdrawal/i, 1]
  ];
  const coverage = rules.map(([id, label, pattern, minimum]) => {
    const matches = questions.filter(question => pattern.test([
      question.stem, question.subcategory, question.rationale, question.clinicalPearl
    ].join(" ")));
    return { id, label, minimum, count: matches.length, questionIds: matches.map(question => question.id).sort(), status: matches.length >= minimum ? "covered" : "gap" };
  });
  return { blueprintEffectiveDate: "2026-11-19", questionCount: questions.length, coverage, gaps: coverage.filter(item => item.status === "gap") };
}

function loadQuestions() {
  const questions = [];
  for (let number = 1; number <= 21; number++) {
    const batch = read("content/cmc/batches/batch-" + String(number).padStart(3, "0") + ".json");
    questions.push(...(Array.isArray(batch) ? batch : batch.questions));
  }
  return questions;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = buildCoverageReport(loadQuestions());
  console.log("CMC 2026 blueprint topic coverage (" + report.questionCount + " questions):");
  for (const item of report.coverage) console.log(item.label + ": " + item.count + " [" + item.questionIds.join(", ") + "]");
  if (report.gaps.length) {
    console.error("Uncovered blueprint topics: " + report.gaps.map(item => item.label).join(", "));
    process.exitCode = 1;
  }
}

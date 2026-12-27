import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { CERTIFICATIONS, getCertification, listCertifications } from "../js/certification-registry.js";
import { normalizeCmcQuestion, CMC_DOMAIN_IDS } from "../js/cmc-question-adapter.js";
import { loadBarkleyQuestionBank } from "../js/barkley-question-adapter.js";
import { examMapping, filterQuestions } from "../js/question-engine.js";
import { allocateDomainQuotas, buildMockExam } from "../js/exam-engine.js";

const sourceQuestion = {
  id: "CMC-0001",
  domain: "I. Cardiovascular Conditions",
  subcategory: "Acute coronary syndrome",
  stem: "A patient with an inferior STEMI becomes hypotensive after nitroglycerin. Which finding suggests right ventricular involvement?",
  options: { A: "Crackles", B: "Elevated JVP with clear lungs", C: "Bounding pulses", D: "Increased urine output" },
  correctAnswer: "B",
  rationale: "Right ventricular infarction can impair right-sided forward flow and cause hypotension with elevated JVP.",
  distractorRationales: "A: Crackles suggest left-sided congestion. C: Bounding pulses are not characteristic. D: Reduced perfusion may lower urine output.",
  clinicalPearl: "Consider right ventricular involvement in inferior STEMI with hypotension.",
  references: [{ title: "ACS Guideline", url: "https://example.org/acs", year: 2025 }],
  clinicalReviewStatus: "evidence_based_verified",
  authoringStatus: "complete_draft"
};

test("registry exposes five separate PrepEd dropdown options", () => {
  assert.deepEqual(Object.keys(CERTIFICATIONS), ["aanpcb-fnp-c", "ancc-fnp-bc", "cmc", "barkley-prep", "ccrn-adult-direct-care"]);
  assert.equal(getCertification("cmc").bankFormat, "cmc-source-batches");
  assert.equal(getCertification("cmc").productId, "aacn-cmc");
  assert.equal(getCertification("cmc").name, "AACN Cardiac Medicine Certification (CMC)");
  assert.equal(getCertification("barkley-prep").bankFormat, "barkley-json-batches");
  assert.equal(getCertification("barkley-prep").productId, "barkley-prep");
  assert.equal(getCertification("barkley-prep").name, "Barkley Prep");
  assert.equal(getCertification("aanpcb-fnp-c").productId, "preped-fnp");
  assert.equal(getCertification("ancc-fnp-bc").blueprintPath, "./data/fnp/blueprints/ancc-fnp-bc.json");
  assert.equal(getCertification("ccrn-adult-direct-care").productId, "aacn-ccrn-adult");
  assert.equal(listCertifications().length, 5);
});

test("CMC adapter preserves IDs, correct answer, rationales, references, and source domain", () => {
  const question = normalizeCmcQuestion(sourceQuestion);
  assert.equal(question.questionId, "CMC-0001");
  assert.equal(question.correctOptionId, "B");
  assert.equal(question.options.length, 4);
  assert.equal(question.rationale.distractors.length, 3);
  assert.equal(question.references[0].year, 2025);
  assert.equal(question.examMappings.cmc.contentDomain, CMC_DOMAIN_IDS[sourceQuestion.domain]);
  assert.equal(question.reviewStatus, "evidence_based_verified");
  assert.equal(examMapping(question, "cmc").eligible, true);
});

test("CMC question filtering requires its own certification mapping and status", () => {
  const question = normalizeCmcQuestion(sourceQuestion);
  assert.equal(filterQuestions([question], { examId: "cmc", reviewStatuses: ["evidence_based_verified"] }).length, 1);
  assert.equal(filterQuestions([question], { examId: "cmc", reviewStatuses: ["release_approved"] }).length, 0);
  assert.equal(filterQuestions([question], { examId: "aanpcb-fnp-c", reviewStatuses: ["evidence_based_verified"] }).length, 0);
});

test("CMC blueprint allocates 75 scored questions proportionally across its four domains", async () => {
  const blueprint = JSON.parse(await readFile(new URL("../data/cmc/blueprint.json", import.meta.url), "utf8"));
  const quotas = allocateDomainQuotas(blueprint.domains, blueprint.exam.scoredItems);
  assert.deepEqual(quotas, {
    "cardiovascular-conditions": 16,
    "non-cardiovascular-conditions": 16,
    "therapeutic-interventions": 33,
    "monitoring-and-diagnostics": 10
  });
});

test("CMC mock exam excludes simulated pretest items from the scored denominator", () => {
  const blueprint = {
    certificationId: "cmc",
    exam: { totalItems: 4, scoredItems: 3, pretestItems: 1, durationMinutes: 120 },
    domains: [{ id: "cardiovascular-conditions", scoredItems: 100 }]
  };
  const questions = Array.from({ length: 4 }, (_, index) => {
    const question = normalizeCmcQuestion({ ...sourceQuestion, id: "CMC-" + String(index + 1).padStart(4, "0") });
    return question;
  });
  const mock = buildMockExam(questions, blueprint, {
    examId: "cmc", reviewStatuses: ["evidence_based_verified"], random: () => 0.25
  });
  assert.equal(mock.items.length, 4);
  assert.equal(mock.items.filter(item => item.scoring === "scored").length, 3);
  assert.equal(mock.items.filter(item => item.scoring === "simulated-pretest").length, 1);
});

test("CMC batch loader normalizes all 1,030 source items without losing IDs", async () => {
  const { loadCmcQuestionBank } = await import("../js/cmc-question-adapter.js");
  const { readFile } = await import("node:fs/promises");
  const path = new URL("../content/cmc/batches/", import.meta.url);
  const questions = await loadCmcQuestionBank({
    fetchImpl: async url => {
      const file = new URL(url.split("/").pop(), path);
      try {
        const body = await readFile(file, "utf8");
        return { ok: true, json: async () => JSON.parse(body) };
      } catch {
        return { ok: false, status: 404 };
      }
    }
  });
  assert.equal(questions.length, 1030);
  const correctedRosc = questions.find(question => question.questionId === "CMC-0663");
  assert.equal(correctedRosc.correctOptionId, "A");
  assert.deepEqual(correctedRosc.rationale.distractors.map(item => item.optionId).sort(), ["B", "C", "D"]);
  assert.equal(new Set(questions.map(question => question.questionId)).size, 1030);
  assert.equal(questions[0].questionId, "CMC-0001");
  assert.ok(questions.some(question => question.questionId === "CMC-1030"));
});


test("Barkley Prep loads 553 independent questions with complete answer and teaching fields", async () => {
  const root = new URL("../data/barkley/batches/", import.meta.url);
  const questions = await loadBarkleyQuestionBank({
    fetchImpl: async url => {
      try {
        const file = new URL(url.split("/").pop(), root);
        const body = await readFile(file, "utf8");
        return { ok: true, json: async () => JSON.parse(body) };
      } catch {
        return { ok: false, status: 404 };
      }
    }
  });
  assert.equal(questions.length, 553);
  assert.equal(questions[0].questionId, "BARKLEY-0001");
  assert.equal(questions.at(-1).questionId, "BARKLEY-0553");
  assert.equal(new Set(questions.map(question => question.questionId)).size, 553);
  assert.ok(questions.every(question => question.options.length === 4 && question.rationale.distractors.length === 3));
  assert.equal(filterQuestions(questions, { examId: "barkley-prep", reviewStatuses: ["draft"] }).length, 553);
  assert.equal(filterQuestions(questions, { examId: "cmc", reviewStatuses: ["draft"] }).length, 0);
});

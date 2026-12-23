import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { allocateDomainQuotas } from "../js/exam-engine.js";
import { examMapping, filterQuestions, scoreAttempt } from "../js/question-engine.js";
import { buildBlueprintPracticeSet, buildMockExam, scoreMockExam } from "../js/exam-engine.js";
import { getBookmarkedQuestionIds, getProgressSummary, recordAttempt, setBookmarked } from "../js/progress.js";
import { getCertification } from "../js/certification-registry.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = p => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const sum = items => items.reduce((n, item) => n + item.scoredItems, 0);

test("planned category allocation totals 1,000 across 13 categories", () => {
  const metadata = read("data/fnp/metadata.json");
  assert.equal(metadata.categories.length, 13);
  assert.equal(metadata.categories.reduce((n, c) => n + c.targetCount, 0), 1000);
  for (const category of metadata.categories) assert.ok(fs.existsSync(path.join(root, category.file)));
});

test("AANPCB blueprint totals 135 scored and 150 total items", () => {
  const blueprint = read("data/fnp/blueprints/aanpcb-fnp-c.json");
  assert.equal(sum(blueprint.domains), 135);
  assert.equal(sum(blueprint.ageDistribution), 135);
  assert.equal(blueprint.exam.totalItems, 150);
  assert.equal(blueprint.exam.pretestItems, 15);
});

test("current ANCC blueprint totals 150 scored and 175 total items", () => {
  const blueprint = read("data/fnp/blueprints/ancc-fnp-bc.json");
  assert.equal(sum(blueprint.domains), 150);
  assert.deepEqual(blueprint.domains.map(x => x.scoredItems), [29, 26, 29, 43, 23]);
  assert.deepEqual(blueprint.domains.map(x => x.publishedPercent), [19, 17, 19, 29, 15]);
  assert.equal(blueprint.source.effectiveDate, "2026-10-30");
  assert.equal(blueprint.source.testContentOutline, "https://www.nursingworld.org/globalassets/family-nurse-practitioner-tco_08292025-for-webposting.pdf");
  assert.equal(blueprint.secondaryClassifications.bodySystems.length, 13);
  assert.equal(blueprint.secondaryClassifications.drugAgents.length, 12);
  assert.equal(blueprint.secondaryClassifications.ageGroups.length, 8);
  assert.equal(blueprint.exam.totalItems, 175);
  assert.equal(blueprint.exam.pretestItems, 25);
});


test("ANCC mock exam follows the October 30, 2026 scored domain distribution", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  const blueprint = read("data/fnp/blueprints/ancc-fnp-bc.json");
  const scored = buildBlueprintPracticeSet(questions, blueprint, { reviewStatuses: ["clinically_reviewed"] });
  assert.equal(scored.length, 150);
  const counts = Object.fromEntries(blueprint.domains.map(domain => [
    domain.id,
    scored.filter(item => item.question.examMappings.anccFnpBc.contentDomain === domain.id).length
  ]));
  assert.deepEqual(counts, { assessment: 29, diagnosis: 26, planning: 29, implementation: 43, evaluation: 23 });
  const mock = buildMockExam(questions, blueprint, { reviewStatuses: ["clinically_reviewed"] });
  assert.equal(mock.items.length, 175);
  assert.equal(mock.scoredItems, 150);
  assert.equal(mock.simulatedPretestItems, 25);
});

test("largest-remainder domain allocation preserves requested count", () => {
  assert.deepEqual(allocateDomainQuotas([
    { id: "one", scoredItems: 2 }, { id: "two", scoredItems: 1 }, { id: "three", scoredItems: 1 }
  ], 10), { one: 5, two: 3, three: 2 });
});

test("all authored questions have unique IDs and file-matching subject taxonomy", () => {
  const metadata = read("data/fnp/metadata.json"), ids = new Set();
  for (const category of metadata.categories) {
    const questions = read(category.file);
    assert.ok(Array.isArray(questions));
    for (const question of questions) {
      assert.match(question.questionId, /^FNP-[A-Z0-9-]+-[0-9]{4}$/);
      assert.ok(!ids.has(question.questionId), "duplicate " + question.questionId);
      ids.add(question.questionId);
      assert.equal(question.taxonomy.subjectId, category.id);
    }
  }
});

test("authoritative FNP master JSON matches all category shards", () => {
  const metadata = read("data/fnp/metadata.json");
  const master = read(metadata.masterQuestionFile);
  assert.ok(Array.isArray(master));
  assert.equal(master.length, 1086);
  assert.equal(new Set(master.map(question => question.questionId)).size, master.length);
  for (const category of metadata.categories) {
    assert.deepEqual(master.filter(question => question.taxonomy?.subjectId === category.id), read(category.file), category.id + " shard matches master");
  }
});

test("scoreAttempt calculates raw practice score and preserves unanswered items", () => {
  const items = [
    { questionId: "Q1", correctOptionId: "B" },
    { questionId: "Q2", correctOptionId: "A" }
  ];
  const score = scoreAttempt(items, { Q1: "B" });
  assert.equal(score.correct, 1);
  assert.equal(score.incorrect, 1);
  assert.equal(score.percent, 50);
  assert.equal(score.outcomes[1].selectedOptionId, null);
});


const sampleQuestions = [
  {
    questionId: "TEST-1", correctOptionId: "A", reviewStatus: "approved_for_release",
    taxonomy: { subjectId: "cardiovascular", difficulty: "moderate", ageGroups: ["older-adult"] },
    examMappings: {
      aanpcbFnpC: { eligible: true, practiceDomain: "assess" },
      anccFnpBc: { eligible: true, contentDomain: "implementation" }
    }
  },
  {
    questionId: "TEST-2", correctOptionId: "B", reviewStatus: "approved_for_release",
    taxonomy: { subjectId: "respiratory-infectious", difficulty: "easy", ageGroups: ["adult"] },
    examMappings: {
      aanpcbFnpC: { eligible: true, practiceDomain: "plan" },
      anccFnpBc: { eligible: true, contentDomain: "assessment" }
    }
  },
  {
    questionId: "TEST-3", correctOptionId: "C", reviewStatus: "draft",
    taxonomy: { subjectId: "neurology-psychiatry", difficulty: "hard", ageGroups: ["adult"] },
    examMappings: {
      aanpcbFnpC: { eligible: true, practiceDomain: "evaluate" },
      anccFnpBc: { eligible: false, contentDomain: null }
    }
  }
];

test("certification mappings remain independent for AANPCB and ANCC", () => {
  assert.equal(examMapping(sampleQuestions[0], "aanpcb-fnp-c").practiceDomain, "assess");
  assert.equal(examMapping(sampleQuestions[0], "ancc-fnp-bc").contentDomain, "implementation");
  assert.equal(examMapping(sampleQuestions[1], "aanpcb-fnp-c").practiceDomain, "plan");
  assert.equal(examMapping(sampleQuestions[1], "ancc-fnp-bc").contentDomain, "assessment");
  assert.deepEqual(
    filterQuestions(sampleQuestions, { examId: "ancc-fnp-bc" }).map(q => q.questionId),
    ["TEST-1", "TEST-2"]
  );
});

test("release filtering excludes draft questions by default", () => {
  assert.deepEqual(
    filterQuestions(sampleQuestions, { examId: "aanpcb-fnp-c" }).map(q => q.questionId),
    ["TEST-1", "TEST-2"]
  );
  assert.equal(
    filterQuestions(sampleQuestions, { examId: "aanpcb-fnp-c", reviewStatuses: ["draft"] }).length,
    1
  );
});

test("blueprint practice sets allocate questions by the selected certification domains", () => {
  const aanBlueprint = {
    certificationId: "aanpcb-fnp-c",
    exam: { scoredItems: 2, pretestItems: 1, totalItems: 3 },
    domains: [{ id: "assess", scoredItems: 1 }, { id: "plan", scoredItems: 1 }]
  };
  const set = buildBlueprintPracticeSet(sampleQuestions, aanBlueprint, { random: () => 0.25 });
  assert.equal(set.length, 2);
  assert.deepEqual(set.map(x => x.scoring), ["scored", "scored"]);
  assert.deepEqual(
    set.map(x => x.question.examMappings.aanpcbFnpC.practiceDomain).sort(),
    ["assess", "plan"]
  );
});

test("mock exams label simulated pretest items and exclude them from scoring", () => {
  const blueprint = {
    certificationId: "aanpcb-fnp-c",
    exam: { scoredItems: 2, pretestItems: 1, totalItems: 3 },
    domains: [{ id: "assess", scoredItems: 1 }, { id: "plan", scoredItems: 1 }]
  };
  const exam = buildMockExam(sampleQuestions, blueprint, { random: () => 0.25, reviewStatuses: ["approved_for_release", "draft"] });
  assert.equal(exam.items.length, 3);
  assert.equal(exam.scoredItems, 2);
  assert.equal(exam.simulatedPretestItems, 1);
  assert.ok(exam.items.some(x => x.scoring === "simulated-pretest"));
  const scored = exam.items.filter(x => x.scoring === "scored");
  const responses = Object.fromEntries(scored.map(x => [x.question.questionId, x.question.correctOptionId]));
  assert.equal(scoreMockExam(exam, responses).total, 2);
  assert.match(exam.notice, /not actual or known board-exam pretest items/);
});

test("progress and bookmarks persist through an injected storage adapter", () => {
  const values = new Map();
  const storage = {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key)
  };
  const q = {
    questionId: "PROGRESS-1", correctOptionId: "B",
    taxonomy: { subjectId: "cardiovascular" },
    examMappings: { aanpcbFnpC: { practiceDomain: "assess" } }
  };
  recordAttempt(q, "A", { examId: "aanpcb-fnp-c", storage, attemptedAt: "2026-12-09T00:00:00.000Z" });
  assert.equal(getProgressSummary({ examId: "aanpcb-fnp-c", storage }).incorrect, 1);
  assert.deepEqual(getProgressSummary({ storage }).missedQuestionIds, ["PROGRESS-1"]);
  assert.equal(setBookmarked("PROGRESS-1", true, storage), true);
  assert.deepEqual(getBookmarkedQuestionIds(storage), ["PROGRESS-1"]);
});


test("metadata authored counts match all stored questions", () => {
  const metadata = read("data/fnp/metadata.json");
  let total = 0;
  for (const category of metadata.categories) {
    const questions = read(category.file);
    assert.equal(category.authoredCount, questions.length, category.id + " authoredCount mismatch");
    total += questions.length;
  }
  assert.equal(total, metadata.categories.reduce((sum, category) => sum + category.authoredCount, 0));
  assert.equal(metadata.initialMilestoneCount, 1000);
  assert.equal(metadata.maximumQuestionCount, null);
  assert.match(metadata.expansionPolicy, /No fixed maximum/);
});

test("every question explains exactly the three incorrect options once", () => {
  const metadata = read("data/fnp/metadata.json");
  for (const category of metadata.categories) {
    for (const question of read(category.file)) {
      const expected = ["A", "B", "C", "D"].filter(id => id !== question.correctOptionId).sort();
      const actual = question.rationale.distractors.map(item => item.optionId).sort();
      assert.deepEqual(actual, expected, question.questionId + " distractor mapping mismatch");
      assert.ok(question.rationale.distractors.every(item => item.whyIncorrect?.trim().length >= 10), question.questionId + " missing distractor explanation");
    }
  }
});


test("progress rejects invalid answers and reports unavailable storage", () => {
  const q = {
    questionId: "STORAGE-1", correctOptionId: "B",
    taxonomy: { subjectId: "cardiovascular" },
    examMappings: { aanpcbFnpC: { practiceDomain: "assess" } }
  };
  const storage = { getItem: () => null, setItem: () => { throw new Error("blocked"); } };
  assert.throws(() => recordAttempt(q, "E", { examId: "aanpcb-fnp-c", storage }), /valid selected option/);
  assert.throws(() => recordAttempt(q, "A", { examId: "aanpcb-fnp-c", storage }), /could not be saved/);
  assert.throws(() => setBookmarked("STORAGE-1", true, storage), /could not be saved/);
});


test("unanswered questions are saved as misses for progress review", () => {
  const values = new Map();
  const storage = {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key)
  };
  const question = { questionId: "UNANSWERED-1", correctOptionId: "B", taxonomy: { subjectId: "cardiovascular" }, examMappings: { aanpcbFnpC: { practiceDomain: "assess" } } };
  recordAttempt(question, null, { examId: "aanpcb-fnp-c", storage });
  const summary = getProgressSummary({ examId: "aanpcb-fnp-c", storage });
  assert.equal(summary.attempts, 1);
  assert.equal(summary.correct, 0);
  assert.equal(summary.incorrect, 1);
  assert.deepEqual(summary.missedQuestionIds, ["UNANSWERED-1"]);
});

test("progress and bookmark readers tolerate malformed stored values", () => {
  const storage = {
    getItem: key => key.endsWith("progress") ? JSON.stringify({ unexpected: true }) : JSON.stringify({ not: "an array" }),
    setItem: () => {}
  };
  assert.equal(getProgressSummary({ storage }).attempts, 0);
  assert.deepEqual(getBookmarkedQuestionIds(storage), []);
});


test("the clinically reviewed bank can fill both certification blueprint simulations", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  for (const [examId, blueprintPath] of [
    ["aanpcb-fnp-c", "data/fnp/blueprints/aanpcb-fnp-c.json"],
    ["ancc-fnp-bc", "data/fnp/blueprints/ancc-fnp-bc.json"]
  ]) {
    const blueprint = read(blueprintPath);
    const reviewStatuses = ["clinically_reviewed"];
    const practice = buildBlueprintPracticeSet(questions, blueprint, { examId, reviewStatuses });
    assert.equal(practice.length, blueprint.exam.scoredItems, examId + " scored quota");
    if (examId === "aanpcb-fnp-c") {
      const ageCounts = Object.fromEntries(blueprint.ageDistribution.map(age => [age.id, 0]));
      const domainCounts = Object.fromEntries(blueprint.domains.map(domain => [domain.id, 0]));
      for (const item of practice) {
        domainCounts[item.question.examMappings.aanpcbFnpC.practiceDomain] += 1;
        const matchingAges = item.question.taxonomy.ageGroups.filter(age => Object.hasOwn(ageCounts, age));
        assert.equal(matchingAges.length, 1, item.question.questionId + " must have one AANPCB age group");
        ageCounts[matchingAges[0]] += 1;
      }
      assert.deepEqual(domainCounts, Object.fromEntries(blueprint.domains.map(domain => [domain.id, domain.scoredItems])));
      assert.deepEqual(ageCounts, Object.fromEntries(blueprint.ageDistribution.map(age => [age.id, age.scoredItems])));
    }
    const mock = buildMockExam(questions, blueprint, { examId, reviewStatuses });
    assert.equal(mock.items.length, blueprint.exam.totalItems, examId + " total exam length");
    assert.equal(mock.scoredItems, blueprint.exam.scoredItems);
    assert.equal(mock.simulatedPretestItems, blueprint.exam.pretestItems);
    assert.equal(new Set(mock.items.map(item => item.question.questionId)).size, mock.items.length);
    const responses = Object.fromEntries(mock.items
      .filter(item => item.scoring === "scored")
      .map(item => [item.question.questionId, item.question.correctOptionId]));
    const score = scoreMockExam(mock, responses);
    assert.equal(score.total, blueprint.exam.scoredItems);
    assert.equal(score.correct, blueprint.exam.scoredItems);
    assert.equal(score.percent, 100);
  }
});

test("all current FNP questions remain non-release until clinical approval", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  assert.ok(questions.length > 0);
  assert.ok(questions.every(question => question.reviewStatus !== "approved_for_release"));
  const eligibleAANPCB = questions.filter(question => question.examMappings.aanpcbFnpC.eligible && question.reviewStatus === "clinically_reviewed").length;
  const eligibleANCC = questions.filter(question => question.examMappings.anccFnpBc.eligible && question.reviewStatus === "clinically_reviewed").length;
  assert.equal(filterQuestions(questions, { examId: "aanpcb-fnp-c" }).length, 0);
  assert.equal(filterQuestions(questions, { examId: "ancc-fnp-bc" }).length, 0);
  assert.equal(filterQuestions(questions, { examId: "aanpcb-fnp-c", reviewStatuses: ["clinically_reviewed"] }).length, eligibleAANPCB);
  assert.equal(filterQuestions(questions, { examId: "ancc-fnp-bc", reviewStatuses: ["clinically_reviewed"] }).length, eligibleANCC);
});


test("a question leaves the missed list after its latest attempt is correct", () => {
  const values = new Map();
  const storage = {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key)
  };
  const question = {
    questionId: "LATEST-MISS-1", correctOptionId: "B",
    taxonomy: { subjectId: "cardiovascular" },
    examMappings: { aanpcbFnpC: { practiceDomain: "assess" } }
  };
  recordAttempt(question, "A", { examId: "aanpcb-fnp-c", storage, attemptedAt: "2026-12-09T10:00:00.000Z" });
  assert.deepEqual(getProgressSummary({ examId: "aanpcb-fnp-c", storage }).missedQuestionIds, ["LATEST-MISS-1"]);
  recordAttempt(question, "B", { examId: "aanpcb-fnp-c", storage, attemptedAt: "2026-12-09T10:05:00.000Z" });
  const summary = getProgressSummary({ examId: "aanpcb-fnp-c", storage });
  assert.deepEqual(summary.missedQuestionIds, []);
  assert.equal(summary.attempts, 2, "historical attempts remain in lifetime progress");
  assert.equal(summary.correct, 1);
});


test("cardiovascular distractor explanations are matched to their option text", () => {
  const questions = read("data/fnp/questions/cardiovascular.json");
  const byId = id => questions.find(question => question.questionId === id);
  const explanation = (id, optionId) => byId(id).rationale.distractors.find(item => item.optionId === optionId)?.whyIncorrect ?? "";
  assert.match(explanation("FNP-CV-0010", "B"), /urine culture/i);
  assert.match(explanation("FNP-CV-0010", "C"), /throat culture/i);
  assert.match(explanation("FNP-CV-0010", "D"), /troponin/i);
  assert.match(explanation("FNP-CV-0014", "B"), /localized ST elevation/i);
  assert.match(explanation("FNP-CV-0014", "C"), /shortened QT/i);
  assert.match(explanation("FNP-CV-0014", "D"), /peaked T waves/i);
  assert.match(explanation("FNP-CV-0016", "D"), /discontinuing lipid-lowering therapy/i);
});


test("manually audited distractor explanations match their answer choices", () => {
  const getWhy = (path, questionId, optionId) => read(path).find(q => q.questionId === questionId).rationale.distractors.find(d => d.optionId === optionId).whyIncorrect;
  const checks = [
    ["data/fnp/questions/cardiovascular.json","FNP-CV-0010","B",/urine culture/i],
    ["data/fnp/questions/cardiovascular.json","FNP-CV-0010","C",/throat culture/i],
    ["data/fnp/questions/cardiovascular.json","FNP-CV-0010","D",/troponin/i],
    ["data/fnp/questions/cardiovascular.json","FNP-CV-0014","B",/localized ST elevation/i],
    ["data/fnp/questions/cardiovascular.json","FNP-CV-0014","C",/shortened QT/i],
    ["data/fnp/questions/cardiovascular.json","FNP-CV-0014","D",/peaked T waves/i],
    ["data/fnp/questions/cardiovascular.json","FNP-CV-0016","D",/discontinuing lipid-lowering therapy/i],
    ["data/fnp/questions/endocrine-metabolic-hematology.json","FNP-EMH-0001","B",/loop diuretic/i],
    ["data/fnp/questions/endocrine-metabolic-hematology.json","FNP-EMH-0001","C",/NSAID/i],
    ["data/fnp/questions/endocrine-metabolic-hematology.json","FNP-EMH-0001","D",/potassium supplements/i],
    ["data/fnp/questions/endocrine-metabolic-hematology.json","FNP-EMH-0004","B",/long-acting insulin/i],
    ["data/fnp/questions/endocrine-metabolic-hematology.json","FNP-EMH-0004","C",/glucagon/i],
    ["data/fnp/questions/endocrine-metabolic-hematology.json","FNP-EMH-0004","D",/waiting an hour/i],
    ["data/fnp/questions/endocrine-metabolic-hematology.json","FNP-EMH-0006","C",/central hyperthyroidism/i],
    ["data/fnp/questions/endocrine-metabolic-hematology.json","FNP-EMH-0006","D",/euthyroid sick syndrome/i],
    ["data/fnp/questions/gastrointestinal-hepatobiliary.json","FNP-GI-0003","B",/irritable bowel syndrome/i],
    ["data/fnp/questions/gastrointestinal-hepatobiliary.json","FNP-GI-0003","C",/reflux/i],
    ["data/fnp/questions/gastrointestinal-hepatobiliary.json","FNP-GI-0003","D",/appendicitis/i],
    ["data/fnp/questions/gastrointestinal-hepatobiliary.json","FNP-GI-0005","B",/LDL cholesterol/i],
    ["data/fnp/questions/gastrointestinal-hepatobiliary.json","FNP-GI-0005","C",/appendectomy/i],
    ["data/fnp/questions/gastrointestinal-hepatobiliary.json","FNP-GI-0005","D",/skin nevus/i],
    ["data/fnp/questions/womens-health-pregnancy-pediatrics.json","FNP-WHP-0008","B",/pelvic pain/i],
    ["data/fnp/questions/neurology-psychiatry.json","FNP-NP-0007","B",/bacterial meningitis/i],
    ["data/fnp/questions/neurology-psychiatry.json","FNP-NP-0007","C",/preventive migraine treatment/i],
    ["data/fnp/questions/neurology-psychiatry.json","FNP-NP-0007","D",/increasing triptan use/i],
    ["data/fnp/questions/renal-genitourinary.json","FNP-RGU-0001","B",/chronic NSAID/i],
    ["data/fnp/questions/renal-genitourinary.json","FNP-RGU-0001","C",/loop diuretics/i],
    ["data/fnp/questions/renal-genitourinary.json","FNP-RGU-0001","D",/potassium supplements/i],
    ["data/fnp/questions/dermatology-heent.json","FNP-DH-0001","C",/topical antifungal/i],
    ["data/fnp/questions/dermatology-heent.json","FNP-DH-0001","D",/absence of pain/i],
    ["data/fnp/questions/dermatology-heent.json","FNP-DH-0002","B",/antifungal/i],
    ["data/fnp/questions/dermatology-heent.json","FNP-DH-0002","C",/antiviral/i],
    ["data/fnp/questions/dermatology-heent.json","FNP-DH-0002","D",/self-limited/i],
    ["data/fnp/questions/geriatrics-prevention-professional-mixed.json","FNP-GPP-0004","C",/hypertensive emergency/i],
    ["data/fnp/questions/geriatrics-prevention-professional-mixed.json","FNP-GPP-0004","D",/white-coat hypertension/i],
    ["data/fnp/questions/advanced-pharmacology-medication-safety.json","FNP-APM-0006","B",/hypoglycemia/i],
    ["data/fnp/questions/advanced-pharmacology-medication-safety.json","FNP-APM-0006","C",/renal failure/i],
    ["data/fnp/questions/advanced-pharmacology-medication-safety.json","FNP-APM-0006","D",/SSRI efficacy/i],
    ["data/fnp/questions/integrated-multisystem.json","FNP-IMS-0002","C",/aggressive debridement/i],
    ["data/fnp/questions/integrated-multisystem.json","FNP-IMS-0002","D",/high compression|compression/i]
  ];
  for (const [path, id, optionId, pattern] of checks) assert.match(getWhy(path, id, optionId), pattern, `${id} option ${optionId}`);
});


test("previously flagged distractor mappings remain aligned with the actual wrong options", () => {
  const cases = [
    ["data/fnp/questions/respiratory-infectious.json","FNP-RI-0020", {B:/Active TB must be excluded/i,C:/Repeating the IGRA/i,D:/pneumonia antibiotics/i}],
    ["data/fnp/questions/gastrointestinal-hepatobiliary.json","FNP-GI-0019", {B:/formed stool/i,C:/Ova and parasite/i,D:/Antimotility therapy/i}],
    ["data/fnp/questions/womens-health-pregnancy-pediatrics.json","FNP-WHP-0019", {B:/ulipristal/i,C:/5 days/i,D:/pregnancy test/i}],
    ["data/fnp/questions/womens-health-pregnancy-pediatrics.json","FNP-WHP-0020", {B:/future pregnancy/i,C:/maternal anemia/i,D:/Rh-positive/i}],
    ["data/fnp/questions/musculoskeletal-rheumatology.json","FNP-MSK-0016", {B:/too high/i,C:/Higher serum urate/i,D:/Treat-to-target/i}],
    ["data/fnp/questions/renal-genitourinary.json","FNP-RGU-0016", {B:/NSAIDs/i,C:/Antibiotic selection/i,D:/Delaying treatment/i}],
    ["data/fnp/questions/population-health-screening-prevention.json","FNP-PH-0018", {B:/visible/i,C:/Routine screening/i,D:/pregnancy/i}]
  ];
  for (const [path, id, expected] of cases) {
    const question = read(path).find(item => item.questionId === id);
    assert.ok(question, "missing audited question " + id);
    const wrongIds = ["A","B","C","D"].filter(optionId => optionId !== question.correctOptionId).sort();
    assert.deepEqual(question.rationale.distractors.map(item => item.optionId).sort(), wrongIds, id + " must explain exactly the three incorrect options");
    for (const [optionId, pattern] of Object.entries(expected)) {
      const explanation = question.rationale.distractors.find(item => item.optionId === optionId)?.whyIncorrect ?? "";
      assert.match(explanation, pattern, id + " option " + optionId);
    }
  }
});

test("new cardiovascular and endocrine questions retain their source-specific answer decisions", () => {
  const cardiovascular = read("data/fnp/questions/cardiovascular.json");
  const endocrine = read("data/fnp/questions/endocrine-metabolic-hematology.json");
  const gastrointestinal = read("data/fnp/questions/gastrointestinal-hepatobiliary.json");
  const neurology = read("data/fnp/questions/neurology-psychiatry.json");
  const renal = read("data/fnp/questions/renal-genitourinary.json");
  const integrated = read("data/fnp/questions/integrated-multisystem.json");
  const naloxoneRelapse = integrated.find(item => item.questionId === "FNP-IMS-0035");
  const neurolepticMalignant = integrated.find(item => item.questionId === "FNP-IMS-0036");
  const finerenoneMonitoring = renal.find(item => item.questionId === "FNP-RGU-0048");
  const dermatology = read("data/fnp/questions/dermatology-heent.json");
  const apm = read("data/fnp/questions/advanced-pharmacology-medication-safety.json");
  const finerenoneInteraction = apm.find(item => item.questionId === "FNP-APM-0040");
  const colchicineInteraction = apm.find(item => item.questionId === "FNP-APM-0041");
  const roflumilast = dermatology.find(item => item.questionId === "FNP-DH-0041");
  const adMaintenance = dermatology.find(item => item.questionId === "FNP-DH-0040");
  const strokeGlucose = neurology.find(item => item.questionId === "FNP-NP-0060");
  const firstSeizureDecision = neurology.find(item => item.questionId === "FNP-NP-0061");
  const respiratory = read("data/fnp/questions/respiratory-infectious.json");
  const geriatrics = read("data/fnp/questions/geriatrics-prevention-professional-mixed.json");
  const women = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const postpartumSevereHypertension = women.find(item => item.questionId === "FNP-WHP-0073");
  const viralCap = respiratory.find(item => item.questionId === "FNP-RI-0057");
  const nonsevereCap = respiratory.find(item => item.questionId === "FNP-RI-0058");
  const oralAppliance = respiratory.find(item => item.questionId === "FNP-RI-0059");
  const papAdherence = respiratory.find(item => item.questionId === "FNP-RI-0975");
  const copdSmokingCessation = respiratory.find(item => item.questionId === "FNP-RI-1017");
  const fallExercise = geriatrics.find(item => item.questionId === "FNP-GPP-0040");
  const anticholinergic = geriatrics.find(item => item.questionId === "FNP-GPP-0041");
  const oxygen = cardiovascular.find(item => item.questionId === "FNP-CV-0079");
  const hfimpEF = cardiovascular.find(item => item.questionId === "FNP-CV-0081");
  const hcmFamilyScreening = cardiovascular.find(item => item.questionId === "FNP-CV-0082");
  const endocarditisProphylaxis = cardiovascular.find(item => item.questionId === "FNP-CV-0083");
  const acutePericarditis = cardiovascular.find(item => item.questionId === "FNP-CV-0084");
  const aorticDissection = cardiovascular.find(item => item.questionId === "FNP-CV-0085");
  const betaBlocker = cardiovascular.find(item => item.questionId === "FNP-CV-0080");
  const sglt2 = endocrine.find(item => item.questionId === "FNP-EMH-0056");
  const acromegaly = endocrine.find(item => item.questionId === "FNP-EMH-0058");
  const glp1 = endocrine.find(item => item.questionId === "FNP-EMH-0057");
  const eoe = gastrointestinal.find(item => item.questionId === "FNP-GI-0059");
  const hPyloriCure = gastrointestinal.find(item => item.questionId === "FNP-GI-0061");
  const hPyloriRegimen = gastrointestinal.find(item => item.questionId === "FNP-GI-0062");
  const hPyloriFirstLine = gastrointestinal.find(item => item.questionId === "FNP-GI-0015");
  const thrombectomy = neurology.find(item => item.questionId === "FNP-NP-0059");
  assert.equal(oxygen.correctOptionId, "B");
  assert.match(oxygen.rationale.correctAnswer, /saturation is at least 90%/i);
  assert.equal(betaBlocker.correctOptionId, "C");
  assert.match(betaBlocker.rationale.correctAnswer, /1 to 2 weeks/i);
  assert.equal(hfimpEF.correctOptionId, "B");
  assert.match(hfimpEF.rationale.correctAnswer, /continuing guideline-directed medical therapy/i);
  assert.equal(hcmFamilyScreening.correctOptionId, "B");
  assert.match(hcmFamilyScreening.rationale.correctAnswer, /cascade genetic testing of at-risk relatives/i);
  assert.equal(endocarditisProphylaxis.correctOptionId, "A");
  assert.match(endocarditisProphylaxis.rationale.correctAnswer, /single 2-g oral dose of amoxicillin 30 to 60 minutes before the procedure/i);
  assert.equal(acutePericarditis.correctOptionId, "B");
  assert.match(acutePericarditis.rationale.correctAnswer, /large pericardial effusion greater than 20 mm and fever above 38°C/i);
  assert.equal(aorticDissection.correctOptionId, "B");
  assert.match(aorticDissection.rationale.correctAnswer, /intravenous beta blockers as initial treatment/i);
  assert.ok(betaBlocker.references.some(reference => reference.url.includes("dailymed.nlm.nih.gov")));
  assert.equal(sglt2.correctOptionId, "A");
  assert.equal(acromegaly.correctOptionId, "A");
  assert.match(acromegaly.rationale.correctAnswer, /age-adjusted serum IGF-1/i);
  assert.match(sglt2.rationale.correctAnswer, /continued safely until kidney failure/i);
  assert.equal(sglt2.reviewStatus, "clinically_reviewed");
  assert.equal(glp1.correctOptionId, "A");
  assert.match(glp1.rationale.correctAnswer, /kidney disease progression and cardiovascular risk/i);
  assert.equal(eoe.correctOptionId, "A");
  assert.match(eoe.rationale.correctAnswer, /symptoms, endoscopic findings, and histologic outcomes/i);
  assert.ok(eoe.references.some(reference => reference.url.includes("10.14309/ajg.0000000000003194")));
  assert.equal(hPyloriCure.correctOptionId, "A");
  assert.match(hPyloriCure.rationale.correctAnswer, /rifabutin-based triple therapy/i);
  assert.equal(hPyloriRegimen.correctOptionId, "A");
  assert.match(hPyloriRegimen.rationale.correctAnswer, /vonoprazan-amoxicillin dual therapy/i);
  assert.equal(hPyloriFirstLine.correctOptionId, "D");
  assert.match(hPyloriFirstLine.rationale.correctAnswer, /optimized bismuth quadruple therapy for 14 days/i);
  assert.equal(thrombectomy.correctOptionId, "C");
  assert.match(thrombectomy.rationale.correctAnswer, /harmful and not recommended/i);
  assert.equal(viralCap.correctOptionId, "B");
  assert.match(viralCap.rationale.correctAnswer, /conditionally suggests not prescribing empiric antibiotics/i);
  assert.equal(nonsevereCap.correctOptionId, "B");
  assert.match(nonsevereCap.rationale.correctAnswer, /minimum of 3 days/i);
  assert.equal(oralAppliance.correctOptionId, "A");
  assert.match(oralAppliance.rationale.correctAnswer, /custom, titratable mandibular advancement device/i);
  assert.equal(papAdherence.correctOptionId, "B");
  assert.match(papAdherence.rationale.correctAnswer, /large mask leak/i);
  assert.equal(copdSmokingCessation.correctOptionId, "A");
  assert.match(copdSmokingCessation.rationale.correctAnswer, /behavioral counseling with evidence-based pharmacotherapy/i);
  assert.equal(fallExercise.correctOptionId, "A");
  assert.match(fallExercise.rationale.correctAnswer, /exercise interventions/i);
  assert.equal(fallExercise.reviewStatus, "clinically_reviewed");
  assert.equal(anticholinergic.correctOptionId, "B");
  assert.match(anticholinergic.rationale.correctAnswer, /highly anticholinergic/i);
  assert.equal(postpartumSevereHypertension.correctOptionId, "A");
  assert.match(postpartumSevereHypertension.rationale.correctAnswer, /30 to 60 minutes/i);
  assert.equal(adMaintenance.correctOptionId, "A");
  assert.match(adMaintenance.rationale.correctAnswer, /intermittent use of medium-potency topical corticosteroids/i);
  assert.equal(strokeGlucose.correctOptionId, "B");
  assert.match(strokeGlucose.rationale.correctAnswer, /does not recommend intensive glucose control/i);
  assert.equal(firstSeizureDecision.correctOptionId, "B");
  assert.match(firstSeizureDecision.rationale.correctAnswer, /does not improve the likelihood of long-term sustained remission/i);
  assert.equal(finerenoneMonitoring.correctOptionId, "B");
  assert.match(finerenoneMonitoring.rationale.correctAnswer, /1 month after initiation and then every 4 months/i);
  assert.equal(finerenoneInteraction.correctOptionId, "A");
  assert.match(finerenoneInteraction.rationale.correctAnswer, /potassium is above 5.0 mEq\/L/i);
  assert.equal(colchicineInteraction.correctOptionId, "B");
  assert.match(colchicineInteraction.rationale.correctAnswer, /contraindicated in patients with renal impairment/i);
  assert.equal(naloxoneRelapse.correctOptionId, "B");
  assert.match(naloxoneRelapse.rationale.correctAnswer, /every 2 to 3 minutes/i);
  assert.equal(neurolepticMalignant.correctOptionId, "A");
  assert.match(neurolepticMalignant.rationale.correctAnswer, /IV dantrolene/i);
  assert.equal(roflumilast.correctOptionId, "A");
  assert.match(roflumilast.rationale.correctAnswer, /2025 AAD focused update/i);
});

test("AANPCB-eligible questions have one age tag and mock exams match published age marginals", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  const allowed = new Set(["newborn", "infant", "toddler", "child", "adolescent", "young-adult", "middle-adult", "older-adult"]);
  for (const question of questions.filter(q => q.examMappings.aanpcbFnpC.eligible)) {
    const ageTags = question.taxonomy.ageGroups.filter(age => allowed.has(age));
    assert.equal(ageTags.length, 1, question.questionId + " must have exactly one AANPCB age-group tag");
  }
  const blueprint = read("data/fnp/blueprints/aanpcb-fnp-c.json");
  const scored = buildBlueprintPracticeSet(questions, blueprint, { examId: "aanpcb-fnp-c", reviewStatuses: ["clinically_reviewed"], random: () => 0.5 });
  assert.equal(scored.length, 135);
  for (const age of blueprint.ageDistribution) {
    assert.equal(scored.filter(item => item.question.taxonomy.ageGroups[0] === age.id).length, age.scoredItems, age.id + " age quota");
  }
});


test("all stored taxonomy body-system and age-group tags are non-empty strings", () => {
  const metadata = read("data/fnp/metadata.json");
  for (const category of metadata.categories) {
    for (const question of read(category.file)) {
      assert.ok(Array.isArray(question.taxonomy.bodySystems) && question.taxonomy.bodySystems.length > 0,
        question.questionId + " must have body-system tags");
      assert.ok(question.taxonomy.bodySystems.every(value => typeof value === "string" && value.trim()),
        question.questionId + " body-system tags must be non-empty strings");
      assert.ok(Array.isArray(question.taxonomy.ageGroups) && question.taxonomy.ageGroups.length > 0,
        question.questionId + " must have age-group tags");
      assert.ok(question.taxonomy.ageGroups.every(value => typeof value === "string" && value.trim()),
        question.questionId + " age-group tags must be non-empty strings");
    }
  }
});



test("new hematology and pituitary questions preserve current guideline distinctions and editorial review status", () => {
  const questions = read("data/fnp/questions/endocrine-metabolic-hematology.json");
  const byId = id => questions.find(question => question.questionId === id);
  const itp = byId("FNP-EMH-0046");
  assert.equal(itp.correctOptionId, "C");
  assert.match(itp.rationale.correctAnswer, /at least 30|≥30/);
  assert.match(itp.references[0].organization, /American Society of Hematology/);
  const ttp = byId("FNP-EMH-0047");
  assert.equal(ttp.correctOptionId, "B");
  assert.match(ttp.rationale.correctAnswer, /ADAMTS-13/);
  assert.match(ttp.rationale.correctAnswer, /plasma exchange/);
  const centralThyroid = byId("FNP-EMH-0048");
  assert.equal(centralThyroid.correctOptionId, "B");
  assert.match(centralThyroid.rationale.correctAnswer, /inappropriately normal/);
  const centralAdrenal = byId("FNP-EMH-0049");
  assert.equal(centralAdrenal.correctOptionId, "C");
  assert.match(centralAdrenal.rationale.correctAnswer, /8–9 AM/);
  for (const id of ["FNP-EMH-0046","FNP-EMH-0047","FNP-EMH-0048","FNP-EMH-0049"]) {
    assert.equal(byId(id).reviewStatus, "clinically_reviewed");
    assert.equal(byId(id).rationale.distractors.length, 3);
  }
});


test("new febrile-infant and Kawasaki questions follow AAP/AHA guidance and are editorially reviewed", () => {
  const questions = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const byId = id => questions.find(question => question.questionId === id);
  const febrileInfant = byId("FNP-WHP-0060");
  assert.equal(febrileInfant.correctOptionId, "D");
  assert.deepEqual(febrileInfant.taxonomy.ageGroups, ["newborn"]);
  assert.match(febrileInfant.rationale.correctAnswer, /8–21 days/);
  assert.match(febrileInfant.rationale.correctAnswer, /cerebrospinal fluid/i);
  assert.match(febrileInfant.rationale.correctAnswer, /hospital monitoring/i);
  const kawasaki = byId("FNP-WHP-0061");
  assert.equal(kawasaki.correctOptionId, "C");
  assert.match(kawasaki.rationale.correctAnswer, /four principal Kawasaki disease features/i);
  assert.match(kawasaki.rationale.correctAnswer, /echocardiography/i);
  assert.match(kawasaki.rationale.correctAnswer, /intravenous immunoglobulin/i);
  for (const id of ["FNP-WHP-0060","FNP-WHP-0061"]) {
    assert.equal(byId(id).reviewStatus, "clinically_reviewed");
    assert.equal(byId(id).rationale.distractors.length, 3);
  }
});


test("new GI emergency questions use current guideline actions and are editorially reviewed", () => {
  const questions = read("data/fnp/questions/gastrointestinal-hepatobiliary.json");
  const byId = id => questions.find(question => question.questionId === id);
  const asuc = byId("FNP-GI-0049");
  assert.equal(asuc.correctOptionId, "C");
  assert.match(asuc.rationale.correctAnswer, /acute severe ulcerative colitis/i);
  assert.match(asuc.rationale.correctAnswer, /intravenous corticosteroids/i);
  const variceal = byId("FNP-GI-0050");
  assert.equal(variceal.correctOptionId, "B");
  assert.match(variceal.rationale.correctAnswer, /Baveno VIII/);
  assert.match(variceal.rationale.correctAnswer, /vasoactive medication/i);
  const appendicitis = byId("FNP-GI-0051");
  assert.equal(appendicitis.correctOptionId, "B");
  assert.match(appendicitis.rationale.correctAnswer, /MRI/);
  assert.match(appendicitis.rationale.correctAnswer, /pregnancy/i);
  for (const id of ["FNP-GI-0049","FNP-GI-0050","FNP-GI-0051"]) {
    assert.equal(byId(id).reviewStatus, "clinically_reviewed");
    assert.equal(byId(id).rationale.distractors.length, 3);
  }
});


test("new 2026 dyslipidemia questions reflect ApoB, Lp(a) cascade, and FH guidance", () => {
  const questions = read("data/fnp/questions/cardiovascular.json");
  const byId = id => questions.find(question => question.questionId === id);
  const apoB = byId("FNP-CV-0070");
  assert.equal(apoB.correctOptionId, "A");
  assert.match(apoB.rationale.correctAnswer, /ApoB measurement/i);
  assert.match(apoB.rationale.correctAnswer, /at least 150 mg\/dL/);
  const lpa = byId("FNP-CV-0071");
  assert.equal(lpa.correctOptionId, "B");
  assert.match(lpa.rationale.correctAnswer, /cascade testing of first-degree family members/i);
  const fh = byId("FNP-CV-0072");
  assert.equal(fh.correctOptionId, "C");
  assert.match(fh.rationale.correctAnswer, /LDL-C of at least 190 mg\/dL/);
  assert.match(fh.rationale.correctAnswer, /genetic testing/i);
  for (const id of ["FNP-CV-0070","FNP-CV-0071","FNP-CV-0072"]) {
    assert.equal(byId(id).reviewStatus, "clinically_reviewed");
    assert.equal(byId(id).rationale.distractors.length, 3);
  }
});


test("new croup, CKD, denosumab, and meningitis questions preserve guideline actions", () => {
  const ri = read("data/fnp/questions/respiratory-infectious.json");
  const croup = ri.find(question => question.questionId === "FNP-RI-0050");
  assert.equal(croup.correctOptionId, "A");
  assert.match(croup.rationale.correctAnswer, /nebulized epinephrine/i);
  assert.match(croup.rationale.correctAnswer, /2–4 hours/);
  const renal = read("data/fnp/questions/renal-genitourinary.json");
  const sglt2 = renal.find(question => question.questionId === "FNP-RGU-0035");
  assert.equal(sglt2.correctOptionId, "A");
  assert.match(sglt2.rationale.correctAnswer, /eGFR of at least 20/);
  const finerenone = renal.find(question => question.questionId === "FNP-RGU-0036");
  assert.equal(finerenone.correctOptionId, "A");
  assert.match(finerenone.rationale.correctAnswer, /eGFR greater than 25/);
  const msk = read("data/fnp/questions/musculoskeletal-rheumatology.json");
  const denosumab = msk.find(question => question.questionId === "FNP-MSK-0043");
  assert.equal(denosumab.correctOptionId, "C");
  assert.match(denosumab.rationale.correctAnswer, /zoledronate/i);
  const neuro = read("data/fnp/questions/neurology-psychiatry.json");
  const meningitis = neuro.find(question => question.questionId === "FNP-NP-0051");
  assert.equal(meningitis.correctOptionId, "B");
  assert.match(meningitis.rationale.correctAnswer, /within 1 hour/);
  for (const q of [croup,sglt2,finerenone,denosumab,meningitis]) {
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.equal(q.rationale.distractors.length, 3);
  }
});


test("new ocular and autoimmune blistering questions preserve urgent management and editorial review status", () => {
  const questions = read("data/fnp/questions/dermatology-heent.json");
  const byId = id => questions.find(question => question.questionId === id);
  const chemical = byId("FNP-DH-0034");
  assert.equal(chemical.correctOptionId, "A");
  assert.match(chemical.rationale.correctAnswer, /immediate copious irrigation/i);
  assert.match(chemical.rationale.correctAnswer, /physiologic range/i);
  const keratitis = byId("FNP-DH-0035");
  assert.equal(keratitis.correctOptionId, "C");
  assert.match(keratitis.rationale.correctAnswer, /urgent ophthalmologic assessment/i);
  assert.match(keratitis.rationale.correctAnswer, /corticosteroids should not be started/i);
  const pemphigoid = byId("FNP-DH-0036");
  assert.equal(pemphigoid.correctOptionId, "B");
  assert.match(pemphigoid.rationale.correctAnswer, /perilesional/i);
  assert.match(pemphigoid.rationale.correctAnswer, /direct immunofluorescence/i);
  for (const q of [chemical,keratitis,pemphigoid]) {
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.equal(q.rationale.distractors.length, 3);
  }
});


test("new dementia, perioperative GLP-1, hepatorenal syndrome-AKI, and febrile neutropenia items match guideline actions", () => {
  const geriatrics = read("data/fnp/questions/geriatrics-prevention-professional-mixed.json");
  const dementia = geriatrics.find(question => question.questionId === "FNP-GPP-0032");
  assert.equal(dementia.correctOptionId, "C");
  assert.match(dementia.rationale.correctAnswer, /substantial harm/i);
  const pharmacology = read("data/fnp/questions/advanced-pharmacology-medication-safety.json");
  const glp1 = pharmacology.find(question => question.questionId === "FNP-APM-0035");
  assert.equal(glp1.correctOptionId, "B");
  assert.match(glp1.rationale.correctAnswer, /most patients can continue/i);
  const integrated = read("data/fnp/questions/integrated-multisystem.json");
  const hrsAki = integrated.find(question => question.questionId === "FNP-IMS-0027");
  assert.equal(hrsAki.correctOptionId, "A");
  assert.match(hrsAki.rationale.correctAnswer, /HRS-AKI/i);
  assert.match(hrsAki.rationale.correctAnswer, /terlipressin/i);
  assert.match(hrsAki.rationale.correctAnswer, /24 hours/i);
  const hematology = read("data/fnp/questions/endocrine-metabolic-hematology.json");
  const neutropenia = hematology.find(question => question.questionId === "FNP-EMH-0050");
  assert.equal(neutropenia.correctOptionId, "A");
  assert.match(neutropenia.rationale.correctAnswer, /within 1 hour/i);
  for (const q of [dementia,glp1,hrsAki,neutropenia]) {
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.equal(q.rationale.distractors.length, 3);
  }
});


test("new ovarian torsion, postpartum infection, lung screening, osteoporosis, and diverticular abscess items are mapped and draft", () => {
  const whp = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const apm = read("data/fnp/questions/advanced-pharmacology-medication-safety.json");
  const torsion = whp.find(question => question.questionId === "FNP-WHP-0062");
  assert.equal(torsion.correctOptionId, "B");
  assert.match(torsion.rationale.correctAnswer, /Doppler flow alone should not guide/i);
  const endometritis = whp.find(question => question.questionId === "FNP-WHP-0063");
  assert.equal(endometritis.correctOptionId, "B");
  assert.match(endometritis.rationale.correctAnswer, /clindamycin plus gentamicin/i);
  const populationHealth = read("data/fnp/questions/population-health-screening-prevention.json");
  const lungScreen = populationHealth.find(question => question.questionId === "FNP-RI-0051");
  assert.equal(lungScreen.correctOptionId, "C");
  assert.match(lungScreen.rationale.correctAnswer, /at least a 20 pack-year/i);
  const msk = read("data/fnp/questions/musculoskeletal-rheumatology.json");
  const bisphosphonate = msk.find(question => question.questionId === "FNP-MSK-0044");
  assert.equal(bisphosphonate.correctOptionId, "C");
  assert.match(bisphosphonate.rationale.correctAnswer, /up to 10 years/i);
  const gi = read("data/fnp/questions/gastrointestinal-hepatobiliary.json");
  const abscess = gi.find(question => question.questionId === "FNP-GI-0052");
  assert.equal(abscess.correctOptionId, "B");
  assert.match(abscess.rationale.correctAnswer, /larger than 4 cm/i);
  for (const q of [torsion,endometritis,lungScreen,bisphosphonate,abscess]) {
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.equal(q.rationale.distractors.length, 3);
  }
});


test("new PBC and perioperative SGLT2 questions reflect 2026 guidance", () => {
  const gi = read("data/fnp/questions/gastrointestinal-hepatobiliary.json");
  const pbc = gi.find(question => question.questionId === "FNP-GI-0053");
  assert.equal(pbc.correctOptionId, "A");
  assert.match(pbc.rationale.correctAnswer, /ursodeoxycholic acid/i);
  const apm = read("data/fnp/questions/advanced-pharmacology-medication-safety.json");
  const perioperative = apm.find(question => question.questionId === "FNP-APM-0015");
  assert.equal(perioperative.correctOptionId, "A");
  assert.match(perioperative.rationale.correctAnswer, /withheld for at least three days/i);
  assert.match(perioperative.rationale.correctAnswer, /oral intake return/i);
  for (const q of [pbc,perioperative]) {
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.equal(q.rationale.distractors.length, 3);
  }
});


test("new myocarditis, pulmonary hypertension, aortic aneurysm, and hypertriglyceridemia questions use guideline thresholds", () => {
  const cv = read("data/fnp/questions/cardiovascular.json");
  const myocarditis = cv.find(question => question.questionId === "FNP-CV-0073");
  assert.equal(myocarditis.correctOptionId, "B");
  assert.match(myocarditis.rationale.correctAnswer, /3–6 months/i);
  const pulmonaryHypertension = cv.find(question => question.questionId === "FNP-CV-0074");
  assert.equal(pulmonaryHypertension.correctOptionId, "B");
  assert.match(pulmonaryHypertension.rationale.correctAnswer, /right-heart catheterization/i);
  const aneurysm = cv.find(question => question.questionId === "FNP-CV-0075");
  assert.equal(aneurysm.correctOptionId, "B");
  assert.match(aneurysm.rationale.correctAnswer, /at least 5.5 cm/i);
  const emh = read("data/fnp/questions/endocrine-metabolic-hematology.json");
  const hyperTG = emh.find(question => question.questionId === "FNP-EMH-0052");
  assert.equal(hyperTG.correctOptionId, "B");
  assert.match(hyperTG.rationale.correctAnswer, /against acute plasmapheresis as first-line therapy/i);
  assert.match(hyperTG.rationale.correctAnswer, /uncontrolled diabetes/i);
  for (const q of [myocarditis,pulmonaryHypertension,aneurysm,hyperTG]) {
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.equal(q.rationale.distractors.length, 3);
  }
});


test("new apixaban dose and drug-induced interstitial nephritis questions preserve safety actions", () => {
  const apm = read("data/fnp/questions/advanced-pharmacology-medication-safety.json");
  const apixaban = apm.find(question => question.questionId === "FNP-APM-0036");
  assert.equal(apixaban.correctOptionId, "B");
  assert.match(apixaban.rationale.correctAnswer, /at least two of these three criteria/i);
  const renal = read("data/fnp/questions/renal-genitourinary.json");
  const ain = renal.find(question => question.questionId === "FNP-RGU-0037");
  assert.equal(ain.correctOptionId, "B");
  assert.match(ain.rationale.correctAnswer, /withdrawal of the suspected offending drug/i);
  for (const q of [apixaban,ain]) {
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.equal(q.rationale.distractors.length, 3);
  }
});


test("new MS relapse and PSC surveillance questions follow specialty guidance", () => {
  const neuro = read("data/fnp/questions/neurology-psychiatry.json");
  const ms = neuro.find(question => question.questionId === "FNP-NP-0052");
  assert.equal(ms.correctOptionId, "B");
  assert.match(ms.rationale.correctAnswer, /methylprednisolone 0.5 g daily for 5 days/i);
  const gi = read("data/fnp/questions/gastrointestinal-hepatobiliary.json");
  const psc = gi.find(question => question.questionId === "FNP-GI-0054");
  assert.equal(psc.correctOptionId, "A");
  assert.match(psc.rationale.correctAnswer, /annual surveillance/i);
  assert.match(psc.rationale.correctAnswer, /MRI\/MRCP/i);
  for (const q of [ms,psc]) {
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.equal(q.rationale.distractors.length, 3);
  }
});


test("new bronchiectasis, pheochromocytoma, mesenteric ischemia, and axial spondyloarthritis items follow guidelines", () => {
  const respiratory = read("data/fnp/questions/respiratory-infectious.json");
  const bronchiectasis = respiratory.find(question => question.questionId === "FNP-RI-0052");
  assert.equal(bronchiectasis.correctOptionId, "B");
  assert.match(bronchiectasis.rationale.correctAnswer, /airway-clearance techniques/i);
  const endocrine = read("data/fnp/questions/endocrine-metabolic-hematology.json");
  const pheochromocytoma = endocrine.find(question => question.questionId === "FNP-EMH-0053");
  assert.equal(pheochromocytoma.correctOptionId, "B");
  assert.match(pheochromocytoma.rationale.correctAnswer, /alpha-adrenergic blockade/i);
  const gi = read("data/fnp/questions/gastrointestinal-hepatobiliary.json");
  const mesenteric = gi.find(question => question.questionId === "FNP-GI-0055");
  assert.equal(mesenteric.correctOptionId, "A");
  assert.match(mesenteric.rationale.correctAnswer, /IV unfractionated heparin/i);
  const msk = read("data/fnp/questions/musculoskeletal-rheumatology.json");
  const axial = msk.find(question => question.questionId === "FNP-MSK-0045");
  assert.equal(axial.correctOptionId, "B");
  assert.match(axial.rationale.correctAnswer, /at least two NSAIDs/i);
  for (const q of [bronchiectasis,pheochromocytoma,mesenteric,axial]) {
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.equal(q.rationale.distractors.length, 3);
  }
});


test("new placenta previa, postpartum hemorrhage, and RhD prophylaxis questions follow current guidance", () => {
  const whp = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const previa = whp.find(question => question.questionId === "FNP-WHP-0064");
  assert.equal(previa.correctOptionId, "C");
  assert.match(previa.rationale.correctAnswer, /digital cervical examination must be avoided/i);
  const hemorrhage = whp.find(question => question.questionId === "FNP-WHP-0065");
  assert.equal(hemorrhage.correctOptionId, "B");
  assert.match(hemorrhage.rationale.correctAnswer, /firm, contracted uterus/i);
  assert.match(hemorrhage.rationale.correctAnswer, /lacerations/i);
  const rh = whp.find(question => question.questionId === "FNP-WHP-0066");
  assert.equal(rh.correctOptionId, "A");
  assert.match(rh.rationale.correctAnswer, /sensitizing event/i);
  assert.match(rh.rationale.correctAnswer, /within 72 hours/i);
  for (const q of [previa,hemorrhage,rh]) {
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.equal(q.rationale.distractors.length, 3);
  }
});


test("new MCI and sepsis-associated DIC questions distinguish management from over-treatment", () => {
  const geriatrics = read("data/fnp/questions/geriatrics-prevention-professional-mixed.json");
  const mci = geriatrics.find(question => question.questionId === "FNP-GPP-0033");
  assert.equal(mci.correctOptionId, "B");
  assert.match(mci.rationale.correctAnswer, /preserved independence/i);
  assert.match(mci.rationale.correctAnswer, /physical activity/i);
  assert.match(mci.rationale.correctAnswer, /cognitive training/i);
  const integrated = read("data/fnp/questions/integrated-multisystem.json");
  const dic = integrated.find(question => question.questionId === "FNP-IMS-0028");
  assert.equal(dic.correctOptionId, "B");
  assert.match(dic.rationale.correctAnswer, /treatment of the underlying infection/i);
  assert.match(dic.rationale.correctAnswer, /not be based on laboratory values alone/i);
  for (const q of [mci,dic]) {
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.equal(q.rationale.distractors.length, 3);
  }
});

test("clinical subtopics are unique across all 13 categories", () => {
  const metadata = read("data/fnp/metadata.json");
  const subtopics = new Map();
  for (const category of metadata.categories) {
    for (const question of read(category.file)) {
      const key = question.taxonomy.subtopic.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
      const previous = subtopics.get(key);
      assert.equal(previous, undefined,
        question.questionId + " repeats subtopic already used by " + (previous ?? ""));
      subtopics.set(key, question.questionId);
    }
  }
});


test("new renal questions use KDIGO 2024/2026 and EAU guideline thresholds", () => {
  const renal = read("data/fnp/questions/renal-genitourinary.json");
  const byId = id => renal.find(question => question.questionId === id);
  const referral = byId("FNP-RGU-0038");
  assert.equal(referral.correctOptionId, "B");
  assert.match(referral.rationale.correctAnswer, /3%–5%/);
  assert.match(referral.references[0].title, /KDIGO 2024/);
  const iron = byId("FNP-RGU-0039");
  assert.equal(iron.correctOptionId, "C");
  assert.match(iron.rationale.correctAnswer, /ferritin is at least 100 but below 300 ng\/mL with TSAT below 25%/);
  const esa = byId("FNP-RGU-0040");
  assert.equal(esa.correctOptionId, "A");
  assert.match(esa.rationale.correctAnswer, /below 11.5 g\/dL/);
  const stones = byId("FNP-RGU-0041");
  assert.equal(stones.correctOptionId, "A");
  assert.match(stones.rationale.correctAnswer, /hypocitraturia/i);
  assert.match(stones.rationale.correctAnswer, /potassium citrate/i);
  for (const question of [referral, iron, esa, stones]) {
    assert.equal(question.reviewStatus, "clinically_reviewed");
    assert.equal(question.rationale.distractors.length, 3);
  }
});


test("renal additions use current nephrology and urolithiasis guidance", () => {
  const renal = read("data/fnp/questions/renal-genitourinary.json");
  const byId = id => renal.find(question => question.questionId === id);
  const metabolic = byId("FNP-RGU-0042");
  assert.equal(metabolic.correctOptionId, "B");
  assert.match(metabolic.rationale.correctAnswer, /two consecutive 24-hour urine collections/);
  const nephritis = byId("FNP-RGU-0043");
  assert.equal(nephritis.correctOptionId, "B");
  assert.match(nephritis.rationale.correctAnswer, /hematuria and proteinuria/);
  const psgn = byId("FNP-RGU-0044");
  assert.equal(psgn.correctOptionId, "B");
  assert.match(psgn.rationale.correctAnswer, /low C3/);
  const prostatitis = byId("FNP-RGU-0011");
  assert.ok(prostatitis.references.some(reference => reference.year === 2024));
  assert.match(prostatitis.rationale.correctAnswer, /Prostatic massage is not recommended/);
  for (const question of [metabolic, nephritis, psgn]) {
    assert.equal(question.reviewStatus, "clinically_reviewed");
    assert.equal(question.options.length, 4);
    assert.equal(question.rationale.distractors.length, 3);
  }
});


test("geriatric updates use current cognitive-care, benzodiazepine-taper, and 4Ms guidance", () => {
  const geriatrics = read("data/fnp/questions/geriatrics-prevention-professional-mixed.json");
  const byId = id => geriatrics.find(question => question.questionId === id);
  const mci = byId("FNP-GPP-0033");
  assert.ok(mci.references.some(reference => reference.year === 2026 && /World Health Organization/.test(reference.organization)));
  assert.ok(!mci.references.some(reference => /American Academy of Neurology/.test(reference.organization)));
  const taper = byId("FNP-GPP-0034");
  assert.equal(taper.correctOptionId, "A");
  assert.match(taper.rationale.correctAnswer, /paused or slowed/i);
  const frailty = byId("FNP-GPP-0035");
  assert.equal(frailty.correctOptionId, "A");
  assert.match(frailty.rationale.correctAnswer, /Clinical Frailty Scale/i);
  const falls = byId("FNP-GPP-0036");
  assert.equal(falls.correctOptionId, "A");
  assert.match(falls.rationale.correctAnswer, /affirmative response to any/);
  for (const question of [mci, taper, frailty, falls]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("gestational-diabetes questions reflect ACOG's 2024 screening update", () => {
  const women = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const byId = id => women.find(question => question.questionId === id);
  const routine = byId("FNP-WHP-0009");
  assert.equal(routine.references[0].year, 2024);
  assert.match(routine.rationale.correctAnswer, /24–28 weeks/);
  const early = byId("FNP-WHP-0067");
  assert.equal(early.correctOptionId, "B");
  assert.match(early.rationale.correctAnswer, /pregestational diabetes/);
  const postpartum = byId("FNP-WHP-0068");
  assert.equal(postpartum.correctOptionId, "A");
  assert.match(postpartum.rationale.correctAnswer, /every 1–3 years/);
  const inpatient = byId("FNP-WHP-0069");
  assert.equal(inpatient.correctOptionId, "A");
  assert.match(inpatient.rationale.correctAnswer, /postpartum day 2/);
  const diagnostic = byId("FNP-WHP-0872");
  assert.equal(diagnostic.correctOptionId, "B");
  assert.match(diagnostic.rationale.correctAnswer, /100-g, 3-hour oral glucose tolerance test/);
  for (const question of [early, postpartum, inpatient, diagnostic]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("selected legacy clinical references have been refreshed to current guidance", () => {
  const hematology = read("data/fnp/questions/endocrine-metabolic-hematology.json");
  const iron = hematology.find(question => question.questionId === "FNP-EMH-0015");
  assert.equal(iron.references[0].year, 2025);
  assert.match(iron.stem, /ferritin is 8 ng\/mL/);
  const derm = read("data/fnp/questions/dermatology-heent.json");
  const sjs = derm.find(question => question.questionId === "FNP-DH-0023");
  assert.equal(sjs.references[0].year, 2024);
  const neuro = read("data/fnp/questions/neurology-psychiatry.json");
  const tremor = neuro.find(question => question.questionId === "FNP-NP-0025");
  assert.equal(tremor.references[0].year, 2025);
  assert.equal(tremor.correctOptionId, "B");
});


test("musculoskeletal, postpartum hemorrhage, and ACE-inhibitor cough items use refreshed sources", () => {
  const msk = read("data/fnp/questions/musculoskeletal-rheumatology.json");
  const hip = msk.find(question => question.questionId === "FNP-MSK-0013");
  assert.ok(hip.references.some(reference => reference.year === 2026));
  const pmr = msk.find(question => question.questionId === "FNP-MSK-0021");
  assert.match(pmr.options.find(option => option.id === "D").text, /15 to 25 mg/);
  assert.equal(pmr.references[0].year, 2026);
  const women = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const pph = women.find(question => question.questionId === "FNP-WHP-0050");
  assert.ok(pph.references.some(reference => reference.organization === "World Health Organization"));
  const respiratory = read("data/fnp/questions/respiratory-infectious.json");
  const ace = respiratory.find(question => question.questionId === "FNP-RI-0041");
  assert.ok(ace.references.every(reference => reference.year >= 2022));
});


test("new adult CAP questions follow the 2025 ATS incremental guideline", () => {
  const respiratory = read("data/fnp/questions/respiratory-infectious.json");
  const byId = id => respiratory.find(question => question.questionId === id);
  const ultrasound = byId("FNP-RI-0053");
  assert.equal(ultrasound.correctOptionId, "A");
  assert.match(ultrasound.rationale.correctAnswer, /appropriate clinical expertise/);
  const outpatient = byId("FNP-RI-0054");
  assert.equal(outpatient.correctOptionId, "B");
  assert.match(outpatient.rationale.correctAnswer, /minimum of 3 days/);
  const severe = byId("FNP-RI-0055");
  assert.equal(severe.correctOptionId, "B");
  assert.match(severe.rationale.correctAnswer, /5 or more days/);
  const steroids = byId("FNP-RI-0056");
  assert.equal(steroids.correctOptionId, "B");
  assert.match(steroids.rationale.correctAnswer, /excluding severe CAP caused by influenza/);
  for (const question of [ultrasound, outpatient, severe, steroids]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new osteoarthritis and PMR questions reflect 2026 ACR/EULAR guidance", () => {
  const msk = read("data/fnp/questions/musculoskeletal-rheumatology.json");
  const byId = id => msk.find(question => question.questionId === id);
  const glp1 = byId("FNP-MSK-0046");
  assert.equal(glp1.correctOptionId, "A");
  assert.match(glp1.rationale.correctAnswer, /conditionally supports considering GLP-1/);
  const methotrexate = byId("FNP-MSK-0047");
  assert.equal(methotrexate.correctOptionId, "A");
  assert.match(methotrexate.rationale.correctAnswer, /erosive hand osteoarthritis/);
  const pmr = byId("FNP-MSK-0048");
  assert.equal(pmr.correctOptionId, "A");
  assert.match(pmr.rationale.correctAnswer, /interleukin-6 receptor inhibitor/);
  const updatedPmr = byId("FNP-MSK-0021");
  assert.match(updatedPmr.options.find(option => option.id === "D").text, /15 to 25 mg/);
  const gca = byId("FNP-MSK-0019");
  assert.ok(gca.references.some(reference => reference.year === 2026));
  for (const question of [glp1, methotrexate, pmr]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("integrated emergencies use pregnancy DKA, tumor-lysis, and febrile-neutropenia guidance", () => {
  const integrated = read("data/fnp/questions/integrated-multisystem.json");
  const byId = id => integrated.find(question => question.questionId === id);
  const pregnancyDka = byId("FNP-IMS-0029");
  assert.equal(pregnancyDka.correctOptionId, "A");
  assert.match(pregnancyDka.rationale.correctAnswer, /IV insulin/i);
  assert.match(pregnancyDka.rationale.correctAnswer, /fetal monitoring/i);
  const tls = byId("FNP-IMS-0030");
  assert.equal(tls.correctOptionId, "B");
  assert.match(tls.rationale.correctAnswer, /hyperkalemia, hyperphosphatemia, hyperuricemia/);
  const hematology = read("data/fnp/questions/endocrine-metabolic-hematology.json");
  const neutropenia = hematology.find(question => question.questionId === "FNP-EMH-0050");
  assert.equal(neutropenia.correctOptionId, "A");
  assert.match(neutropenia.rationale.correctAnswer, /within 1 hour of presentation/);
  for (const question of [pregnancyDka, tls, neutropenia]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new dermatology questions cover DRESS, onychomycosis confirmation, and scabies contact control", () => {
  const derm = read("data/fnp/questions/dermatology-heent.json");
  const byId = id => derm.find(question => question.questionId === id);
  const dress = byId("FNP-DH-0037");
  assert.equal(dress.correctOptionId, "B");
  assert.match(dress.rationale.correctAnswer, /stopped immediately/);
  const nail = byId("FNP-DH-0038");
  assert.equal(nail.correctOptionId, "A");
  assert.match(nail.rationale.correctAnswer, /confirming suspected onychomycosis/);
  const scabies = byId("FNP-DH-0039");
  assert.equal(scabies.correctOptionId, "A");
  assert.match(scabies.rationale.correctAnswer, /at the same time/);
  for (const question of [dress, nail, scabies]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new GI questions follow the 2025 ACG EoE and 2025 AASLD/IDSA HBV guidelines", () => {
  const gi = read("data/fnp/questions/gastrointestinal-hepatobiliary.json");
  const byId = id => gi.find(question => question.questionId === id);
  const hbv = byId("FNP-GI-0056");
  assert.equal(hbv.correctOptionId, "B");
  assert.match(hbv.rationale.correctAnswer, /shared decision-making/);
  const eoeDiagnosis = byId("FNP-GI-0057");
  assert.equal(eoeDiagnosis.correctOptionId, "C");
  assert.match(eoeDiagnosis.rationale.correctAnswer, /at least 15 eosinophils per high-power field/);
  const eoeTreatment = byId("FNP-GI-0058");
  assert.equal(eoeTreatment.correctOptionId, "A");
  assert.match(eoeTreatment.rationale.correctAnswer, /swallowed topical corticosteroids/);
  for (const question of [hbv, eoeDiagnosis, eoeTreatment]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new neurology questions follow current stroke, GBS, and lecanemab safety guidance", () => {
  const neuro = read("data/fnp/questions/neurology-psychiatry.json");
  const byId = id => neuro.find(question => question.questionId === id);
  const thrombectomy = byId("FNP-NP-0053");
  assert.equal(thrombectomy.correctOptionId, "A");
  assert.match(thrombectomy.rationale.correctAnswer, /within 24 hours/);
  const gbs = byId("FNP-NP-0054");
  assert.equal(gbs.correctOptionId, "B");
  assert.match(gbs.rationale.correctAnswer, /IVIG 0.4 g\/kg daily for 5 days/);
  const lecanemab = byId("FNP-NP-0055");
  assert.equal(lecanemab.correctOptionId, "A");
  assert.match(lecanemab.rationale.correctAnswer, /before the 3rd, 5th, 7th, and 14th infusions/);
  for (const question of [thrombectomy, gbs, lecanemab]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new endocrine emergency questions use current myxedema-coma and hypercalcemia guidance", () => {
  const endocrine = read("data/fnp/questions/endocrine-metabolic-hematology.json");
  const byId = id => endocrine.find(question => question.questionId === id);
  const myxedema = byId("FNP-EMH-0054");
  assert.equal(myxedema.correctOptionId, "A");
  assert.match(myxedema.rationale.correctAnswer, /stress-dose glucocorticoids/);
  const hypercalcemia = byId("FNP-EMH-0055");
  assert.equal(hypercalcemia.correctOptionId, "A");
  assert.match(hypercalcemia.rationale.correctAnswer, /48–72 hours/);
  for (const question of [myxedema, hypercalcemia]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new pharmacogenomic medication-safety questions use current guidance", () => {
  const pharm = read("data/fnp/questions/advanced-pharmacology-medication-safety.json");
  const byId = id => pharm.find(question => question.questionId === id);
  const allopurinol = byId("FNP-APM-0037");
  assert.equal(allopurinol.correctOptionId, "A");
  assert.match(allopurinol.rationale.correctAnswer, /HLA-B\*58:01/);
  const carbamazepine = byId("FNP-APM-0038");
  assert.equal(carbamazepine.correctOptionId, "A");
  assert.match(carbamazepine.rationale.correctAnswer, /Stevens–Johnson syndrome/);
  const clopidogrel = byId("FNP-APM-0039");
  assert.equal(clopidogrel.correctOptionId, "B");
  assert.match(clopidogrel.rationale.correctAnswer, /CYP2C19 poor metabolizers/);
  for (const question of [allopurinol, carbamazepine, clopidogrel]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new renal questions follow current lupus nephritis and kidney-stone guidance", () => {
  const renal = read("data/fnp/questions/renal-genitourinary.json");
  const byId = id => renal.find(question => question.questionId === id);
  const lupus = byId("FNP-RGU-0045");
  assert.equal(lupus.correctOptionId, "B");
  assert.match(lupus.rationale.correctAnswer, /proteinuria greater than 0.5 g\/g/);
  const pregnancy = byId("FNP-RGU-0046");
  assert.equal(pregnancy.correctOptionId, "A");
  assert.match(pregnancy.rationale.correctAnswer, /MRI without gadolinium/);
  const thiazide = byId("FNP-RGU-0047");
  assert.equal(thiazide.correctOptionId, "A");
  assert.match(thiazide.rationale.correctAnswer, /within 4 weeks/);
  for (const question of [lupus, pregnancy, thiazide]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new cardiovascular questions reflect 2025 ACS and hypertension recommendations", () => {
  const cv = read("data/fnp/questions/cardiovascular.json");
  const byId = id => cv.find(question => question.questionId === id);
  const transfusion = byId("FNP-CV-0076");
  assert.equal(transfusion.correctOptionId, "A");
  assert.match(transfusion.rationale.correctAnswer, /10 g\/dL may be reasonable/);
  const beta = byId("FNP-CV-0077");
  assert.equal(beta.correctOptionId, "A");
  assert.match(beta.rationale.correctAnswer, /within 24 hours/);
  const salt = byId("FNP-CV-0078");
  assert.equal(salt.correctOptionId, "A");
  assert.match(salt.rationale.correctAnswer, /hyperkalemia/);
  for (const question of [transfusion, beta, salt]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new geriatric prevention questions follow current RSV, influenza, and osteoporosis guidance", () => {
  const populationHealth = read("data/fnp/questions/population-health-screening-prevention.json");
  const byId = id => populationHealth.find(question => question.questionId === id);
  const rsv = byId("FNP-RI-0030");
  assert.equal(rsv.correctOptionId, "A");
  assert.match(rsv.rationale.correctAnswer, /50–74 years/);
  const flu = byId("FNP-GPP-0038");
  assert.equal(flu.correctOptionId, "A");
  assert.match(flu.rationale.correctAnswer, /aged 65 years and older/);
  const osteoporosis = byId("FNP-GPP-0039");
  assert.equal(osteoporosis.correctOptionId, "A");
  assert.match(osteoporosis.rationale.correctAnswer, /women aged 65 years or older should be screened directly with DXA/i);
  for (const question of [rsv, flu, osteoporosis]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new pregnancy and infant infection-prevention questions follow current syphilis and RSV guidance", () => {
  const women = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const byId = id => women.find(question => question.questionId === id);
  const syphilisScreen = byId("FNP-WHP-0070");
  assert.equal(syphilisScreen.correctOptionId, "A");
  assert.match(syphilisScreen.rationale.correctAnswer, /universal syphilis screening/);
  const rsv = byId("FNP-WHP-0071");
  assert.equal(rsv.correctOptionId, "A");
  assert.match(rsv.rationale.correctAnswer, /within 14 days/);
  const syphilisTreatment = byId("FNP-WHP-0072");
  assert.equal(syphilisTreatment.correctOptionId, "A");
  assert.match(syphilisTreatment.rationale.correctAnswer, /desensitization/);
  for (const question of [syphilisScreen, rsv, syphilisTreatment]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new sepsis management questions follow the 2026 Surviving Sepsis Campaign guideline", () => {
  const ims = read("data/fnp/questions/integrated-multisystem.json");
  const byId = id => ims.find(question => question.questionId === id);
  const fluids = byId("FNP-IMS-0032");
  assert.equal(fluids.correctOptionId, "A");
  assert.match(fluids.rationale.correctAnswer, /30 mL\/kg/);
  const pressor = byId("FNP-IMS-0033");
  assert.equal(pressor.correctOptionId, "A");
  assert.match(pressor.rationale.correctAnswer, /peripherally rather than delaying/);
  const reassess = byId("FNP-IMS-0034");
  assert.equal(reassess.correctOptionId, "B");
  assert.match(reassess.rationale.correctAnswer, /serial lactate measurements/);
  for (const question of [fluids, pressor, reassess]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new acute-stroke questions follow the 2026 AHA/ASA guideline", () => {
  const neuro = read("data/fnp/questions/neurology-psychiatry.json");
  const byId = id => neuro.find(question => question.questionId === id);
  const preThrombolysis = byId("FNP-NP-0056");
  assert.equal(preThrombolysis.correctOptionId, "A");
  assert.match(preThrombolysis.rationale.correctAnswer, /below 185\/110 mm Hg/);
  const permissive = byId("FNP-NP-0057");
  assert.equal(permissive.correctOptionId, "A");
  assert.match(permissive.rationale.correctAnswer, /220\/120 mm Hg/);
  const posterior = byId("FNP-NP-0058");
  assert.equal(posterior.correctOptionId, "A");
  assert.match(posterior.rationale.correctAnswer, /posterior-circulation ischemia/i);
  for (const question of [preThrombolysis, permissive, posterior]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new rheumatoid arthritis questions follow the 2025 EULAR treat-to-target recommendations", () => {
  const msk = read("data/fnp/questions/musculoskeletal-rheumatology.json");
  const byId = id => msk.find(question => question.questionId === id);
  const monitoring = byId("FNP-MSK-0049");
  assert.equal(monitoring.correctOptionId, "B");
  assert.match(monitoring.rationale.correctAnswer, /no improvement by at most 3 months/);
  const escalation = byId("FNP-MSK-0050");
  assert.equal(escalation.correctOptionId, "A");
  assert.match(escalation.rationale.correctAnswer, /major cardiovascular, malignancy, and venous thromboembolism risks/);
  const taper = byId("FNP-MSK-0051");
  assert.equal(taper.correctOptionId, "A");
  assert.match(taper.rationale.correctAnswer, /complete discontinuation often leads to disease flare/);
  for (const question of [monitoring, escalation, taper]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("new musculoskeletal questions follow current EULAR imaging, activity, and PsA recommendations", () => {
  const msk = read("data/fnp/questions/musculoskeletal-rheumatology.json");
  const byId = id => msk.find(question => question.questionId === id);
  const imaging = byId("FNP-MSK-0052");
  assert.equal(imaging.correctOptionId, "A");
  assert.match(imaging.rationale.correctAnswer, /MRI of the sacroiliac joints/);
  const activity = byId("FNP-MSK-0053");
  assert.equal(activity.correctOptionId, "A");
  assert.match(activity.rationale.correctAnswer, /physical activity/);
  const enthesitis = byId("FNP-MSK-0054");
  assert.equal(enthesitis.correctOptionId, "A");
  assert.match(enthesitis.rationale.correctAnswer, /biologic DMARD/);
  for (const question of [imaging, activity, enthesitis]) assert.equal(question.reviewStatus, "clinically_reviewed");
});


test("2026 guideline refreshes update diverticulitis, cervical screening, and thyroid-storm content", () => {
  const gi = read("data/fnp/questions/gastrointestinal-hepatobiliary.json");
  const whp = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const emh = read("data/fnp/questions/endocrine-metabolic-hematology.json");
  const giImaging = gi.find(q => q.questionId === "FNP-GI-0010");
  const giAntibiotics = gi.find(q => q.questionId === "FNP-GI-0018");
  const cervical = whp.find(q => q.questionId === "FNP-WHP-0010");
  const storm = emh.find(q => q.questionId === "FNP-EMH-0026");
  const acg = "https://doi.org/10.14309/ajg.0000000000004047";
  assert.equal(giImaging.correctOptionId, "A");
  assert.equal(giAntibiotics.correctOptionId, "A");
  assert.ok(giImaging.references.some(r => r.url === acg && r.year === 2026));
  assert.ok(giAntibiotics.references.some(r => r.url === acg && r.year === 2026));
  assert.match(giAntibiotics.stem, /immunocompetent/);
  assert.match(giAntibiotics.stem, /short segment.*without a fluid collection/);
  assert.match(giAntibiotics.stem, /C-reactive protein is 42 mg\/L/);
  assert.match(giAntibiotics.rationale.correctAnswer, /high-risk features/);
  assert.ok(cervical.references.some(r => r.url === "https://doi.org/10.1097/AOG.0000000000006257" && r.year === 2026));
  assert.ok(cervical.references.some(r => r.url === "https://www.womenspreventivehealth.org/recommendations/cervical-cancer/" && r.year === 2026));
  assert.match(cervical.options.find(o => o.id === cervical.correctOptionId).text, /patient-collected/);
  assert.ok(storm.references.some(r => r.url === "https://doi.org/10.1530/ETJ-26-0043" && r.year === 2026));
  assert.match(storm.stem, /no known systolic heart failure/);
  assert.match(storm.rationale.correctAnswer, /cardiogenic shock/);
});


test("newborn, infant, and adolescent additions close joint AANPCB/ANCC age-domain pools", () => {
  const items = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const expectations = [
    ["FNP-WHP-1021","newborn","diagnose","diagnosis"],
    ["FNP-WHP-1022","newborn","evaluate","evaluation"],
    ["FNP-WHP-1023","infant","evaluate","evaluation"],
    ["FNP-WHP-1024","adolescent","diagnose","diagnosis"],
    ["FNP-WHP-1025","infant","plan","planning"],
    ["FNP-WHP-1026","toddler","evaluate","evaluation"]
  ];
  for (const [id, age, aanDomain, anccDomain] of expectations) {
    const q = items.find(item => item.questionId === id);
    assert.ok(q, id + " must be present");
    assert.equal(q.reviewStatus, "clinically_reviewed");
    assert.deepEqual(q.taxonomy.ageGroups, [age]);
    assert.equal(q.examMappings.aanpcbFnpC.practiceDomain, aanDomain);
    assert.equal(q.examMappings.anccFnpBc.contentDomain, anccDomain);
    assert.equal(q.options.length, 4);
    assert.equal(q.rationale.distractors.length, 3);
    assert.ok(q.references.length > 0);
    if (id === "FNP-WHP-1025") {
      assert.match(q.stem, /second RSV season/);
      assert.match(q.rationale.correctAnswer, /Down syndrome/);
      assert.match(q.rationale.correctAnswer, /200 mg as two 100-mg/);
    }
  }
});


test("every AANPCB and ANCC practice-domain by life-span age pool has at least one item", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  const ages = ["newborn","infant","toddler","child","adolescent","young-adult","middle-adult","older-adult"];
  const mappings = [
    ["aanpcbFnpC","practiceDomain",["assess","diagnose","plan","evaluate"]],
    ["anccFnpBc","contentDomain",["assessment","diagnosis","planning","implementation","evaluation"]]
  ];
  for (const [certification, domainKey, domains] of mappings) {
    for (const domain of domains) {
      for (const age of ages) {
        const pool = questions.filter(q =>
          q.examMappings[certification].eligible &&
          q.examMappings[certification][domainKey] === domain &&
          q.taxonomy.ageGroups.includes(age)
        );
        assert.ok(pool.length > 0, certification + " " + domain + " " + age + " pool must not be empty");
      }
    }
  }
});


test("focused question filters respect certification domains and body systems", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  const aanAssess = filterQuestions(questions, {
    examId: "aanpcb-fnp-c",
    reviewStatuses: ["clinically_reviewed"],
    domain: "assess",
    bodySystems: ["cardiovascular"]
  });
  assert.ok(aanAssess.length > 0);
  assert.ok(aanAssess.every(q =>
    q.examMappings.aanpcbFnpC.practiceDomain === "assess" &&
    q.taxonomy.bodySystems.includes("cardiovascular")
  ));
  const anccImplementation = filterQuestions(questions, {
    examId: "ancc-fnp-bc",
    reviewStatuses: ["clinically_reviewed"],
    domain: "implementation",
    ageGroups: ["infant"]
  });
  assert.ok(anccImplementation.length > 0);
  assert.ok(anccImplementation.every(q =>
    q.examMappings.anccFnpBc.contentDomain === "implementation" &&
    q.taxonomy.ageGroups.includes("infant")
  ));
});


test("current FNP coverage inventory mirrors all 13 category files", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  const coverage = read("data/fnp/coverage-inventory.json");
  assert.equal(coverage.questionCount, questions.length);
  assert.equal(coverage.questions.length, questions.length);
  const byId = new Map(coverage.questions.map(item => [item.questionId, item]));
  assert.equal(byId.size, questions.length, "coverage inventory IDs are unique");
  for (const question of questions) {
    const item = byId.get(question.questionId);
    assert.ok(item, "coverage entry exists for " + question.questionId);
    assert.equal(item.stem, question.stem, question.questionId + " stem matches");
    assert.equal(item.reviewStatus, question.reviewStatus, question.questionId + " review status matches");
    assert.deepEqual(item.references, question.references || [], question.questionId + " references match");
  }
  assert.equal(coverage.questions.filter(item => item.category === "womens-health-pregnancy-pediatrics").length, 135);
});

test("standard FNP availability includes all clinically reviewed content with no pending or draft items", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  const releaseStatuses = getCertification("aanpcb-fnp-c").releaseStatuses;
  assert.deepEqual(releaseStatuses, ["clinically_reviewed", "approved_for_release"]);
  assert.deepEqual(getCertification("ancc-fnp-bc").releaseStatuses, releaseStatuses);
  const available = questions.filter(question => releaseStatuses.includes(question.reviewStatus));
  assert.equal(available.length, 1086);
  assert.equal(questions.length, 1086);
  assert.equal(questions.length - available.length, 0);
  assert.ok(available.every(question => question.examMappings.aanpcbFnpC.eligible && question.examMappings.anccFnpBc.eligible));
});

test("FNP reference audit reconciles to every reference in the current 1,086-question bank", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  const references = questions.flatMap(question => question.references || []);
  const audit = read("data/fnp/reference-audit-current.json");
  const normalizedUrls = new Set(references.map(reference => String(reference.url || "").trim().replace(/\/+$/, "").toLowerCase()).filter(Boolean));
  assert.equal(audit.questionCount, questions.length);
  assert.equal(audit.referenceInstances, references.length);
  assert.equal(audit.uniqueNormalizedUrls, normalizedUrls.size);
  assert.equal(audit.sources.length, audit.uniqueNormalizedUrls, "one source record is stored per normalized URL");
  assert.equal(audit.pre2022ReferenceInstances, references.filter(reference => Number.isInteger(reference.year) && reference.year < 2022).length);
  assert.equal(audit.missingYearReferenceInstances, references.filter(reference => !Number.isInteger(reference.year)).length);
  assert.equal(audit.missingUrlReferenceInstances, references.filter(reference => !String(reference.url || "").trim()).length);
  const normalizeUrl = url => String(url || "").trim().replace(/\/+$/, "").toLowerCase();
  assert.equal(new Set(audit.sources.map(source => normalizeUrl(source.url))).size, audit.sources.length, "source audit URLs are unique");
  const sourceByUrl = new Map(audit.sources.map(source => [normalizeUrl(source.url), source]));
  const referencesByUrl = new Map();
  for (const question of questions) {
    for (const reference of question.references || []) {
      const key = normalizeUrl(reference.url);
      if (!referencesByUrl.has(key)) referencesByUrl.set(key, { count: 0, questionIds: new Set() });
      const group = referencesByUrl.get(key);
      group.count++;
      group.questionIds.add(question.questionId);
      const source = sourceByUrl.get(key);
      assert.ok(source, "FNP source inventory includes " + key);
      assert.ok(source.questionIds.includes(question.questionId), question.questionId + " is mapped to " + key);
    }
  }
  const pendingSources = audit.sources.filter(source => source.currencyStatus === "pending_individual_review");
  assert.equal(pendingSources.length, audit.pendingCurrencyReviewSourceGroups);
  assert.equal(pendingSources.reduce((sum, source) => sum + source.referenceInstances, 0), audit.pendingCurrencyReviewReferenceInstances);
  assert.ok(audit.supersededSources.some(source => source.questionIds.includes("FNP-EMH-0025")));
  assert.ok(audit.supersededSources.some(source => source.questionIds.includes("FNP-APM-0030")));
  assert.ok(audit.supersededSources.some(source => source.questionIds.includes("FNP-EMH-0040")));
  for (const source of audit.sources) {
    const group = referencesByUrl.get(normalizeUrl(source.url));
    assert.ok(group, "FNP audit has no unused source group for " + source.url);
    assert.equal(source.referenceInstances, group.count, "FNP reference count for " + source.url);
    assert.deepEqual([...source.questionIds].sort(), [...group.questionIds].sort(), "FNP question mapping for " + source.url);
  }

});

test("2025-2026 FNP guideline refreshes preserve certification-specific clinical objectives", () => {
  const cv = read("data/fnp/questions/cardiovascular.json");
  const ri = read("data/fnp/questions/respiratory-infectious.json");
  const emh = read("data/fnp/questions/endocrine-metabolic-hematology.json");
  const whp = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const apm = read("data/fnp/questions/advanced-pharmacology-medication-safety.json");
  const byId = (items, id) => items.find(question => question.questionId === id);
  const valvular = "https://doi.org/10.1093/eurheartj/ehaf194";
  const thyroid = "https://doi.org/10.1530/ETJ-23-0067";
  const cap = "https://doi.org/10.1164/rccm.202507-1692ST";
  const pericarditis = "https://doi.org/10.1093/eurheartj/ehaf192";
  const acog = "https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2020/06/gestational-hypertension-and-preeclampsia";
  const surveillance = byId(cv, "FNP-CV-1023");
  assert.match(surveillance.stem, /asymptomatic severe aortic stenosis/i);
  assert.match(surveillance.rationale.correctAnswer, /6-month/);
  assert.equal(surveillance.examMappings.aanpcbFnpC.practiceDomain, "evaluate");
  assert.equal(surveillance.examMappings.anccFnpBc.contentDomain, "evaluation");
  assert.ok(surveillance.references.some(reference => reference.url === valvular && reference.year === 2025));
  assert.ok(byId(cv, "FNP-CV-1024").references.some(reference => reference.url === pericarditis && reference.year === 2025));
  assert.ok(byId(ri, "FNP-RI-0810").references.some(reference => reference.url === cap && reference.year === 2026));
  assert.ok(byId(emh, "FNP-EMH-0030").references.some(reference => reference.url === thyroid && reference.year === 2023));
  assert.ok(byId(emh, "FNP-EMH-0037").clinicalPearl.includes("EU-TIRADS-specific thresholds"));
  const cfDNA = byId(whp, "FNP-WHP-0054");
  assert.ok(cfDNA.references.some(reference => reference.url === "https://www.acog.org/clinical/clinical-guidance/practice-advisory/articles/2026/01/screening-for-fetal-chromosomal-abnormalities" && reference.year === 2026));
  assert.ok(!cfDNA.references.some(reference => reference.url === "https://doi.org/10.1097/AOG.0000000000004084"),
    "the superseded ACOG Practice Bulletin No. 226 must not remain in the active question references");
  const cfDNAAudit = read("data/fnp/reference-audit-current.json");
  assert.ok(cfDNAAudit.supersededSources.some(source =>
    source.url === "https://doi.org/10.1097/AOG.0000000000004084" && source.questionIds.includes("FNP-WHP-0054")
  ));
  const ppgl = byId(emh, "FNP-EMH-0025");
  assert.ok(ppgl.references.some(reference => reference.url === "https://pmc.ncbi.nlm.nih.gov/articles/PMC12819074/" && reference.year === 2025));
  assert.ok(!ppgl.references.some(reference => reference.url === "https://doi.org/10.1210/jc.2014-1498"));
  const tripleWhammy = byId(apm, "FNP-APM-0026");
  assert.ok(tripleWhammy.references.some(reference => reference.url === "https://doi.org/10.1136/bmj.e8525" && reference.year === 2013));
  assert.ok(tripleWhammy.references.some(reference => reference.url === "https://doi.org/10.1186/s40780-025-00485-8" && reference.year === 2025));
  assert.ok(!tripleWhammy.references.some(reference => reference.url === "https://doi.org/10.1136/bmj.f6780"),
    "the unrelated BMJ orbital-ultrasound DOI must not return to the triple-whammy question");
  const azithromycin = byId(apm, "FNP-APM-0030");
  assert.ok(azithromycin.references.some(reference => reference.url === "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/050733s052lbl.pdf" && reference.year === 2026));
  const sickleFever = byId(emh, "FNP-EMH-0040");
  assert.ok(sickleFever.references.some(reference => reference.url === "https://doi.org/10.1542/peds.2024-066842" && reference.year === 2024));
  assert.ok(!sickleFever.references.some(reference => reference.url === "https://www.nhlbi.nih.gov/sites/default/files/publications/56-364N.pdf"));
  for (const id of ["FNP-WHP-0003", "FNP-WHP-0005", "FNP-WHP-0826"]) {
    assert.ok(byId(whp, id).references.some(reference => reference.url === acog && reference.year === 2025));
  }
});


test("FNP pheochromocytoma question excludes the retired Endocrine Society PPGL guideline", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  const question = questions.find(item => item.questionId === "FNP-EMH-0819");
  assert.ok(question.references.some(reference => reference.url.includes("EJ25-0165") && reference.year === 2026));
  assert.ok(!question.references.some(reference => reference.url.includes("jc.2014-1498") || reference.url.includes("/99/6/1915/2537399")));
});


test("FNP male hypogonadism question includes the 2026 Endocrine Society safety statement", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  const question = questions.find(item => item.questionId === "FNP-EMH-0987");
  assert.ok(question.references.some(reference => reference.url === "https://www.endocrine.org/news-and-advocacy/news-room/2026/statement-on-testosterone-replacement-therapy/" && reference.year === 2026));
});

test("FNP reference-audit current guideline checks are reconciled",()=>{
  const audit=read("data/fnp/reference-audit-current.json");
  assert.equal(audit.referenceInstances,1269);
  assert.equal(audit.uniqueNormalizedUrls,769);
  assert.equal(audit.pre2022ReferenceInstances,315);
  assert.equal(audit.pendingCurrencyReviewSourceGroups,0);
  assert.equal(audit.pendingCurrencyReviewReferenceInstances,0);
  for(const url of [
    "https://doi.org/10.1097/AOG.0000000000004407",
    "https://doi.org/10.1177/0194599819890327",
    "https://jcsm.aasm.org/doi/10.5664/jcsm.8986",
    "https://doi.org/10.1542/peds.2021-052228",
    "https://doi.org/10.1056/NEJMra2404606",
    "https://www.neurocriticalcare.org/Portals/0/ENLS%205.0/ENLS%206.0/Protocol%20V6_0%20Status%20Epilepticus.pdf",
    "https://doi.org/10.1038/s41574-025-01138-4",
    "https://doi.org/10.1503/cmaj.202308",
    "https://doi.org/10.1016/j.jaad.2022.04.013",
    "https://kdigo.org/guidelines/ckd-evaluation-and-management/",
    "https://doi.org/10.1097/AOG.0000000000003411",
    "https://doi.org/10.1212/WNL.0000000000007466",
    "https://journal.chestnet.org/article/S0012-3692(21)01506-3/fulltext",
    "https://publications.aap.org/pediatrics/article/141/3/e20174082/37636/Guidelines-for-Adolescent-Depression-in-Primary",
    "https://publications.aap.org/pediatrics/article/144/4/e20192528/81590/Clinical-Practice-Guideline-for-the-Diagnosis",
    "https://publications.aap.org/pediatrics/article/148/2/e2021052228/179783/Evaluation-and-Management-of-Well-Appearing",
    "https://pubmed.ncbi.nlm.nih.gov/30575639/",
    "https://thorax.bmj.com/content/72/Suppl_1/ii1",
    "https://rheumatology.org/clinical-practice-guidelines/rheumatoid-arthritis",
    "https://store.samhsa.gov/product/tip-63-medications-opioid-use-disorder/pep21-02-01-002"
  ]){
    const source=audit.sources.find(item=>item.url===url);
    assert.equal(source.currencyStatus,"current_guideline_page_checked",url);
  }
});

test("appendicitis questions cite the current 2025 WSES guideline and retain superseded sources as historical context",()=>{const qs=read("data/fnp/questions/gastrointestinal-hepatobiliary.json");for(const id of ["FNP-GI-0051","FNP-GI-0866"])assert.ok(qs.find(item=>item.questionId===id).references.some(r=>r.url==="https://doi.org/10.1001/jamasurg.2025.6218"),id);const audit=read("data/fnp/reference-audit-current.json");assert.equal(audit.sources.find(s=>s.url==="https://pmc.ncbi.nlm.nih.gov/articles/PMC7386163/").currencyStatus,"superseded_guideline");assert.equal(audit.sources.find(s=>s.url==="https://wjes.biomedcentral.com/articles/10.1186/s13017-020-00306-3").currencyStatus,"superseded_guideline");});


test("WHP source identifiers and transferred questions are reconciled without duplicate IDs", () => {
  const whp = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  for (let number = 139; number <= 156; number++) {
    const id = "FNP-WHP-" + String(number).padStart(4, "0");
    const question = whp.find(item => item.questionId === id);
    assert.ok(question, "question exists: " + id);
    assert.equal(question.reviewStatus, "clinically_reviewed", id + " has completed review");
    assert.equal(question.authoringStatus, undefined, id + " is no longer a draft");
  }
  const expected = {
    "FNP-WHP-0055": { field: "answer", pattern: /cognitive behavioral therapy/i },
    "FNP-WHP-0075": { field: "stem", pattern: /42-day-old term infant/i },
    "FNP-WHP-0095": { field: "answer", pattern: /fezolinetant/i },
    "FNP-WHP-0135": { field: "stem", pattern: /RSV season/i },
    "FNP-WHP-0136": { field: "answer", pattern: /81 mg of aspirin/i },
    "FNP-WHP-0137": { field: "subtopic", pattern: /pyelonephritis/i },
    "FNP-WHP-0138": { field: "stem", pattern: /CYP2D6/i },
    "FNP-WHP-0919": { field: "stem", pattern: /safety-monitoring plan/i }
  };
  for (const [id, expectation] of Object.entries(expected)) {
    const question = whp.find(item => item.questionId === id);
    assert.ok(question, "question exists: " + id);
    const actual = expectation.field === "answer"
      ? question.options.find(option => option.id === question.correctOptionId)?.text
      : expectation.field === "subtopic" ? question.taxonomy?.subtopic : question.stem;
    assert.match(actual || "", expectation.pattern, id + " matches the source assignment");
  }
  assert.equal(whp.find(item => item.questionId === "FNP-WHP-0138").reviewStatus, "clinically_reviewed");
  assert.equal(whp.find(item => item.questionId === "FNP-WHP-0138").authoringStatus, undefined);
  const tamoxifenSource = read("data/fnp/reference-audit-current.json").sources.find(item => item.url === "https://pmc.ncbi.nlm.nih.gov/articles/PMC5931215/");
  assert.equal(tamoxifenSource.currencyStatus, "current_guideline_page_checked");
  assert.equal(new Set(whp.map(item => item.questionId)).size, whp.length, "all WHP IDs remain unique");
});

test("FNP updated source companions are mapped to their intended questions", () => {
  const metadata = read("data/fnp/metadata.json");
  const questions = metadata.categories.flatMap(category => read(category.file));
  const byId = new Map(questions.map(question => [question.questionId, question]));
  const expected = [
    ["FNP-RGU-0847", "https://kdigo.org/guidelines/ckd-evaluation-and-management/"],
    ["FNP-APM-0019", "https://doi.org/10.1056/NEJMra2404606"],
    ["FNP-NP-0022", "https://www.neurocriticalcare.org/Portals/0/ENLS%205.0/ENLS%206.0/Protocol%20V6_0%20Status%20Epilepticus.pdf"],
    ["FNP-IMS-0011", "https://doi.org/10.1038/s41574-025-01138-4"],
    ["FNP-APM-0940", "https://doi.org/10.1503/cmaj.202308"],
    ["FNP-DH-0025", "https://doi.org/10.1016/j.jaad.2022.04.013"]
  ];
  for (const [id, url] of expected) {
    assert.ok(byId.get(id)?.references.some(reference => reference.url === url), id + " includes current companion");
  }
});


test("FNP AUA 2023 testicular-cancer amendment is cited by both mapped questions", () => {
  const questions = read("data/fnp/questions/renal-genitourinary.json");
  for (const id of ["FNP-RGU-0032", "FNP-RGU-0985"]) {
    assert.ok(questions.find(question => question.questionId === id).references.some(reference =>
      reference.url === "https://www.auanet.org/documents/Guidelines/PDF/2023%20Guidelines/TC%20Unabridged%20091223.pdf"
    ), id + " includes the official 2023 AUA amendment");
  }
});


test("FNP-WHP-0028 uses the 2025 ACOG-endorsed SMFM cfDNA guidance and retains PB226 as superseded history", () => {
  const whp = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const question = whp.find(item => item.questionId === "FNP-WHP-0028");
  assert.ok(question.references.some(reference => reference.url === "https://publications.smfm.org/publications/620-society-for-maternal-fetal-medicine-consult-series-74cell/"));
  assert.ok(question.references.some(reference => reference.url === "https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2020/10/screening-for-fetal-chromosomal-abnormalities"));
  assert.match(question.rationale.correctAnswer, /all obstetric patients regardless of age/i);
  const audit = read("data/fnp/reference-audit-current.json");
  assert.equal(audit.sources.find(source => source.url === "https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2020/10/screening-for-fetal-chromosomal-abnormalities").currencyStatus, "superseded_guideline");
  assert.equal(audit.sources.find(source => source.url === "https://publications.smfm.org/publications/620-society-for-maternal-fetal-medicine-consult-series-74cell/").currencyStatus, "current_guideline_page_checked");
});


test("FNP-WHP-0915 tracks the July 2026 NICE NG88 update", () => {
  const whp = read("data/fnp/questions/womens-health-pregnancy-pediatrics.json");
  const question = whp.find(item => item.questionId === "FNP-WHP-0915");
  const reference = question.references.find(item => item.url === "https://www.nice.org.uk/guidance/ng88");
  assert.equal(reference.lastUpdated, "2026-07-07");
  assert.equal(reference.accessedOn, "2026-12-22");
  const audit = read("data/fnp/reference-audit-current.json");
  assert.equal(audit.sources.find(item => item.url === reference.url).currencyStatus, "current_guideline_page_checked");
});


test("FNP current anxiety, STI, asthma, PROM, and Parkinson guidance references are refreshed", () => {
  const sources = [
    ["data/fnp/questions/neurology-psychiatry.json", "FNP-NP-0029", "https://www.nice.org.uk/guidance/cg113/chapter/Recommendations"],
    ["data/fnp/questions/neurology-psychiatry.json", "FNP-NP-0876", "https://www.nice.org.uk/guidance/cg113"],
    ["data/fnp/questions/womens-health-pregnancy-pediatrics.json", "FNP-WHP-0014", "https://www.cdc.gov/std/treatment-guidelines/bv.htm"],
    ["data/fnp/questions/womens-health-pregnancy-pediatrics.json", "FNP-WHP-0959", "https://www.cdc.gov/std/treatment-guidelines/chlamydia.htm"],
    ["data/fnp/questions/womens-health-pregnancy-pediatrics.json", "FNP-WHP-0958", "https://www.cdc.gov/std/treatment-guidelines/gonorrhea-adults.htm"],
    ["data/fnp/questions/womens-health-pregnancy-pediatrics.json", "FNP-WHP-0024", "https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2020/03/prelabor-rupture-of-membranes"],
    ["data/fnp/questions/neurology-psychiatry.json", "FNP-NP-0026", "https://www.neurology.org/doi/10.1212/WNL.0000000000012868"],
    ["data/fnp/questions/respiratory-infectious.json", "FNP-RI-1013", "https://www.nhlbi.nih.gov/health-topics/asthma-management-guidelines-2020-updates"]
  ];
  for (const [file, id, url] of sources) {
    const question = read(file).find(item => item.questionId === id);
    assert.ok(question.references.some(reference => reference.url === url && reference.accessedOn === "2026-12-22"), id + " current source checked");
  }
});


test("current IDSA, AAOS, and SANJO guidelines support pyelonephritis, rotator cuff, and septic arthritis items", () => {
  const checks = [
    ["data/fnp/questions/renal-genitourinary.json", "FNP-RGU-0006", "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections"],
    ["data/fnp/questions/musculoskeletal-rheumatology.json", "FNP-MSK-0006", "https://www.aaos.org/quality/quality-programs/rotator-cuff"],
    ["data/fnp/questions/musculoskeletal-rheumatology.json", "FNP-MSK-0015", "https://jbji.copernicus.org/articles/8/29/2023/"]
  ];
  for (const [file, id, url] of checks) {
    const question = read(file).find(item => item.questionId === id);
    assert.ok(question.references.some(reference => reference.url === url && reference.year >= 2023), id + " includes current guideline");
  }
});


test("historical AAFP reviews are supplemented by current IDSA, AAOS, and SANJO guidelines", () => {
  const audit = read("data/fnp/reference-audit-current.json");
  for (const url of [
    "https://www.aafp.org/pubs/afp/issues/2020/0801/p173.html",
    "https://www.aafp.org/pubs/afp/issues/2016/0515/p924.html",
    "https://www.aafp.org/pubs/afp/issues/2021/1200/p589.html"
  ]) assert.equal(audit.sources.find(source => source.url === url).currencyStatus, "historical_review_supplemented");
});

test("FNP metadata review summary matches the 1,086 question records", () => {
  const metadata = read("data/fnp/metadata.json");
  assert.equal(metadata.reviewSummary.totalQuestions, 1086);
  assert.equal(metadata.reviewSummary.clinicallyReviewed, 1086);
  assert.equal(metadata.reviewSummary.pendingClinicalReview, 0);
  assert.equal(metadata.reviewSummary.draft, 0);
  assert.equal(metadata.reviewSummary.needsRevision, 0);
  assert.equal(metadata.reviewSummary.approvedForRelease, 0);
});

test("FNP-DH-0968 uses the 2026 joint AAD/HSF hidradenitis guideline", () => {
  const questions = read("data/fnp/questions/dermatology-heent.json");
  const question = questions.find(item => item.questionId === "FNP-DH-0968");
  assert.ok(question.references.some(reference => reference.year === 2026 && reference.url === "https://www.aad.org/member/clinical-quality/guidelines/hidradenitis-suppurativa"));
  assert.match(question.rationale.correctAnswer, /strongly recommends biologic therapy/i);
  assert.match(question.rationale.correctAnswer, /tobacco-cessation support/i);
  const audit = read("data/fnp/reference-audit-current.json");
  assert.equal(audit.sources.find(source => source.url === "https://www.hs-foundation.org/clinical-guidelines").currencyStatus, "superseded_guideline");
  assert.equal(audit.sources.find(source => source.url === "https://www.aad.org/member/clinical-quality/guidelines/hidradenitis-suppurativa").currencyStatus, "current_guideline_page_checked");
});

test("current FDA labels replace older apixaban, linezolid, and gabapentin labels", () => {
  const audit = read("data/fnp/reference-audit-current.json");
  const current = [
    "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/202155s042lbl.pdf",
    "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/21132s049lbl.pdf",
    "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/1129s060%3B20235s080%3B20882s061lbl.pdf"
  ];
  for (const url of current) assert.equal(audit.sources.find(source => source.url === url).currencyStatus, "current_fda_label_checked");
  for (const url of [
    "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/202155s032lbl.pdf",
    "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/206473s003lbl.pdf",
    "https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/020235s064,020882s047,021129s046lbl.pdf"
  ]) assert.equal(audit.sources.find(source => source.url === url).currencyStatus, "superseded_label");
});

test("FNP-MSK-0017 uses current NICE low-back-pain guidance and retains inactive ACP history", () => {
  const questions = read("data/fnp/questions/musculoskeletal-rheumatology.json");
  const question = questions.find(item => item.questionId === "FNP-MSK-0017");
  assert.ok(question.references.some(reference => reference.url === "https://www.nice.org.uk/guidance/NG59/chapter/Recommendations"));
  assert.match(question.rationale.correctAnswer, /normal activity as tolerated/i);
  assert.match(question.rationale.correctAnswer, /Do not obtain routine imaging/i);
  const audit = read("data/fnp/reference-audit-current.json");
  assert.equal(audit.sources.find(source => source.url === "https://www.acponline.org/clinical-information/guidelines").currencyStatus, "inactive_guideline_historical");
  assert.equal(audit.sources.find(source => source.url === "https://www.nice.org.uk/guidance/NG59/chapter/Recommendations").currencyStatus, "current_guideline_page_checked");
});

test("FNP neutropenic-fever reference remains the current official ASCO/IDSA outpatient guideline", () => {
  const audit = read("data/fnp/reference-audit-current.json");
  const source = audit.sources.find(item => item.url === "https://www.idsociety.org/practice-guideline/fever-and-neutropenia-in-adults-with-cancer/");
  assert.equal(source.currencyStatus, "current_guideline_page_checked");
  assert.equal(source.reviewedOn, "2026-12-23");
});

test("current FNP specialty companions and current FDA gabapentin label are mapped to their questions", () => {
  const cases = [
    ["data/fnp/questions/dermatology-heent.json","FNP-DH-0026","https://eyewiki.aao.org/Herpes_Zoster_Ophthalmicus"],
    ["data/fnp/questions/advanced-pharmacology-medication-safety.json","FNP-APM-0008","https://www.lipid.org/resource/nla-scientific-statement-on-statin-intolerance-a-new-definition-and-key-considerations-for-ascvd-risk-reduction-in-the-statin-intolerant-patient/"],
    ["data/fnp/questions/endocrine-metabolic-hematology.json","FNP-EMH-0022","https://pmc.ncbi.nlm.nih.gov/articles/PMC6140607/"],
    ["data/fnp/questions/geriatrics-prevention-professional-mixed.json","FNP-GPP-0014","https://doi.org/10.1097/ASW.0000000000000208"],
    ["data/fnp/questions/advanced-pharmacology-medication-safety.json","FNP-APM-1021","https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/1129s060%3B20235s080%3B20882s061lbl.pdf"]
  ];
  const audit = read("data/fnp/reference-audit-current.json");
  for (const [path,id,url] of cases) {
    const question = read(path).find(item => item.questionId === id);
    assert.ok(question.references.some(reference => reference.url === url), id + " contains current companion " + url);
    const source = audit.sources.find(item => item.url === url);
    assert.ok(source, "audit record exists for " + url);
    assert.notEqual(source.currencyStatus, "pending_individual_review");
  }
  const gab = audit.sources.find(item => item.url === "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/1129s060%3B20235s080%3B20882s061lbl.pdf");
  assert.equal(gab.referenceInstances, 2);
  assert.ok(gab.questionIds.includes("FNP-IMS-0946") && gab.questionIds.includes("FNP-APM-1021"));
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildMockExam, scoreMockExam } from "../js/exam-engine.js";

const approved = "approved_for_release";
const makeQuestion = (id, certificationId, domain, ageGroup) => ({
  questionId: id,
  correctOptionId: "A",
  reviewStatus: approved,
  taxonomy: { ageGroups: ageGroup ? [ageGroup] : [], difficulty: "moderate" },
  examMappings: certificationId === "aanpcb-fnp-c"
    ? { aanpcbFnpC: { eligible: true, practiceDomain: domain } }
    : { anccFnpBc: { eligible: true, contentDomain: domain } }
});

async function blueprint(path) {
  return JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
}

function makeAANPCBPool(bp) {
  const remainingAges = Object.fromEntries(bp.ageDistribution.map(item => [item.id, item.scoredItems]));
  const result = [];
  let serial = 1;
  for (const domain of bp.domains) {
    let remainingDomain = domain.scoredItems;
    for (const age of bp.ageDistribution) {
      if (!remainingDomain) break;
      const count = Math.min(remainingDomain, remainingAges[age.id]);
      for (let i = 0; i < count; i++) {
        result.push(makeQuestion("AANP-" + String(serial++).padStart(4, "0"), "aanpcb-fnp-c", domain.id, age.id));
      }
      remainingDomain -= count;
      remainingAges[age.id] -= count;
    }
    assert.equal(remainingDomain, 0);
  }
  assert.deepEqual(Object.values(remainingAges), Array(8).fill(0));
  for (let i = 0; i < bp.exam.pretestItems; i++) {
    result.push(makeQuestion("AANP-PRE-" + String(i + 1).padStart(2, "0"), "aanpcb-fnp-c", bp.domains[0].id, "adult"));
  }
  return result;
}

function makeANCCPool(bp) {
  const result = [];
  let serial = 1;
  for (const domain of bp.domains) {
    for (let i = 0; i < domain.scoredItems; i++) {
      result.push(makeQuestion("ANCC-" + String(serial++).padStart(4, "0"), "ancc-fnp-bc", domain.id));
    }
  }
  for (let i = 0; i < bp.exam.pretestItems; i++) {
    result.push(makeQuestion("ANCC-PRE-" + String(i + 1).padStart(2, "0"), "ancc-fnp-bc", bp.domains[0].id));
  }
  return result;
}

test("AANPCB FNP-C generates a full 150-item mock exam with 135 scored and 15 simulated pretest", async () => {
  const bp = await blueprint("../data/fnp/blueprints/aanpcb-fnp-c.json");
  const exam = buildMockExam(makeAANPCBPool(bp), bp, { random: () => 0.37 });
  assert.equal(exam.totalItems, 150);
  assert.equal(exam.durationMinutes, 180);
  assert.equal(exam.items.length, 150);
  assert.equal(exam.items.filter(item => item.scoring === "scored").length, 135);
  assert.equal(exam.items.filter(item => item.scoring === "simulated-pretest").length, 15);
  const responses = Object.fromEntries(exam.items.map(item => [item.question.questionId,
    item.scoring === "scored" ? "A" : "B"]));
  assert.equal(scoreMockExam(exam, responses).percent, 100);
});

test("ANCC FNP-BC generates a full 175-item mock exam with 150 scored and 25 simulated pretest", async () => {
  const bp = await blueprint("../data/fnp/blueprints/ancc-fnp-bc.json");
  const exam = buildMockExam(makeANCCPool(bp), bp, { random: () => 0.37 });
  assert.equal(exam.totalItems, 175);
  assert.equal(exam.durationMinutes, 210);
  assert.equal(exam.items.length, 175);
  assert.equal(exam.items.filter(item => item.scoring === "scored").length, 150);
  assert.equal(exam.items.filter(item => item.scoring === "simulated-pretest").length, 25);
  const responses = Object.fromEntries(exam.items.map(item => [item.question.questionId,
    item.scoring === "scored" ? "A" : "B"]));
  assert.equal(scoreMockExam(exam, responses).percent, 100);
});

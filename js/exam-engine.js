import { filterQuestions, shuffle, scoreAttempt } from "./question-engine.js";

export function allocateDomainQuotas(domains, total) {
  if (!Array.isArray(domains) || !domains.length || !Number.isInteger(total) || total < 0) {
    throw new Error("Invalid domains or total");
  }
  const weight = domains.reduce((sum, domain) => sum + domain.scoredItems, 0);
  if (weight <= 0) throw new Error("Domain weights must total above zero");
  const shares = domains.map((domain, index) => {
    const exact = total * domain.scoredItems / weight;
    return { id: domain.id, count: Math.floor(exact), remainder: exact - Math.floor(exact), index };
  });
  let remaining = total - shares.reduce((sum, item) => sum + item.count, 0);
  [...shares].sort((a, b) => b.remainder - a.remainder || a.index - b.index)
    .slice(0, remaining).forEach(item => { shares[item.index].count += 1; });
  return Object.fromEntries(shares.map(({ id, count }) => [id, count]));
}

export function buildBlueprintPracticeSet(questions, blueprint, {
  examId = blueprint.certificationId,
  scoredItemCount = blueprint.exam.scoredItems,
  random = Math.random,
  reviewStatuses = ["approved_for_release"]
} = {}) {
  const quotas = allocateDomainQuotas(blueprint.domains, scoredItemCount);
  const eligible = filterQuestions(questions, { examId, reviewStatuses });
  const mappingKey = examId === "aanpcb-fnp-c" ? "aanpcbFnpC" : "anccFnpBc";
  const domainKey = mappingKey === "aanpcbFnpC" ? "practiceDomain" : "contentDomain";
  const selected = [], shortages = [];
  for (const domain of blueprint.domains) {
    const pool = shuffle(eligible.filter(q => q.examMappings[mappingKey][domainKey] === domain.id), random);
    selected.push(...pool.slice(0, quotas[domain.id]));
    if (pool.length < quotas[domain.id]) shortages.push({ domain: domain.id, needed: quotas[domain.id], available: pool.length });
  }
  if (shortages.length) {
    const error = new Error("Not enough approved questions to fill the requested scored blueprint distribution");
    error.shortages = shortages;
    throw error;
  }
  return shuffle(selected, random).map((question, index) => ({ position: index + 1, question, scoring: "scored" }));
}

/**
 * Builds a full-length exam simulation. Randomly selected practice items are
 * labelled simulated-pretest; they are not actual secured board pretest items.
 */
export function buildMockExam(questions, blueprint, {
  examId = blueprint.certificationId,
  random = Math.random,
  reviewStatuses = ["approved_for_release"]
} = {}) {
  const scored = buildBlueprintPracticeSet(questions, blueprint, { examId, random, reviewStatuses });
  const used = new Set(scored.map(item => item.question.questionId));
  const eligible = filterQuestions(questions, { examId, reviewStatuses })
    .filter(question => !used.has(question.questionId));
  const pretestCount = blueprint.exam.pretestItems;
  if (eligible.length < pretestCount) {
    const error = new Error("Not enough additional questions to simulate the exam's pretest length");
    error.shortage = { needed: pretestCount, available: eligible.length };
    throw error;
  }
  const simulatedPretest = shuffle(eligible, random).slice(0, pretestCount)
    .map(question => ({ question, scoring: "simulated-pretest" }));
  const items = shuffle([...scored, ...simulatedPretest], random)
    .map((item, index) => ({ ...item, position: index + 1 }));
  return {
    certificationId: examId,
    totalItems: blueprint.exam.totalItems,
    scoredItems: scored.length,
    simulatedPretestItems: simulatedPretest.length,
    items,
    notice: "Pretest items in this practice simulation are randomly designated from PrepEd's bank. They are not actual or known board-exam pretest items."
  };
}

export function scoreMockExam(mockExam, responses) {
  const scoredItems = mockExam.items.filter(item => item.scoring === "scored").map(item => item.question);
  return scoreAttempt(scoredItems, responses);
}

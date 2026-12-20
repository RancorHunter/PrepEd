const MAPS = {
  "aanpcb-fnp-c": "aanpcbFnpC",
  "ancc-fnp-bc": "anccFnpBc"
};

export function examMapping(question, examId) {
  const key = MAPS[examId];
  if (!key) throw new Error("Unsupported certification");
  return question?.examMappings?.[key] ?? null;
}

export function filterQuestions(items, {
  examId,
  subjectIds,
  difficulty,
  ageGroups,
  bodySystems,
  domain,
  reviewStatuses = ["approved_for_release"]
} = {}) {
  if (!Array.isArray(items)) throw new TypeError("questions must be an array");
  if (!MAPS[examId]) throw new Error("examId required");

  const subjects = subjectIds && new Set(subjectIds);
  const ages = ageGroups && new Set(ageGroups);
  const systems = bodySystems && new Set(bodySystems);
  const statuses = new Set(reviewStatuses);
  const domainKey = examId === "aanpcb-fnp-c" ? "practiceDomain" : "contentDomain";

  return items.filter(question => {
    const mapping = examMapping(question, examId);
    return mapping?.eligible &&
      statuses.has(question.reviewStatus) &&
      (!subjects || subjects.has(question.taxonomy?.subjectId)) &&
      (!difficulty || question.taxonomy?.difficulty === difficulty) &&
      (!ages || question.taxonomy?.ageGroups?.some(age => ages.has(age))) &&
      (!systems || question.taxonomy?.bodySystems?.some(system => systems.has(system))) &&
      (!domain || mapping[domainKey] === domain);
  });
}

export function shuffle(items, random = Math.random) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

export function selectQuestions(items, count, filters, random = Math.random) {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError("count must be non-negative");
  }
  return shuffle(filterQuestions(items, filters), random).slice(0, count);
}

export function scoreAttempt(items, responses) {
  const outcomes = items.map(question => ({
    questionId: question.questionId,
    selectedOptionId: responses[question.questionId] ?? null,
    correctOptionId: question.correctOptionId,
    correct: (responses[question.questionId] ?? null) === question.correctOptionId
  }));
  const correct = outcomes.filter(outcome => outcome.correct).length;

  return {
    total: items.length,
    correct,
    incorrect: items.length - correct,
    percent: items.length ? Math.round(correct / items.length * 1000) / 10 : 0,
    outcomes
  };
}

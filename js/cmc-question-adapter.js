const BATCH_COUNT = 22;
const DOMAIN_IDS = Object.freeze({
  "I. Cardiovascular Conditions": "cardiovascular-conditions",
  "II. Non-Cardiovascular Conditions": "non-cardiovascular-conditions",
  "III. Therapeutic Interventions": "therapeutic-interventions",
  "IV. Monitoring and Diagnostics": "monitoring-and-diagnostics"
});

function parseDistractors(value, correctOptionId) {
  const source = String(value || "").replace(/\*\*/g, "").replace(/^[\s•\uF0B7*-]+/gm, "");
  const result = [];
  const pattern = /(?:^|\s)([A-D](?:\s*(?:and|&|,|\/)\s*[A-D])*)\s*:\s*/g;
  const matches = [...source.matchAll(pattern)];
  for (let index = 0; index < matches.length; index++) {
    const start = matches[index].index + matches[index][0].length;
    const end = index + 1 < matches.length ? matches[index + 1].index : source.length;
    const explanation = source.slice(start, end).trim();
    for (const optionId of matches[index][1].match(/[A-D]/g) || []) {
      if (optionId !== correctOptionId && explanation) result.push({ optionId, whyIncorrect: explanation });
    }
  }
  return result;
}

export function normalizeCmcQuestion(source) {
  if (!source || !/^CMC-\d{4}$/.test(source.id || "")) throw new Error("Invalid CMC question ID");
  if (!Object.hasOwn(DOMAIN_IDS, source.domain)) throw new Error("Unknown CMC blueprint domain: " + source.domain);
  if (!source.options || !["A", "B", "C", "D"].every(key => typeof source.options[key] === "string" && source.options[key].trim())) {
    throw new Error("CMC question " + source.id + " must contain four non-empty options");
  }
  if (!["A", "B", "C", "D"].includes(source.correctAnswer)) throw new Error("Invalid CMC answer key for " + source.id);
  if (!Array.isArray(source.references) || !source.references.length) throw new Error("CMC question " + source.id + " has no references");
  const distractors = parseDistractors(source.distractorRationales, source.correctAnswer);
  if (distractors.length !== 3 || !["A", "B", "C", "D"].filter(id => id !== source.correctAnswer).every(id => distractors.some(item => item.optionId === id))) {
    throw new Error("CMC question " + source.id + " must explain all three distractors");
  }
  return {
    schemaVersion: "cmc-adapter-1.0.0",
    questionId: source.id,
    stem: source.stem,
    options: ["A", "B", "C", "D"].map(id => ({ id, text: source.options[id] })),
    correctOptionId: source.correctAnswer,
    rationale: { correctAnswer: source.rationale, distractors },
    clinicalPearl: source.clinicalPearl,
    references: source.references.map(reference => ({ ...reference })),
    taxonomy: {
      subjectId: DOMAIN_IDS[source.domain],
      subtopic: source.subcategory,
      bodySystems: [],
      ageGroups: [],
      difficulty: source.difficulty || "moderate"
    },
    examMappings: {
      cmc: { eligible: true, contentDomain: DOMAIN_IDS[source.domain] }
    },
    reviewStatus: source.clinicalReviewStatus,
    authoringStatus: source.authoringStatus,
    certificationId: "cmc",
    sourceDomain: source.domain
  };
}

export async function loadCmcQuestionBank({ fetchImpl = globalThis.fetch, basePath = "./content/cmc/batches/" } = {}) {
  if (typeof fetchImpl !== "function") throw new Error("A fetch implementation is required to load the CMC bank");
  const batches = await Promise.all(Array.from({ length: BATCH_COUNT }, async (_, index) => {
    const batchNumber = String(index + 1).padStart(3, "0");
    const response = await fetchImpl(basePath + "batch-" + batchNumber + ".json");
    if (!response.ok) throw new Error("Unable to load CMC batch " + batchNumber + " (" + response.status + ")");
    const batch = await response.json();
    const sourceQuestions = Array.isArray(batch) ? batch : batch.questions;
    if (!Array.isArray(sourceQuestions)) throw new Error("CMC batch " + batchNumber + " has no question array");
    return sourceQuestions.map(normalizeCmcQuestion);
  }));
  const questions = batches.flat();
  const ids = new Set();
  for (const question of questions) {
    if (ids.has(question.questionId)) throw new Error("Duplicate CMC question ID: " + question.questionId);
    ids.add(question.questionId);
  }
  if (questions.length !== 1029) throw new Error("Expected 1,029 CMC source questions, loaded " + questions.length);
  return questions;
}

export { DOMAIN_IDS as CMC_DOMAIN_IDS };

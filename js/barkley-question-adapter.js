const BATCH_COUNT = 13;
const EXPECTED_QUESTIONS = 553;

export function normalizeBarkleyQuestion(source) {
  if (!source || !/^BARKLEY-\d{4}$/.test(source.questionId || "")) {
    throw new Error("Invalid Barkley Prep question ID");
  }
  const expectedNumber = Number(source.questionId.slice(-4));
  if (source.number !== expectedNumber) throw new Error("Barkley Prep question number mismatch: " + source.questionId);
  if (!Array.isArray(source.options) || source.options.length !== 4 ||
      !["A", "B", "C", "D"].every(id => source.options.some(option => option.id === id && typeof option.text === "string" && option.text.trim()))) {
    throw new Error("Barkley Prep question " + source.questionId + " must contain four non-empty options");
  }
  if (!["A", "B", "C", "D"].includes(source.correctOptionId)) throw new Error("Invalid Barkley Prep answer key: " + source.questionId);
  if (!source.stem?.trim() || !source.rationale?.correctAnswer?.trim()) throw new Error("Barkley Prep question " + source.questionId + " is missing its stem or rationale");
  if (!Array.isArray(source.rationale.distractors) || source.rationale.distractors.length !== 3 ||
      !["A", "B", "C", "D"].filter(id => id !== source.correctOptionId).every(id => source.rationale.distractors.some(item => item.optionId === id && item.whyIncorrect?.trim()))) {
    throw new Error("Barkley Prep question " + source.questionId + " must explain all three distractors");
  }
  if (!source.clinicalPearl?.trim() || !Array.isArray(source.references) || !source.references.length) {
    throw new Error("Barkley Prep question " + source.questionId + " is missing a clinical pearl or reference");
  }
  const subjectId = source.taxonomy?.subjectId;
  if (!subjectId) throw new Error("Barkley Prep question " + source.questionId + " has no subject classification");
  return {
    ...source,
    examMappings: { barkleyPrep: { eligible: true, contentDomain: subjectId } },
    certificationId: "barkley-prep"
  };
}

export async function loadBarkleyQuestionBank({ fetchImpl = globalThis.fetch, basePath = "./data/barkley/batches/" } = {}) {
  if (typeof fetchImpl !== "function") throw new Error("A fetch implementation is required to load Barkley Prep");
  const batches = await Promise.all(Array.from({ length: BATCH_COUNT }, async (_, index) => {
    const batchNumber = String(index + 1).padStart(2, "0");
    const response = await fetchImpl(basePath + "batch-" + batchNumber + ".json");
    if (!response.ok) throw new Error("Unable to load Barkley Prep batch " + batchNumber + " (" + response.status + ")");
    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error("Barkley Prep batch " + batchNumber + " has no question array");
    return batch.map(normalizeBarkleyQuestion);
  }));
  const questions = batches.flat().sort((a, b) => a.number - b.number);
  if (questions.length !== EXPECTED_QUESTIONS) throw new Error("Expected " + EXPECTED_QUESTIONS + " Barkley Prep questions, loaded " + questions.length);
  for (let index = 0; index < questions.length; index++) {
    const expected = index + 1;
    if (questions[index].number !== expected || questions[index].questionId !== "BARKLEY-" + String(expected).padStart(4, "0")) {
      throw new Error("Barkley Prep question sequence has a gap or duplicate at " + expected);
    }
  }
  return questions;
}

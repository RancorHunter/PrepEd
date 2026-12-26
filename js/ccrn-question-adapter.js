const EXPECTED_QUESTIONS = 600;
const DOMAIN_IDS = Object.freeze([
  "cardiovascular",
  "respiratory",
  "endocrine-hematology-gi-renal-integumentary",
  "musculoskeletal-neurological-behavioral",
  "multisystem",
  "professional-caring-ethical-practice"
]);

const DOMAIN_LABEL_TO_ID = Object.freeze({
  "Cardiovascular": "cardiovascular",
  "Respiratory": "respiratory",
  "Endocrine, Hematology, Gastrointestinal, Renal/Genitourinary, and Integumentary": "endocrine-hematology-gi-renal-integumentary",
  "Musculoskeletal, Neurological, and Behavioral/Psychosocial": "musculoskeletal-neurological-behavioral",
  "Multisystem": "multisystem",
  "Professional Caring and Ethical Practice": "professional-caring-ethical-practice"
});

export function normalizeCcrnQuestion(source, { reviewStatuses = ["evidence_based_verified", "release_approved"] } = {}) {
  if (!source || !/^CCRN-ADULT-[0-9]{4}$/.test(source.questionId || "")) throw new Error("Invalid CCRN Adult question ID");
  const number = Number(source.questionId.slice(-4));
  if (source.number !== number) throw new Error("CCRN Adult question number mismatch: " + source.questionId);
  if (!source.title?.trim() || !source.stem?.trim()) throw new Error("CCRN Adult question " + source.questionId + " is missing its title or stem");
  if (!Array.isArray(source.options) || source.options.length !== 4 ||
      !["A","B","C","D"].every(id => source.options.some(option => option.id === id && typeof option.text === "string" && option.text.trim()))) {
    throw new Error("CCRN Adult question " + source.questionId + " must contain four non-empty options");
  }
  if (!["A","B","C","D"].includes(source.correctOptionId)) throw new Error("Invalid CCRN Adult answer key: " + source.questionId);
  const distractors = source.rationale?.distractors;
  const wrongIds = ["A","B","C","D"].filter(id => id !== source.correctOptionId);
  if (!source.rationale?.correctAnswer?.trim() || !Array.isArray(distractors) || distractors.length !== 3 ||
      !wrongIds.every(id => distractors.some(item => item.optionId === id && item.whyIncorrect?.trim()))) {
    throw new Error("CCRN Adult question " + source.questionId + " must explain the correct answer and all three distractors");
  }
  if (!source.clinicalPearl?.trim() || !Array.isArray(source.references) || !source.references.length ||
      source.references.some(ref => !ref.title?.trim() || !ref.organization?.trim() || !Number.isInteger(ref.year) || !/^https?:\/\//.test(ref.url || ""))) {
    throw new Error("CCRN Adult question " + source.questionId + " has incomplete clinical pearl or references");
  }
  const subjectId = source.taxonomy?.subjectId;
  if (!DOMAIN_IDS.includes(subjectId)) throw new Error("Unknown CCRN Adult blueprint domain: " + subjectId);
  if (!source.taxonomy?.subtopic?.trim() || !source.taxonomy?.clinicalJudgment?.trim() || !source.taxonomy?.learningObjective?.trim() ||
      !["easy","moderate","hard"].includes(source.taxonomy?.difficulty)) throw new Error("CCRN Adult question " + source.questionId + " has incomplete taxonomy");
  if (!Array.isArray(reviewStatuses) || !reviewStatuses.includes(source.reviewStatus)) {
    throw new Error("CCRN Adult question " + source.questionId + " is not eligible for the current review status");
  }
  if (source.authoringStatus !== "complete_draft") throw new Error("CCRN Adult question " + source.questionId + " is incomplete");
  const mappedDomain = source.examMappings?.ccrnAdultDirectCare?.domain;
  const normalizedDomain = DOMAIN_LABEL_TO_ID[mappedDomain] || mappedDomain;
  const expectedExamPlanCategory = subjectId === "professional-caring-ethical-practice"
    ? "Professional Caring and Ethical Practice"
    : "Clinical Judgment";
  if (source.examMappings?.ccrnAdultDirectCare?.eligible !== true ||
      normalizedDomain !== subjectId ||
      source.examMappings?.ccrnAdultDirectCare?.examPlanCategory !== expectedExamPlanCategory) {
    throw new Error("CCRN Adult exam mapping mismatch: " + source.questionId);
  }
  return {
    ...source,
    examMappings: { ...source.examMappings, ccrnAdultDirectCare: { eligible: true, domain: normalizedDomain, contentDomain: subjectId, examPlanCategory: expectedExamPlanCategory } },
    certificationId: "ccrn-adult-direct-care"
  };
}

export async function loadCcrnQuestionBank({ fetchImpl = globalThis.fetch, path = "./data/ccrn/questions.json", expectedCount = EXPECTED_QUESTIONS, reviewStatuses = ["evidence_based_verified", "release_approved"] } = {}) {
  if (typeof fetchImpl !== "function") throw new Error("A fetch implementation is required to load CCRN Adult");
  const response = await fetchImpl(path);
  if (!response.ok) throw new Error("Unable to load CCRN Adult question bank (" + response.status + ")");
  const payload = await response.json();
  const sourceQuestions = Array.isArray(payload) ? payload : payload.questions;
  if (!Array.isArray(sourceQuestions)) throw new Error("CCRN Adult question bank has no question array");
  const questions = sourceQuestions.map(question => normalizeCcrnQuestion(question, { reviewStatuses }));
  if (questions.length !== expectedCount) throw new Error("Expected " + expectedCount + " eligible CCRN Adult questions, loaded " + questions.length);
  const ids = new Set();
  const numbers = new Set();
  for (const question of questions) {
    if (ids.has(question.questionId) || numbers.has(question.number)) throw new Error("Duplicate CCRN Adult question ID or number: " + question.questionId);
    ids.add(question.questionId);
    numbers.add(question.number);
  }
  if (expectedCount === EXPECTED_QUESTIONS) {
    for (let number = 1; number <= EXPECTED_QUESTIONS; number++) {
      if (!numbers.has(number)) throw new Error("CCRN Adult question sequence has a gap at " + number);
    }
  }
  return questions.sort((a,b) => a.number - b.number);
}

export const CCRN_DOMAIN_IDS = DOMAIN_IDS;

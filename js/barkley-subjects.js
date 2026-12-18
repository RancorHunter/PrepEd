export const BARKLEY_SUBJECTS = Object.freeze([
  { id: "cardiovascular", label: "Cardiovascular" },
  { id: "dermatology", label: "Dermatology" },
  { id: "endocrine-metabolic", label: "Endocrine / Metabolic" },
  { id: "eyes-ears-nose-throat", label: "Eyes / Ears / Nose / Throat" },
  { id: "gastrointestinal-hepatobiliary", label: "Gastrointestinal / Hepatobiliary" },
  { id: "general-primary-care", label: "General Primary Care" },
  { id: "hematology-immunology", label: "Hematology / Immunology" },
  { id: "musculoskeletal-rheumatology", label: "Musculoskeletal / Rheumatology" },
  { id: "neurology-psychiatry", label: "Neurology / Psychiatry" },
  { id: "pediatrics-development", label: "Pediatrics / Development" },
  { id: "preventive-health", label: "Preventive Health" },
  { id: "professional-role-evidence", label: "Professional Role / Evidence" },
  { id: "renal-genitourinary", label: "Renal / Genitourinary" },
  { id: "respiratory-infectious", label: "Respiratory / Infectious" },
  { id: "womens-health-pregnancy", label: "Women's Health / Pregnancy" }
]);

const SUBJECT_IDS = new Set(BARKLEY_SUBJECTS.map(subject => subject.id));

export function getBarkleySubjectCategories(questions) {
  if (!Array.isArray(questions)) throw new TypeError("Barkley questions must be an array");
  const counts = new Map(BARKLEY_SUBJECTS.map(subject => [subject.id, 0]));
  for (const question of questions) {
    const subjectId = question.taxonomy?.subjectId;
    if (!SUBJECT_IDS.has(subjectId)) {
      throw new Error("Barkley question " + (question.questionId || "(unknown)") + " has an invalid subject: " + subjectId);
    }
    const mapping = question.examMappings?.barkleyPrep;
    if (!mapping?.eligible || mapping.contentDomain !== subjectId) {
      throw new Error("Barkley question " + question.questionId + " has a taxonomy / exam-domain mapping mismatch");
    }
    counts.set(subjectId, counts.get(subjectId) + 1);
  }
  return BARKLEY_SUBJECTS.map(subject => ({
    ...subject,
    authoredCount: counts.get(subject.id)
  }));
}

export function getBarkleySubjectQuestions(questions, subjectId) {
  if (!SUBJECT_IDS.has(subjectId)) throw new Error("Unknown Barkley subject: " + subjectId);
  return questions.filter(question => question.taxonomy?.subjectId === subjectId &&
    question.examMappings?.barkleyPrep?.eligible === true &&
    question.examMappings.barkleyPrep.contentDomain === subjectId);
}

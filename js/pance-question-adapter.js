const SUBJECT_IDS = new Set(["cardiovascular","dermatologic","endocrine","eent","gastrointestinal-nutrition","genitourinary","hematologic","infectious-diseases","musculoskeletal","neurologic","psychiatry-behavioral-science","pulmonary","renal","reproductive","professional-practice"]);
const TASK_IDS = new Set(["history-physical-exam","diagnostic-laboratory-studies","most-likely-diagnosis","health-maintenance-prevention","clinical-intervention","pharmaceutical-therapeutics","foundational-scientific-concepts","professional-practice"]);
const OPTIONS = ["A","B","C","D"];

export function validatePanceQuestion(q) {
  const fail = message => { throw new Error("PANCE " + (q?.questionId || "question") + ": " + message); };
  if (!q || !/^PANCE-[A-Z0-9-]+-\d{4}$/.test(q.questionId || "")) fail("invalid PANCE ID");
  if (typeof q.stem !== "string" || q.stem.trim().length < 20) fail("stem is missing or too short");
  if (!Array.isArray(q.options) || q.options.length !== 4 || !OPTIONS.every(id => q.options.some(o => o.id === id && typeof o.text === "string" && o.text.trim()))) fail("must have exactly four non-empty A-D options");
  if (!OPTIONS.includes(q.correctOptionId)) fail("invalid correctOptionId");
  if (!q.rationale?.correctAnswer?.trim()) fail("correct-answer rationale is missing");
  const ds=q.rationale.distractors;
  if (!Array.isArray(ds) || ds.length!==3 || !OPTIONS.filter(id=>id!==q.correctOptionId).every(id=>ds.filter(d=>d.optionId===id&&d.whyIncorrect?.trim()).length===1)) fail("must explain each incorrect option exactly once");
  if (!q.clinicalPearl?.trim()) fail("clinical pearl is missing");
  if (!Array.isArray(q.references)||!q.references.length||q.references.some(r=>!r.title||!r.organization||!Number.isInteger(r.year)||!/^https?:\/\//.test(r.url||""))) fail("references require title, organization, year, and HTTP(S) URL");
  if (!SUBJECT_IDS.has(q.taxonomy?.subjectId)) fail("unknown medical content category");
  const task=q.examMappings?.pance?.clinicalTask;
  if(q.taxonomy.subjectId==="professional-practice"){if(task!=="professional-practice")fail("Professional Practice must use the standalone task classification");}
  else if(!TASK_IDS.has(task)||task==="professional-practice")fail("medical content items require one of the seven clinical task classifications");
  if(!q.taxonomy?.subtopic?.trim())fail("subtopic is required");
  if(!["easy","moderate","hard"].includes(q.taxonomy?.difficulty))fail("difficulty must be easy, moderate, or hard");
  if(typeof q.taxonomy.pediatric!=="boolean"||typeof q.taxonomy.generalSurgery!=="boolean")fail("pediatric and generalSurgery boolean tags are required");
  if(!["draft","evidence_reviewed_pending_independent_clinical_review","independently_clinically_verified","approved_for_release"].includes(q.reviewStatus))fail("invalid review status");
  if(!["original","reused","rewritten"].includes(q.provenance?.disposition))fail("provenance disposition is required");
  if(q.provenance.disposition!=="original"&&(!q.provenance.sourceCertification||!q.provenance.sourceQuestionId))fail("reused/rewritten questions require source provenance");
  return q;
}
export function normalizePanceQuestion(q){validatePanceQuestion(q);return {...q,certificationId:"pance",examMappings:{pance:{eligible:true,contentDomain:q.taxonomy.subjectId,clinicalTask:q.examMappings.pance.clinicalTask}}};}
export async function loadPanceQuestionBank({fetchImpl=globalThis.fetch,path="./data/pance/questions.json"}={}){
  if(typeof fetchImpl!=="function")throw new Error("A fetch implementation is required to load PANCE");
  const response=await fetchImpl(path);if(!response.ok)throw new Error("Unable to load PANCE question bank ("+response.status+")");
  const source=await response.json();if(!Array.isArray(source))throw new Error("PANCE question bank must be a JSON array");
  const questions=source.map(normalizePanceQuestion),ids=new Set();
  for(const q of questions){if(ids.has(q.questionId))throw new Error("Duplicate PANCE question ID: "+q.questionId);ids.add(q.questionId);}
  return questions;
}

import test from "node:test";
import assert from "node:assert/strict";
import { normalizeCcrnQuestion, loadCcrnQuestionBank } from "../js/ccrn-question-adapter.js";
import { CERTIFICATIONS, getCertification } from "../js/certification-registry.js";
import { filterQuestions, mappingKeyForCertification } from "../js/question-engine.js";
function item(overrides={}) { return {questionId:"CCRN-ADULT-0001",number:1,title:"Acute coronary syndrome prioritization",stem:"A patient in the adult intensive care unit develops new chest pressure and dynamic ST-segment changes. Which action should the nurse take first?",options:[{id:"A",text:"Obtain a 12-lead ECG and activate the acute coronary syndrome response"},{id:"B",text:"Wait for the next scheduled troponin"},{id:"C",text:"Ambulate the patient"},{id:"D",text:"Discontinue continuous monitoring"}],correctOptionId:"A",rationale:{correctAnswer:"Rapid ECG acquisition and escalation support timely reperfusion assessment.",distractors:[{optionId:"B",whyIncorrect:"Waiting delays recognition and treatment."},{optionId:"C",whyIncorrect:"Exertion is unsafe during suspected acute ischemia."},{optionId:"D",whyIncorrect:"Monitoring should continue."}]},clinicalPearl:"New ischemic symptoms with dynamic ECG changes require prompt assessment and escalation.",references:[{title:"2025 ACC/AHA Acute Coronary Syndromes Guideline",organization:"American College of Cardiology/American Heart Association",year:2025,url:"https://www.ahajournals.org/"}],taxonomy:{subjectId:"cardiovascular",subtopic:"Acute coronary syndromes",difficulty:"moderate",clinicalJudgment:"Recognize cues and prioritize escalation",learningObjective:"Recognize acute ischemia and prioritize immediate assessment and escalation."},examMappings:{ccrnAdultDirectCare:{eligible:true,domain:"cardiovascular",examPlanCategory:"Clinical Judgment"}},reviewStatus:"evidence_based_verified",authoringStatus:"complete_draft",...overrides};}
test("normalizes a complete verified CCRN Adult question and maps its certification",()=>{const q=normalizeCcrnQuestion(item());assert.equal(q.certificationId,"ccrn-adult-direct-care");assert.equal(q.examMappings.ccrnAdultDirectCare.contentDomain,"cardiovascular");assert.equal(q.rationale.distractors.length,3);});
test("rejects incomplete distractor explanations and non-verified content",()=>{assert.throws(()=>normalizeCcrnQuestion(item({rationale:{correctAnswer:"Valid rationale with adequate length.",distractors:[]}})),/all three distractors/);assert.throws(()=>normalizeCcrnQuestion(item({reviewStatus:"draft_needs_evidence_based_verification"})),/not eligible for the current review status/);});
test("loader enforces expected count, unique IDs and contiguous numbering",async()=>{const bank=[item()];const fetchImpl=async()=>({ok:true,json:async()=>({questions:bank})});assert.equal((await loadCcrnQuestionBank({fetchImpl,expectedCount:1})).length,1);await assert.rejects(loadCcrnQuestionBank({fetchImpl,expectedCount:2}),/Expected 2/);const duplicate=[item(),item({questionId:"CCRN-ADULT-0001",number:1})];await assert.rejects(loadCcrnQuestionBank({fetchImpl:async()=>({ok:true,json:async()=>duplicate}),expectedCount:2}),/Duplicate/);});
test("registry and question engine recognize CCRN Adult as a separate certification",()=>{assert.ok(CERTIFICATIONS["ccrn-adult-direct-care"]);assert.equal(getCertification("ccrn-adult-direct-care").shortName,"CCRN Adult");assert.equal(mappingKeyForCertification("ccrn-adult-direct-care"),"ccrnAdultDirectCare");const q=normalizeCcrnQuestion(item());assert.equal(filterQuestions([q],{examId:"ccrn-adult-direct-care",reviewStatuses:["evidence_based_verified"]}).length,1);});

test("normalizes published CCRN blueprint display labels to stable domain IDs",()=>{const q=normalizeCcrnQuestion(item({taxonomy:{subjectId:"professional-caring-ethical-practice",subtopic:"Advocacy",difficulty:"moderate",clinicalJudgment:"Recognize and respond to ethical concerns",learningObjective:"Apply patient-centered advocacy and ethical decision-making."},examMappings:{ccrnAdultDirectCare:{eligible:true,domain:"Professional Caring and Ethical Practice",examPlanCategory:"Professional Caring and Ethical Practice"}}}));assert.equal(q.examMappings.ccrnAdultDirectCare.contentDomain,"professional-caring-ethical-practice");assert.equal(q.examMappings.ccrnAdultDirectCare.domain,"professional-caring-ethical-practice");assert.equal(q.examMappings.ccrnAdultDirectCare.examPlanCategory,"Professional Caring and Ethical Practice");});

test("requires explicit learning objectives and exam-plan mapping",()=>{assert.throws(()=>normalizeCcrnQuestion(item({taxonomy:{subjectId:"cardiovascular",subtopic:"ACS",difficulty:"moderate",clinicalJudgment:"Prioritize care"}})),/incomplete taxonomy/);assert.throws(()=>normalizeCcrnQuestion(item({examMappings:{ccrnAdultDirectCare:{eligible:true,domain:"cardiovascular",examPlanCategory:"Professional Caring and Ethical Practice"}}})),/exam mapping mismatch/);});

test("draft questions load only when the explicit preview status is requested",async()=>{
 const draft=item({reviewStatus:"draft_needs_evidence_based_verification"});
 assert.throws(()=>normalizeCcrnQuestion(draft),/not eligible for the current review status/);
 assert.equal(normalizeCcrnQuestion(draft,{reviewStatuses:["draft_needs_evidence_based_verification"]}).reviewStatus,"draft_needs_evidence_based_verification");
 const fetchImpl=async()=>({ok:true,json:async()=>({questions:[draft]})});
 await assert.rejects(loadCcrnQuestionBank({fetchImpl,expectedCount:1}),/not eligible/);
 assert.equal((await loadCcrnQuestionBank({fetchImpl,expectedCount:1,reviewStatuses:["draft_needs_evidence_based_verification"]})).length,1);
});

test("CCRNs draft review status is preview-only and excluded from release",()=>{
 const config=getCertification("ccrn-adult-direct-care");
 assert.ok(config.previewStatuses.includes("draft_needs_evidence_based_verification"));
 assert.ok(!config.releaseStatuses.includes("draft_needs_evidence_based_verification"));
});

test("CCRN Adult rejects Barkley Prep and CMC question IDs", () => {
  assert.throws(() => normalizeCcrnQuestion(item({ questionId: "BARKLEY-0001" })), /Invalid CCRN Adult question ID/);
  assert.throws(() => normalizeCcrnQuestion(item({ questionId: "CMC-0001" })), /Invalid CCRN Adult question ID/);
});

test("CCRN Adult loader rejects a Barkley or CMC bank payload", async () => {
  for (const questionId of ["BARKLEY-0001", "CMC-0001"]) {
    const fetchImpl = async () => ({
      ok: true,
      json: async () => ({ questions: [item({ questionId })] })
    });
    await assert.rejects(
      loadCcrnQuestionBank({ fetchImpl, expectedCount: 1 }),
      /Invalid CCRN Adult question ID/
    );
  }
});

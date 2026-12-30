import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validatePanceQuestion, normalizePanceQuestion, loadPanceQuestionBank } from "../js/pance-question-adapter.js";
import { CERTIFICATIONS, getCertification } from "../js/certification-registry.js";
import { filterQuestions, examMapping } from "../js/question-engine.js";
import { buildPanceMockExam } from "../js/exam-engine.js";

const sample={
  schemaVersion:"1.0.0",questionId:"PANCE-CV-0001",
  stem:"A 62-year-old presents with crushing chest pain and diaphoresis. ECG demonstrates ST-segment elevation in leads II, III, and aVF. Which action is the most appropriate immediate management?",
  options:[{id:"A",text:"Activate emergency reperfusion pathway and obtain right-sided leads"},{id:"B",text:"Schedule outpatient exercise stress testing"},{id:"C",text:"Administer a beta blocker and discharge"},{id:"D",text:"Wait for serial troponin results before escalation"}],
  correctOptionId:"A",
  rationale:{correctAnswer:"The presentation is consistent with acute inferior STEMI and requires immediate reperfusion-system activation. Right-sided leads assess for right ventricular involvement and influence hemodynamic management.",distractors:[{optionId:"B",whyIncorrect:"Outpatient stress testing is inappropriate in an acute STEMI requiring emergency reperfusion assessment."},{optionId:"C",whyIncorrect:"Discharge is unsafe in an acute coronary occlusion; treatment and disposition require emergency care."},{optionId:"D",whyIncorrect:"Reperfusion decisions must not be delayed while waiting for serial biomarkers when diagnostic ECG criteria are present."}]},
  clinicalPearl:"Do not delay STEMI reperfusion activation while waiting for cardiac biomarkers.",
  references:[{title:"2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes",organization:"ACC/AHA",year:2025,url:"https://doi.org/10.1016/j.jacc.2024.11.009"}],
  taxonomy:{subjectId:"cardiovascular",subtopic:"ST-elevation myocardial infarction",difficulty:"moderate",pediatric:false,generalSurgery:false},
  examMappings:{pance:{eligible:true,clinicalTask:"clinical-intervention"}},
  reviewStatus:"evidence_reviewed_pending_independent_clinical_review",
  provenance:{disposition:"original",reviewNotes:"Illustrative test fixture only; not learner-bank content."}
};

test("PANCE is a separate certification and has its own loader",()=>{
  assert.ok(CERTIFICATIONS.pance);
  assert.equal(getCertification("pance").bankFormat,"pance-native");
  assert.equal(getCertification("pance").productId,"pance");
  assert.equal(typeof getCertification("pance").loadQuestionBank,"function");
});
test("PANCE question validation enforces structure and clinical task mapping",()=>{
  assert.equal(validatePanceQuestion(sample),sample);
  const normalized=normalizePanceQuestion(sample);
  assert.equal(normalized.certificationId,"pance");
  assert.equal(normalized.examMappings.pance.contentDomain,"cardiovascular");
  assert.equal(normalized.examMappings.pance.clinicalTask,"clinical-intervention");
});
test("PANCE Professional Practice is standalone, not mapped to a medical task",()=>{
  const pp={...sample,questionId:"PANCE-PP-0001",taxonomy:{...sample.taxonomy,subjectId:"professional-practice"},examMappings:{pance:{eligible:true,clinicalTask:"professional-practice"}}};
  assert.equal(validatePanceQuestion(pp),pp);
  assert.throws(()=>validatePanceQuestion({...pp,examMappings:{pance:{eligible:true,clinicalTask:"most-likely-diagnosis"}}}),/standalone/);
});
test("PANCE rejects missing distractor explanations, pediatric/surgical tags, and provenance",()=>{
  assert.throws(()=>validatePanceQuestion({...sample,rationale:{...sample.rationale,distractors:[]}}),/explain each incorrect/);
  assert.throws(()=>validatePanceQuestion({...sample,taxonomy:{...sample.taxonomy,pediatric:undefined}}),/boolean tags/);
  assert.throws(()=>validatePanceQuestion({...sample,provenance:{disposition:"reused"}}),/source provenance/);
});
test("PANCE progress filtering is isolated from other certifications",()=>{
  const q=normalizePanceQuestion({...sample,reviewStatus:"independently_clinically_verified"});
  assert.equal(filterQuestions([q],{examId:"pance",reviewStatuses:["independently_clinically_verified"]}).length,1);
  assert.equal(filterQuestions([q],{examId:"cmc",reviewStatuses:["independently_clinically_verified"]}).length,0);
  assert.equal(examMapping(q,"pance").eligible,true);
});
test("PANCE JSON schema is valid and defines the required fields",async()=>{
  const schema=JSON.parse(await readFile(new URL("../data/pance/schema/question.schema.json",import.meta.url),"utf8"));
  assert.ok(schema.required.includes("provenance"));
  assert.ok(schema.properties.examMappings.properties.pance);
});
test("PANCE official blueprint allocations total 300 items in both dimensions",async()=>{
  const blueprint=JSON.parse(await readFile(new URL("../data/pance/blueprint.json",import.meta.url),"utf8"));
  assert.equal(blueprint.medicalContent.domains.reduce((s,x)=>s+x.examItems,0),300);
  assert.equal(blueprint.clinicalTasks.domains.reduce((s,x)=>s+x.examItems,0),300);
  assert.equal(blueprint.exam.blocks*blueprint.exam.itemsPerBlock,300);
  assert.equal(blueprint.bankTarget.minimumUniqueQuestions,1200);
  assert.equal(blueprint.exam.blocks*blueprint.exam.minutesPerBlock,300);
});
test("PANCE loader can read its isolated empty bank without touching other certification banks",async()=>{
  const loaded=await loadPanceQuestionBank({fetchImpl:async()=>({ok:true,json:async()=>[]})});
  assert.deepEqual(loaded,[]);
});


test("PANCE mock sampler satisfies both blueprint dimensions and cross-category ranges",async()=>{
  const blueprint=JSON.parse(await readFile(new URL("../data/pance/blueprint.json",import.meta.url),"utf8"));
  const questions=[];let n=1;
  for(const subject of blueprint.medicalContent.domains){
    if(subject.id==="professional-practice"){
      for(let i=0;i<20;i++){
        questions.push({...sample,questionId:"PANCE-TEST-"+String(n++).padStart(4,"0"),
          taxonomy:{...sample.taxonomy,subjectId:subject.id,pediatric:false,generalSurgery:false},
          examMappings:{pance:{eligible:true,clinicalTask:"professional-practice"}},
          reviewStatus:"independently_clinically_verified"});
      }
      continue;
    }
    for(const task of blueprint.clinicalTasks.domains.filter(x=>x.id!=="professional-practice")){
      for(let i=0;i<5;i++){
        const pediatric=["cardiovascular","dermatologic"].includes(subject.id);
        const generalSurgery=subject.id==="gastrointestinal-nutrition";
        questions.push({...sample,questionId:"PANCE-TEST-"+String(n++).padStart(4,"0"),
          taxonomy:{...sample.taxonomy,subjectId:subject.id,pediatric,generalSurgery},
          examMappings:{pance:{eligible:true,clinicalTask:task.id}},
          reviewStatus:"independently_clinically_verified"});
      }
    }
  }
  const mock=buildPanceMockExam(questions,blueprint,{random:()=>0.37});
  assert.equal(mock.items.length,300);
  assert.equal(mock.blocks.length,5);
  assert.equal(mock.tutorialMinutes,15);
  assert.equal(mock.breakMinutesTotal,45);
  assert.deepEqual(mock.blocks.map(x=>x.itemCount),[60,60,60,60,60]);
  assert.ok(mock.medicalContentDistribution.every(x=>x.actual===x.target));
  assert.ok(mock.clinicalTaskDistribution.every(x=>x.actual===x.target));
  assert.ok(mock.pediatricCount>=36&&mock.pediatricCount<=45);
  assert.ok(mock.generalSurgeryCount>=24&&mock.generalSurgeryCount<=30);
});
test("PANCE mock sampler fails closed when the approved bank is undersized",async()=>{
  const blueprint=JSON.parse(await readFile(new URL("../data/pance/blueprint.json",import.meta.url),"utf8"));
  assert.throws(()=>buildPanceMockExam([],blueprint),/at least 300 eligible/);
});

test("the authored PANCE bank contains a provenance-linked rewrite and validated original category drafts",async()=>{
  const bank=JSON.parse(await readFile(new URL("../data/pance/questions.json",import.meta.url),"utf8"));
  assert.equal(bank.length,46);
  bank.forEach(question=>assert.equal(validatePanceQuestion(question),question));
  const loaded=await loadPanceQuestionBank({fetchImpl:async()=>({ok:true,json:async()=>bank})});
  assert.equal(loaded.length,46);
  assert.equal(new Set(loaded.map(question=>question.questionId)).size,46);
  assert.equal(bank[0].questionId,"PANCE-CV-0001");
  assert.equal(validatePanceQuestion(bank[0]),bank[0]);
  assert.equal(bank[0].provenance.disposition,"rewritten");
  assert.equal(bank[0].provenance.sourceQuestionId,"FNP-CV-0001");
  assert.equal(bank[0].reviewStatus,"evidence_reviewed_pending_independent_clinical_review");
});

test("static build packages the PANCE blueprint and question bank",async()=>{
  const script=await readFile(new URL("../scripts/build-static.mjs",import.meta.url),"utf8");
  assert.match(script,/"data\/pance"/);
});


test("PANCE expanded topic taxonomy and first-pass coverage matrix are internally consistent",async()=>{
  const inventory=JSON.parse(await readFile(new URL("../data/pance/topic-inventory.json",import.meta.url),"utf8"));
  const matrix=JSON.parse(await readFile(new URL("../data/pance/topic-coverage-matrix.json",import.meta.url),"utf8"));
  const bank=JSON.parse(await readFile(new URL("../data/pance/questions.json",import.meta.url),"utf8"));
  assert.equal(inventory.topics.length,inventory.topicCount);
  assert.equal(new Set(inventory.topics.map(x=>x.topicId)).size,inventory.topics.length);
  assert.equal(new Set(inventory.officialMedicalCategoryWeights.map(x=>x.id)).size,15);
  assert.ok(inventory.officialMedicalCategoryWeights.every(category=>category.officialNccpaTopicAreas.length>0));
  assert.equal(inventory.officialTopicAreaCount,164);
  assert.equal(matrix.topics.length,inventory.topics.length);
  assert.equal(matrix.questionCount,bank.length);
  assert.equal(matrix.questionMappingCount,bank.length);
  assert.equal(matrix.topicsWithNoQuestions+matrix.topicsWithOneQuestion+matrix.topicsWithMultipleQuestions,matrix.topics.length);
  const ids=new Set(bank.map(x=>x.questionId));
  for(const row of matrix.topics){
    assert.ok(inventory.topics.some(topic=>topic.topicId===row.topicId));
    row.associatedQuestionIds.forEach(id=>assert.ok(ids.has(id)));
  }
  assert.match(inventory.taxonomyDisclaimer,/not an NCCPA-endorsed exhaustive list/);
});

test("PANCE topic coverage matrix maps every bank item once and allocates exactly 1,200 targets",async()=>{
  const matrix=JSON.parse(await readFile(new URL("../data/pance/topic-coverage-matrix.json",import.meta.url),"utf8"));
  const bank=JSON.parse(await readFile(new URL("../data/pance/questions.json",import.meta.url),"utf8"));
  const mapped=matrix.topics.flatMap(topic=>topic.associatedQuestionIds||[]);
  assert.equal(matrix.targetQuestionCount,1200);
  assert.equal(matrix.expectedCoverageTotal,1200);
  assert.equal(matrix.topics.reduce((sum,topic)=>sum+topic.expectedQuestionCoverage,0),1200);
  assert.equal(new Set(mapped).size,bank.length);
  assert.deepEqual([...mapped].sort(),bank.map(question=>question.questionId).sort());
  assert.equal(matrix.topics.filter(topic=>topic.questionCount===0).length,matrix.topicsWithNoQuestions);
  assert.equal(matrix.topics.filter(topic=>topic.questionCount===1).length,matrix.topicsWithOneQuestion);
  assert.equal(matrix.topics.filter(topic=>topic.questionCount>1).length,matrix.topicsWithMultipleQuestions);
  assert.ok(matrix.topics.every(topic=>topic.reviewStatus==="requires_PA_subject_matter_review"));
});

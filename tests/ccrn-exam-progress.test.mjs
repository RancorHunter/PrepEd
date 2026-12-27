import test from "node:test";
import assert from "node:assert/strict";
import { buildMockExam, allocateDomainQuotas, scoreMockExam, shouldRevealAnswer } from "../js/exam-engine.js";
import { recordAttempt, getProgressSummary } from "../js/progress.js";
import blueprint from "../data/ccrn/blueprint.json" with { type: "json" };

const domains=blueprint.domains;
function bank(){
  const out=[];let n=1;
  for(const d of domains)for(let i=0;i<d.targetQuestions;i++){
    out.push({questionId:"CCRN-ADULT-"+String(n).padStart(4,"0"),number:n++,stem:"Original synthetic test fixture used only to verify exam assembly behavior.",options:[{id:"A",text:"A"},{id:"B",text:"B"},{id:"C",text:"C"},{id:"D",text:"D"}],correctOptionId:"A",rationale:{correctAnswer:"Fixture rationale."},clinicalPearl:"Fixture pearl.",references:[{title:"Fixture",organization:"Test",year:2026,url:"https://example.org"}],taxonomy:{subjectId:d.id},examMappings:{ccrnAdultDirectCare:{eligible:true,contentDomain:d.id}},reviewStatus:"evidence_based_verified"});
  }
  return out;
}
test("CCRN blueprint weights allocate exactly 125 scored questions",()=>{
 const quotas=allocateDomainQuotas(domains,blueprint.exam.scoredItems);
 assert.equal(Object.values(quotas).reduce((a,b)=>a+b,0),125);
 assert.deepEqual(quotas,{cardiovascular:16,respiratory:15,"endocrine-hematology-gi-renal-integumentary":26,"musculoskeletal-neurological-behavioral":23,multisystem:20,"professional-caring-ethical-practice":25});
});
test("CCRN 150-item mock assembly uses 125 scored plus 25 simulated pretest items",()=>{
 const exam=buildMockExam(bank(),blueprint,{examId:"ccrn-adult-direct-care",reviewStatuses:["evidence_based_verified"],random:()=>0.37});
 assert.equal(exam.totalItems,150);assert.equal(exam.durationMinutes,180);assert.equal(exam.items.length,150);
 assert.equal(exam.scoredItems,125);assert.equal(exam.simulatedPretestItems,25);
 assert.equal(exam.items.filter(x=>x.scoring==="scored").length,125);
 assert.equal(exam.items.filter(x=>x.scoring==="simulated-pretest").length,25);
 assert.equal(new Set(exam.items.map(x=>x.question.questionId)).size,150);
 assert.equal(scoreMockExam(exam,Object.fromEntries(exam.items.map(x=>[x.question.questionId,x.question.correctOptionId]))).total,125);
 assert.match(exam.notice,/not actual or known board-exam pretest/);
});
test("CCRN progress is isolated from FNP and CMC namespaces",()=>{
 const map=new Map();
 const storage={getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k)};
 const q=bank()[0];
 recordAttempt(q,"A",{examId:"ccrn-adult-direct-care",storage});
 assert.equal(getProgressSummary({examId:"ccrn-adult-direct-care",storage}).attempts,1);
 assert.equal(getProgressSummary({examId:"cmc",storage}).attempts,0);
 assert.equal(getProgressSummary({examId:"aanpcb-fnp-c",storage}).attempts,0);
});

test("mock-exam answers remain concealed until final review",()=>{
 assert.equal(shouldRevealAnswer({isMockExam:true,reviewMode:false,submitted:true}),false);
 assert.equal(shouldRevealAnswer({isMockExam:true,reviewMode:true,submitted:true}),true);
 assert.equal(shouldRevealAnswer({isMockExam:false,reviewMode:false,submitted:true}),true);
 assert.equal(shouldRevealAnswer({isMockExam:true,reviewMode:true,submitted:false}),false);
});

test("CCRN blueprint records the current official raw cut score and unscored pretest policy",()=>{
 assert.equal(blueprint.exam.officialPassingCutScore,83);
 assert.equal(blueprint.exam.cutScoreEffectiveDate,"2025-11-12");
 assert.equal(blueprint.exam.simulatedPretestItemsAreScored,false);
});

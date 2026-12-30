import test from "node:test";
import assert from "node:assert/strict";
import { recordAttempt, getProgressSummary, setBookmarked, getBookmarkedQuestionIds, recordSessionResult, getExamHistory } from "../js/progress.js";
import { STORAGE_NAMESPACE } from "../js/storage.js";
class MemoryStorage {
  data=new Map();
  getItem(key){return this.data.has(key)?this.data.get(key):null;}
  setItem(key,value){this.data.set(key,String(value));}
  removeItem(key){this.data.delete(key);}
}
const fnpQuestion={questionId:"FNP-TEST-1",correctOptionId:"A",taxonomy:{subjectId:"cardiovascular"},examMappings:{aanpcbFnpC:{eligible:true,practiceDomain:"assess"},anccFnpBc:{eligible:true,contentDomain:"assessment"}}};
const cmcQuestion={questionId:"CMC-0001",correctOptionId:"B",taxonomy:{subjectId:"cardiovascular-conditions"},examMappings:{cmc:{eligible:true,contentDomain:"cardiovascular-conditions"}}};
test("attempts, bookmarks, and completed-session history are certification-scoped",()=>{
  const storage=new MemoryStorage();
  recordAttempt(fnpQuestion,"A",{examId:"aanpcb-fnp-c",storage});
  recordAttempt(fnpQuestion,"B",{examId:"ancc-fnp-bc",storage});
  recordAttempt(cmcQuestion,"B",{examId:"cmc",storage});
  assert.equal(getProgressSummary({examId:"aanpcb-fnp-c",storage}).correct,1);
  assert.equal(getProgressSummary({examId:"ancc-fnp-bc",storage}).correct,0);
  assert.equal(getProgressSummary({examId:"cmc",storage}).correct,1);
  setBookmarked("FNP-TEST-1",true,{examId:"aanpcb-fnp-c",storage});
  setBookmarked("CMC-0001",true,{examId:"cmc",storage});
  assert.deepEqual(getBookmarkedQuestionIds("aanpcb-fnp-c",storage),["FNP-TEST-1"]);
  assert.deepEqual(getBookmarkedQuestionIds("ancc-fnp-bc",storage),[]);
  assert.deepEqual(getBookmarkedQuestionIds("cmc",storage),["CMC-0001"]);
  recordSessionResult("aanpcb-fnp-c",{mode:"Mock Exam",total:135,correct:120,incorrect:15,percent:88.9,isMockExam:true},storage);
  recordSessionResult("cmc",{mode:"Mock Exam",total:75,correct:70,incorrect:5,percent:93.3,isMockExam:true},storage);
  assert.equal(getExamHistory("aanpcb-fnp-c",storage).length,1);
  assert.equal(getExamHistory("ancc-fnp-bc",storage).length,0);
  assert.equal(getExamHistory("cmc",storage)[0].total,75);
});
test("legacy FNP attempt records migrate only into their matching certification namespace",()=>{
  const storage=new MemoryStorage();
  storage.setItem(STORAGE_NAMESPACE+"progress",JSON.stringify({attempts:[
    {questionId:"Q1",examId:"aanpcb-fnp-c",correct:true,subjectId:"cardiovascular"},
    {questionId:"Q2",examId:"ancc-fnp-bc",correct:false,subjectId:"cardiovascular"}
  ]}));
  assert.equal(getProgressSummary({examId:"aanpcb-fnp-c",storage}).attempts,1);
  assert.equal(getProgressSummary({examId:"ancc-fnp-bc",storage}).attempts,1);
  assert.equal(getProgressSummary({examId:"cmc",storage}).attempts,0);
  const aan=JSON.parse(storage.getItem(STORAGE_NAMESPACE+"progress:aanpcb-fnp-c"));
  const ancc=JSON.parse(storage.getItem(STORAGE_NAMESPACE+"progress:ancc-fnp-bc"));
  assert.deepEqual(aan.attempts.map(x=>x.questionId),["Q1"]);
  assert.deepEqual(ancc.attempts.map(x=>x.questionId),["Q2"]);
});
test("a question cannot be recorded under a certification to which it is not mapped",()=>{
  const storage=new MemoryStorage();
  assert.throws(()=>recordAttempt(cmcQuestion,"B",{examId:"aanpcb-fnp-c",storage}),/not mapped/);
});

const barkleyQuestion = {
  questionId: "BARKLEY-0001",
  correctOptionId: "C",
  taxonomy: { subjectId: "cardiovascular" },
  examMappings: { barkleyPrep: { eligible: true, contentDomain: "cardiovascular" } }
};
test("Barkley attempts, missed questions, subject statistics, bookmarks, and exam history are isolated", () => {
  const storage = new MemoryStorage();
  recordAttempt(barkleyQuestion, "C", { examId: "barkley-prep", storage });
  recordAttempt({ ...barkleyQuestion, questionId: "BARKLEY-0002" }, null, { examId: "barkley-prep", storage });
  const summary = getProgressSummary({ examId: "barkley-prep", storage });
  assert.equal(summary.attempts, 2);
  assert.equal(summary.correct, 1);
  assert.deepEqual(summary.missedQuestionIds, ["BARKLEY-0002"]);
  assert.deepEqual(summary.bySubject.cardiovascular, { attempts: 2, correct: 1, completedQuestionIds: ["BARKLEY-0001", "BARKLEY-0002"], completed: 2 });
  setBookmarked("BARKLEY-0001", true, { examId: "barkley-prep", storage });
  assert.deepEqual(getBookmarkedQuestionIds("barkley-prep", storage), ["BARKLEY-0001"]);
  assert.deepEqual(getBookmarkedQuestionIds("aanpcb-fnp-c", storage), []);
  assert.deepEqual(getBookmarkedQuestionIds("ancc-fnp-bc", storage), []);
  assert.deepEqual(getBookmarkedQuestionIds("cmc", storage), []);
  recordSessionResult("barkley-prep", {
    mode: "Mock Exam · Full 541-question bank", total: 541, correct: 539, incorrect: 2,
    percent: 99.6, isMockExam: true, examTotalItems: 541, scoredItems: 541,
    simulatedPretestItems: 0, durationMinutes: null
  }, storage);
  assert.equal(getExamHistory("barkley-prep", storage)[0].total, 541);
  assert.equal(getExamHistory("barkley-prep", storage)[0].isMockExam, true);
  assert.equal(getExamHistory("aanpcb-fnp-c", storage).length, 0);
  assert.equal(getExamHistory("ancc-fnp-bc", storage).length, 0);
  assert.equal(getExamHistory("cmc", storage).length, 0);
  assert.equal(getProgressSummary({ examId: "aanpcb-fnp-c", storage }).attempts, 0);
  assert.equal(getProgressSummary({ examId: "ancc-fnp-bc", storage }).attempts, 0);
  assert.equal(getProgressSummary({ examId: "cmc", storage }).attempts, 0);
});

test("unbookmarking records a sync tombstone while preserving the certification-scoped bookmark list",()=>{
  const storage=new MemoryStorage();
  setBookmarked("FNP-TEST-1",true,{examId:"aanpcb-fnp-c",storage});
  setBookmarked("FNP-TEST-1",false,{examId:"aanpcb-fnp-c",storage});
  assert.deepEqual(getBookmarkedQuestionIds("aanpcb-fnp-c",storage),[]);
  const changes=JSON.parse(storage.getItem(STORAGE_NAMESPACE+"bookmarkChanges:aanpcb-fnp-c"));
  assert.equal(changes["FNP-TEST-1"].bookmarked,false);
  assert.ok(Number.isFinite(changes["FNP-TEST-1"].updatedAt));
});

test("subject completion counts distinct attempted question IDs, including incorrect answers",()=>{
  const storage=new MemoryStorage();
  const first={...fnpQuestion,questionId:"FNP-COMPLETE-1"};
  const second={...fnpQuestion,questionId:"FNP-COMPLETE-2"};
  recordAttempt(first,"A",{examId:"aanpcb-fnp-c",storage});
  recordAttempt(first,"B",{examId:"aanpcb-fnp-c",storage});
  recordAttempt(second,"D",{examId:"aanpcb-fnp-c",storage});
  const summary=getProgressSummary({examId:"aanpcb-fnp-c",storage});
  assert.equal(summary.attempts,3,"all attempts remain in the existing attempt history");
  assert.equal(summary.bySubject.cardiovascular.completed,2,"a repeated question counts only once");
  assert.deepEqual(summary.bySubject.cardiovascular.completedQuestionIds,["FNP-COMPLETE-1","FNP-COMPLETE-2"]);
  assert.equal(summary.bySubject.cardiovascular.correct,1,"incorrect attempts still count as completed");
});


const panceQuestion={
  questionId:"PANCE-CV-0001",correctOptionId:"A",
  taxonomy:{subjectId:"cardiovascular"},
  examMappings:{pance:{eligible:true,contentDomain:"cardiovascular",clinicalTask:"most-likely-diagnosis"}}
};
test("PANCE attempts, bookmarks, and exam history remain separate from all existing certifications",()=>{
  const storage=new MemoryStorage();
  recordAttempt(panceQuestion,"A",{examId:"pance",storage});
  assert.equal(getProgressSummary({examId:"pance",storage}).correct,1);
  assert.equal(getProgressSummary({examId:"aanpcb-fnp-c",storage}).attempts,0);
  assert.equal(getProgressSummary({examId:"ancc-fnp-bc",storage}).attempts,0);
  assert.equal(getProgressSummary({examId:"cmc",storage}).attempts,0);
  assert.equal(getProgressSummary({examId:"barkley-prep",storage}).attempts,0);
  setBookmarked("PANCE-CV-0001",true,{examId:"pance",storage});
  assert.deepEqual(getBookmarkedQuestionIds("pance",storage),["PANCE-CV-0001"]);
  assert.deepEqual(getBookmarkedQuestionIds("cmc",storage),[]);
  recordSessionResult("pance",{mode:"PANCE Mock Exam",total:300,correct:250,incorrect:50,percent:83.3,isMockExam:true,examTotalItems:300,durationMinutes:300},storage);
  assert.equal(getExamHistory("pance",storage)[0].total,300);
  assert.equal(getExamHistory("aanpcb-fnp-c",storage).length,0);
});

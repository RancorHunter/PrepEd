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

import{readStored,writeStored}from"./storage.js";
const PK="progress",BK="bookmarks";
function attemptsFor(storage){const value=readStored(PK,{attempts:[]},storage);return Array.isArray(value?.attempts)?value.attempts:[];}
export function recordAttempt(question,selectedOptionId,{examId,attemptedAt=new Date().toISOString(),storage}={}){
  if(!question?.questionId||!["aanpcb-fnp-c","ancc-fnp-bc"].includes(examId))throw new Error("Question and certification required");
  if(selectedOptionId!==null&&!["A","B","C","D"].includes(selectedOptionId))throw new Error("A valid selected option or null for unanswered is required");
  const mapping=examId==="aanpcb-fnp-c"?question.examMappings?.aanpcbFnpC:question.examMappings?.anccFnpBc;
  const attempt={questionId:question.questionId,examId,selectedOptionId,unanswered:selectedOptionId===null,correct:selectedOptionId===question.correctOptionId,subjectId:question.taxonomy?.subjectId??null,domain:examId==="aanpcb-fnp-c"?mapping?.practiceDomain??null:mapping?.contentDomain??null,attemptedAt};
  const stored=readStored(PK,{attempts:[]},storage),progress={attempts:Array.isArray(stored?.attempts)?stored.attempts:[]};
  progress.attempts.push(attempt);
  if(!writeStored(PK,progress,storage))throw new Error("Progress could not be saved in this browser.");
  return attempt;
}
export function getProgressSummary({examId,storage}={}){
  const attempts=attemptsFor(storage).filter(item=>!examId||item.examId===examId),correct=attempts.filter(item=>item.correct).length,bySubject={};
  for(const item of attempts){if(!item.subjectId)continue;bySubject[item.subjectId]??={attempts:0,correct:0};bySubject[item.subjectId].attempts++;if(item.correct)bySubject[item.subjectId].correct++;}
  const latestByQuestion=new Map();
  for(const item of attempts)latestByQuestion.set(item.questionId,item);
  const missedQuestionIds=[...latestByQuestion.values()].filter(item=>!item.correct).map(item=>item.questionId);
  return{attempts:attempts.length,correct,incorrect:attempts.length-correct,accuracyPercent:attempts.length?Math.round(correct/attempts.length*1000)/10:0,missedQuestionIds,bySubject};
}
export function setBookmarked(id,on=true,storage){
  if(typeof id!=="string"||!id.trim())throw new Error("Question ID is required");
  const stored=readStored(BK,[],storage),bookmarks=new Set(Array.isArray(stored)?stored:[]);
  on?bookmarks.add(id):bookmarks.delete(id);
  if(!writeStored(BK,[...bookmarks],storage))throw new Error("Bookmark could not be saved in this browser.");
  return bookmarks.has(id);
}
export function getBookmarkedQuestionIds(storage){const value=readStored(BK,[],storage);return Array.isArray(value)?value:[];}

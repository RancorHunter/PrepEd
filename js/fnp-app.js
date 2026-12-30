import { filterQuestions, shuffle, scoreAttempt, mappingKeyForCertification } from "./question-engine.js";
import { getCertification, listCertifications } from "./certification-registry.js";
import { buildMockExam, buildProportionalMockExam, buildPanceMockExam, scoreMockExam } from "./exam-engine.js";
import { getBookmarkedQuestionIds, getProgressSummary, recordAttempt, setBookmarked, recordSessionResult, getExamHistory } from "./progress.js";
import { readStored, writeStored, removeStored } from "./storage.js";
import { getBarkleySubjectCategories } from "./barkley-subjects.js";
import { initializeUsernameAuth } from "./auth.js";

const $ = id => document.getElementById(id);
const examSelect = $("examSelect");
const params = new URLSearchParams(window.location.search);
const previewDrafts = params.get("preview") === "drafts";
const requestedCertification = params.get("certification");
const validCertifications=listCertifications().map(item=>item.id);
if(requestedCertification&&validCertifications.includes(requestedCertification))examSelect.value=requestedCertification;
else{
  const savedCertification=readStored("selectedCertification",null);
  if(validCertifications.includes(savedCertification))examSelect.value=savedCertification;
}
const statusesFor = examId => { const config=getCertification(examId); return previewDrafts ? config.previewStatuses : config.releaseStatuses; };
const state = { metadata:null, blueprints:{}, banks:{}, questions:[], examId:examSelect.value, session:[], index:0, responses:{}, selected:null, submitted:false, timerSeconds:0, timerId:null, mode:"", mock:null, optionDisplay:new Map(), optionOrder:{}, startedAt:null, selectedSubject:null, reviewMode:false, panceBreakRemaining:2700, panceNextIndex:null, panceBreakTimerId:null, panceTutorial:false };
const letters = ["A","B","C","D"];
const activeSessionKey = (examId,scope="default") => "preped:fnp:v1:activeSession:" + examId + (scope==="default"?"":":"+scope);
const lastActiveSessionScopeKey = examId => "preped:fnp:v1:lastActiveSessionScope:" + examId;
let loadError = null;
const subjectProgressNodes = new Map();

function notice(message, kind="") {
  const node=$("appNotice");
  if(node){node.textContent=message;node.dataset.kind=kind;node.hidden=false;node.setAttribute("role",kind==="error"?"alert":"status");}
  if(kind==="error")console.error(message);
}
function clearNotice(){
  const node=$("appNotice");
  if(node){node.textContent="";node.hidden=true;node.dataset.kind="";node.setAttribute("role","status");}
}
function escapeText(value) { return String(value ?? ""); }
async function jsonFile(path) { const response=await fetch(path); if(!response.ok) throw new Error("Unable to load "+path+" ("+response.status+")"); return response.json(); }
async function loadBank() {
  try {
    state.metadata=await jsonFile("./data/fnp/metadata.json");
    const fnpQuestions=await jsonFile("./"+state.metadata.masterQuestionFile);
    if(!Array.isArray(fnpQuestions))throw new Error("The FNP master question file must contain a JSON array.");
    state.banks["aanpcb-fnp-c"]=fnpQuestions;
    state.banks["ancc-fnp-bc"]=state.banks["aanpcb-fnp-c"];
    await Promise.all(listCertifications().map(async config=>{
      if(config.blueprintPath)state.blueprints[config.id]=await jsonFile(config.blueprintPath);
      if(config.id===state.examId&&config.loadQuestionBank)state.banks[config.id]=await config.loadQuestionBank();
    }));
    state.questions=state.banks[state.examId]||[];
    populateSubjectBrowser();updateMetrics();renderProgress();
  }catch(error){loadError=error;notice("The selected certification bank could not be loaded: "+error.message,"error");}
}
function homeElements(){return ["homeHero","homeMetrics","homeModes","appNotice","builderSection","progressPanel","subjectBrowser"];}
function showHome(){
  homeElements().forEach(id=>$(id)?.classList.remove("view-hidden"));
  $("subjectDetail").hidden=true;
  $("panceBreak").hidden=true;
  $("panceTutorial").hidden=true;
  $("questionArea").classList.remove("active");
  $("results").classList.remove("show");
  examSelect.disabled=false;
}
function returnToHome(){
  stopTimer();if(state.panceBreakTimerId){clearInterval(state.panceBreakTimerId);state.panceBreakTimerId=null;}
  state.session=[];state.sessionScope="default";state.index=0;state.responses={};
  state.selected=null;state.submitted=false;state.mock=null;state.mode="";
  state.selectedSubject=null;state.reviewMode=false;state.panceTutorial=false;
  showHome();
  window.scrollTo(0,0);
}
function showSubjectDetail(subject){
  state.selectedSubject=subject;
  const available=pool({subjectIds:[subject.id]});
  $("subjectTitle").textContent=subject.label;
  $("subjectDescription").textContent="Practice questions assigned to this certification subject. Your place in this subject is saved independently.";
  $("subjectQuestionCount").textContent=available.length+" questions currently available";
  homeElements().forEach(id=>$(id)?.classList.add("view-hidden"));
  $("subjectDetail").hidden=false;
  $("questionArea").classList.remove("active");
  $("results").classList.remove("show");
  examSelect.disabled=false;
  $("subjectDetail").scrollIntoView({behavior:"smooth",block:"start"});
}
function populateSubjectBrowser(){
  const container=$("categories");container.replaceChildren();subjectProgressNodes.clear();
  const subject=$("customSubject");while(subject.options&&subject.options.length>1)subject.remove(1);
  const isCmc=state.examId==="cmc",isBarkley=state.examId==="barkley-prep",isPance=state.examId==="pance";
  const categories=isPance?state.blueprints.pance.medicalContent.domains.map(domain=>({id:domain.id,label:domain.label})):isCmc?state.blueprints.cmc.domains.map(domain=>({id:domain.id,label:domain.label})):isBarkley?barkleySubjectCategories():state.metadata.categories;
  categories.forEach(category=>{
    const row=document.createElement("button");row.type="button";row.className="cat";row.dataset.subjectId=category.id;
    row.setAttribute("aria-label","Open "+category.label+" subject");
    row.title="View study options for "+category.label;
    const name=document.createElement("span");name.textContent=category.label;
    const progress=document.createElement("b");progress.className="subject-progress";progress.dataset.subjectProgress=category.id;
    progress.textContent="0/0";
    row.append(name,progress);subjectProgressNodes.set(category.id,progress);
    row.addEventListener("click",()=>showSubjectDetail(category));
    container.append(row);
    const option=document.createElement("option");option.value=category.id;option.textContent=category.label;subject.append(option);
  });
}
function barkleySubjectCategories(){
  return getBarkleySubjectCategories(state.questions);
}

function pool(filters={}){
  const examId=filters.examId||state.examId;
  return filterQuestions(state.banks[examId]||[],{examId,reviewStatuses:statusesFor(examId),...filters});
}

function saveActiveSession(){
  if(!state.session.length||(!$("questionArea").classList.contains("active")&&$("panceBreak").hidden&&$("panceTutorial").hidden)||$("results").classList.contains("show"))return;
  try{
    const scope=state.sessionScope||"default";
    writeStored(activeSessionKey(state.examId,scope).replace("preped:fnp:v1:",""),{
      examId:state.examId,sessionScope:scope,mode:state.mode,index:state.index,startedAt:state.startedAt,savedAt:Date.now(),
      session:state.session.map(item=>({questionId:item.question.questionId,scoring:item.scoring})),
      responses:state.responses,selected:state.selected,submitted:state.submitted,
      optionOrder:state.optionOrder,timerSeconds:state.timerSeconds,
      timed:state.timerId!==null,panceBreakRemaining:state.panceBreakRemaining,panceNextIndex:state.panceNextIndex,panceInBreak:!$("panceBreak").hidden,panceTutorial:state.panceTutorial,mock:state.mock?{
        totalItems:state.mock.totalItems,scoredItems:state.mock.scoredItems,
        simulatedPretestItems:state.mock.simulatedPretestItems,durationMinutes:state.mock.durationMinutes
      }:null
    });
    writeStored(lastActiveSessionScopeKey(state.examId).replace("preped:fnp:v1:",""),scope);
  }catch(error){notice("The active session could not be saved for recovery: "+error.message,"error");}
}
function clearActiveSession(examId=state.examId,scope=state.sessionScope||"default"){
  removeStored(activeSessionKey(examId,scope).replace("preped:fnp:v1:",""));
  if(readStored(lastActiveSessionScopeKey(examId).replace("preped:fnp:v1:",""),null)===scope)removeStored(lastActiveSessionScopeKey(examId).replace("preped:fnp:v1:",""));
}
function restoreActiveSession(scope="default"){
  let saved;
  try{saved=JSON.parse(localStorage.getItem(activeSessionKey(state.examId,scope))||"null");}catch{return false;}
  if(!saved||!Array.isArray(saved.session)||!saved.session.length)return false;
  const byId=new Map(state.questions.map(question=>[question.questionId,question]));
  const session=saved.session.map(item=>({question:byId.get(item.questionId),scoring:item.scoring}));
  if(session.some(item=>!item.question)||saved.examId!==state.examId){clearActiveSession(state.examId,scope);return false;}
  const mappingKey=mappingKeyForCertification(saved.examId);
  if(session.some(item=>!statusesFor(saved.examId).includes(item.question.reviewStatus)||!item.question.examMappings?.[mappingKey]?.eligible)){
    clearActiveSession(state.examId,scope);
    return false;
  }
  state.examId=saved.examId;examSelect.value=saved.examId;state.questions=state.banks[state.examId];state.mode=saved.mode||"Study Session";state.sessionScope=saved.sessionScope||scope;state.startedAt=saved.startedAt||null;
  writeStored(lastActiveSessionScopeKey(state.examId).replace("preped:fnp:v1:",""),state.sessionScope);
  state.session=session;state.index=Math.max(0,Math.min(session.length-1,Number(saved.index)||0));
  state.responses=saved.responses&&typeof saved.responses==="object"?saved.responses:{};
  state.selected=saved.selected||null;state.submitted=Boolean(saved.submitted);
  state.optionOrder=saved.optionOrder&&typeof saved.optionOrder==="object"?saved.optionOrder:{};
  state.mock=saved.mock?{certificationId:saved.examId,totalItems:saved.mock.totalItems,scoredItems:saved.mock.scoredItems,simulatedPretestItems:saved.mock.simulatedPretestItems,durationMinutes:saved.mock.durationMinutes,items:session}:null;
  if(state.sessionScope?.startsWith("section:"))state.selectedSubject={id:state.sessionScope.slice(8),label:String(state.mode||"").replace(/ · Section Review$/,"")};
  homeElements().forEach(id=>$(id)?.classList.add("view-hidden"));
  $("subjectDetail").hidden=true;
  $("questionArea").classList.add("active");$("results").classList.remove("show");$("exitSession").hidden=false;$("exitSession").textContent=state.sessionScope?.startsWith("section:")?"← Back to subject":"← Back to study";examSelect.disabled=true;
  renderQuestion();
  state.panceBreakRemaining=Number.isFinite(saved.panceBreakRemaining)?saved.panceBreakRemaining:2700;state.panceNextIndex=Number.isInteger(saved.panceNextIndex)?saved.panceNextIndex:null;
  if(saved.panceTutorial&&state.examId==="pance"){state.panceTutorial=true;$("questionArea").classList.remove("active");$("panceTutorial").hidden=false;startTimer(Number(saved.timerSeconds)||15*60);}else if(saved.panceInBreak&&state.examId==="pance")showPanceBreak(state.panceNextIndex);else if(saved.timed&&Number(saved.timerSeconds)>0)startTimer(Number(saved.timerSeconds));
  notice("Interrupted session restored. You can continue where you left off.","good");
  return true;
}
function stopTimer(){ if(state.timerId){clearInterval(state.timerId);state.timerId=null;} state.timerSeconds=0; $("timer").textContent=""; }
function showPanceTutorial(){
  state.panceTutorial=true;state.panceNextIndex=0;
  $("questionArea").classList.remove("active");$("panceBreak").hidden=true;$("panceTutorial").hidden=false;
  startTimer(15*60);saveActiveSession();
}
function beginPanceBlock(){
  state.panceTutorial=false;$("panceTutorial").hidden=true;state.index=0;state.panceNextIndex=null;
  renderQuestion();$("questionArea").classList.add("active");startTimer(60*60);saveActiveSession();
}
function showPanceBreak(nextIndex){
  if(state.panceBreakTimerId){clearInterval(state.panceBreakTimerId);state.panceBreakTimerId=null;}
  stopTimer();state.panceTutorial=false;$("panceTutorial").hidden=true;state.panceNextIndex=nextIndex;
  $("questionArea").classList.remove("active");$("panceBreak").hidden=false;
  const render=()=>{const m=String(Math.floor(state.panceBreakRemaining/60)).padStart(2,"0"),s=String(state.panceBreakRemaining%60).padStart(2,"0");$("panceBreakTimer").textContent=m+":"+s;saveActiveSession();};
  render();
  if(state.panceBreakRemaining<=0){resumePanceBlock();return;}
  state.panceBreakTimerId=setInterval(()=>{state.panceBreakRemaining=Math.max(0,state.panceBreakRemaining-1);render();if(state.panceBreakRemaining===0)resumePanceBlock();},1000);
}
function resumePanceBlock(){
  if(state.panceBreakTimerId){clearInterval(state.panceBreakTimerId);state.panceBreakTimerId=null;}
  $("panceBreak").hidden=true;
  if(state.panceNextIndex===null||state.panceNextIndex>=state.session.length){finishSession(false);return;}
  state.index=state.panceNextIndex;state.panceNextIndex=null;renderQuestion();$("questionArea").classList.add("active");startTimer(60*60);saveActiveSession();
}
function startTimer(seconds){ stopTimer(); state.timerSeconds=seconds; const tick=()=>{const m=String(Math.floor(state.timerSeconds/60)).padStart(2,"0"),s=String(state.timerSeconds%60).padStart(2,"0");$("timer").textContent="Time "+m+":"+s;if(state.panceTutorial)$("panceTutorialTimer").textContent=m+":"+s;if(state.timerSeconds<=0){stopTimer();if(state.examId==="pance"&&state.mock?.certificationId==="pance"){if(state.panceTutorial){beginPanceBlock();return;}const next=(Math.floor(state.index/60)+1)*60;if(next>=state.session.length)finishSession(true);else showPanceBreak(next);}else finishSession(true);}else state.timerSeconds--;saveActiveSession();};tick();state.timerId=setInterval(tick,1000);saveActiveSession(); }
function start(mode, questions, mock=null, timed=false, sessionScope="default") {
  if(!questions.length){notice("No eligible questions were found for this mode. Try another mode or check the selected certification and review status.","error");return;}
  stopTimer(); homeElements().forEach(id=>$(id)?.classList.add("view-hidden")); $("subjectDetail").hidden=true; examSelect.disabled=true; state.mode=mode; state.sessionScope=sessionScope; state.session=questions; state.mock=mock; state.reviewMode=false; state.index=0; state.startedAt=new Date().toISOString(); state.responses={}; state.selected=null; state.submitted=false; state.optionOrder={};
  $("results").classList.remove("show"); $("questionArea").classList.add("active"); $("exitSession").hidden=false;$("exitSession").textContent=sessionScope.startsWith("section:")?"← Back to subject":"← Back to study"; renderQuestion();
  if(timed){if(mock?.certificationId==="pance"){state.panceBreakRemaining=45*60;state.panceNextIndex=0;showPanceTutorial();}else startTimer(mock ? Number(mock.durationMinutes || state.blueprints[state.examId]?.exam?.durationMinutes || 15) * 60 : 15 * 60);}
  saveActiveSession();
  $("questionArea").scrollIntoView({behavior:"smooth",block:"start"});
}
function startMode(mode) {
  if(loadError||!state.questions.length){notice("Wait for the selected question bank to finish loading.","error");return;}
  const available=pool();
  const q=(items)=>items.map(question=>({question,scoring:"scored"}));
  if(mode==="daily"){if(!available.length){notice("No approved questions are available for the selected certification yet.","error");return;}const day=Math.floor(Date.now()/86400000);start("Question of the Day",[q([available[day%available.length]])[0]]);return;}
  if(mode==="quick"){start("Quick 10",q(shuffle(available).slice(0,10)));return;}
  if(mode==="timed"){start("Timed Quiz",q(shuffle(available).slice(0,10)),null,true);return;}
  if(mode==="missed"){const ids=new Set(getProgressSummary({examId:state.examId}).missedQuestionIds);start("Missed Questions",q(shuffle(available.filter(x=>ids.has(x.questionId)))));return;}
  if(mode==="bookmarks"){const ids=new Set(getBookmarkedQuestionIds(state.examId));start("Bookmarks",q(shuffle(available.filter(x=>ids.has(x.questionId)))));return;}
  if(mode==="weakest"){
    const by=Object.entries(getProgressSummary({examId:state.examId}).bySubject).filter(([,v])=>v.attempts).sort((a,b)=>(a[1].correct/a[1].attempts)-(b[1].correct/b[1].attempts));
    if(!by.length){notice("Answer some questions first. PrepEd needs attempt history to identify your weakest subject.");return;}
    start("Weakest Subject",q(shuffle(pool({subjectIds:[by[0][0]]})).slice(0,10)));return;
  }
  if(mode==="level"){
    const summary=getProgressSummary({examId:state.examId});
    const target=summary.attempts&&summary.accuracyPercent>=85?"hard":summary.attempts&&summary.accuracyPercent>=70?"moderate":"easy";
    const found=pool({difficulty:target});
    const progressionPool=found.length?found:available;
    if(!progressionPool.length){notice("No questions are currently available for Level Up.");return;}
    start("Level Up · "+(found.length?target:"mixed practice"),q(shuffle(progressionPool).slice(0,10)));return;
  }
  if(mode==="mock"){
    if(state.examId==="pance"){try{const mock=buildPanceMockExam(state.questions,state.blueprints.pance,{reviewStatuses:statusesFor("pance")});start("PANCE Mock Exam · 300 Questions",mock.items,mock,true);}catch(error){notice(error.message+(error.shortage?" · "+JSON.stringify(error.shortage):error.shortages?" · "+JSON.stringify(error.shortages):error.crossCategoryShortages?" · "+JSON.stringify(error.crossCategoryShortages):""),"error");}return;}
    if(state.examId==="barkley-prep"){try{const mock=buildProportionalMockExam(available,barkleySubjectCategories(),{totalItems:100});start("Mock Exam · 100 Questions",mock.items,mock,true);}catch(error){notice(error.message,"error");}return;}
    try{const mock=buildMockExam(state.questions,state.blueprints[state.examId],{examId:state.examId,reviewStatuses:statusesFor(state.examId)});start("Mock Exam",mock.items,mock,true);}
    catch(error){notice(error.message+(error.shortages?" · "+JSON.stringify(error.shortages):error.shortage?" · "+JSON.stringify(error.shortage):""),"error");}
    return;
  }
  if(mode==="custom"){$("builderSection").scrollIntoView({behavior:"smooth",block:"center"});$("customCount").focus();return;}
  if(mode==="concept"){
    const term=$("conceptTerm").value.trim();
    if(!term){notice("Enter a clinical concept or subtopic in the quiz builder, then select Start concept quiz.");$("conceptTerm").scrollIntoView({behavior:"smooth",block:"center"});$("conceptTerm").focus();return;}
    const matches=available.filter(x=>(x.taxonomy.subtopic+" "+x.stem).toLowerCase().includes(term.toLowerCase()));
    if(!matches.length){notice("No questions matched \""+term+"\". Try a different term.","error");return;}
    start("Concept Quiz · "+term,q(shuffle(matches).slice(0,10)));return;
  }
}
function renderQuestion(){
  const item=state.session[state.index]; if(!item)return;
  const question=item.question; state.selected=state.responses[question.questionId]??null; state.submitted=state.reviewMode||(Object.hasOwn(state.responses,question.questionId)&&!(state.examId==="pance"&&state.mock?.certificationId==="pance"));
  $("modePill").textContent=state.mode+(item.scoring==="simulated-pretest"?" · SIMULATED PRETEST":"");
  $("qMeta").textContent=(state.examId==="pance"&&state.mock?.certificationId==="pance"?"Block "+(Math.floor(state.index/60)+1)+" · Question "+(state.index%60+1)+"/60 · ":"")+question.taxonomy.subjectId+" · "+question.taxonomy.subtopic+" · "+question.taxonomy.difficulty;
  $("position").textContent=(state.index+1)+" / "+state.session.length;
  $("stem").textContent=question.stem;$("stem").dataset.questionId=question.questionId; $("stem").dataset.questionId=question.questionId; $("options").replaceChildren(); state.optionDisplay=new Map();
  let order=state.optionOrder[question.questionId];
  if(!order){order=shuffle(question.options).map(option=>option.id);state.optionOrder[question.questionId]=order;}
  const displayed=order.map(id=>question.options.find(option=>option.id===id)).filter(Boolean);
  displayed.forEach((option,index)=>{
    const label=letters[index];state.optionDisplay.set(option.id,label);
    const button=document.createElement("button");button.className="option";button.dataset.optionId=option.id;
    button.textContent=label+". "+option.text;
    if(state.selected===option.id)button.classList.add("selected");
    if(state.submitted){button.disabled=true;if(!state.mock||state.reviewMode){if(option.id===question.correctOptionId)button.classList.add("correct");else if(option.id===state.selected)button.classList.add("wrong");}}
    button.addEventListener("click",()=>{if(state.submitted)return;state.selected=option.id;if(state.examId==="pance"&&state.mock?.certificationId==="pance")state.responses[question.questionId]=option.id;document.querySelectorAll(".option").forEach(x=>x.classList.toggle("selected",x===button));saveActiveSession();});
    $("options").append(button);
  });
  const bookmarked=getBookmarkedQuestionIds(state.examId).includes(question.questionId);$("bookmark").textContent=bookmarked?"★ Bookmarked":"☆ Bookmark";
  $("previous").disabled=state.index===0||(state.examId==="pance"&&state.mock?.certificationId==="pance"&&state.index%60===0);$("submit").hidden=state.reviewMode||state.submitted||(state.examId==="pance"&&state.mock?.certificationId==="pance");$("next").hidden=false;
  $("next").textContent=state.reviewMode?(state.index===state.session.length-1?"Finish review":"Next review"):(state.index===state.session.length-1?"Finish session":state.submitted?"Next":"Skip");
  $("feedback").classList.toggle("show",(!state.mock||state.reviewMode)&&state.submitted);
  if((!state.mock||state.reviewMode)&&state.submitted)renderFeedback(question,state.selected);
  saveActiveSession();
}
function renderFeedback(question,selected){
  const box=$("feedback");box.replaceChildren();
  const correct=selected===question.correctOptionId;
  const heading=document.createElement("h3");heading.textContent=correct?"Correct":selected?"Not quite — review the answer":"Not answered — review the answer";box.append(heading);
  const correctText=question.options.find(x=>x.id===question.correctOptionId)?.text||"";
  const rationale=document.createElement("p");rationale.textContent="Correct answer ("+(state.optionDisplay.get(question.correctOptionId)||question.correctOptionId)+"): "+correctText+". "+question.rationale.correctAnswer;box.append(rationale);
  const list=document.createElement("ul");
  question.rationale.distractors.forEach(d=>{
    const option=question.options.find(x=>x.id===d.optionId);const li=document.createElement("li");
    li.textContent=(state.optionDisplay.get(d.optionId)||d.optionId)+". "+(option?.text||"")+" — "+d.whyIncorrect;list.append(li);
  });
  box.append(list);
  const pearl=document.createElement("p");pearl.textContent="Clinical pearl: "+question.clinicalPearl;box.append(pearl);
  const refs=document.createElement("div");refs.className="refs";const title=document.createElement("b");title.textContent="References";refs.append(title);
  question.references.forEach(reference=>{
    const p=document.createElement("p");
    if(typeof reference==="string"){p.textContent=reference;}
    else{
      const label=(reference.organization||"Source")+" — "+(reference.title||reference.name||"Reference")+(reference.year?" ("+reference.year+")":"");
      if(reference.url){const a=document.createElement("a");a.href=reference.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label;p.append(a);}
      else p.textContent=label;
    }
    refs.append(p);
  });box.append(refs);
}
function submitAnswer(){
  if(state.submitted)return;
  if(!state.selected){notice("Choose an answer before submitting.");return;}
  const item=state.session[state.index],question=item.question;state.responses[question.questionId]=state.selected;state.submitted=true;
  if(!state.mock&&item.scoring!=="simulated-pretest"){try{recordAttempt(question,state.selected,{examId:state.examId});}catch(error){notice("Your answer could not be saved: "+error.message,"error");}}
  renderQuestion();if(!state.mock){updateMetrics();renderProgress();}
}
function nextQuestion(){
  if(state.reviewMode){if(state.index<state.session.length-1){state.index++;renderQuestion();}else finishMockReview();return;}
  if(state.examId==="pance"&&state.mock?.certificationId==="pance"&&(state.index+1)%60===0){
    if(state.index===state.session.length-1)finishSession(false);else showPanceBreak(state.index+1);return;
  }
  if(state.index<state.session.length-1){state.index++;renderQuestion();return;}finishSession(false);
}
function startMockReview(){if(!state.mock)return;state.reviewMode=true;state.index=0;homeElements().forEach(id=>$(id)?.classList.add("view-hidden"));$("results").classList.remove("show");$("questionArea").classList.add("active");$("exitSession").hidden=true;$("bookmark").hidden=true;renderQuestion();$("questionArea").scrollIntoView({behavior:"smooth",block:"start"});}
function finishMockReview(){state.reviewMode=false;$("questionArea").classList.remove("active");$("results").classList.add("show");$("bookmark").hidden=false;$("results").scrollIntoView({behavior:"smooth",block:"start"});}
function finishSession(timeExpired=false){
  stopTimer();if(state.panceBreakTimerId){clearInterval(state.panceBreakTimerId);state.panceBreakTimerId=null;}$("panceBreak").hidden=true;$("panceTutorial").hidden=true;state.panceTutorial=false;examSelect.disabled=false;clearActiveSession();
  for(const item of state.session){if(item.scoring==="simulated-pretest")continue;const answered=Object.hasOwn(state.responses,item.question.questionId);if(!state.mock&&answered)continue;try{recordAttempt(item.question,answered?state.responses[item.question.questionId]:null,{examId:state.examId});}catch(error){notice("A session response could not be saved: "+error.message,"error");}}
  const items=state.session.map(x=>x.question);
  const score=state.mock?scoreMockExam(state.mock,state.responses):scoreAttempt(items,state.responses);
  try{recordSessionResult(state.examId,{mode:state.mode,total:score.total,correct:score.correct,incorrect:score.incorrect,percent:score.percent,isMockExam:Boolean(state.mock),examTotalItems:state.mock?.totalItems??null,scoredItems:state.mock?.scoredItems??null,simulatedPretestItems:state.mock?.simulatedPretestItems??0,durationMinutes:state.mock?.durationMinutes??null,timeExpired,startedAt:state.startedAt});}catch(error){notice("Session finished, but exam history could not be saved: "+error.message,"error");}
  $("questionArea").classList.remove("active");$("results").classList.add("show");
  const label=state.mock?(state.examId==="pance"?" questions":" scored questions (simulated pretest excluded)"):" questions";
  $("resultTitle").textContent=timeExpired?"Time expired":"Session complete";
  $("resultSummary").textContent=score.correct+" correct · "+score.incorrect+" incorrect or unanswered · "+score.percent+"% across "+score.total+label+".";
  $("reviewMissed").hidden=!getProgressSummary({examId:state.examId}).missedQuestionIds.length;
  $("reviewMockExam").hidden=!state.mock;
  renderProgress();updateMetrics();$("results").scrollIntoView({behavior:"smooth",block:"start"});
}
function renderSubjectProgress(){
  const summary=getProgressSummary({examId:state.examId});
  const categories=state.examId==="pance"
    ? (state.blueprints.pance?.medicalContent?.domains||[]).map(domain=>({id:domain.id,label:domain.label}))
    : state.examId==="cmc"
      ? (state.blueprints.cmc?.domains||[]).map(domain=>({id:domain.id,label:domain.label}))
      : state.examId==="barkley-prep" ? barkleySubjectCategories() : (state.metadata?.categories||[]);
  for(const category of categories){
    const counter=subjectProgressNodes.get(category.id);
    if(!counter)continue;
    const available=pool({subjectIds:[category.id]});
    const availableIds=new Set(available.map(question=>question.questionId));
    const completedIds=new Set(summary.bySubject[category.id]?.completedQuestionIds||[]);
    let completed=0;
    for(const id of completedIds)if(availableIds.has(id))completed++;
    counter.textContent=completed+"/"+available.length;
    const row=counter.parentElement;
    row?.setAttribute("aria-label",category.label+" "+completed+" of "+available.length+" questions completed");
    if(row)row.title=category.label+" · "+completed+"/"+available.length+" questions completed";
  }
}
function updateMetrics(){
  const summary=getProgressSummary({examId:state.examId});$("attemptCount").textContent=String(summary.attempts);$("accuracy").textContent=summary.attempts?summary.accuracyPercent+"%":"—";$("missedCount").textContent=String(summary.missedQuestionIds.length);
  $("bankCount").textContent=String(pool().length);
  renderSubjectProgress();
}
function renderProgress(){
  const summary=getProgressSummary({examId:state.examId}),bookmarks=getBookmarkedQuestionIds(state.examId),history=getExamHistory(state.examId);
  const latest=history.slice(-3).reverse().map(item=>item.mode+" "+item.percent+"%").join(" · ");
  $("progressSyncNote").textContent="Progress is saved on this device. Sign in to your PrepEd account to sync it across devices.";
  $("progressDetails").textContent=summary.attempts+" attempts · "+summary.correct+" correct · "+summary.incorrect+" incorrect · "+bookmarks.length+" bookmarked · "+history.length+" completed sessions"+(latest?" · Recent: "+latest:"")+".";

}
$("examSelect").addEventListener("change",async()=>{
  state.examId=examSelect.value;state.selectedSubject=null;showHome();
  writeStored("selectedCertification",state.examId);
  const config=getCertification(state.examId);
  try{
    if(config.blueprintPath&&!state.blueprints[state.examId])state.blueprints[state.examId]=await jsonFile(config.blueprintPath);
    if(!state.banks[state.examId]&&config.loadQuestionBank)state.banks[state.examId]=await config.loadQuestionBank();
    state.questions=state.banks[state.examId]||[];
    populateSubjectBrowser();updateMetrics();renderProgress();
  }catch(error){loadError=error;notice("The selected certification bank could not be loaded: "+error.message,"error");}
});
document.querySelectorAll("[data-mode]").forEach(button=>button.addEventListener("click",()=>startMode(button.dataset.mode)));
$("buildCustom").addEventListener("click",()=>{
  const count=Math.max(1,Math.min(50,Number($("customCount").value)||10));const subject=$("customSubject").value;
  start("Build Your Own",shuffle(pool(subject?{subjectIds:[subject]}:{})).slice(0,count).map(question=>({question,scoring:"scored"})));
});
$("buildConcept").addEventListener("click",()=>startMode("concept"));
$("backToSubjects").addEventListener("click",()=>{state.selectedSubject=null;showHome();});
$("exitSession").addEventListener("click",()=>{saveActiveSession();if(state.timerId){clearInterval(state.timerId);state.timerId=null;}if(state.panceBreakTimerId){clearInterval(state.panceBreakTimerId);state.panceBreakTimerId=null;}if(state.sessionScope?.startsWith("section:")&&state.selectedSubject)showSubjectDetail(state.selectedSubject);else showHome();});
$("startSubject").addEventListener("click",()=>{const subject=state.selectedSubject;if(!subject)return;const questions=pool({subjectIds:[subject.id]});if(!questions.length){notice("No questions are currently available for "+subject.label+".","error");return;}const scope="section:"+subject.id;if(restoreActiveSession(scope))return;start(subject.label+" · Section Review",shuffle(questions).map(question=>({question,scoring:"scored"})),null,false,scope);});
$("submit").addEventListener("click",submitAnswer);$("next").addEventListener("click",nextQuestion);
$("previous").addEventListener("click",()=>{if(state.index>0&&!(state.examId==="pance"&&state.mock?.certificationId==="pance"&&state.index%60===0)){state.index--;renderQuestion();}});
$("panceContinue").addEventListener("click",resumePanceBlock);
$("panceStartBlock").addEventListener("click",beginPanceBlock);
$("bookmark").addEventListener("click",()=>{const question=state.session[state.index]?.question;if(!question)return;const on=!getBookmarkedQuestionIds(state.examId).includes(question.questionId);try{setBookmarked(question.questionId,on,{examId:state.examId});$("bookmark").textContent=on?"★ Bookmarked":"☆ Bookmark";renderProgress();}catch(error){notice(error.message,"error");}});
$("reviewMissed").addEventListener("click",()=>{ $("results").classList.remove("show");startMode("missed");});
$("reviewMockExam").addEventListener("click",startMockReview);
$("reviewBookmarks").addEventListener("click",()=>startMode("bookmarks"));
$("newSession").addEventListener("click",()=>{clearActiveSession();stopTimer();state.session=[];$("results").classList.remove("show");$("questionArea").classList.remove("active");if(state.sessionScope?.startsWith("section:")&&state.selectedSubject)showSubjectDetail(state.selectedSubject);else showHome();window.scrollTo({top:0,behavior:"smooth"});});
window.addEventListener("beforeunload",()=>{saveActiveSession();if(state.timerId){clearInterval(state.timerId);state.timerId=null;}if(state.panceBreakTimerId){clearInterval(state.panceBreakTimerId);state.panceBreakTimerId=null;}});
async function initialize(){await loadBank();}
initialize();
let activeAuthUserId=null;
initializeUsernameAuth({onUserChange:user=>{
  const nextUserId=user?.id||null;
  if(nextUserId&&nextUserId!==activeAuthUserId)returnToHome();
  activeAuthUserId=nextUserId;
}}).catch(error=>{const message=$("authMessage");if(message)message.textContent="PrepEd account sign-in could not initialize: "+error.message;});
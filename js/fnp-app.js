import { filterQuestions, shuffle, scoreAttempt, mappingKeyForCertification } from "./question-engine.js";
import { getCertification, listCertifications } from "./certification-registry.js";
import { buildMockExam, scoreMockExam } from "./exam-engine.js";
import { getBookmarkedQuestionIds, getProgressSummary, recordAttempt, setBookmarked, recordSessionResult, getExamHistory } from "./progress.js";
import { readStored, writeStored } from "./storage.js";
import { getBarkleySubjectCategories } from "./barkley-subjects.js";

const $ = id => document.getElementById(id);
const examSelect = $("examSelect");
const params = new URLSearchParams(window.location.search);
const previewDrafts = params.get("preview") === "drafts";
const requestedCertification = params.get("certification");
if (requestedCertification && listCertifications().some(item => item.id === requestedCertification)) examSelect.value = requestedCertification;
else {
  const savedCertification = readStored("selectedCertification", null);
  if (savedCertification === "barkley-prep") examSelect.value = savedCertification;
}
const statusesFor = examId => { const config=getCertification(examId); return previewDrafts ? config.previewStatuses : config.releaseStatuses; };
const state = { metadata:null, blueprints:{}, banks:{}, questions:[], examId:examSelect.value, session:[], index:0, responses:{}, selected:null, submitted:false, timerSeconds:0, timerId:null, mode:"", mock:null, optionDisplay:new Map(), optionOrder:{}, startedAt:null };
const letters = ["A","B","C","D"];
const activeSessionKey = examId => "preped:fnp:v1:activeSession:" + examId;
let loadError = null;

function notice(message, kind="") { const el=$("status"); el.textContent=message; el.className="banner"+(kind?" "+kind:""); }
function escapeText(value) { return String(value ?? ""); }
async function jsonFile(path) { const response=await fetch(path); if(!response.ok) throw new Error("Unable to load "+path+" ("+response.status+")"); return response.json(); }
async function loadBank() {
  try {
    state.metadata=await jsonFile("./data/fnp/metadata.json");
    const fnpGroups=await Promise.all(state.metadata.categories.map(category=>jsonFile("./"+category.file)));
    state.banks["aanpcb-fnp-c"]=fnpGroups.flat();
    state.banks["ancc-fnp-bc"]=state.banks["aanpcb-fnp-c"];
    await Promise.all(listCertifications().map(async config=>{
      if(config.blueprintPath)state.blueprints[config.id]=await jsonFile(config.blueprintPath);
      if(config.id===state.examId&&config.loadQuestionBank)state.banks[config.id]=await config.loadQuestionBank();
    }));
    state.questions=state.banks[state.examId]||[];
    populateContentPlan();renderPresetTests();updateMetrics();renderProgress();
    const eligible=pool().length,label=getCertification(state.examId).name;
    if(state.examId==="barkley-prep")notice(eligible+" Barkley Prep draft questions loaded. Draft status is not independent clinician approval.","");
    else if(previewDrafts)notice("DEVELOPMENT PREVIEW · "+state.questions.length+" "+label+" questions loaded; "+eligible+" match this preview status. Evidence-based review and release approval are separate statuses; preview content is not available in standard learner mode.","");
    else if(!eligible)notice(label+" bank loaded ("+state.questions.length+" authored questions), but none match the current availability status; use ?preview=drafts for internal testing only.","");
    else notice(eligible+" eligible "+label+" questions loaded.","good");
  }catch(error){loadError=error;notice("The selected certification bank could not be loaded: "+error.message,"error");}
}
function populateContentPlan(){
  const container=$("categories");container.replaceChildren();
  const subject=$("customSubject");while(subject.options&&subject.options.length>1)subject.remove(1);
  const isCmc=state.examId==="cmc",isBarkley=state.examId==="barkley-prep";
  const isFnp=!isCmc&&!isBarkley;
  const mappingKey=state.examId==="aanpcb-fnp-c"?"aanpcbFnpC":"anccFnpBc";
  const categories=isCmc?state.blueprints.cmc.domains.map(domain=>({id:domain.id,label:domain.label,authoredCount:state.questions.filter(q=>q.taxonomy.subjectId===domain.id).length})):isBarkley?barkleySubjectCategories():state.metadata.categories;
  $("contentPlanTitle").textContent=isCmc?"AACN CMC blueprint domains":isBarkley?"Barkley Prep subjects":"FNP content plan";
  $("contentPlanNote").textContent="Category totals show the complete question-bank inventory; the Questions available in this view metric reflects items currently eligible for practice.";
  categories.forEach(category=>{
    const bank=state.banks[state.examId]||state.questions;
    const total=bank.filter(question=>
      question.taxonomy?.subjectId===category.id &&
      (isFnp?question.examMappings?.[mappingKey]?.eligible===true:isCmc?question.examMappings?.cmc?.eligible===true:true)
    ).length;
    const row=document.createElement("button");row.type="button";row.className="cat";row.dataset.subjectId=category.id;
    row.setAttribute("aria-label",category.label+", "+total+" questions. Start section practice.");
    row.title="Start a study session with all eligible questions in "+category.label;
    const name=document.createElement("span");name.textContent=category.label;
    const count=document.createElement("b");count.textContent=String(total);
    row.append(name,count);
    row.addEventListener("click",()=>{
      const questions=pool({subjectIds:[category.id]});
      if(!questions.length){notice("No questions are currently available for "+category.label+".","error");return;}
      start(category.label+" · Section Review",shuffle(questions).map(question=>({question,scoring:"scored"})));
    });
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

const PRESET_AGES=[
  ["newborn","Newborns","Newborn assessment, diagnosis, planning, and evaluation"],
  ["infant","Infants","Infant health and developmental care"],
  ["toddler","Toddlers","Toddler-focused clinical practice"],
  ["child","Children","School-age pediatric practice"],
  ["adolescent","Adolescents","Adolescent health and prevention"],
  ["young-adult","Young Adults","Young-adult primary care"],
  ["middle-adult","Middle Adults","Adult primary care and chronic disease"],
  ["older-adult","Older Adults","Geriatric assessment and management"]
];
const PRESET_DOMAINS=[
  ["aanpcb-fnp-c","assess","AANPCB · Assess","Clinical data gathering and assessment"],
  ["aanpcb-fnp-c","diagnose","AANPCB · Diagnose","Clinical reasoning and diagnosis"],
  ["aanpcb-fnp-c","plan","AANPCB · Plan","Management planning and interventions"],
  ["aanpcb-fnp-c","evaluate","AANPCB · Evaluate","Follow-up and outcome evaluation"],
  ["ancc-fnp-bc","assessment","ANCC · Assessment","Assessment domain practice"],
  ["ancc-fnp-bc","diagnosis","ANCC · Diagnosis","Diagnosis domain practice"],
  ["ancc-fnp-bc","planning","ANCC · Planning","Planning domain practice"],
  ["ancc-fnp-bc","implementation","ANCC · Implementation","Implementation domain practice"],
  ["ancc-fnp-bc","evaluation","ANCC · Evaluation","Evaluation domain practice"]
];
const PRESET_SYSTEMS=[
  ["cardiovascular","Cardiovascular System","Heart, vascular disease, and circulation"],
  ["respiratory","Respiratory System","Pulmonary and respiratory conditions"],
  ["endocrine","Endocrine System","Diabetes, thyroid, and endocrine disorders"],
  ["gastrointestinal","Gastrointestinal System","GI and hepatobiliary conditions"],
  ["renal","Renal System","Kidney and renal conditions"],
  ["neurological","Neurologic System","Neurology and neurologic disorders"]
];
function renderPresetTests(){
  const isCmc=state.examId==="cmc",isBarkley=state.examId==="barkley-prep";
  const presets=isCmc
    ? state.blueprints.cmc.domains.map(domain=>({id:"cmc-domain:"+domain.id,label:domain.label+" Test",description:"Focused AACN CMC blueprint-domain practice",filters:{domain:domain.id}}))
    : isBarkley
      ? barkleySubjectCategories().map(category=>({id:"subject:"+category.id,label:category.label+" Test",description:"Focused Barkley Prep subject practice",filters:{subjectIds:[category.id]}}))
      : [
      ...state.metadata.categories.map(category=>({id:"subject:"+category.id,label:category.label+" Test",description:"Focused subject test",filters:{subjectIds:[category.id]}})),
      ...PRESET_AGES.map(([age,label,description])=>({id:"age:"+age,label:label+" Test",description,filters:{ageGroups:[age]}})),
      ...PRESET_DOMAINS.map(([examId,domain,label,description])=>({id:"domain:"+examId+":"+domain,label,description,examId,filters:{domain}})),
      ...PRESET_SYSTEMS.map(([system,label,description])=>({id:"system:"+system,label:label+" Test",description,filters:{bodySystems:[system]}}))
    ];
  $("presetHeading").textContent=isCmc?"AACN CMC focused test options":isBarkley?"Barkley Prep subject tests":"36 focused test options";
  $("presetDescription").textContent=isCmc?"Choose one of the four AACN CMC blueprint domains. Each focused test draws up to 10 eligible questions.":isBarkley?"Choose a Barkley Prep subject. Each focused test draws up to 10 eligible questions.":"Choose a subject, life-span group, certification domain, or major body system. Each focused test draws up to 10 eligible questions.";
  const container=$("presetTests");container.replaceChildren();
  presets.forEach(preset=>{
    const button=document.createElement("button");button.type="button";button.className="mode";button.dataset.presetId=preset.id;
    const title=document.createElement("b");title.textContent=preset.label;
    const detail=document.createElement("span");detail.textContent=preset.description;
    button.append(title,detail);button.addEventListener("click",()=>startPreset(preset));container.append(button);
  });
  if(!isCmc&&!isBarkley&&presets.length!==36)notice("Focused test catalog configuration error: expected 36 options, found "+presets.length+".","error");
}
function startPreset(preset){
  const examId=preset.examId||state.examId;
  if(state.examId!==examId){state.examId=examId;examSelect.value=examId;state.questions=state.banks[examId]||[];populateContentPlan();renderPresetTests();updateMetrics();renderProgress();}
  const questions=shuffle(pool({...preset.filters,examId})).slice(0,10);
  if(!questions.length){notice("No eligible questions are currently available for "+preset.label+".","error");return;}
  start(preset.label,questions.map(question=>({question,scoring:"scored"})));
}

function saveActiveSession(){
  if(!state.session.length||!$("questionArea").classList.contains("active")||$("results").classList.contains("show"))return;
  try{
    localStorage.setItem(activeSessionKey(state.examId),JSON.stringify({
      examId:state.examId,mode:state.mode,index:state.index,startedAt:state.startedAt,
      session:state.session.map(item=>({questionId:item.question.questionId,scoring:item.scoring})),
      responses:state.responses,selected:state.selected,submitted:state.submitted,
      optionOrder:state.optionOrder,timerSeconds:state.timerSeconds,
      timed:state.timerId!==null,mock:state.mock?{
        totalItems:state.mock.totalItems,scoredItems:state.mock.scoredItems,
        simulatedPretestItems:state.mock.simulatedPretestItems,durationMinutes:state.mock.durationMinutes
      }:null
    }));
  }catch(error){notice("The active session could not be saved for recovery: "+error.message,"error");}
}
function clearActiveSession(examId=state.examId){try{localStorage.removeItem(activeSessionKey(examId));}catch{}}
function restoreActiveSession(){
  let saved;
  try{saved=JSON.parse(localStorage.getItem(activeSessionKey(state.examId))||"null");}catch{return;}
  if(!saved||!Array.isArray(saved.session)||!saved.session.length)return;
  const byId=new Map(state.questions.map(question=>[question.questionId,question]));
  const session=saved.session.map(item=>({question:byId.get(item.questionId),scoring:item.scoring}));
  if(session.some(item=>!item.question)||saved.examId!==state.examId){clearActiveSession(state.examId);return;}
  const mappingKey=mappingKeyForCertification(saved.examId);
  if(session.some(item=>!statusesFor(saved.examId).includes(item.question.reviewStatus)||!item.question.examMappings?.[mappingKey]?.eligible)){
    clearActiveSession();
    return;
  }
  state.examId=saved.examId;examSelect.value=saved.examId;state.questions=state.banks[state.examId];state.mode=saved.mode||"Study Session";state.startedAt=saved.startedAt||null;
  state.session=session;state.index=Math.max(0,Math.min(session.length-1,Number(saved.index)||0));
  state.responses=saved.responses&&typeof saved.responses==="object"?saved.responses:{};
  state.selected=saved.selected||null;state.submitted=Boolean(saved.submitted);
  state.optionOrder=saved.optionOrder&&typeof saved.optionOrder==="object"?saved.optionOrder:{};
  state.mock=saved.mock?{certificationId:saved.examId,totalItems:saved.mock.totalItems,scoredItems:saved.mock.scoredItems,simulatedPretestItems:saved.mock.simulatedPretestItems,durationMinutes:saved.mock.durationMinutes,items:session}:null;
  $("questionArea").classList.add("active");$("results").classList.remove("show");examSelect.disabled=true;
  renderQuestion();
  if(saved.timed&&Number(saved.timerSeconds)>0)startTimer(Number(saved.timerSeconds));
  notice("Interrupted session restored. You can continue where you left off.","good");
}
function stopTimer(){ if(state.timerId){clearInterval(state.timerId);state.timerId=null;} state.timerSeconds=0; $("timer").textContent=""; }
function startTimer(seconds){ stopTimer(); state.timerSeconds=seconds; const tick=()=>{const m=String(Math.floor(state.timerSeconds/60)).padStart(2,"0"),s=String(state.timerSeconds%60).padStart(2,"0");$("timer").textContent="Time "+m+":"+s;if(state.timerSeconds<=0){stopTimer();finishSession(true);}else state.timerSeconds--;saveActiveSession();};tick();state.timerId=setInterval(tick,1000);saveActiveSession(); }
function start(mode, questions, mock=null, timed=false) {
  if(!questions.length){notice("No eligible questions were found for this mode. Try another mode or check the selected certification and review status.","error");return;}
  stopTimer(); examSelect.disabled=true; state.mode=mode; state.session=questions; state.mock=mock; state.index=0; state.startedAt=new Date().toISOString(); state.responses={}; state.selected=null; state.submitted=false; state.optionOrder={};
  $("results").classList.remove("show"); $("questionArea").classList.add("active"); renderQuestion();
  if(timed) startTimer(mock?state.blueprints[state.examId].exam.durationMinutes*60:15*60);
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
    if(state.examId==="barkley-prep"){const items=q(shuffle(available));const mock={certificationId:state.examId,totalItems:items.length,durationMinutes:null,scoredItems:items.length,simulatedPretestItems:0,items,notice:"Full-bank practice exam; no official blueprint or time limit is assigned."};start("Mock Exam · Full 550-question bank",items,mock,false);return;}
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
  const question=item.question; state.selected=state.responses[question.questionId]??null; state.submitted=Object.hasOwn(state.responses,question.questionId);
  $("modePill").textContent=state.mode+(item.scoring==="simulated-pretest"?" · SIMULATED PRETEST":"");
  $("qMeta").textContent=question.taxonomy.subjectId+" · "+question.taxonomy.subtopic+" · "+question.taxonomy.difficulty;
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
    if(state.submitted){button.disabled=true;if(option.id===question.correctOptionId)button.classList.add("correct");else if(option.id===state.selected)button.classList.add("wrong");}
    button.addEventListener("click",()=>{if(state.submitted)return;state.selected=option.id;document.querySelectorAll(".option").forEach(x=>x.classList.toggle("selected",x===button));saveActiveSession();});
    $("options").append(button);
  });
  const bookmarked=getBookmarkedQuestionIds(state.examId).includes(question.questionId);$("bookmark").textContent=bookmarked?"★ Bookmarked":"☆ Bookmark";
  $("previous").disabled=state.index===0;$("submit").hidden=state.submitted;$("next").hidden=false;
  $("next").textContent=state.index===state.session.length-1?"Finish session":state.submitted?"Next":"Skip";
  $("feedback").classList.toggle("show",state.submitted);
  if(state.submitted)renderFeedback(question,state.selected);
  saveActiveSession();
}
function renderFeedback(question,selected){
  const box=$("feedback");box.replaceChildren();
  const correct=selected===question.correctOptionId;
  const heading=document.createElement("h3");heading.textContent=correct?"Correct":"Not quite — review the answer";box.append(heading);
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
  if(item.scoring!=="simulated-pretest"){try{recordAttempt(question,state.selected,{examId:state.examId});}catch(error){notice("Your answer could not be saved: "+error.message,"error");}}
  renderQuestion();updateMetrics();renderProgress();
}
function nextQuestion(){if(state.index<state.session.length-1){state.index++;renderQuestion();return;}finishSession(false);}
function finishSession(timeExpired=false){
  stopTimer();examSelect.disabled=false;clearActiveSession();
  for(const item of state.session){if(item.scoring==="simulated-pretest"||Object.hasOwn(state.responses,item.question.questionId))continue;try{recordAttempt(item.question,null,{examId:state.examId});}catch(error){notice("An unanswered question could not be saved: "+error.message,"error");}}
  const items=state.session.map(x=>x.question);
  const score=state.mock?scoreMockExam(state.mock,state.responses):scoreAttempt(items,state.responses);
  try{recordSessionResult(state.examId,{mode:state.mode,total:score.total,correct:score.correct,incorrect:score.incorrect,percent:score.percent,isMockExam:Boolean(state.mock),examTotalItems:state.mock?.totalItems??null,scoredItems:state.mock?.scoredItems??null,simulatedPretestItems:state.mock?.simulatedPretestItems??0,durationMinutes:state.mock?.durationMinutes??null,timeExpired,startedAt:state.startedAt});}catch(error){notice("Session finished, but exam history could not be saved: "+error.message,"error");}
  $("questionArea").classList.remove("active");$("results").classList.add("show");
  const label=state.mock?" scored questions (simulated pretest excluded)":" questions";
  $("resultTitle").textContent=timeExpired?"Time expired":"Session complete";
  $("resultSummary").textContent=score.correct+" correct · "+score.incorrect+" incorrect or unanswered · "+score.percent+"% across "+score.total+label+".";
  $("reviewMissed").hidden=!getProgressSummary({examId:state.examId}).missedQuestionIds.length;
  renderProgress();updateMetrics();$("results").scrollIntoView({behavior:"smooth",block:"start"});
}
function updateMetrics(){
  const summary=getProgressSummary({examId:state.examId});$("attemptCount").textContent=String(summary.attempts);$("accuracy").textContent=summary.attempts?summary.accuracyPercent+"%":"—";$("missedCount").textContent=String(summary.missedQuestionIds.length);
  $("bankCount").textContent=String(pool().length);
}
function renderProgress(){
  const summary=getProgressSummary({examId:state.examId}),bookmarks=getBookmarkedQuestionIds(state.examId),history=getExamHistory(state.examId);
  const latest=history.slice(-3).reverse().map(item=>item.mode+" "+item.percent+"%").join(" · ");
  $("progressDetails").textContent=summary.attempts+" attempts · "+summary.correct+" correct · "+summary.incorrect+" incorrect · "+bookmarks.length+" bookmarked · "+history.length+" completed sessions"+(latest?" · Recent: "+latest:"")+".";

}
$("examSelect").addEventListener("change",async()=>{
  state.examId=examSelect.value;
  writeStored("selectedCertification", state.examId === "barkley-prep" ? state.examId : null);
  const config=getCertification(state.examId);
  notice("Loading "+config.name+" question bank…");
  try{
    if(config.blueprintPath&&!state.blueprints[state.examId])state.blueprints[state.examId]=await jsonFile(config.blueprintPath);
    if(!state.banks[state.examId]&&config.loadQuestionBank)state.banks[state.examId]=await config.loadQuestionBank();
    state.questions=state.banks[state.examId]||[];
    populateContentPlan();renderPresetTests();updateMetrics();renderProgress();
    const eligible=pool().length,label=getCertification(state.examId).name;
    if(state.examId==="barkley-prep")notice(eligible+" Barkley Prep draft questions loaded. Draft status is not independent clinician approval.","");
    else if(previewDrafts)notice("DEVELOPMENT PREVIEW · "+state.questions.length+" "+label+" questions loaded; "+eligible+" match this preview status. Evidence-based review and release approval are separate statuses; preview content is not available in standard learner mode.","");
    else if(!eligible)notice(label+" bank loaded ("+state.questions.length+" authored questions), but none match the current availability status; use ?preview=drafts for internal testing only.","");
    else notice(eligible+" eligible "+label+" questions loaded.","good");
    restoreActiveSession();
  }catch(error){notice("The selected certification bank could not be loaded: "+error.message,"error");}
});
document.querySelectorAll("[data-mode]").forEach(button=>button.addEventListener("click",()=>startMode(button.dataset.mode)));
$("buildCustom").addEventListener("click",()=>{
  const count=Math.max(1,Math.min(50,Number($("customCount").value)||10));const subject=$("customSubject").value;
  start("Build Your Own",shuffle(pool(subject?{subjectIds:[subject]}:{})).slice(0,count).map(question=>({question,scoring:"scored"})));
});
$("buildConcept").addEventListener("click",()=>startMode("concept"));
$("submit").addEventListener("click",submitAnswer);$("next").addEventListener("click",nextQuestion);
$("previous").addEventListener("click",()=>{if(state.index>0){state.index--;renderQuestion();}});
$("bookmark").addEventListener("click",()=>{const question=state.session[state.index]?.question;if(!question)return;const on=!getBookmarkedQuestionIds(state.examId).includes(question.questionId);try{setBookmarked(question.questionId,on,{examId:state.examId});$("bookmark").textContent=on?"★ Bookmarked":"☆ Bookmark";renderProgress();}catch(error){notice(error.message,"error");}});
$("reviewMissed").addEventListener("click",()=>{ $("results").classList.remove("show");startMode("missed");});
$("reviewBookmarks").addEventListener("click",()=>startMode("bookmarks"));
$("newSession").addEventListener("click",()=>{clearActiveSession();stopTimer();state.session=[];$("results").classList.remove("show");$("questionArea").classList.remove("active");examSelect.disabled=false;window.scrollTo({top:0,behavior:"smooth"});});
window.addEventListener("beforeunload",()=>{saveActiveSession();if(state.timerId){clearInterval(state.timerId);state.timerId=null;}});
async function initialize(){await loadBank();if(!loadError)restoreActiveSession();}
initialize();
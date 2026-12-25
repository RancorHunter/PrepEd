import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8"));
class FakeClassList{
  constructor(){this.values=new Set();}
  add(name){this.values.add(name);}
  remove(name){this.values.delete(name);}
  contains(name){return this.values.has(name);}
  toggle(name,force){const next=force===undefined?!this.values.has(name):Boolean(force);next?this.values.add(name):this.values.delete(name);return next;}
}
class FakeElement{
  constructor(tag="div"){this.tagName=tag;this.children=[];this.listeners={};this.dataset={};this.classList=new FakeClassList();this.value="";this.text="";this.hidden=false;this.disabled=false;this.style={};}
  set className(value){this.classList.values=new Set(String(value).split(" ").filter(Boolean));}
  get className(){return [...this.classList.values].join(" ");}
  set textContent(value){this.text=String(value??"");this.children=[];}
  get textContent(){return this.text+this.children.map(child=>child.textContent).join("");}
  append(...items){for(const item of items){if(item&&typeof item==="object")this.children.push(item);}}
  replaceChildren(...items){this.children=[];this.text="";this.append(...items);}
  addEventListener(type,handler){(this.listeners[type]??=[]).push(handler);}
  setAttribute(name,value){(this.attributes??={})[name]=String(value);}
  dispatch(type){for(const handler of this.listeners[type]||[])handler({target:this,currentTarget:this});}
  click(){if(!this.disabled&&!this.hidden)this.dispatch("click");}
  scrollIntoView(){}
  focus(){}
}
function installEnvironment({search="",values=new Map()}={}){
  const elements=new Map(),get=id=>{if(!elements.has(id))elements.set(id,new FakeElement());return elements.get(id);};
  const modes=["daily","quick","timed","missed","weakest","custom","level","mock","concept"].map(mode=>{const el=new FakeElement("button");el.dataset.mode=mode;return el;});
  const windowListeners={};
  globalThis.document={
    getElementById:get,
    createElement:tag=>new FakeElement(tag),
    querySelectorAll(selector){if(selector==="[data-mode]")return modes;if(selector===".option")return get("options").children;return [];}
  };
  globalThis.window={location:{search},addEventListener(type,handler){(windowListeners[type]??=[]).push(handler);},scrollTo(){}};
  globalThis.localStorage={getItem:key=>values.has(key)?values.get(key):null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};
  globalThis.fetch=async url=>{const file=path.join(root,String(url).replace(/^\.\//,""));return{ok:true,json:async()=>JSON.parse(fs.readFileSync(file,"utf8"))};};
  let timerId=0;globalThis.setInterval=()=>++timerId;globalThis.clearInterval=()=>{};
  get("examSelect").value="aanpcb-fnp-c";get("customCount").value="10";get("customSubject").value="";get("subjectDetail").hidden=true;get("exitSession").hidden=true;
  return{get,modes,windowListeners,values};
}
async function waitFor(predicate){for(let i=0;i<50&&!predicate();i++)await new Promise(resolve=>setTimeout(resolve,0));assert.ok(predicate(),"timed out waiting for app initialization");}
test("FNP browser app exercises study modes, scoring, persistence, and both mock blueprints",async t=>{
  const previous={document:globalThis.document,window:globalThis.window,fetch:globalThis.fetch,localStorage:globalThis.localStorage,setInterval:globalThis.setInterval,clearInterval:globalThis.clearInterval};
  t.after(()=>{for(const [key,value] of Object.entries(previous)){if(value===undefined)delete globalThis[key];else globalThis[key]=value;}});
  const env=installEnvironment({search:"?preview=drafts",prompt:"hypertension"});
  const allQuestions=read("data/fnp/metadata.json").categories.flatMap(category=>read(category.file));
  const learnerHtml=fs.readFileSync(path.join(root,"fnp.html"),"utf8");
  assert.doesNotMatch(learnerHtml,/36 focused test options|presetTests|presetHeading/,"obsolete 36-option reverse-engineered catalog is removed from the learner interface");
  await import("../js/fnp-app.js?ui-test=all-modes");
  await waitFor(()=>Number.isInteger(Number(env.get("bankCount").textContent)) && Number(env.get("bankCount").textContent)>0);
  assert.equal(env.get("status").textContent,"","successful bank loads do not display certification or draft-status banners");
  assert.doesNotMatch(learnerHtml,/id="status"/,"the shared certification page contains no load-status banner");
  assert.equal(env.get("categories").children.length,13,"the subject browser lists all FNP subjects");
  assert.ok(env.get("categories").children.every(row=>row.tagName==="button"),"each subject is an accessible button");
  assert.match(env.get("categories").children[0].attributes["aria-label"],/Open Cardiovascular subject/);
  assert.doesNotMatch(learnerHtml,/id="contentPlanTitle"|FNP content plan/,"the old content-plan panel is removed");
  env.get("categories").children[0].click();
  assert.equal(env.get("subjectDetail").hidden,false,"clicking a subject opens a separate detail screen");
  assert.equal(env.get("position").textContent,"","questions do not start until the learner chooses Start");
  env.get("startSubject").click();
  assert.equal(env.get("position").textContent,"1 / 129","Start opens all eligible questions assigned to the subject");
  assert.match(env.get("modePill").textContent,/Cardiovascular · Section Review/);
  env.get("next").click();
  assert.equal(env.get("position").textContent,"2 / 129");
  env.get("exitSession").click();
  assert.equal(env.get("subjectDetail").hidden,false,"leaving a section returns to its detail screen without discarding progress");
  env.get("backToSubjects").click();
  env.get("categories").children[1].click();
  env.get("startSubject").click();
  assert.equal(env.get("position").textContent,"1 / 85","a different section starts its own independent session");
  env.get("exitSession").click();
  env.get("backToSubjects").click();
  env.get("categories").children[0].click();
  env.get("startSubject").click();
  assert.equal(env.get("position").textContent,"2 / 129","returning to a section restores its saved position instead of restarting");
  env.get("newSession").click();

  env.modes.find(mode=>mode.dataset.mode==="quick").click();
  assert.equal(env.get("position").textContent,"1 / 10");
  assert.equal(env.get("options").children.length,4);
  const firstQuestion=allQuestions.find(question=>question.stem===env.get("stem").textContent);
  assert.ok(firstQuestion);
  const firstOrder=env.get("options").children.map(option=>option.textContent);
  env.get("bookmark").click();
  assert.equal(env.get("bookmark").textContent,"★ Bookmarked");
  for(let i=0;i<10;i++){
    const question=allQuestions.find(item=>item.stem===env.get("stem").textContent);
    assert.ok(question);
    const wrong=env.get("options").children.find(option=>option.dataset.optionId!==question.correctOptionId);
    assert.ok(wrong);
    wrong.click();env.get("submit").click();
    assert.ok(env.get("feedback").classList.contains("show"));
    assert.match(env.get("feedback").textContent,/Clinical pearl:/);
    if(i===0)assert.deepEqual(env.get("options").children.map(option=>option.textContent),firstOrder,"answer order stays fixed after submission");
    env.get("next").click();
  }
  assert.ok(env.get("results").classList.contains("show"));
  assert.match(env.get("resultSummary").textContent,/0 correct/);
  assert.equal(env.get("attemptCount").textContent,"10");
  assert.equal(env.get("missedCount").textContent,"10");
  assert.ok(env.values.has("preped:fnp:v1:progress:aanpcb-fnp-c"));
  assert.ok(env.values.has("preped:fnp:v1:bookmarks:aanpcb-fnp-c"));
  assert.match(env.get("progressDetails").textContent,/1 bookmarked/);

  env.get("reviewMissed").click();
  assert.equal(env.get("position").textContent,"1 / 10");
  env.modes.find(mode=>mode.dataset.mode==="missed").click();
  assert.equal(env.get("position").textContent,"1 / 10");
  env.get("reviewBookmarks").click();
  assert.equal(env.get("position").textContent,"1 / 1");
  env.modes.find(mode=>mode.dataset.mode==="weakest").click();
  assert.match(env.get("position").textContent,/1 \/ \d+/);
  env.modes.find(mode=>mode.dataset.mode==="custom").click();
  env.modes.find(mode=>mode.dataset.mode==="level").click();
  assert.match(env.get("modePill").textContent,/Level Up/);
  env.modes.find(mode=>mode.dataset.mode==="concept").click();
  assert.equal(env.get("status").textContent,"");
  env.get("conceptTerm").value="no-such-clinical-topic";
  env.get("buildConcept").click();
  assert.equal(env.get("status").textContent,"");
  env.get("conceptTerm").value="hypertension";
  env.get("buildConcept").click();
  assert.match(env.get("modePill").textContent,/Concept Quiz · hypertension/);
  const conceptQuestion=allQuestions.find(question=>question.stem===env.get("stem").textContent);
  assert.ok((conceptQuestion.taxonomy.subtopic+" "+conceptQuestion.stem).toLowerCase().includes("hypertension"));
  env.modes.find(mode=>mode.dataset.mode==="daily").click();
  assert.equal(env.get("position").textContent,"1 / 1");
  env.modes.find(mode=>mode.dataset.mode==="timed").click();
  assert.equal(env.get("position").textContent,"1 / 10");
  assert.match(env.get("timer").textContent,/15:00/);
  env.get("buildCustom").click();
  assert.equal(env.get("position").textContent,"1 / 10");

  env.modes.find(mode=>mode.dataset.mode==="mock").click();
  assert.equal(env.get("position").textContent,"1 / 150");
  assert.match(env.get("timer").textContent,/180:00/);
  assert.equal(env.get("examSelect").disabled,true,"certification is locked during an active mock exam");
  assert.equal(env.get("next").hidden,false,"unanswered mock-exam questions can be skipped");
  assert.equal(env.get("next").textContent,"Skip");
  let answeredSimulatedPretest=false;
  for(let i=0;i<150;i++){
    if(!answeredSimulatedPretest&&env.get("modePill").textContent.includes("SIMULATED PRETEST")){
      env.get("options").children[0].click();env.get("submit").click();
      assert.equal(env.get("attemptCount").textContent,"10","simulated pretest answers do not enter scored progress");
      answeredSimulatedPretest=true;
    }
    env.get("next").click();
  }
  assert.ok(answeredSimulatedPretest,"the mock exam includes a simulated pretest item");
  assert.ok(env.get("results").classList.contains("show"),"skipping through the exam reaches its results");
  assert.match(env.get("resultSummary").textContent,/135 scored questions/);
  assert.equal(env.get("attemptCount").textContent,"145","only the 135 scored unanswered items are added to the ten earlier attempts");
  const aanpcbAttempts=JSON.parse(env.values.get("preped:fnp:v1:progress:aanpcb-fnp-c")).attempts.filter(attempt=>attempt.examId==="aanpcb-fnp-c");
  const latestByQuestion=new Map();
  for(const attempt of aanpcbAttempts)latestByQuestion.set(attempt.questionId,attempt);
  const expectedMissed=[...latestByQuestion.values()].filter(attempt=>!attempt.correct).length;
  assert.equal(env.get("missedCount").textContent,String(expectedMissed),"missed-question review counts unique questions, not repeated attempts");
  assert.equal(env.get("examSelect").disabled,false,"certification unlocks after the session");
  env.get("examSelect").value="ancc-fnp-bc";env.get("examSelect").dispatch("change");
  await new Promise(resolve=>setTimeout(resolve,0));
  assert.equal(env.get("categories").children.length,13,"ANCC uses the same subject browser across certifications");
  env.modes.find(mode=>mode.dataset.mode==="mock").click();
  assert.equal(env.get("position").textContent,"1 / 175");
  assert.match(env.get("timer").textContent,/210:00/);
  assert.equal(env.get("examSelect").disabled,true);
  for(let i=0;i<175;i++)env.get("next").click();
  assert.ok(env.get("results").classList.contains("show"));
  assert.equal(env.get("attemptCount").textContent,"150","ANCC progress excludes all 25 simulated pretest items");
  for(const handler of env.windowListeners.beforeunload||[])handler();

  const release=installEnvironment({search:"?certification=aanpcb-fnp-c",prompt:"hypertension",values:env.values});
  await import("../js/fnp-app.js?ui-test=release-gating");
  await waitFor(()=>release.get("bankCount").textContent==="1093");
  assert.equal(release.get("status").textContent,"");
  assert.equal(release.get("categories").children.length,13,"standard FNP view exposes all subjects without the content-plan panel");
  assert.equal(release.get("attemptCount").textContent,"145","AANPCB attempt history, including unanswered scored mock items, survives app reload");
  assert.match(release.get("progressDetails").textContent,/1 bookmarked/,"bookmarks survive app reload");
  release.modes.find(mode=>mode.dataset.mode==="daily").click();
  assert.equal(release.get("position").textContent,"1 / 1","standard learner sessions can load the reviewed FNP bank");
});


test("interrupted FNP section review waits on home until the learner explicitly resumes it",async t=>{
  const previous={document:globalThis.document,window:globalThis.window,fetch:globalThis.fetch,localStorage:globalThis.localStorage,setInterval:globalThis.setInterval,clearInterval:globalThis.clearInterval};
  t.after(()=>{for(const [key,value] of Object.entries(previous)){if(value===undefined)delete globalThis[key];else globalThis[key]=value;}});
  const categories=read("data/fnp/metadata.json").categories;
  const questions=read(categories[0].file);
  const values=new Map();
  values.set("preped:fnp:v1:activeSession:aanpcb-fnp-c:section:cardiovascular",JSON.stringify({
    examId:"aanpcb-fnp-c",sessionScope:"section:cardiovascular",mode:"Cardiovascular · Section Review",index:3,startedAt:"2026-12-21T12:00:00.000Z",
    session:questions.map(question=>({questionId:question.questionId,scoring:"scored"})),
    responses:{},selected:null,submitted:false,optionOrder:{},timerSeconds:0,timed:false,mock:null
  }));
  values.set("preped:fnp:v1:lastActiveSessionScope:aanpcb-fnp-c",JSON.stringify("section:cardiovascular"));
  const env=installEnvironment({search:"?preview=drafts",values});
  await import("../js/fnp-app.js?ui-test=resume-section");
  await waitFor(()=>env.get("bankCount").textContent==="1093");
  assert.equal(env.get("position").textContent,"","refresh starts on the main page instead of automatically reopening a saved question");
  assert.equal(env.get("questionArea").classList.contains("active"),false);
  assert.equal(env.get("homeHero").classList.contains("view-hidden"),false);
  env.get("categories").children[0].click();
  env.get("startSubject").click();
  assert.equal(env.get("position").textContent,"4 / 129","the saved section remains available for explicit resumption");
  assert.match(env.get("modePill").textContent,/Cardiovascular · Section Review/);
  assert.equal(env.get("status").textContent,"");
});

test("refresh keeps the selected certification but returns to the main page",async t=>{
  const previous={document:globalThis.document,window:globalThis.window,fetch:globalThis.fetch,localStorage:globalThis.localStorage,setInterval:globalThis.setInterval,clearInterval:globalThis.clearInterval};
  t.after(()=>{for(const [key,value] of Object.entries(previous)){if(value===undefined)delete globalThis[key];else globalThis[key]=value;}});
  const values=new Map([["preped:fnp:v1:selectedCertification",JSON.stringify("cmc")]]);
  const env=installEnvironment({values});
  await import("../js/fnp-app.js?ui-test=selected-cert-refresh");
  await waitFor(()=>env.get("bankCount").textContent==="1030");
  assert.equal(env.get("examSelect").value,"cmc","refresh retains the certification the learner was using");
  assert.equal(env.get("questionArea").classList.contains("active"),false,"refresh opens the main page instead of an interrupted exam");
  env.get("examSelect").value="ancc-fnp-bc";
  env.get("examSelect").dispatch("change");
  await waitFor(()=>JSON.parse(values.get("preped:fnp:v1:selectedCertification"))==="ancc-fnp-bc");
});

test("CMC subject selection opens a separate detail screen before section practice",async t=>{
  const previous={document:globalThis.document,window:globalThis.window,fetch:globalThis.fetch,localStorage:globalThis.localStorage,setInterval:globalThis.setInterval,clearInterval:globalThis.clearInterval};
  t.after(()=>{for(const [key,value] of Object.entries(previous)){if(value===undefined)delete globalThis[key];else globalThis[key]=value;}});
  const env=installEnvironment({search:"?certification=cmc"});
  await import("../js/fnp-app.js?ui-test=cmc-subject-browser");
  await waitFor(()=>env.get("bankCount").textContent==="1030");
  assert.equal(env.get("categories").children.length,4);
  assert.ok(env.get("categories").children.every(row=>row.tagName==="button"));
  env.get("categories").children[0].click();
  assert.equal(env.get("subjectDetail").hidden,false);
  assert.equal(env.get("position").textContent,"");
  env.get("startSubject").click();
  assert.equal(env.get("position").textContent,"1 / 207","Start opens all eligible questions in the selected CMC domain");
  assert.match(env.get("modePill").textContent,/Section Review/);
});


test("FNP currency audit records current checks and the current AHA prevention wallet card", () => {
  const audit = read("data/fnp/reference-audit-current.json");
  assert.equal(audit.referenceInstances, 1285);
  assert.equal(audit.uniqueNormalizedUrls, 783);
  assert.equal(audit.pendingCurrencyReviewSourceGroups, 0);
  assert.equal(audit.pendingCurrencyReviewReferenceInstances, 0);
  const currentUrls = [
    "https://doi.org/10.1182/bloodadvances.2018024828",
    "https://doi.org/10.1161/CIR.0000000000000969",
    "https://doi.org/10.1148/radiol.2017161659",
    "https://doi.org/10.1212/WNL.0000000000004058",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC6374094/",
    "https://gi.org/guideline/evaluation-of-abnormal-liver-chemistries/",
    "https://doi.org/10.1210/clinem/dgaa674",
    "https://doi.org/10.1177/2050640620951905",
    "https://doi.org/10.1542/peds.2010-3318",
    "https://doi.org/10.1542/peds.2019-3449",
    "https://doi.org/10.1093/jalm/jfz010",
    "https://doi.org/10.1542/peds.2020-040279",
    "https://ichd-3.org/1-migraine/1-2-migraine-with-aura/",
    "https://ichd-3.org/8-headache-attributed-to-a-substance-or-its-withdrawal/8-2-medication-overuse-headache-moh/",
    "https://jnnp.bmj.com/content/89/10/1088",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC4481062/",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC7607509/",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC9468980/",
    "https://publications.aap.org/pediatrics/article/138/6/e20163107/52541/Evaluation-and-Referral-for-Developmental",
    "https://publications.smfm.org/publications/374-society-for-maternal-fetal-medicine-consult-series-53/",
    "https://publications.smfm.org/publications/596-acog-committee-opinion-797-prevention-of-group-b/",
    "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2010/03/magnesium-sulfate-before-anticipated-preterm-birth-for-neuroprotection",
    "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/08/antenatal-corticosteroid-therapy-for-fetal-maturation",
    "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2018/09/dysmenorrhea-and-endometriosis-in-the-adolescent",
    "https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2020/02/prelabor-rupture-of-membranes",
    "https://www.asccp.org/guidelines",
    "https://www.cdc.gov/std/treatment-guidelines/gonorrhea-neonates.htm",
    "https://publications.smfm.org/publications/620-society-for-maternal-fetal-medicine-consult-series-74cell/",
    "https://www.ahajournals.org/doi/10.1161/CIR.0000000000000628",
    "https://www.ahajournals.org/doi/10.1161/STR.0000000000000366",
    "https://www.aaos.org/quality/quality-programs/osteoarthritis-of-the-knee/",
    "https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2020/07/15/15/34/2020-acc-expert-consensus-decision-pathway",
    "https://www.asam.org/quality-care/clinical-guidelines/alcohol-withdrawal-management-guideline",
    "https://www.cdc.gov/std/treatment-guidelines/epididymitis.htm",
    "https://www.cdc.gov/std/treatment-guidelines/pid.htm",
    "https://www.cdc.gov/std/treatment-guidelines/syphilis-pregnancy.htm",
    "https://www.endocrine.org/clinical-practice-guidelines/hormone-replacement-in-hypopituitarism",
    "https://www.entnet.org/quality-practice/quality-products/clinical-practice-guidelines/bppv/",
    "https://www.auanet.org/documents/Guidelines/PDF/2023%20Guidelines/TC%20Unabridged%20091223.pdf",
    "https://www.nice.org.uk/guidance/ng65",
    "https://www.nice.org.uk/guidance/ng71",
    "https://www.nice.org.uk/guidance/ng71/chapter/recommendations",
    "https://www.nice.org.uk/guidance/ng100",
    "https://www.nice.org.uk/guidance/ng148/chapter/Recommendations",
    "https://www.idsociety.org/practice-guideline/infectious-diarrhea/",
    "https://www.idsociety.org/practice-guideline/clostridium-difficile/",
    "https://www.nice.org.uk/guidance/ng88",
    "https://www.asge.org/home/resources/publications/guidelines/management-of-ingested-foreign-bodies-and-food-impactions",
    "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2019/08/adnexal-torsion-in-adolescents",
    "https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2021/06/management-of-symptomatic-uterine-leiomyomas",
    "https://www.jacc.org/doi/10.1016/j.jacc.2017.03.003",
    "https://www.entnet.org/quality-practice/quality-products/clinical-practice-guidelines/menieres-disease/",
    "https://www.jcih.org/JCIH_2019_Executive_Summary.pdf",
    "https://www.jcih.org/posstatemts.htm",
    "https://www.liebertpub.com/doi/10.1089/thy.2014.0028",
    "https://www.liebertpub.com/doi/10.1089/thy.2016.0229",
    "https://www.nice.org.uk/guidance/ng85",
    "https://www.nice.org.uk/guidance/cg113",
    "https://www.nice.org.uk/guidance/cg113/chapter/Recommendations",
    "https://www.cdc.gov/std/treatment-guidelines/bv.htm",
    "https://www.cdc.gov/std/treatment-guidelines/chlamydia.htm",
    "https://www.cdc.gov/std/treatment-guidelines/gonorrhea-adults.htm",
    "https://www.nhlbi.nih.gov/health-topics/asthma-management-guidelines-2020-updates",
    "https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2020/03/prelabor-rupture-of-membranes",
    "https://www.neurology.org/doi/10.1212/WNL.0000000000012868",
  ];
  for (const url of currentUrls) {
    const source = audit.sources.find(item => item.url === url && item.reviewedOn === "2026-12-22") || audit.sources.find(item => item.url === url);
    assert.ok(source, "source audit includes " + url);
    assert.equal(source.currencyStatus, "current_guideline_page_checked");
    if (source.reviewedOn) assert.equal(source.reviewedOn, "2026-12-22");
  }
  const apa = audit.sources.find(item => item.url === "https://www.apa.org/depression-guideline");
  assert.equal(apa.currencyStatus, "current_guideline_update_in_progress");
  assert.equal(apa.reviewedOn, "2026-12-22");
  const cv = read("data/fnp/questions/cardiovascular.json").find(question => question.questionId === "FNP-CV-0083");
  assert.ok(cv.references.some(reference => reference.url === "https://professional.heart.org/en/science-news/-/media/Files/Health-Topics/Infective-Endocarditis/Infective-Endocarditis-Wallet-Card.pdf" && reference.year === 2026));
});


test("FNP-RI-0059 includes current AADSM oral-appliance standards", () => {
  const question = read("data/fnp/questions/respiratory-infectious.json").find(item => item.questionId === "FNP-RI-0059");
  assert.ok(question.references.some(reference => reference.url === "https://www.aadsm.org/standards_for_practice.php" && reference.year === 2025));
  const audit = read("data/fnp/reference-audit-current.json");
  const source = audit.sources.find(item => item.url === "https://www.aadsm.org/standards_for_practice.php");
  assert.equal(source.currencyStatus, "current_2025_guidance");
  assert.deepEqual(source.questionIds, ["FNP-RI-0059"]);
});


test("USPSTF source currency checks distinguish current recommendations from an update-in-progress topic", () => {
  const audit = read("data/fnp/reference-audit-current.json");
  const current = [
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/thyroid-dysfunction-screening",
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/obesity-in-adults-interventions",
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/ovarian-cancer-screening",
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/peripheral-artery-disease-in-adults-screening-with-the-ankle-brachial-index",
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/hypertension-in-adults-screening",
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/vitamin-d-deficiency-screening"
  ];
  for (const url of current) {
    const source = audit.sources.find(item => item.url === url && item.reviewedOn === "2026-12-22") || audit.sources.find(item => item.url === url);
    assert.ok(["current_recommendation_checked","current_published_guideline_spot_checked","current_guideline_page_checked"].includes(source.currencyStatus), "source has a current status: " + url);
    assert.equal(source.reviewedOn, "2026-12-22");
  }
  const cognitive = audit.sources.find(item => item.url === "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/cognitive-impairment-in-older-adults-screening");
  assert.equal(cognitive.currencyStatus, "current_recommendation_update_in_progress");
});


test("additional USPSTF source checks preserve final recommendations and flag HIV update in progress", () => {
  const audit = read("data/fnp/reference-audit-current.json");
  const current = [
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/pancreatic-cancer-screening",
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/skin-cancer-counseling",
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/hearing-loss-in-older-adults-screening",
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/chlamydia-and-gonorrhea-screening",
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/low-dose-aspirin-use-for-the-prevention-of-morbidity-and-mortality-from-preeclampsia-preventive-medication",
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/screening-for-prediabetes-and-type-2-diabetes",
    "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/carotid-artery-stenosis-screening",
    "https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections",
    "https://www.aaos.org/quality/quality-programs/rotator-cuff",
    "https://jbji.copernicus.org/articles/8/29/2023/",
  ];
  for (const url of current) {
    const source = audit.sources.find(item => item.url === url && item.reviewedOn === "2026-12-22") || audit.sources.find(item => item.url === url);
    assert.ok(source, "source exists: " + url);
    assert.ok(["current_recommendation_checked","current_published_guideline_spot_checked","current_guideline_page_checked"].includes(source.currencyStatus), "source has a current status: " + url);
    if (source.reviewedOn) assert.equal(source.reviewedOn, "2026-12-22");
  }
  const hiv = audit.sources.find(item => item.url === "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/human-immunodeficiency-virus-hiv-infection-screening");
  assert.equal(hiv.currencyStatus, "current_recommendation_update_in_progress");
});

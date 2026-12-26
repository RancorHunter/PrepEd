import assert from "node:assert/strict";
import { rm } from "node:fs/promises";
import { chromium } from "playwright";

const baseURL=process.env.PREPED_URL||"http://127.0.0.1:4173";
async function waitForLoadedBank(target, expectedCount=1093) {
  await target.waitForFunction(expected => document.querySelector("#bankCount")?.textContent?.trim() === String(expected), expectedCount);
}
async function exposeLearnerForUnauthenticatedRegression(target){
  // Wait until auth initialization has either restored a user or opened its
  // unauthenticated sign-in dialog; otherwise a late auth callback can re-hide
  // the learner app after this test helper exposes it.
  await target.waitForFunction(()=>{
    const dialog=document.querySelector("#authDialog");
    const account=document.querySelector("#accountOpen");
    const message=document.querySelector("#authMessage")?.textContent||"";
    return Boolean(dialog?.open || (account&&account.textContent.trim()!=="Sign in") || account?.disabled || /could not initialize/i.test(message));
  },null,{timeout:15000});
  await target.evaluate(()=>{
    const gate=document.querySelector("#authGate");
    const app=document.querySelector("#learnerApp");
    const controls=document.querySelector("#learnerHeaderControls");
    const dialog=document.querySelector("#authDialog");
    if(gate)gate.hidden=true;
    if(app)app.hidden=false;
    if(controls)controls.hidden=false;
    // Regression pages deliberately exercise learner UI without a live auth session.
    // Close the sign-in modal too, otherwise its backdrop intercepts clicks.
    if(dialog?.open)dialog.close();
  });
}
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1365,height:900}});
await context.route("https://esm.sh/@supabase/supabase-js@2.89.0",route=>route.fulfill({status:200,contentType:"application/javascript",headers:{"Access-Control-Allow-Origin":"*"},body:"let user=null;const readUser=()=>localStorage.getItem(\"preped:e2e-auth\")===\"1\"?{id:\"e2e-user\",app_metadata:{username:\"e2e_learner\"},user_metadata:{username:\"e2e_learner\"}}:null;export function createClient(){user=readUser();let listener=null;const session=()=>user?{access_token:\"test-access\",refresh_token:\"test-refresh\",user}:null;const auth={onAuthStateChange(fn){listener=fn;window.__prepedTestAuthEvent=event=>listener?.(event,session());return{data:{subscription:{unsubscribe(){}}}}},async getSession(){user=readUser();return{data:{session:session()},error:null}},async signInWithPassword({email,password}){if(password===\"wrong-password\")return{data:{user:null,session:null},error:{message:\"Invalid login credentials\"}};const username=email.split(\"@\")[0];user={id:\"e2e-user\",app_metadata:{username},user_metadata:{username}};localStorage.setItem(\"preped:e2e-auth\",\"1\");listener?.(\"SIGNED_IN\",session());return{data:{user,session:session()},error:null}},async signOut(){user=null;localStorage.removeItem(\"preped:e2e-auth\");listener?.(\"SIGNED_OUT\",null);return{error:null}}};const from=()=>({select(){return this},eq(){return this},async maybeSingle(){return{data:null,error:null}},async upsert(){return{error:null}}});return{auth,from}}"}));
await context.addInitScript(()=>{try{localStorage.setItem("preped:e2e-auth","1");}catch{}});
const page=await context.newPage();
const pageErrors=[];
page.on("pageerror",error=>pageErrors.push(error.message));
context.on("page",openedPage=>{if(openedPage!==page)openedPage.on("pageerror",error=>pageErrors.push(error.message));});

async function loadAnswerIndex(targetPage){
  return targetPage.evaluate(async()=>{
    const metadata=await(await fetch("./data/fnp/metadata.json")).json();
    const files=await Promise.all(metadata.categories.map(category=>fetch("./"+category.file).then(response=>{
      if(!response.ok)throw new Error("Unable to load "+category.file);
      return response.json();
    })));
    return Object.fromEntries(files.flat().map(question=>[question.questionId,question.correctOptionId]));
  });
}

async function loadBarkleyAnswerIndex(targetPage){
  return targetPage.evaluate(async()=>{
    const out={};
    for(let n=1;n<=13;n++){
      const name="batch-"+String(n).padStart(2,"0")+".json";
      const response=await fetch("./data/barkley/batches/"+name);
      if(!response.ok)throw new Error("Missing Barkley batch "+name);
      const batch=await response.json();
      for(const question of batch)out[question.questionId]=question.correctOptionId;
    }
    return out;
  });
}

async function answerCurrent(targetPage,answerIndex,{wrong=false}={}){
  const questionId=await targetPage.locator("#stem").getAttribute("data-question-id");
  const correctId=answerIndex[questionId];
  assert.ok(correctId,"question ID must resolve to its source answer key");
  const optionId=wrong
    ? await targetPage.locator(".option").evaluateAll((buttons,id)=>buttons.find(button=>button.dataset.optionId!==id)?.dataset.optionId,correctId)
    : correctId;
  assert.ok(optionId,"an answer option must be available");
  await targetPage.locator('.option[data-option-id="'+optionId+'"]').click();
  await targetPage.locator("#submit").click();
  await targetPage.locator("#feedback.show").waitFor();
  const feedback=await targetPage.locator("#feedback").textContent();
  assert.match(feedback,/Correct answer/);
  assert.match(feedback,/Clinical pearl:/);
  assert.match(feedback,/References/);
  assert.equal(await targetPage.locator("#feedback ul li").count(),3,"each incorrect option receives an explanation");
  return await targetPage.locator("#feedback h3").textContent();
}

async function completeSession(targetPage,answerIndex,{wrongAt=-1}={}){
  const position=await targetPage.locator("#position").textContent();
  const total=Number(position.split("/")[1]?.trim());
  assert.ok(total>0,"study mode must load at least one question");
  for(let index=0;index<total;index++){
    const heading=await answerCurrent(targetPage,answerIndex,{wrong:index===wrongAt});
    if(index===wrongAt)assert.match(heading,/Not quite/);
    else assert.equal(heading,"Correct");
    await targetPage.locator("#next").click();
    if(index===total-1)await targetPage.locator("#results.show").waitFor();
  }
  return total;
}

async function resetSession(targetPage){
  await targetPage.locator("#newSession").click();
  await targetPage.locator("#questionArea.active").waitFor({state:"detached"});
}

async function completeRemainingSession(targetPage,answerIndex,{keepMissedId=null}={}){
  while(await targetPage.locator("#questionArea.active").count()){
    const submitted=await targetPage.locator("#feedback.show").count();
    if(!submitted){
      const currentId=await targetPage.locator("#stem").getAttribute("data-question-id");
      await answerCurrent(targetPage,answerIndex,{wrong:Boolean(keepMissedId&&currentId===keepMissedId)});
    }
    await targetPage.locator("#next").click();
    if(await targetPage.locator("#results.show").count())break;
  }
  await targetPage.locator("#results.show").waitFor();
}

async function completeMockExam(targetPage,answerIndex,expectedScored,examId){
  const total=Number((await targetPage.locator("#position").textContent()).split("/")[1]?.trim());
  assert.ok(total>=expectedScored,"mock exam contains its scored items");
  let scored=0,pretest=0,wrongUsed=false;
  const startingAttempts=Number(await targetPage.locator("#attemptCount").textContent());
  const startingStoredAttempts=await targetPage.evaluate(id=>JSON.parse(localStorage.getItem("preped:fnp:v1:progress:"+id)||'{"attempts":[]}').attempts.length,examId);
  for(let index=0;index<total;index++){
    const isPretest=(await targetPage.locator("#modePill").textContent()).includes("SIMULATED PRETEST");
    if(isPretest)pretest++;else scored++;
    const questionId=await targetPage.locator("#stem").getAttribute("data-question-id");
    const correctId=answerIndex[questionId];
    assert.ok(correctId,"mock question resolves to its source answer key");
    const intentionallyWrong=!isPretest&&!wrongUsed;
    const optionId=intentionallyWrong
      ? await targetPage.locator(".option").evaluateAll((buttons,id)=>buttons.find(button=>button.dataset.optionId!==id)?.dataset.optionId,correctId)
      : correctId;
    await targetPage.locator('.option[data-option-id="'+optionId+'"]').click();
    await targetPage.locator("#submit").click();
    assert.equal(await targetPage.locator("#feedback.show").count(),0,"mock exam never reveals feedback during the test");
    assert.equal(await targetPage.locator(".option.correct").count(),0,"mock exam never marks the correct option during the test");
    if(intentionallyWrong)wrongUsed=true;
    assert.equal(Number(await targetPage.locator("#attemptCount").textContent()),startingAttempts,"mock responses are not scored into progress before exam completion");
    await targetPage.locator("#next").click();
    if(index===total-1)await targetPage.locator("#results.show").waitFor();
  }
  assert.equal(scored,expectedScored,"the full mock contains the blueprint's scored-item count");
  assert.ok(wrongUsed,"one scored response was deliberately incorrect");
  const expectedPercent=Math.round((expectedScored-1)/expectedScored*1000)/10;
  const summary=await targetPage.locator("#resultSummary").textContent();
  assert.match(summary,new RegExp("^"+(expectedScored-1)+" correct · 1 incorrect or unanswered · "+expectedPercent+"% across "+expectedScored+" scored questions"));
  assert.equal(Number(await targetPage.locator("#attemptCount").textContent()),startingAttempts+expectedScored,
    "scored mock responses are saved only after the exam ends");
  const stored=await targetPage.evaluate(id=>JSON.parse(localStorage.getItem("preped:fnp:v1:progress:"+id)||'{"attempts":[]}'),examId);
  assert.equal(stored.attempts.length,startingStoredAttempts+expectedScored,"every scored mock response is persisted and pretest items are excluded");
  assert.equal(await targetPage.locator("#reviewMockExam").isVisible(),true,"post-exam answer review is offered after completion");
  await targetPage.locator("#reviewMockExam").click();
  assert.equal(await targetPage.locator("#feedback.show").count(),1,"answer explanations appear only in review mode");
  assert.equal(await targetPage.locator(".option.correct").count(),1,"review mode identifies the correct answer");
  assert.match(await targetPage.locator("#feedback").textContent(),/Correct answer/);
  while(await targetPage.locator("#questionArea.active").count())await targetPage.locator("#next").click();
  assert.equal(await targetPage.locator("#results.show").count(),1,"finishing answer review returns to exam results");
  return {total,scored,pretest,summary};
}

try{
  await page.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await waitForLoadedBank(page,1093);
  assert.equal(await page.locator("#themeToggle").isVisible(),true,"theme toggle is visible in the header");
  await page.locator("#themeToggle").click();
  assert.equal(await page.locator("html").getAttribute("data-theme"),"dark","theme toggle applies dark mode");
  assert.equal(await page.evaluate(()=>localStorage.getItem("preped-theme")),"dark","dark-mode preference is persisted");
  await page.reload({waitUntil:"networkidle"});
  await waitForLoadedBank(page,1093);
  assert.equal(await page.locator("html").getAttribute("data-theme"),"dark","dark mode survives a page refresh");
  await page.locator("#themeToggle").click();
  assert.equal(await page.locator("html").getAttribute("data-theme"),"light","theme can be switched back to light mode");
  assert.equal(await page.locator("#examSelect").isDisabled(),false,"certification selector is enabled on the study home screen");
  await page.locator("#examSelect").selectOption("ancc-fnp-bc");
  await page.locator("#categories .cat").first().click();
  assert.equal(await page.locator("#subjectDetail").isVisible(),true,"switching to ANCC from the selector loads its subject browser");
  assert.ok(Number((await page.locator("#subjectQuestionCount").textContent()).match(/\d+/)?.[0])>0,"ANCC subject has eligible questions");
  await page.locator("#backToSubjects").click();
  await page.locator("#examSelect").selectOption("aanpcb-fnp-c");
  await page.locator("#categories .cat").first().click();
  assert.equal(await page.locator("#subjectDetail").isVisible(),true,"switching back to AANPCB works without a reload");
  await page.locator("#backToSubjects").click();
  assert.equal(await page.locator("#authGate").isHidden(),true,"an authenticated learner can access the learner application");
  await page.locator("#accountOpen").click();
  assert.equal(await page.locator("#authDialog").isVisible(),true,"the account menu opens the authentication dialog");
  assert.equal(await page.locator("#signedInUsername").textContent(),"Signed in as e2e_learner","the account menu shows the username, not an email address");
  assert.equal(await page.locator("#authFields").isHidden(),true,"credential fields are hidden while signed in");
  assert.equal(await page.locator("#signOut").isVisible(),true,"the account menu offers logout");
  await page.locator("#authClose").click();
  await page.locator("#authDialog").evaluate(dialog=>{if(dialog.open)dialog.close();});
  assert.equal(await page.locator("#authDialog").isVisible(),false,"the account dialog is closed before learner-mode regression tests");
  const actual=Number(await page.locator("#bankCount").textContent());
  const expected=await page.evaluate(async()=>{
    const metadata=await(await fetch("./data/fnp/metadata.json")).json();
    return metadata.categories.reduce((sum,category)=>sum+category.authoredCount,0);
  });
  assert.equal(actual,expected,"all authored FNP questions load in the development preview");
  assert.ok(actual>=1);
  const answerIndex=await loadAnswerIndex(page);
  assert.equal(await page.locator("[data-preset-id]").count(),0,"the inherited 36-option placeholder catalog is removed");
  const sections=page.locator("#categories .cat");
  assert.equal(await sections.count(),13,"all 13 FNP subjects are available in the subject browser");
  const subjectFractions=await sections.locator(".subject-progress").allTextContents();
  assert.equal(subjectFractions.length,13,"every FNP subject displays completed/available progress");
  assert.ok(subjectFractions.every(value=>/^\d+\/\d+$/.test(value)),"subject progress uses numeric completed/available fractions");
  assert.equal(subjectFractions.reduce((sum,value)=>sum+Number(value.split("/")[1]),0),1093,"FNP subject denominators equal the 1,093-question released bank");
  assert.equal(await page.locator("h2").filter({hasText:/content plan/i}).count(),0,"the content plan section is removed");
  assert.equal(await sections.first().evaluate(node=>node.tagName),"BUTTON","subject rows are accessible buttons");
  for(let index=0;index<await sections.count();index++){
    const section=sections.nth(index);
    await section.click();
    assert.equal(await page.locator("#subjectDetail").isVisible(),true,"selecting a subject opens its own detail screen");
    assert.equal(await page.locator("#questionArea").isVisible(),false,"subject detail is shown before questions start");
    await page.locator("#startSubject").click();
    const position=await page.locator("#position").textContent();
    assert.match(position,/^1 \/ \d+$/,"each FNP subject starts only after the learner presses Start");
    assert.ok(Number(position.split("/")[1])>0,"each FNP subject loads assigned questions");
    await page.locator("#exitSession").click();
    await page.locator("#backToSubjects").click();
  }
  await sections.nth(0).click();
  assert.equal(await page.locator("#subjectTitle").textContent(),"Cardiovascular","subject detail names the selected subject");
  await page.locator("#startSubject").click();
  assert.equal(await page.locator("#position").textContent(),"1 / 129","Cardiovascular subject opens its assigned questions");
  await page.locator("#next").click();
  assert.equal(await page.locator("#position").textContent(),"2 / 129","section progress advances to question two");
  await page.locator("#exitSession").click();
  await page.locator("#backToSubjects").click();
  await sections.nth(1).click();
  await page.locator("#startSubject").click();
  assert.equal(await page.locator("#position").textContent(),"1 / 85","Respiratory section opens independently");
  await page.locator("#exitSession").click();
  await page.locator("#backToSubjects").click();
  await sections.nth(0).click();
  await page.locator("#startSubject").click();
  assert.equal(await page.locator("#position").textContent(),"2 / 129","returning to Cardiovascular restores its own saved position");
  const savedSection=await page.evaluate(()=>({
    scope:localStorage.getItem("preped:fnp:v1:lastActiveSessionScope:aanpcb-fnp-c"),
    session:localStorage.getItem("preped:fnp:v1:activeSession:aanpcb-fnp-c:section:cardiovascular")
  }));
  assert.equal(JSON.parse(savedSection.scope),"section:cardiovascular","the active subject pointer is saved");
  assert.ok(savedSection.session,"the unfinished subject session is saved before reload");
  await page.reload({waitUntil:"networkidle"});
  await waitForLoadedBank(page,1093);
  assert.equal(await page.locator("#questionArea.active").count(),0,"refresh returns to the main study page instead of reopening the prior section");
  assert.ok(await page.evaluate(()=>localStorage.getItem("preped:fnp:v1:activeSession:aanpcb-fnp-c:section:cardiovascular")),"the interrupted section remains saved after refresh");
  await page.locator("#categories .cat").first().click();
  await page.locator("#startSubject").click();
  assert.equal(await page.locator("#position").textContent(),"2 / 129","the learner can explicitly resume the saved section from its subject page");
  await page.locator("#exitSession").click();
  await page.locator("#backToSubjects").click();
  // Quick 10: intentionally miss one item, bookmark it, and verify complete feedback.
  await page.locator('[data-mode="quick"]').click();
  assert.equal(await page.locator("#position").textContent(),"1 / 10");
  await page.locator("#bookmark").click();
  await completeSession(page,answerIndex,{wrongAt:0});
  assert.match(await page.locator("#resultSummary").textContent(),/^9 correct · 1 incorrect or unanswered · 90% across 10 questions/,
    "Quick 10 reports the exact correct, incorrect, and percentage score");
  assert.equal(await page.locator("#attemptCount").textContent(),"10");
  assert.equal(await page.locator("#missedCount").textContent(),"1");
  const saved=await page.evaluate(()=>{
    const raw=localStorage.getItem("preped:fnp:v1:progress:aanpcb-fnp-c");
    return raw?JSON.parse(raw):{};
  });
  assert.equal(saved.attempts.length,10,"each answered question is persisted");

  // Reload: progress and bookmark state must survive.
  await page.reload({waitUntil:"networkidle"});
  await waitForLoadedBank(page,1093);
  assert.equal(await page.locator("#attemptCount").textContent(),"10","progress survives a real browser reload");
  assert.match(await page.locator("#progressDetails").textContent(),/1 bookmarked/,"bookmarks survive a real browser reload");

  // Interrupt a partially completed Quick 10, reload the app, and resume at the same question.
  const originalMissedId=await page.evaluate(()=>{
    const attempts=JSON.parse(localStorage.getItem("preped:fnp:v1:progress:aanpcb-fnp-c")||'{"attempts":[]}').attempts;
    const latest=new Map();for(const attempt of attempts)latest.set(attempt.questionId,attempt);
    return [...latest.values()].find(attempt=>!attempt.correct)?.questionId||null;
  });
  assert.ok(originalMissedId,"the first deliberately missed question remains available for review");
  await page.locator('[data-mode="quick"]').click();
  await answerCurrent(page,answerIndex);
  await page.locator("#next").click();
  assert.equal(await page.locator("#position").textContent(),"2 / 10");
  await page.reload({waitUntil:"networkidle"});
  await waitForLoadedBank(page,1093);
  assert.equal(await page.locator("#questionArea.active").count(),0,"refresh leaves the learner on the main page");
  assert.ok(await page.evaluate(()=>localStorage.getItem("preped:fnp:v1:activeSession:aanpcb-fnp-c")),"the interrupted Quick 10 state remains saved without forcing the learner back into it");
  await page.locator('[data-mode="quick"]').click();
  assert.equal(await page.locator("#position").textContent(),"1 / 10","starting Quick 10 from home starts a fresh session");
  await answerCurrent(page,answerIndex);
  await page.locator("#next").click();
  await completeRemainingSession(page,answerIndex,{keepMissedId:originalMissedId});
  await resetSession(page);

  // Missed Questions: the deliberately missed item appears and leaves the list after a correct retry.
  await page.locator('[data-mode="missed"]').click();
  assert.equal(await page.locator("#position").textContent(),"1 / 1");
  await completeSession(page,answerIndex);
  assert.equal(await page.locator("#missedCount").textContent(),"0","a missed question clears after its latest attempt is correct");
  await resetSession(page);

  // Bookmarks and Question of the Day.
  await page.locator("#reviewBookmarks").click();
  assert.equal(await page.locator("#position").textContent(),"1 / 1");
  await completeSession(page,answerIndex);
  await resetSession(page);
  await page.locator('[data-mode="daily"]').click();
  assert.equal(await page.locator("#position").textContent(),"1 / 1");
  await completeSession(page,answerIndex);
  await resetSession(page);

  // Weakest Subject and Level Up use the learner's saved attempt history.
  await page.locator('[data-mode="weakest"]').click();
  await page.locator("#questionArea.active").waitFor();
  assert.match(await page.locator("#modePill").textContent(),/WEAKEST SUBJECT/i);
  await completeSession(page,answerIndex);
  await resetSession(page);
  await page.locator('[data-mode="level"]').click();
  await page.locator("#questionArea.active").waitFor();
  assert.match(await page.locator("#modePill").textContent(),/LEVEL UP/i);
  await completeSession(page,answerIndex);
  await resetSession(page);

  // Build Your Own respects the selected subject and question count.
  await page.locator('[data-mode="custom"]').click();
  assert.equal(await page.evaluate(()=>document.activeElement.id),"customCount","Build Your Own mode opens the quiz builder");
  await page.locator("#customCount").fill("5");
  await page.locator("#customSubject").selectOption("cardiovascular");
  await page.locator("#buildCustom").click();
  assert.equal(await page.locator("#position").textContent(),"1 / 5");
  await completeSession(page,answerIndex);
  await resetSession(page);

  // Concept Quiz searches the bank by clinical concept/subtopic.
  await page.locator("#conceptTerm").fill("hypertension");
  await page.locator("#buildConcept").click();
  await page.locator("#questionArea.active").waitFor();
  assert.match(await page.locator("#modePill").textContent(),/CONCEPT QUIZ/i);
  await completeSession(page,answerIndex);
  await resetSession(page);

  // Timed Quiz starts a 10-question timed session and completes normally.
  await page.locator('[data-mode="timed"]').click();
  assert.equal(await page.locator("#position").textContent(),"1 / 10");
  assert.match(await page.locator("#timer").textContent(),/Time \d{1,2}:\d{2}/);
  await completeSession(page,answerIndex);
  await resetSession(page);

  // Close the original page and reopen the local app in the same browser profile.
  const progressBeforeReopen={
    attempts:await page.locator("#attemptCount").textContent(),
    accuracy:await page.locator("#accuracy").textContent(),
    missed:await page.locator("#missedCount").textContent(),
    details:await page.locator("#progressDetails").textContent()
  };
  await page.close();
  const reopened=await context.newPage();
  await reopened.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await waitForLoadedBank(reopened,1093);
  assert.equal(await reopened.locator("#attemptCount").textContent(),progressBeforeReopen.attempts,"all study-mode progress survives closing and reopening the app page");
  assert.equal(await reopened.locator("#accuracy").textContent(),progressBeforeReopen.accuracy,"saved score accuracy is restored after reopening");
  assert.equal(await reopened.locator("#missedCount").textContent(),progressBeforeReopen.missed,"missed-question state is restored after reopening");
  assert.equal(await reopened.locator("#progressDetails").textContent(),progressBeforeReopen.details,"progress detail summary is restored after reopening");
  await reopened.close();

  // ANCC: complete all 175 items, verify 150 scored + 25 simulated pretest,
  // one intentionally incorrect scored response, exact score, and persisted progress.
  const anccMock=await context.newPage();
  await anccMock.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await waitForLoadedBank(anccMock,1093);
  await anccMock.locator("#examSelect").selectOption("ancc-fnp-bc");
  const anccSections=anccMock.locator("#categories .cat");
  assert.equal(await anccSections.count(),13,"ANCC subject browser displays all 13 mapped subjects");
  assert.equal(await anccMock.locator("h2").filter({hasText:/content plan/i}).count(),0,"ANCC content plan is removed");
  assert.equal(await anccMock.locator("[data-preset-id]").count(),0,"ANCC legacy 36-card placeholder catalog is removed");
  assert.equal(await anccMock.locator("#status").count(),0,"ANCC bank-loaded/status banner is removed");
  await anccSections.first().click();
  assert.equal(await anccMock.locator("#subjectDetail").isVisible(),true,"ANCC subject opens a separate detail screen");
  await anccMock.locator("#startSubject").click();
  assert.match(await anccMock.locator("#position").textContent(),/^1 \/ \d+$/,"ANCC questions start only after explicit Start action");
  assert.ok(Number((await anccMock.locator("#position").textContent()).split("/")[1])>0,"ANCC subject loads eligible mapped questions");
  await anccMock.locator("#exitSession").click();
  await anccMock.locator("#backToSubjects").click();
  await anccMock.locator('[data-mode="mock"]').click();
  await anccMock.waitForFunction(()=>document.querySelector("#position")?.textContent==="1 / 175");
  assert.match(await anccMock.locator("#timer").textContent(),/210:00/);
  await anccMock.waitForTimeout(1200);
  assert.match(await anccMock.locator("#timer").textContent(),/209:59|209:58/,"ANCC mock timer counts down while the exam is active");
  assert.equal(await anccMock.locator("#examSelect").isDisabled(),true,"ANCC certification is locked during an active mock exam");
  const anccResult=await completeMockExam(anccMock,answerIndex,150,"ancc-fnp-bc");
  assert.equal(anccResult.total,175);
  assert.equal(anccResult.pretest,25);
  await anccMock.close();

  // AANPCB: complete all 150 items, verify 135 scored + 15 simulated pretest,
  // one intentionally incorrect scored response, exact score, and persisted progress.
  const aanMock=await context.newPage();
  await aanMock.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await waitForLoadedBank(aanMock,1093);
  await aanMock.locator("#examSelect").selectOption("aanpcb-fnp-c");
  await aanMock.locator('[data-mode="mock"]').click();
  await aanMock.waitForFunction(()=>document.querySelector("#position")?.textContent==="1 / 150");
  assert.match(await aanMock.locator("#timer").textContent(),/180:00/);
  assert.equal(await aanMock.locator("#examSelect").isDisabled(),true,"AANPCB certification is locked during an active mock exam");
  const aanResult=await completeMockExam(aanMock,answerIndex,135,"aanpcb-fnp-c");
  assert.equal(aanResult.total,150);
  assert.equal(aanResult.pretest,15);
  await aanMock.close();

  // AACN CMC: load its separate 1,030-question bank, clickable domain sections,
  // and 90-item mock with 75 scored and 15 simulated pretest items.
  const cmcPage=await context.newPage();
  await cmcPage.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await cmcPage.locator("#examSelect").waitFor({state:"visible"});
  const aanpcbAttemptsBeforeCmc=Number(await cmcPage.locator("#attemptCount").textContent());
  await cmcPage.locator("#examSelect").selectOption("cmc");
  await cmcPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="1030");
  assert.equal(await cmcPage.locator("#examSelect").inputValue(),"cmc");
  const cmcSections=cmcPage.locator("#categories .cat");
  assert.equal(await cmcSections.count(),4,"CMC subject browser displays all four blueprint domains");
  assert.equal(await cmcPage.locator("h2").filter({hasText:/content plan/i}).count(),0,"CMC content plan is removed");
  for(let index=0;index<await cmcSections.count();index++){
    await cmcSections.nth(index).click();
    assert.equal(await cmcPage.locator("#subjectDetail").isVisible(),true,"CMC domain opens a separate detail screen");
    await cmcPage.locator("#startSubject").click();
    const position=await cmcPage.locator("#position").textContent();
    assert.match(position,/^1 \/ \d+$/,"CMC domain starts only after Start is selected");
    assert.ok(Number(position.split("/")[1])>0,"CMC domain loads assigned questions");
    await cmcPage.locator("#exitSession").click();
    await cmcPage.locator("#backToSubjects").click();
  }
  await cmcSections.first().click();
  await cmcPage.locator("#startSubject").click();
  assert.equal(await cmcPage.locator("#position").textContent(),"1 / 207","CMC cardiovascular domain opens all assigned questions");
  assert.match(await cmcPage.locator("#modePill").textContent(),/Section Review/);
  await cmcPage.evaluate(()=>{
    document.querySelector("#questionArea")?.classList.remove("active");
    localStorage.removeItem("preped:fnp:v1:activeSession:cmc:section:cardiovascular");
    localStorage.removeItem("preped:fnp:v1:lastActiveSessionScope:cmc");
  });
  await cmcPage.goto(baseURL+"/fnp.html?preview=drafts&certification=cmc",{waitUntil:"networkidle"});
  await cmcPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="1030");
  const cmcAnswerIndex=await cmcPage.evaluate(async()=>{
    const out={};
    for(let n=1;n<=23;n++){
      const name="batch-"+String(n).padStart(3,"0")+".json";
      const response=await fetch("./content/cmc/batches/"+name);
      if(!response.ok)throw new Error("Missing CMC batch "+name);
      const batch=await response.json();
      const sourceQuestions=Array.isArray(batch)?batch:batch.questions;
      for(const question of sourceQuestions)out[question.id]=question.correctAnswer;
    }
    return out;
  });
  await cmcPage.locator('[data-mode="mock"]').click();
  await cmcPage.waitForFunction(()=>document.querySelector("#position")?.textContent==="1 / 90");
  assert.match(await cmcPage.locator("#timer").textContent(),/120:00/);
  const cmcResult=await completeMockExam(cmcPage,cmcAnswerIndex,75,"cmc");
  assert.equal(cmcResult.total,90);
  assert.equal(cmcResult.pretest,15);
  const cmcStored=await cmcPage.evaluate(()=>({
    attempts:JSON.parse(localStorage.getItem("preped:fnp:v1:progress:cmc")||'{"attempts":[]}').attempts,
    history:JSON.parse(localStorage.getItem("preped:fnp:v1:examHistory:cmc")||"[]")
  }));
  assert.equal(cmcStored.attempts.length,75,"only scored CMC mock responses are saved in the CMC namespace");
  assert.equal(cmcStored.history.length,1,"the completed CMC mock exam is saved to CMC history");
  assert.equal(cmcStored.history[0].examTotalItems,90);
  assert.equal(cmcStored.history[0].simulatedPretestItems,15);
  await cmcPage.locator("#examSelect").selectOption("aanpcb-fnp-c");
  await cmcPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="1093");
  assert.equal(Number(await cmcPage.locator("#attemptCount").textContent()),aanpcbAttemptsBeforeCmc,"switching to AANPCB preserves its own prior progress without importing AACN CMC attempts");
  await cmcPage.locator("#examSelect").selectOption("cmc");
  await cmcPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="1030");
  assert.equal(await cmcPage.locator("#attemptCount").textContent(),"75","switching back restores the separate AACN CMC progress");
  await cmcPage.close();

  // Barkley Prep: load its independent 553-question bank, clickable subjects,
  // and user-built practice session.
  const barkleyPage=await context.newPage();
  await barkleyPage.goto(baseURL+"/fnp.html?preview=drafts&certification=aanpcb-fnp-c",{waitUntil:"networkidle"});
  await barkleyPage.locator("#examSelect").waitFor({state:"visible"});
  const fnpAttemptsBeforeBarkley=Number(await barkleyPage.locator("#attemptCount").textContent());
  await barkleyPage.locator("#examSelect").selectOption("barkley-prep");
  await barkleyPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="553");
  assert.equal(await barkleyPage.locator("#examSelect").inputValue(),"barkley-prep");
  const barkleySections=barkleyPage.locator("#categories .cat");
  assert.equal(await barkleySections.count(),15,"Barkley subject browser displays all 15 subjects");
  assert.equal(await barkleyPage.locator("h2").filter({hasText:/content plan/i}).count(),0,"Barkley content plan is removed");
  for(let index=0;index<await barkleySections.count();index++){
    await barkleySections.nth(index).click();
    assert.equal(await barkleyPage.locator("#subjectDetail").isVisible(),true,"Barkley subject opens a separate detail screen");
    await barkleyPage.locator("#startSubject").click();
    const position=await barkleyPage.locator("#position").textContent();
    assert.match(position,/^1 \/ \d+$/,"Barkley subject starts only after Start is selected");
    assert.ok(Number(position.split("/")[1])>0,"Barkley subject loads assigned questions");
    await barkleyPage.locator("#exitSession").click();
    await barkleyPage.locator("#backToSubjects").click();
  }
  const barkleyCardio=barkleyPage.locator('#categories .cat[data-subject-id="cardiovascular"]');
  assert.equal(await barkleyCardio.count(),1);
  await barkleyCardio.click();
  await barkleyPage.locator("#startSubject").click();
  assert.equal(await barkleyPage.locator("#position").textContent(),"1 / 53","Barkley cardiovascular subject opens all 53 assigned questions");
  assert.match(await barkleyPage.locator("#modePill").textContent(),/Section Review/);
  await barkleyPage.evaluate(()=>{
    document.querySelector("#questionArea")?.classList.remove("active");
    localStorage.removeItem("preped:fnp:v1:activeSession:barkley-prep:section:cardiovascular");
    localStorage.removeItem("preped:fnp:v1:lastActiveSessionScope:barkley-prep");
  });
  await barkleyPage.goto(baseURL+"/fnp.html?preview=drafts&certification=barkley-prep",{waitUntil:"networkidle"});
  await barkleyPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="553");
  await barkleyPage.locator("#customCount").fill("10");
  await barkleyPage.locator("#customSubject").selectOption("cardiovascular");
  await barkleyPage.locator("#buildCustom").click();
  assert.equal(await barkleyPage.locator("#position").textContent(),"1 / 10");
  const barkleyAnswerIndex=await loadBarkleyAnswerIndex(barkleyPage);
  await barkleyPage.locator("#bookmark").click();
  await completeSession(barkleyPage,barkleyAnswerIndex);
  assert.equal(await barkleyPage.locator("#attemptCount").textContent(),"10","Barkley attempts are recorded in its own learner namespace");
  const barkleyStored=await barkleyPage.evaluate(()=>({
    attempts:JSON.parse(localStorage.getItem("preped:fnp:v1:progress:barkley-prep")||'{"attempts":[]}').attempts,
    history:JSON.parse(localStorage.getItem("preped:fnp:v1:examHistory:barkley-prep")||"[]")
  }));
  assert.equal(barkleyStored.attempts.length,10);
  assert.equal(barkleyStored.history.length,1);
  await barkleyPage.locator("#examSelect").selectOption("aanpcb-fnp-c");
  await barkleyPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="1093");
  assert.equal(Number(await barkleyPage.locator("#attemptCount").textContent()),fnpAttemptsBeforeBarkley,"Barkley attempts do not leak into AANPCB progress");
  await barkleyPage.locator("#examSelect").selectOption("barkley-prep");
  await barkleyPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="553");
  assert.equal(await barkleyPage.locator("#attemptCount").textContent(),"10","Barkley progress is restored independently");
  // Proportional Barkley mock exam: verify exactly 100 scored questions,
  // persistence after interruption, scoring, and exam-history metadata.
  await barkleyPage.reload({waitUntil:"networkidle"});
  await barkleyPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="553");
  assert.match(await barkleyPage.locator("#progressDetails").textContent(),/1 bookmarked/);
  await barkleyPage.locator('[data-mode="mock"]').click();
  await barkleyPage.waitForFunction(()=>document.querySelector("#position")?.textContent==="1 / 100");
  assert.match(await barkleyPage.locator("#timer").textContent(),/100:00/,"Barkley mock starts with a 100-minute timer");
  await barkleyPage.waitForTimeout(1200);
  assert.match(await barkleyPage.locator("#timer").textContent(),/99:59|99:58/,"Barkley mock timer counts down while the exam is active");
  assert.equal(await barkleyPage.locator("#examSelect").isDisabled(),true);
  assert.match(await barkleyPage.locator("#modePill").textContent(),/Mock Exam/);
  const barkleyStartingAttempts=Number(await barkleyPage.locator("#attemptCount").textContent());
  for(let index=0;index<100;index++){
    const questionId=await barkleyPage.locator("#stem").getAttribute("data-question-id");
    const correctId=barkleyAnswerIndex[questionId];
    const optionId=index===0
      ? await barkleyPage.locator(".option").evaluateAll((buttons,id)=>buttons.find(button=>button.dataset.optionId!==id)?.dataset.optionId,correctId)
      : correctId;
    await barkleyPage.locator('.option[data-option-id="'+optionId+'"]').click();
    await barkleyPage.locator("#submit").click();
    assert.equal(await barkleyPage.locator("#feedback.show").count(),0,"Barkley mock hides feedback until the test ends");
    assert.equal(await barkleyPage.locator(".option.correct").count(),0,"Barkley mock does not reveal the correct choice");
    assert.equal(Number(await barkleyPage.locator("#attemptCount").textContent()),barkleyStartingAttempts,"Barkley mock does not record a score during the exam");
    await barkleyPage.locator("#next").click();
  }
  await barkleyPage.locator("#results.show").waitFor();
  assert.match(await barkleyPage.locator("#resultSummary").textContent(),/^99 correct · 1 incorrect or unanswered · 99% across 100 scored questions/);
  assert.equal(Number(await barkleyPage.locator("#attemptCount").textContent()),barkleyStartingAttempts+100,"Barkley scores are saved after submission");
  await barkleyPage.locator("#reviewMockExam").click();
  assert.equal(await barkleyPage.locator("#feedback.show").count(),1,"Barkley answer explanations are available in post-exam review");
  assert.equal(await barkleyPage.locator(".option.correct").count(),1);
  while(await barkleyPage.locator("#questionArea.active").count())await barkleyPage.locator("#next").click();
  assert.equal(await barkleyPage.locator("#results.show").count(),1);
  const finalBarkley=await barkleyPage.evaluate(()=>({
    progress:JSON.parse(localStorage.getItem("preped:fnp:v1:progress:barkley-prep")||'{"attempts":[]}'),
    history:JSON.parse(localStorage.getItem("preped:fnp:v1:examHistory:barkley-prep")||"[]"),
    bookmarks:JSON.parse(localStorage.getItem("preped:fnp:v1:bookmarks:barkley-prep")||"[]")
  }));
  assert.equal(finalBarkley.progress.attempts.length,110,"all 100 mock items and the 10-item focused test are persisted");
  assert.equal(finalBarkley.history.length,2,"focused practice and completed Barkley mock exam are both in Barkley history");
  assert.equal(finalBarkley.history[1].isMockExam,true);
  assert.equal(finalBarkley.history[1].examTotalItems,100);
  assert.equal(finalBarkley.history[1].scoredItems,100);
  assert.equal(finalBarkley.history[1].simulatedPretestItems,0);
  assert.equal(finalBarkley.history[1].durationMinutes,100);
  assert.equal(finalBarkley.bookmarks.length,1);
  assert.equal(await barkleyPage.locator("#missedCount").textContent(),"1","the incorrect Barkley mock response is available for review");
  const barkleyBeforeReopen={
    attempts:await barkleyPage.locator("#attemptCount").textContent(),
    accuracy:await barkleyPage.locator("#accuracy").textContent(),
    missed:await barkleyPage.locator("#missedCount").textContent(),
    details:await barkleyPage.locator("#progressDetails").textContent()
  };
  await barkleyPage.close();
  const barkleyReopened=await context.newPage();
  await barkleyReopened.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await barkleyReopened.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="553");
  assert.equal(await barkleyReopened.locator("#examSelect").inputValue(),"barkley-prep","the selected Barkley certification is restored on app reopen");
  assert.equal(await barkleyReopened.locator("#attemptCount").textContent(),barkleyBeforeReopen.attempts,"Barkley attempt history survives closing and reopening the app");
  assert.equal(await barkleyReopened.locator("#accuracy").textContent(),barkleyBeforeReopen.accuracy);
  assert.equal(await barkleyReopened.locator("#missedCount").textContent(),barkleyBeforeReopen.missed);
  assert.equal(await barkleyReopened.locator("#progressDetails").textContent(),barkleyBeforeReopen.details);
  // Starting a fresh Barkley mock after completion must create a new exam and persist it.
  await barkleyReopened.locator('[data-mode="mock"]').click();
  await barkleyReopened.waitForFunction(()=>document.querySelector("#position")?.textContent==="1 / 100");
  const restartedAt=await barkleyReopened.evaluate(()=>JSON.parse(localStorage.getItem("preped:fnp:v1:activeSession:barkley-prep")).startedAt);
  await barkleyReopened.close();
  const restartedBarkley=await context.newPage();
  await restartedBarkley.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await restartedBarkley.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="553");
  assert.equal(await restartedBarkley.locator("#examSelect").inputValue(),"barkley-prep");
  assert.equal(await restartedBarkley.locator("#questionArea.active").count(),0,"reopening the app starts on the main page, not inside the prior mock exam");
  assert.equal(await restartedBarkley.evaluate(()=>JSON.parse(localStorage.getItem("preped:fnp:v1:activeSession:barkley-prep")).startedAt),restartedAt,"the interrupted mock data remains saved locally");
  await restartedBarkley.close();

  // Mobile layout remains usable without horizontal overflow.
  const mobile=await context.newPage();
  await mobile.setViewportSize({width:390,height:844});
  await mobile.goto(baseURL+"/fnp.html?preview=drafts&certification=aanpcb-fnp-c",{waitUntil:"networkidle"});
  await waitForLoadedBank(mobile,1093);
  await exposeLearnerForUnauthenticatedRegression(mobile);
  await mobile.locator('[data-mode="quick"]').click();
  const dimensions=await mobile.evaluate(()=>({
    viewport:document.documentElement.clientWidth,
    document:document.documentElement.scrollWidth,
    overflowing:[...document.querySelectorAll("body *")].map(el=>({tag:el.tagName,id:el.id,className:typeof el.className==="string"?el.className:"",text:(el.innerText||"").slice(0,90),left:Math.round(el.getBoundingClientRect().left),right:Math.round(el.getBoundingClientRect().right),width:Math.round(el.getBoundingClientRect().width),scrollWidth:el.scrollWidth,clientWidth:el.clientWidth})).filter(el=>el.right>391||el.left<0||el.scrollWidth>el.clientWidth+2).slice(0,30)
  }));
  assert.ok(dimensions.document<=dimensions.viewport+1,"mobile layout should not overflow horizontally: "+JSON.stringify(dimensions));

  // Close and relaunch Chromium with the same user-data profile to verify browser-restart persistence.
  const profilePath="/tmp/preped-browser-restart-"+process.pid;
  let persistentContext=await chromium.launchPersistentContext(profilePath,{headless:true,viewport:{width:1365,height:900}});
  let persistentPage=await persistentContext.newPage();
  await persistentPage.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await persistentPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent!=="");
  await exposeLearnerForUnauthenticatedRegression(persistentPage);
  await persistentPage.locator('[data-mode="quick"]').click();
  await answerCurrent(persistentPage,answerIndex);
  await persistentContext.close();
  persistentContext=await chromium.launchPersistentContext(profilePath,{headless:true,viewport:{width:1365,height:900}});
  persistentPage=persistentContext.pages()[0]||await persistentContext.newPage();
  await persistentPage.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await exposeLearnerForUnauthenticatedRegression(persistentPage);
  await persistentPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent!=="");
  assert.equal(await persistentPage.locator("#questionArea.active").count(),0,"a full browser restart opens the main study page");
  assert.ok(await persistentPage.evaluate(()=>localStorage.getItem("preped:fnp:v1:activeSession:aanpcb-fnp-c")),"the interrupted Quick 10 remains saved across browser restart");
  assert.ok(Number(await persistentPage.locator("#attemptCount").textContent())>0,"completed-answer progress survives a full Chromium process restart");
  const persistentSections=persistentPage.locator("#categories .cat");
  await persistentSections.first().click();
  await persistentPage.locator("#startSubject").click();
  await persistentPage.locator("#next").click();
  assert.equal(await persistentPage.locator("#position").textContent(),"2 / 129","section session reaches the saved second cardiovascular item");
  await persistentContext.close();
  persistentContext=await chromium.launchPersistentContext(profilePath,{headless:true,viewport:{width:1365,height:900}});
  persistentPage=persistentContext.pages()[0]||await persistentContext.newPage();
  await persistentPage.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await exposeLearnerForUnauthenticatedRegression(persistentPage);
  await persistentPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent!=="");
  assert.equal(await persistentPage.locator("#questionArea.active").count(),0,"reopening after a section review returns to the main page");
  await persistentPage.locator("#categories .cat").first().click();
  await persistentPage.locator("#startSubject").click();
  assert.equal(await persistentPage.locator("#position").textContent(),"2 / 129","the learner can explicitly resume the saved section after reopening");
  await persistentContext.close();
  await rm(profilePath,{recursive:true,force:true});

  // Standard FNP mode exposes reviewed questions and excludes pending/draft items.
  const release=await context.newPage();
  await release.goto(baseURL+"/fnp.html?certification=aanpcb-fnp-c",{waitUntil:"networkidle"});
  await release.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="1093");
  if(await release.locator("#questionArea.active").count()){await release.locator("#exitSession").click();if(await release.locator("#subjectDetail").isVisible())await release.locator("#backToSubjects").click();}
  assert.equal(await release.locator("#status").count(),0,"no certification status banner is rendered");
  assert.equal(await release.locator("#bankCount").textContent(),"1093","standard FNP mode loads all 1,090 clinically reviewed questions");
  assert.equal(await release.locator("#categories .cat b:not(.subject-progress)").count(),0,"subject browser does not show content-plan target/actual counts");
  assert.equal(await release.locator("h2").filter({hasText:/content plan/i}).count(),0,"FNP content plan is removed in standard learner mode");
  await release.locator('[data-mode="quick"]').click();
  await release.locator("#position").waitFor();
  await completeSession(release,answerIndex,{wrongAt:0});

  // Standard CMC mode exposes the 1,030 evidence-based questions.
  const cmcRelease=await context.newPage();
  await cmcRelease.goto(baseURL+"/fnp.html?certification=cmc",{waitUntil:"networkidle"});
  await cmcRelease.waitForFunction(()=>document.querySelector("#bankCount")?.textContent==="1030");
  if(await cmcRelease.locator("#questionArea.active").count()){await cmcRelease.locator("#exitSession").click();if(await cmcRelease.locator("#subjectDetail").isVisible())await cmcRelease.locator("#backToSubjects").click();}
  assert.equal(await cmcRelease.locator("#examSelect").inputValue(),"cmc");
  await cmcRelease.locator('[data-mode="quick"]').click();
  await cmcRelease.locator("#position").waitFor();
  await completeSession(cmcRelease,cmcAnswerIndex,{wrongAt:0});

  // Signing out while inside a quiz and signing back in must land on home,
  // not restore the hidden question view from before logout.
  const authCheck=await context.newPage();
  await authCheck.goto(baseURL+"/fnp.html?preview=drafts&certification=aanpcb-fnp-c",{waitUntil:"networkidle"});
  await waitForLoadedBank(authCheck,1093);
  await authCheck.locator('[data-mode="quick"]').click();
  await answerCurrent(authCheck,answerIndex);
  await authCheck.locator("#next").click();
  assert.equal(await authCheck.locator("#position").textContent(),"2 / 10");
  await authCheck.locator("#accountOpen").click();
  await authCheck.locator("#signOut").click();
  await authCheck.locator("#authUsername").fill("e2e_learner");
  await authCheck.locator("#authPassword").fill("valid-password-123");
  await authCheck.locator("#authSubmit").click();
  await authCheck.locator("#authDialog").waitFor({state:"hidden"});
  await authCheck.waitForFunction(()=>document.querySelector("#authGate")?.hidden===true);
  assert.equal(await authCheck.locator("#questionArea.active").count(),0,"sign-in always returns to the main study page");
  assert.equal(await authCheck.locator("#homeHero").isVisible(),true,"the home page is visible after sign-in");
  assert.ok(await authCheck.evaluate(()=>localStorage.getItem("preped:fnp:v1:activeSession:aanpcb-fnp-c")),"the interrupted session remains saved after signing in");
  await authCheck.locator('[data-mode="quick"]').click();
  await answerCurrent(authCheck,answerIndex);
  await authCheck.locator("#next").click();
  await authCheck.evaluate(()=>window.__prepedTestAuthEvent?.("TOKEN_REFRESHED"));
  assert.equal(await authCheck.locator("#position").textContent(),"2 / 10","routine auth token refreshes do not kick an active learner back to home");
  await authCheck.close();

  assert.deepEqual(pageErrors,[],"the application should not throw browser runtime errors");
} finally {
  await browser.close();
}

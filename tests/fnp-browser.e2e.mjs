import assert from "node:assert/strict";
import { rm } from "node:fs/promises";
import { chromium } from "playwright";

const baseURL=process.env.PREPED_URL||"http://127.0.0.1:4173";
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1365,height:900}});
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
    return Object.fromEntries(files.flat().map(question=>[question.stem,question.correctOptionId]));
  });
}

async function answerCurrent(targetPage,answerIndex,{wrong=false}={}){
  const stem=await targetPage.locator("#stem").textContent();
  const correctId=answerIndex[stem];
  assert.ok(correctId,"question stem must resolve to its source answer key");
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

async function completeRemainingSession(targetPage,answerIndex){
  while(await targetPage.locator("#questionArea.active").count()){
    const submitted=await targetPage.locator("#feedback.show").count();
    if(!submitted)await answerCurrent(targetPage,answerIndex);
    await targetPage.locator("#next").click();
    if(await targetPage.locator("#results.show").count())break;
  }
  await targetPage.locator("#results.show").waitFor();
}

async function completeMockExam(targetPage,answerIndex,expectedScored){
  const total=Number((await targetPage.locator("#position").textContent()).split("/")[1]?.trim());
  assert.ok(total>expectedScored,"mock exam includes scored and simulated-pretest items");
  let scored=0,pretest=0,wrongUsed=false;
  const startingAttempts=Number(await targetPage.locator("#attemptCount").textContent());
  const startingStoredAttempts=await targetPage.evaluate(()=>JSON.parse(localStorage.getItem("preped:fnp:v1:progress")||'{"attempts":[]}').attempts.length);
  for(let index=0;index<total;index++){
    const isPretest=(await targetPage.locator("#modePill").textContent()).includes("SIMULATED PRETEST");
    if(isPretest)pretest++;else scored++;
    const intentionallyWrong=!isPretest&&!wrongUsed;
    const heading=await answerCurrent(targetPage,answerIndex,{wrong:intentionallyWrong});
    if(intentionallyWrong){assert.match(heading,/Not quite/);wrongUsed=true;}
    else assert.equal(heading,"Correct");
    await targetPage.locator("#next").click();
    if(index===total-1)await targetPage.locator("#results.show").waitFor();
  }
  assert.equal(scored,expectedScored,"the full mock contains the blueprint's scored-item count");
  assert.ok(pretest>0,"simulated-pretest items are present");
  assert.ok(wrongUsed,"one scored response was deliberately incorrect");
  const expectedPercent=Math.round((expectedScored-1)/expectedScored*1000)/10;
  const summary=await targetPage.locator("#resultSummary").textContent();
  assert.match(summary,new RegExp("^"+(expectedScored-1)+" correct · 1 incorrect or unanswered · "+expectedPercent+"% across "+expectedScored+" scored questions"));
  assert.equal(Number(await targetPage.locator("#attemptCount").textContent()),startingAttempts+expectedScored,
    "only scored mock items are written to learner progress; simulated-pretest items are excluded");
  assert.equal(await targetPage.locator("#examSelect").isDisabled(),false,"certification unlocks after mock completion");
  const stored=await targetPage.evaluate(()=>JSON.parse(localStorage.getItem("preped:fnp:v1:progress")||'{"attempts":[]}'));
  assert.equal(stored.attempts.length,startingStoredAttempts+expectedScored,"every scored mock response is persisted and pretest items are excluded");
  return {total,scored,pretest,summary};
}

try{
  await page.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await page.waitForFunction(()=>document.querySelector("#status")?.textContent.includes("DEVELOPMENT PREVIEW"));
  const actual=Number(await page.locator("#bankCount").textContent());
  const expected=await page.evaluate(async()=>{
    const metadata=await(await fetch("./data/fnp/metadata.json")).json();
    return metadata.categories.reduce((sum,category)=>sum+category.authoredCount,0);
  });
  assert.equal(actual,expected,"all authored FNP questions load in the development preview");
  assert.ok(actual>=1);
  const answerIndex=await loadAnswerIndex(page);
  const presetIds=await page.locator("[data-preset-id]").evaluateAll(nodes=>nodes.map(node=>node.dataset.presetId));
  assert.equal(presetIds.length,36,"the focused test catalog exposes 36 distinct options");
  for(const presetId of presetIds){
    await page.locator('[data-preset-id="'+presetId+'"]').click();
    await page.locator("#questionArea.active").waitFor();
    const total=Number((await page.locator("#position").textContent()).split("/")[1]?.trim());
    assert.ok(total>0,presetId+" must start a non-empty test");
    assert.ok((await page.locator("#modePill").textContent()).trim(),presetId+" must set a visible test title");
  }
  await page.locator('[data-preset-id="domain:aanpcb-fnp-c:assess"]').click();
  assert.equal(await page.locator("#examSelect").inputValue(),"aanpcb-fnp-c","AANPCB domain presets select the AANPCB certification");
  await page.locator('[data-preset-id="domain:ancc-fnp-bc:implementation"]').click();
  assert.equal(await page.locator("#examSelect").inputValue(),"ancc-fnp-bc","ANCC domain presets select the ANCC certification");
  await page.locator('[data-preset-id="domain:aanpcb-fnp-c:assess"]').click();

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
    const raw=localStorage.getItem("preped:fnp:v1:progress");
    return raw?JSON.parse(raw):{};
  });
  assert.equal(saved.attempts.length,10,"each answered question is persisted");

  // Reload: progress and bookmark state must survive.
  await page.reload({waitUntil:"networkidle"});
  await page.waitForFunction(()=>document.querySelector("#status")?.textContent.includes("DEVELOPMENT PREVIEW"));
  assert.equal(await page.locator("#attemptCount").textContent(),"10","progress survives a real browser reload");
  assert.match(await page.locator("#progressDetails").textContent(),/1 bookmarked/,"bookmarks survive a real browser reload");

  // Interrupt a partially completed Quick 10, reload the app, and resume at the same question.
  await page.locator('[data-mode="quick"]').click();
  await answerCurrent(page,answerIndex);
  await page.locator("#next").click();
  assert.equal(await page.locator("#position").textContent(),"2 / 10");
  await page.reload({waitUntil:"networkidle"});
  await page.locator("#questionArea.active").waitFor();
  assert.equal(await page.locator("#position").textContent(),"2 / 10","interrupted session resumes at its saved question");
  assert.match(await page.locator("#modePill").textContent(),/Quick 10/,"interrupted session restores its study mode");
  await completeRemainingSession(page,answerIndex);
  await resetSession(page);

  // Missed Questions: the deliberately missed item appears and leaves the list after a correct retry.
  await page.locator('[data-mode="missed"]').click();
  assert.equal(await page.locator("#position").textContent(),"1 / 1");
  await completeSession(page,answerIndex);
  assert.equal(await page.locator("#missedCount").textContent(),"0","a missed question clears after its latest attempt is correct");
  await resetSession(page);

  // Bookmarks and Question of the Day.
  await page.locator('[data-mode="bookmarks"]').click();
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
  await reopened.waitForFunction(()=>document.querySelector("#status")?.textContent.includes("DEVELOPMENT PREVIEW"));
  assert.equal(await reopened.locator("#attemptCount").textContent(),progressBeforeReopen.attempts,"all study-mode progress survives closing and reopening the app page");
  assert.equal(await reopened.locator("#accuracy").textContent(),progressBeforeReopen.accuracy,"saved score accuracy is restored after reopening");
  assert.equal(await reopened.locator("#missedCount").textContent(),progressBeforeReopen.missed,"missed-question state is restored after reopening");
  assert.equal(await reopened.locator("#progressDetails").textContent(),progressBeforeReopen.details,"progress detail summary is restored after reopening");
  await reopened.close();

  // ANCC: complete all 175 items, verify 150 scored + 25 simulated pretest,
  // one intentionally incorrect scored response, exact score, and persisted progress.
  const anccMock=await context.newPage();
  await anccMock.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await anccMock.waitForFunction(()=>document.querySelector("#status")?.textContent.includes("DEVELOPMENT PREVIEW"));
  await anccMock.locator("#examSelect").selectOption("ancc-fnp-bc");
  await anccMock.locator('[data-mode="mock"]').click();
  await anccMock.waitForFunction(()=>document.querySelector("#position")?.textContent==="1 / 175");
  assert.match(await anccMock.locator("#timer").textContent(),/210:00/);
  await anccMock.waitForTimeout(1200);
  assert.match(await anccMock.locator("#timer").textContent(),/209:59|209:58/,"ANCC mock timer counts down while the exam is active");
  assert.equal(await anccMock.locator("#examSelect").isDisabled(),true,"ANCC certification is locked during an active mock exam");
  const anccResult=await completeMockExam(anccMock,answerIndex,150);
  assert.equal(anccResult.total,175);
  assert.equal(anccResult.pretest,25);
  await anccMock.close();

  // AANPCB: complete all 150 items, verify 135 scored + 15 simulated pretest,
  // one intentionally incorrect scored response, exact score, and persisted progress.
  const aanMock=await context.newPage();
  await aanMock.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await aanMock.waitForFunction(()=>document.querySelector("#status")?.textContent.includes("DEVELOPMENT PREVIEW"));
  await aanMock.locator("#examSelect").selectOption("aanpcb-fnp-c");
  await aanMock.locator('[data-mode="mock"]').click();
  await aanMock.waitForFunction(()=>document.querySelector("#position")?.textContent==="1 / 150");
  assert.match(await aanMock.locator("#timer").textContent(),/180:00/);
  assert.equal(await aanMock.locator("#examSelect").isDisabled(),true,"AANPCB certification is locked during an active mock exam");
  const aanResult=await completeMockExam(aanMock,answerIndex,135);
  assert.equal(aanResult.total,150);
  assert.equal(aanResult.pretest,15);
  await aanMock.close();

  // Mobile layout remains usable without horizontal overflow.
  const mobile=await context.newPage();
  await mobile.setViewportSize({width:390,height:844});
  await mobile.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await mobile.waitForFunction(()=>document.querySelector("#status")?.textContent.includes("DEVELOPMENT PREVIEW"));
  await mobile.locator('[data-mode="quick"]').click();
  const dimensions=await mobile.evaluate(()=>({
    viewport:document.documentElement.clientWidth,
    document:document.documentElement.scrollWidth
  }));
  assert.ok(dimensions.document<=dimensions.viewport+1,"mobile layout should not overflow horizontally: "+JSON.stringify(dimensions));

  // Close and relaunch Chromium with the same user-data profile to verify browser-restart persistence.
  const profilePath="/tmp/preped-browser-restart-"+process.pid;
  let persistentContext=await chromium.launchPersistentContext(profilePath,{headless:true,viewport:{width:1365,height:900}});
  let persistentPage=await persistentContext.newPage();
  await persistentPage.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await persistentPage.waitForFunction(()=>document.querySelector("#bankCount")?.textContent!=="");
  await persistentPage.locator('[data-mode="quick"]').click();
  await answerCurrent(persistentPage,answerIndex);
  await persistentContext.close();
  persistentContext=await chromium.launchPersistentContext(profilePath,{headless:true,viewport:{width:1365,height:900}});
  persistentPage=persistentContext.pages()[0]||await persistentContext.newPage();
  await persistentPage.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await persistentPage.locator("#questionArea.active").waitFor();
  assert.equal(await persistentPage.locator("#position").textContent(),"1 / 10","active session survives a full Chromium process restart");
  assert.match(await persistentPage.locator("#modePill").textContent(),/Quick 10/,"study mode survives a full Chromium process restart");
  assert.ok(Number(await persistentPage.locator("#attemptCount").textContent())>0,"completed-answer progress survives a full Chromium process restart");
  await persistentContext.close();
  await rm(profilePath,{recursive:true,force:true});

  // Release mode must never expose draft questions.
  const release=await context.newPage();
  await release.goto(baseURL+"/fnp.html",{waitUntil:"networkidle"});
  await release.waitForFunction(()=>document.querySelector("#status")?.textContent.includes("none are approved for release yet"));
  assert.equal(await release.locator("#bankCount").textContent(),"0","draft questions are excluded from release mode");

  // The main certification-library shell still initializes after its CSS and
  // application logic are loaded from their extracted asset files.
  const library=await context.newPage();
  await library.goto(baseURL+"/index.html",{waitUntil:"networkidle"});
  assert.ok(await library.locator("#homeModes .mode").count()>0,"main library home modes render");
  assert.ok(await library.locator("#allModes .mode").count()>0,"full study-mode catalog renders");
  await library.locator('[data-page="library"]').first().click();
  assert.ok(await library.locator("#library").evaluate(node=>node.classList.contains("active")),
    "main library navigation remains functional");
  await library.locator("#examSearch").fill("FNP");
  assert.ok(await library.locator("#examList .exam").count()>0,"main library exam search renders results");
  await library.close();

  assert.deepEqual(pageErrors,[],"the application should not throw browser runtime errors");
} finally {
  await browser.close();
}

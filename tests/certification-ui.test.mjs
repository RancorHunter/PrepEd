import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("the shared certification selector exposes all five separate PrepEd options",async()=>{
  const html=await readFile(new URL("../fnp.html",import.meta.url),"utf8");
  assert.match(html,/<option value="aanpcb-fnp-c">AANPCB FNP-C<\/option>/);
  assert.match(html,/<option value="ancc-fnp-bc">ANCC FNP-BC<\/option>/);
  assert.match(html,/<option value="barkley-prep">Barkley Prep<\/option>/);
  assert.match(html,/<option value="cmc">AACN CMC<\/option>/);
  assert.match(html,/<option value="pance">PANCE<\/option>/);
  const modes=[...html.matchAll(/data-mode="([^"]+)"/g)].map(match=>match[1]);
  assert.deepEqual(modes,["daily","quick","timed","missed","weakest","custom","level","mock","concept"]);
  assert.match(html,/id="reviewBookmarks"/);
  assert.doesNotMatch(html,/presetHeading|presetTests|36 focused test options/);
  assert.doesNotMatch(html,/id="contentPlanTitle"|id="contentPlanNote"/,"the old content-plan panel is removed");
  assert.match(html,/id="subjectBrowser"/);
  assert.match(html,/id="subjectDetail"/);
  assert.match(html,/id="startSubject"/);
  assert.doesNotMatch(html,/class="footnote"/,"the repeated certification-wide disclaimer footer is removed");
  assert.doesNotMatch(html,/id="status"/,"certification load and draft-status banners are removed");
  assert.match(html,/id="authDialog"/);
  assert.match(html,/id="authUsername"/);
  assert.match(html,/id="authPassword"/);
  assert.match(html,/No email address is required/);
  assert.match(html,/id="authGate"/);
  assert.match(html,/id="learnerApp" hidden/);
  assert.match(html,/id="learnerHeaderControls"[^>]*hidden/);
  assert.doesNotMatch(html,/id="authEmail"|Sign in with email|magic link/i);
});

test("the shared runtime loads Barkley separately and scopes learner state",async()=>{
  const app=await readFile(new URL("../js/fnp-app.js",import.meta.url),"utf8");
  assert.ok(app.includes("if(config.blueprintPath)state.blueprints[config.id]=await jsonFile(config.blueprintPath);"));
  assert.ok(app.includes("if(config.id===state.examId&&config.loadQuestionBank)state.banks[config.id]=await config.loadQuestionBank();"));
  assert.match(app,/barkleySubjectCategories/);
  assert.match(app,/Mock Exam · 100 Questions/);
  assert.match(app,/activeSessionKey\(state\.examId,scope\)/);
  assert.match(app,/lastActiveSessionScopeKey\(state\.examId\)/);
  assert.match(app,/if\(restoreActiveSession\(scope\)\)return;/,"a learner can explicitly resume a saved subject session after choosing that subject");
  assert.doesNotMatch(app,/restoreMostRecentActiveSession/,"page initialization must not force-restore the previous study session");
  assert.match(app,/if\(nextUserId&&nextUserId!==activeAuthUserId\)returnToHome\(\)/,"a new authenticated user returns to home without disrupting token refreshes");
  assert.match(app,/function returnToHome\(\)/,"the app has an explicit home reset for login");
  assert.match(app,/recordSessionResult\(state\.examId/);
  assert.match(app,/getBookmarkedQuestionIds\(state\.examId\)/);
});

test("the application root opens the shared certification experience",async()=>{
  const root=await readFile(new URL("../index.html",import.meta.url),"utf8");
  assert.match(root,/location\.replace\("\.\/fnp\.html"\)/);
});

test("PANCE mock exam exposes tutorial and shared-break controls",async()=>{
  const html=await readFile(new URL("../fnp.html",import.meta.url),"utf8");
  const app=await readFile(new URL("../js/fnp-app.js",import.meta.url),"utf8");
  assert.match(html,/id="panceTutorial"/);
  assert.match(html,/id="panceStartBlock"/);
  assert.match(html,/id="panceBreak"/);
  assert.match(html,/id="panceContinue"/);
  assert.match(app,/startTimer\(15\*60\)/);
  assert.match(app,/startTimer\(60\*60\)/);
  assert.match(app,/45\*60/);
});

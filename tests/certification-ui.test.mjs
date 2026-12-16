import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
test("the shared certification application exposes CMC alongside both FNP certifications",async()=>{
  const html=await readFile(new URL("../fnp.html",import.meta.url),"utf8");
  assert.match(html,/<option value="aanpcb-fnp-c">/);
  assert.match(html,/<option value="ancc-fnp-bc">/);
  assert.match(html,/<option value="cmc">Barkley Prep · AACN CMC<\/option>/);
  assert.match(html,/id="presetHeading"/);
  assert.match(html,/id="contentPlanTitle"/);
});
test("the shared runtime loads CMC, supports its blueprint, and scopes learner state",async()=>{
  const app=await readFile(new URL("../js/fnp-app.js",import.meta.url),"utf8");
  assert.ok(app.includes("if(config.id===state.examId&&config.loadQuestionBank)state.banks[config.id]=await config.loadQuestionBank();"));
  assert.match(app,/buildMockExam\(state\.questions,state\.blueprints\[state\.examId\]/);
  assert.match(app,/activeSessionKey\(state\.examId\)/);
  assert.match(app,/recordSessionResult\(state\.examId/);
  assert.match(app,/getBookmarkedQuestionIds\(state\.examId\)/);
});

test("the application root opens the shared certification experience",async()=>{
  const root=await readFile(new URL("../index.html",import.meta.url),"utf8");
  assert.match(root,/location\.replace\("\.\/fnp\.html"\)/);
});

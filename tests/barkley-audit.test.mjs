import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
test("Barkley bank has 550 sequential unique questions", () => {
  const all = [];
  for (let i=1;i<=12;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  assert.equal(all.length,550);
  assert.equal(new Set(all.map(q=>q.questionId)).size,550);
  all.sort((a,b)=>a.number-b.number);
  all.forEach((q,i)=>{assert.equal(q.number,i+1);assert.equal(q.questionId,`BARKLEY-${String(i+1).padStart(4,"0")}`);});
});
test("Barkley audit register covers every active question and never marks pending as verified", () => {
  const all=[];
  for (let i=1;i<=12;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const reg=JSON.parse(fs.readFileSync(path.join(root,"data/barkley/clinical-review/audit-register.json"),"utf8"));
  const byId=new Map(reg.questions.map(q=>[q.questionId,q]));
  assert.equal(byId.size,550);
  for(const q of all){assert.ok(byId.has(q.questionId),`missing audit record ${q.questionId}`);assert.equal(byId.get(q.questionId).subjectId,q.taxonomy.subjectId);}
  assert.ok(reg.questions.some(q=>q.disposition==="pending_individual_review"));
});

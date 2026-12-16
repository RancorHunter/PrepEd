import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { scoreAttempt } from "../js/question-engine.js";
import { buildMockExam } from "../js/exam-engine.js";

const root=new URL("../",import.meta.url);
async function json(path){return JSON.parse(await readFile(new URL(path,root),"utf8"));}
async function bank(){
  const metadata=await json("data/fnp/metadata.json");
  const groups=await Promise.all(metadata.categories.map(category=>json(category.file)));
  return groups.flat();
}
const previewStatuses=["draft","pending_clinical_review","needs_revision","clinically_reviewed","approved_for_release"];

test("scoring counts unanswered items as incorrect and uses the full denominator",()=>{
  const questions=[
    {questionId:"q1",correctOptionId:"A"},
    {questionId:"q2",correctOptionId:"B"},
    {questionId:"q3",correctOptionId:"C"}
  ];
  const result=scoreAttempt(questions,{q1:"A",q2:"D"});
  assert.deepEqual({total:result.total,correct:result.correct,incorrect:result.incorrect,percent:result.percent},
    {total:3,correct:1,incorrect:2,percent:33.3});
  assert.equal(result.outcomes[2].selectedOptionId,null);
  assert.equal(result.outcomes[2].correct,false);
});

test("an entirely unanswered session scores zero and records every item as unanswered",()=>{
  const questions=[{questionId:"q1",correctOptionId:"A"},{questionId:"q2",correctOptionId:"B"}];
  const result=scoreAttempt(questions,{});
  assert.deepEqual({total:result.total,correct:result.correct,incorrect:result.incorrect,percent:result.percent},
    {total:2,correct:0,incorrect:2,percent:0});
  assert.ok(result.outcomes.every(outcome=>outcome.selectedOptionId===null&&!outcome.correct));
});

test("AANPCB full mock matches exact scored domain and age-group blueprint marginals",async()=>{
  const [questions,blueprint]=await Promise.all([bank(),json("data/fnp/blueprints/aanpcb-fnp-c.json")]);
  const mock=buildMockExam(questions,blueprint,{reviewStatuses:previewStatuses,random:()=>0.37});
  const scored=mock.items.filter(item=>item.scoring==="scored");
  assert.equal(mock.items.length,150);
  assert.equal(scored.length,135);
  assert.equal(mock.items.filter(item=>item.scoring==="simulated-pretest").length,15);
  const domains=Object.fromEntries(blueprint.domains.map(domain=>[domain.id,0]));
  const ages=Object.fromEntries(blueprint.ageDistribution.map(age=>[age.id,0]));
  for(const item of scored){
    const question=item.question;
    domains[question.examMappings.aanpcbFnpC.practiceDomain]++;
    const matching=(question.taxonomy.ageGroups||[]).filter(age=>Object.hasOwn(ages,age));
    assert.equal(matching.length,1,"every selected AANPCB scored item has exactly one blueprint age-group tag");
    ages[matching[0]]++;
  }
  assert.deepEqual(domains,Object.fromEntries(blueprint.domains.map(domain=>[domain.id,domain.scoredItems])));
  assert.deepEqual(ages,Object.fromEntries(blueprint.ageDistribution.map(age=>[age.id,age.scoredItems])));
});

test("ANCC full mock matches exact scored domain quotas and uses only published age classifications",async()=>{
  const [questions,blueprint]=await Promise.all([bank(),json("data/fnp/blueprints/ancc-fnp-bc.json")]);
  const mock=buildMockExam(questions,blueprint,{reviewStatuses:previewStatuses,random:()=>0.61});
  const scored=mock.items.filter(item=>item.scoring==="scored");
  assert.equal(mock.items.length,175);
  assert.equal(scored.length,150);
  assert.equal(mock.items.filter(item=>item.scoring==="simulated-pretest").length,25);
  const domains=Object.fromEntries(blueprint.domains.map(domain=>[domain.id,0]));
  const aanBlueprint=await json("data/fnp/blueprints/aanpcb-fnp-c.json");
  const allowedAges=new Set([...blueprint.secondaryClassifications.ageGroups,...aanBlueprint.ageDistribution.map(age=>age.id),"preschool","school-age","adult","frail-elderly"]);
  const observedAnccAges=new Set();
  for(const item of scored){
    const question=item.question;
    domains[question.examMappings.anccFnpBc.contentDomain]++;
    for(const age of question.taxonomy.ageGroups||[]){
      assert.ok(allowedAges.has(age),"shared taxonomy age tags must be recognized by at least one published certification age classification: "+age);
      if(blueprint.secondaryClassifications.ageGroups.includes(age))observedAnccAges.add(age);
    }
  }
  assert.deepEqual(domains,Object.fromEntries(blueprint.domains.map(domain=>[domain.id,domain.scoredItems])));
  assert.ok(observedAnccAges.size>0,"scored items include age groups named in the ANCC secondary classifications");
});

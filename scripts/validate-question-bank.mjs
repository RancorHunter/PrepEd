import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8"));
const errors=[],metadata=read("data/fnp/metadata.json"),questions=read("data/fnp/questions.json");
const categories=new Map(metadata.categories.map(c=>[c.id,c])),counts=new Map(metadata.categories.map(c=>[c.id,0]));
const ids=new Set(),stems=new Map(),contentFingerprints=new Map(),statuses=new Set(metadata.reviewStatuses);
const aanpcbDomains=["assess","diagnose","plan","evaluate"],anccDomains=["assessment","diagnosis","planning","implementation","evaluation"];
if(!Array.isArray(questions))errors.push("Master question bank must be an array.");
if(metadata.masterQuestionFile!=="data/fnp/questions.json")errors.push("Metadata must point to the authoritative master JSON.");
if(metadata.categories.length!==13)errors.push("Exactly 13 categories are required.");
if(metadata.initialMilestoneCount!==1000||metadata.maximumQuestionCount!==null)errors.push("Initial milestone/uncapped expansion policy is inconsistent.");
if(!fs.existsSync(path.join(root,metadata.schema)))errors.push("Question schema is missing.");
for(const q of questions){
 const id=q.questionId??"(missing)",cat=q.taxonomy?.subjectId;
 if(!/^FNP-[A-Z0-9-]+-[0-9]{4}$/.test(id)||ids.has(id))errors.push("Missing, malformed, or duplicate ID: "+id);ids.add(id);
 if(!categories.has(cat))errors.push(id+": unknown category "+cat);else counts.set(cat,counts.get(cat)+1);
 const stem=(q.stem??"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
 if(stem.length<20)errors.push(id+": missing/short stem.");if(stems.has(stem))errors.push("Duplicate stem: "+id+" / "+stems.get(stem));stems.set(stem,id);
 const opts=q.options??[];
 if(opts.length!==4||new Set(opts.map(o=>o.id)).size!==4||!["A","B","C","D"].every(x=>opts.some(o=>o.id===x&&o.text?.trim())))errors.push(id+": requires four distinct A-D options.");
 const contentFingerprint=JSON.stringify({stem,options:opts.map(o=>String(o.text??"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()).sort(),correctOptionId:q.correctOptionId,rationale:JSON.stringify(q.rationale??{}).toLowerCase().replace(/\\s+/g," ").trim()});
 if(contentFingerprints.has(contentFingerprint))errors.push("Duplicate full question content: "+id+" / "+contentFingerprints.get(contentFingerprint));
 contentFingerprints.set(contentFingerprint,id);
 if(!["A","B","C","D"].includes(q.correctOptionId))errors.push(id+": invalid answer key.");
 const wrong=["A","B","C","D"].filter(x=>x!==q.correctOptionId),ds=q.rationale?.distractors??[];
 if(!q.rationale?.correctAnswer||ds.length!==3||new Set(ds.map(d=>d.optionId)).size!==3||wrong.some(x=>!ds.some(d=>d.optionId===x&&d.whyIncorrect)))errors.push(id+": incomplete correct/distractor rationale.");
 if(!q.clinicalPearl||q.clinicalPearl.length<10)errors.push(id+": missing clinical pearl.");
 if(!q.references?.length||q.references.some(r=>!r.title||!r.organization||!/^https?:\/\//.test(r.url)||!Number.isInteger(r.year)||!/^\d{4}-\d{2}-\d{2}$/.test(r.accessedOn??"")))errors.push(id+": invalid references/access dates.");
 if(!statuses.has(q.reviewStatus))errors.push(id+": invalid review status.");
 if(!q.taxonomy?.subtopic||!Array.isArray(q.taxonomy.bodySystems)||!q.taxonomy.bodySystems.length||!Array.isArray(q.taxonomy.ageGroups)||!q.taxonomy.ageGroups.length||!["easy","moderate","hard"].includes(q.taxonomy.difficulty))errors.push(id+": incomplete taxonomy.");
 if(!q.examMappings?.aanpcbFnpC||!q.examMappings?.anccFnpBc)errors.push(id+": missing independent exam mappings.");
 for(const [key,domainKey,allowed] of [["aanpcbFnpC","practiceDomain",aanpcbDomains],["anccFnpBc","contentDomain",anccDomains]]){
  const m=q.examMappings?.[key];if(!m||typeof m.eligible!=="boolean"||(m.eligible?!allowed.includes(m[domainKey]):m[domainKey]!==null))errors.push(id+": invalid "+key+" mapping.");
 }
 const a=q.anccClassifications;if(!a||!Array.isArray(a.bodySystems)||!Array.isArray(a.ageGroups)||!a.ageGroups.length||!Array.isArray(a.drugAgents))errors.push(id+": incomplete ANCC classification.");
}
for(const [id,c] of categories){const n=counts.get(id)||0;if(n!==c.actualCount)errors.push(id+": actualCount "+c.actualCount+" != master count "+n);if(!n)errors.push(id+": empty category.");}
if(ids.size!==questions.length||[...counts.values()].reduce((a,b)=>a+b,0)!==questions.length)errors.push("Global ID/category totals do not reconcile.");
for(const [file,n] of [["data/fnp/blueprints/aanpcb-fnp-c.json",135],["data/fnp/blueprints/ancc-fnp-bc.json",150]]){const b=read(file);if(b.domains.reduce((s,x)=>s+x.scoredItems,0)!==n||b.exam.scoredItems!==n||b.exam.totalItems!==b.exam.scoredItems+b.exam.pretestItems)errors.push(file+": blueprint totals invalid.");}
for(const e of errors)console.error("ERROR:",e);
if(errors.length)process.exitCode=1;else console.log("Master question bank valid: "+questions.length+" questions across "+categories.size+" categories. Clinical accuracy/sign-off not assessed.");

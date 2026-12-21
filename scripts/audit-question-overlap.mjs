import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const metadata=JSON.parse(fs.readFileSync(path.join(root,"data/fnp/metadata.json"),"utf8"));
const questions=JSON.parse(fs.readFileSync(path.join(root,metadata.masterQuestionFile),"utf8"));
const normalize=value=>String(value??"").normalize("NFKC").toLowerCase()
  .replace(/[’‘]/g,"'")
  .replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ");
const fingerprint=q=>JSON.stringify({
  stem:normalize(q.stem),
  options:(q.options??[]).map(option=>normalize(option.text)).sort(),
  correctOptionId:q.correctOptionId,
  rationale:normalize(JSON.stringify(q.rationale??{}))
});
const duplicateGroups=(items,keyOf)=>{
  const groups=new Map();
  for(const item of items){const key=keyOf(item);groups.set(key,[...(groups.get(key)??[]),item]);}
  return [...groups].filter(([,group])=>group.length>1);
};
const idDuplicates=duplicateGroups(questions,q=>q.questionId);
const stemDuplicates=duplicateGroups(questions,q=>normalize(q.stem));
const contentDuplicates=duplicateGroups(questions,fingerprint);
for(const [id,group] of idDuplicates)console.error("DUPLICATE ID:",id,group.map(q=>q.questionId).join(" / "));
for(const [,group] of stemDuplicates)console.error("DUPLICATE NORMALIZED STEM:",group.map(q=>q.questionId).join(" / "));
for(const [,group] of contentDuplicates)console.error("DUPLICATE FULL CONTENT:",group.map(q=>q.questionId).join(" / "));
if(idDuplicates.length||stemDuplicates.length||contentDuplicates.length)process.exitCode=1;

const stop=new Set(["which","what","most","appropriate","patient","patients","with","that","this","have","does","after","before","there","their","from","when","while","should","would","about","following","best","years","year","reports","presents","history","examination","reveals","shows","management","assessment"]);
const words=stem=>new Set(normalize(stem).split(" ").filter(word=>word.length>3&&!stop.has(word)));
const tokenSets=questions.map(question=>words(question.stem));
const candidates=[];
for(let i=0;i<questions.length;i++){
  for(let j=i+1;j<questions.length;j++){
    const a=questions[i],b=questions[j];
    const sameSubtopic=normalize(a.taxonomy?.subtopic)===normalize(b.taxonomy?.subtopic);
    const A=tokenSets[i],B=tokenSets[j];let intersection=0;
    for(const token of A)if(B.has(token))intersection++;
    const similarity=intersection/Math.max(1,A.size+B.size-intersection);
    if(sameSubtopic||similarity>=0.39)candidates.push({a,b,similarity,sameSubtopic});
  }
}
candidates.sort((x,y)=>Number(y.sameSubtopic)-Number(x.sameSubtopic)||y.similarity-x.similarity);
console.log("Semantic-overlap screening: "+candidates.length+" candidate pair(s). These are review prompts, not automatic duplicate findings.");
for(const item of candidates.slice(0,40)){
  console.log(
    (item.sameSubtopic?"SAME SUBTOPIC":"SIMILAR STEM")+
    " | "+item.a.questionId+" ("+item.a.taxonomy.subjectId+")"+
    " ↔ "+item.b.questionId+" ("+item.b.taxonomy.subjectId+")"+
    " | similarity "+item.similarity.toFixed(2)+
    " | "+item.a.taxonomy.subtopic+" / "+item.b.taxonomy.subtopic
  );
}
if(candidates.length>40)console.log("... "+(candidates.length-40)+" additional candidate pair(s) omitted from console output.");

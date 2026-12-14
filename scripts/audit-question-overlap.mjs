import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const metadata=JSON.parse(fs.readFileSync(path.join(root,"data/fnp/metadata.json"),"utf8"));
const stop=new Set(["which","what","most","appropriate","patient","patients","with","that","this","have","does","after","before","there","their","from","when","while","should","would","about","following","best","years","year","reports","presents","history","examination","reveals","shows","management","assessment"]);
const questions=metadata.categories.flatMap(category=>JSON.parse(fs.readFileSync(path.join(root,category.file),"utf8")).map(question=>({...question,category:category.id})));
const words=stem=>new Set(stem.toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(word=>word.length>3&&!stop.has(word)));
const tokenSets=questions.map(question=>words(question.stem));
const candidates=[];
for(let i=0;i<questions.length;i++){
  for(let j=i+1;j<questions.length;j++){
    const a=questions[i],b=questions[j];
    const sameSubtopic=a.taxonomy.subtopic.trim().toLowerCase().replace(/[^a-z0-9]+/g," ")===b.taxonomy.subtopic.trim().toLowerCase().replace(/[^a-z0-9]+/g," ");
    const A=tokenSets[i],B=tokenSets[j];let intersection=0;
    for(const token of A)if(B.has(token))intersection++;
    const similarity=intersection/Math.max(1,A.size+B.size-intersection);
    if(sameSubtopic||similarity>=0.55)candidates.push({a,b,similarity,sameSubtopic});
  }
}
candidates.sort((x,y)=>Number(y.sameSubtopic)-Number(x.sameSubtopic)||y.similarity-x.similarity);
console.log("Potential question overlap review: "+candidates.length+" pair(s) flagged. This is a screening aid, not a clinical or editorial determination.");
for(const item of candidates){
  console.log(
    (item.sameSubtopic?"SAME SUBTOPIC":"SIMILAR STEM")+
    " | "+item.a.questionId+" ("+item.a.category+")"+
    " ↔ "+item.b.questionId+" ("+item.b.category+")"+
    " | similarity "+item.similarity.toFixed(2)+
    " | "+item.a.taxonomy.subtopic+" / "+item.b.taxonomy.subtopic
  );
}
if(candidates.length){
  console.error("Resolve every flagged pair by confirming distinct objectives or revising the redundant objective before merging.");
  process.exitCode=1;
}

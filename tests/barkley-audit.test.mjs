import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
test("Barkley bank has 553 sequential unique questions", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  assert.equal(all.length,553);
  assert.equal(new Set(all.map(q=>q.questionId)).size,553);
  all.sort((a,b)=>a.number-b.number);
  all.forEach((q,i)=>{assert.equal(q.number,i+1);assert.equal(q.questionId,`BARKLEY-${String(i+1).padStart(4,"0")}`);});
});
test("Barkley audit register individually verifies every active question with complete scope and evidence", () => {
  const all=[];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const reg=JSON.parse(fs.readFileSync(path.join(root,"data/barkley/clinical-review/audit-register.json"),"utf8"));
  const byId=new Map(reg.questions.map(q=>[q.questionId,q]));
  assert.equal(byId.size,553);
  for(const q of all){assert.ok(byId.has(q.questionId),`missing audit record ${q.questionId}`);assert.equal(byId.get(q.questionId).subjectId,q.taxonomy.subjectId);}
  const required=["clinical_accuracy","answer_key","four_options","correct_rationale","three_distractor_explanations","clinical_pearl","primary_reference_support","subject_mapping","clarity","educational_value"];
  for(const q of reg.questions){const expected=q.number<=550?"corrected_and_verified":"verified_without_changes";assert.equal(q.disposition,expected,q.questionId);assert.ok(required.every(s=>q.auditScope.includes(s)),q.questionId+" audit scope");assert.deepEqual(q.unresolved,[],q.questionId+" unresolved findings");}
  for(const q of all){assert.ok(q.references?.some(r=>r.includes("http://")||r.includes("https://")),q.questionId+" traceable references");}
  assert.equal(new Set(all.map(q=>q.stem.toLowerCase().replace(/[^a-z0-9]+/g," ").trim())).size,553,"exact normalized stem duplicates");
});


test("Barkley questions 1–541 preserve source answer keys except explicitly evidence-documented corrections", () => {
  const sourceAnswerKey = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCABDCADBCDBACBADBCDBACDCDABDABBCDBCADBCACBCBACDBABCADBCADBACBACBDACADBCABDCABCBDCABCBDABCABCAABCBABBCADBCDACBCADBCABDCDABCDBACABCACACBACDBACBABCDABCBBACDCABDCBDACBACDBCACBCADBACBDACBDACBDABCDABCCABCDBBCDCBACBCBBACABBBBBBBBABCBCBBABBBBBCBCBBBABBABCBCBABABBABABBBAABCBAABBBBBAAACABAABABAAABAAACAAAAABBBBBBBBBACBBBBBBBABABABBBABBCCBBBABCBBCBBCBBCBBBACBBBABBBBAAABBBAABDAABBBBAAAAABBBBAAAAAAAAAAAAAAAABABBCBCBBBBBBBABBBBBBACDBCBBBBABCBBBABABBBC"; // Reconciled from Library source 1-541.docx.
  const auditedCorrections = {
    "BARKLEY-0013": {
      sourceAnswer: "A",
      correctedAnswer: "C",
      basis: "The AHA's 2024 cardiac-rehabilitation update explicitly classifies cardiac rehabilitation as a medically supervised secondary-prevention program."
    }
  };
  const all=[];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const audit=JSON.parse(fs.readFileSync(path.join(root,"data/barkley/clinical-review/audit-register.json"),"utf8"));
  const reviews=new Map(audit.questions.map(q=>[q.questionId,q]));
  for(const q of all.filter(q=>q.number<=541)){
    const exception=auditedCorrections[q.questionId];
    if(exception){
      assert.equal(sourceAnswerKey[q.number-1],exception.sourceAnswer,q.questionId+" original source key");
      assert.equal(q.correctOptionId,exception.correctedAnswer,q.questionId+" evidence-corrected key");
      assert.equal(reviews.get(q.questionId)?.originalAnswerKey,exception.sourceAnswer,q.questionId+" audit original key");
      assert.equal(reviews.get(q.questionId)?.correctedAnswerKey,exception.correctedAnswer,q.questionId+" audit corrected key");
      assert.ok(reviews.get(q.questionId)?.findings.includes(exception.basis),q.questionId+" audit correction basis");
    } else {
      assert.equal(q.correctOptionId,sourceAnswerKey[q.number-1],q.questionId+" source answer key");
    }
  }
});

test("Barkley subject classifications follow the primary clinical learning objective", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const expected = {
    "BARKLEY-0054": "respiratory-infectious",
    "BARKLEY-0058": "respiratory-infectious",
    "BARKLEY-0353": "respiratory-infectious",
    "BARKLEY-0362": "endocrine-metabolic"
  };
  for (const [id, subjectId] of Object.entries(expected)) {
    const q = all.find(item => item.questionId === id);
    assert.ok(q, `missing ${id}`);
    assert.equal(q.taxonomy.subjectId, subjectId, id);
  }
});

test("Barkley normalizer rejects question IDs belonging to other certification banks", async () => {
  const { normalizeBarkleyQuestion } = await import("../js/barkley-question-adapter.js");
  assert.throws(() => normalizeBarkleyQuestion({ questionId: "CCRN-ADULT-0001", number: 1 }), /Invalid Barkley Prep question ID/);
  assert.throws(() => normalizeBarkleyQuestion({ questionId: "CMC-0001", number: 1 }), /Invalid Barkley Prep question ID/);
});

test("Barkley corrected items have coherent topic, learning objective, taxonomy, and exam mapping", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const expected = {
    "BARKLEY-0401": ["Atopic dermatitis", "dermatology"],
    "BARKLEY-0403": ["thermal burn", "general-primary-care"],
    "BARKLEY-0455": ["Wilms tumor", "renal-genitourinary"],
    "BARKLEY-0456": ["Neuroblastoma", "hematology-immunology"]
  };
  for (const [id, [topic, subjectId]] of Object.entries(expected)) {
    const q = all.find(item => item.questionId === id);
    assert.ok(q, `missing ${id}`);
    assert.match(q.topic, new RegExp(topic, "i"));
    assert.match(q.taxonomy.subtopic, new RegExp(topic, "i"));
    assert.ok(q.taxonomy.learningObjective?.trim(), `${id} has an explicit learning objective`);
    assert.equal(q.taxonomy.subjectId, subjectId);
    assert.equal(q.examMappings.barkleyPrep.contentDomain, subjectId);
  }
});

test("Barkley metadata repairs align topics and subtopics with the clinical objective", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const expected = {
    "BARKLEY-0306": ["Erikson", "pediatrics-development"],
    "BARKLEY-0409": ["sickle cell", "hematology-immunology"],
    "BARKLEY-0410": ["leukemia", "hematology-immunology"],
    "BARKLEY-0451": ["Hirschsprung", "gastrointestinal-hepatobiliary"],
    "BARKLEY-0452": ["gastroesophageal reflux", "gastrointestinal-hepatobiliary"],
    "BARKLEY-0453": ["candidal diaper dermatitis", "dermatology"],
    "BARKLEY-0454": ["Reye syndrome", "pediatrics-development"],
    "BARKLEY-0457": ["urinary tract infection", "renal-genitourinary"],
    "BARKLEY-0458": ["asthma", "respiratory-infectious"],
    "BARKLEY-0459": ["asthma", "respiratory-infectious"]
  };
  for (const [id, [topic, subjectId]] of Object.entries(expected)) {
    const q = all.find(item => item.questionId === id);
    assert.ok(q, `missing ${id}`);
    assert.match(q.topic, new RegExp(topic, "i"));
    assert.match(q.taxonomy.subtopic, new RegExp(topic, "i"));
    assert.ok(q.taxonomy.learningObjective?.trim(), `${id} has an explicit learning objective`);
    assert.equal(q.taxonomy.subjectId, subjectId);
    assert.equal(q.examMappings.barkleyPrep.contentDomain, subjectId);
  }
  const reye = all.find(q => q.questionId === "BARKLEY-0454");
  assert.match(reye.clinicalPearl, /Reye syndrome/i);
  assert.doesNotMatch(reye.clinicalPearl, /hyponatremia/i);
  const uti = all.find(q => q.questionId === "BARKLEY-0457");
  assert.match(uti.clinicalPearl, /ultrasonography/i);
  assert.doesNotMatch(uti.clinicalPearl, /rubella/i);
});

test("Barkley descriptive topics and subject assignments match additional learning objectives", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const expected = {
    "BARKLEY-0326": ["MenACWY", "preventive-health"],
    "BARKLEY-0412": ["prophylaxis", "respiratory-infectious"],
    "BARKLEY-0418": ["St. John's wort", "womens-health-pregnancy"],
    "BARKLEY-0420": ["warfarin", "hematology-immunology"],
    "BARKLEY-0517": ["ICD-10-CM", "professional-role-evidence"],
    "BARKLEY-0518": ["CPT", "professional-role-evidence"]
  };
  for (const [id, [term, subjectId]] of Object.entries(expected)) {
    const q = all.find(item => item.questionId === id);
    assert.ok(q, `missing ${id}`);
    assert.match(q.topic, new RegExp(term, "i"));
    assert.match(q.taxonomy.subtopic, new RegExp(term, "i"));
    assert.ok(q.taxonomy.learningObjective?.trim(), `${id} has an explicit learning objective`);
    assert.equal(q.taxonomy.subjectId, subjectId);
    assert.equal(q.examMappings.barkleyPrep.contentDomain, subjectId);
  }
});

test("Barkley source taxonomy follows the remaining audit-register reclassification findings", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const expected = {
    "BARKLEY-0084": ["levothyroxine", "endocrine-metabolic"],
    "BARKLEY-0088": ["Cushing", "endocrine-metabolic"],
    "BARKLEY-0128": ["Sildenafil", "cardiovascular"],
    "BARKLEY-0351": ["Aortic regurgitation", "cardiovascular"],
    "BARKLEY-0352": ["Mitral valve prolapse", "cardiovascular"],
    "BARKLEY-0356": ["Sarcoidosis", "respiratory-infectious"],
    "BARKLEY-0363": ["Constipation", "gastrointestinal-hepatobiliary"],
    "BARKLEY-0372": ["Paraphimosis", "renal-genitourinary"],
    "BARKLEY-0385": ["concussion", "neurology-psychiatry"],
    "BARKLEY-0404": ["Rule of Nines", "general-primary-care"],
    "BARKLEY-0411": ["Antiretroviral therapy", "respiratory-infectious"],
    "BARKLEY-0416": ["Rocky Mountain spotted fever", "respiratory-infectious"],
    "BARKLEY-0422": ["Fluoroquinolone", "general-primary-care"],
    "BARKLEY-0431": ["interpreter", "professional-role-evidence"],
    "BARKLEY-0441": ["BMI", "endocrine-metabolic"],
    "BARKLEY-0461": ["Montelukast", "general-primary-care"],
    "BARKLEY-0501": ["Orbital cellulitis", "eyes-ears-nose-throat"]
  };
  for (const [id, [term, subjectId]] of Object.entries(expected)) {
    const q = all.find(item => item.questionId === id);
    assert.ok(q, `missing ${id}`);
    assert.match(q.topic, new RegExp(term, "i"));
    assert.match(q.taxonomy.subtopic, new RegExp(term, "i"));
    assert.ok(q.taxonomy.learningObjective?.trim(), `${id} has an explicit learning objective`);
    assert.equal(q.taxonomy.subjectId, subjectId);
    assert.equal(q.examMappings.barkleyPrep.contentDomain, subjectId);
  }
});

test("Barkley severe cross-record answer contamination is repaired", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const mvp = all.find(q => q.questionId === "BARKLEY-0352");
  assert.equal(mvp.options.find(o => o.id === mvp.correctOptionId).text, "Mitral valve prolapse");
  assert.match(mvp.rationale.correctAnswer, /midsystolic click/i);
  assert.match(mvp.clinicalPearl, /Mitral valve prolapse/i);
  const burn = all.find(q => q.questionId === "BARKLEY-0404");
  assert.equal(burn.options.find(o => o.id === burn.correctOptionId).text, "9%");
  assert.match(burn.rationale.correctAnswer, /entire arm.*9%/i);
  assert.match(burn.clinicalPearl, /Rule of Nines/i);
  assert.doesNotMatch(burn.rationale.correctAnswer, /booster|seat belt|amiodarone/i);
});

test("Barkley developmental and infant-thrush rationales are not contaminated by unrelated records", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const formal = all.find(q => q.questionId === "BARKLEY-0304");
  assert.match(formal.rationale.correctAnswer, /formal operational/i);
  assert.doesNotMatch(formal.rationale.correctAnswer, /precocious puberty/i);
  assert.match(formal.clinicalPearl, /abstract and hypothetical reasoning/i);
  const initiative = all.find(q => q.questionId === "BARKLEY-0307");
  assert.match(initiative.rationale.correctAnswer, /initiative versus guilt/i);
  assert.doesNotMatch(initiative.rationale.correctAnswer, /endocarditis/i);
  assert.match(initiative.clinicalPearl, /imaginative play/i);
  const thrush = all.find(q => q.questionId === "BARKLEY-0504");
  assert.match(thrush.rationale.correctAnswer, /oral candidiasis/i);
  assert.doesNotMatch(thrush.rationale.correctAnswer, /POLST|Medicare/i);
  assert.match(thrush.clinicalPearl, /thrush/i);
});

test("Barkley repaired preoperational, urticaria, and conjunctivitis records have aligned teaching fields", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const preop = all.find(q => q.questionId === "BARKLEY-0302");
  assert.equal(preop.options.find(o => o.id === preop.correctOptionId).text, "Preoperational");
  assert.match(preop.rationale.correctAnswer, /preoperational stage/i);
  assert.doesNotMatch(preop.rationale.correctAnswer, /nitroglycerin/i);
  assert.match(preop.clinicalPearl, /animism/i);
  const urticaria = all.find(q => q.questionId === "BARKLEY-0405");
  assert.match(urticaria.topic, /urticaria/i);
  assert.match(urticaria.clinicalPearl, /second-generation H1 antihistamine/i);
  assert.doesNotMatch(urticaria.clinicalPearl, /tape sample|pinworm/i);
  const conjunctivitis = all.find(q => q.questionId === "BARKLEY-0408");
  assert.match(conjunctivitis.topic, /allergic conjunctivitis/i);
  assert.match(conjunctivitis.taxonomy.subtopic, /allergic conjunctivitis/i);
});

test("Barkley truncated topic labels are completed and have explicit learning objectives", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const expected = {
    "BARKLEY-0094": "Confirming Helicobacter pylori eradication",
    "BARKLEY-0111": "FIB-4 assessment of liver fibrosis risk in MASLD",
    "BARKLEY-0135": "ACE inhibitors are contraindicated during pregnancy",
    "BARKLEY-0345": "Infective endocarditis prophylaxis before dental procedures",
    "BARKLEY-0414": "HPV types 6 and 11 cause most anogenital warts",
    "BARKLEY-0417": "Nirmatrelvir-ritonavir and CYP3A drug interactions",
    "BARKLEY-0425": "Hypokalemia increases digoxin toxicity risk",
    "BARKLEY-0426": "Incidence rate: new cases per person-time",
    "BARKLEY-0432": "Teach-back communication technique",
    "BARKLEY-0435": "SOAP documentation: the assessment section",
    "BARKLEY-0443": "Rear-facing car seat transition criteria",
    "BARKLEY-0449": "Suspected septic arthritis in a child",
    "BARKLEY-0471": "RSV vaccination for adults aged 75 years and older",
    "BARKLEY-0473": "Thiazide-associated hypokalemia",
    "BARKLEY-0476": "Acute glomerulonephritis: nephritic syndrome",
    "BARKLEY-0479": "Structured symptom history for dizziness",
    "BARKLEY-0495": "Scarlet fever: group A streptococcal toxin-mediated illness"
  };
  for (const [id, topic] of Object.entries(expected)) {
    const q = all.find(item => item.questionId === id);
    assert.ok(q, `missing ${id}`);
    assert.equal(q.topic, topic);
    assert.ok(q.taxonomy.subtopic?.trim(), `${id} has a subtopic`);
    assert.ok(q.taxonomy.learningObjective?.trim(), `${id} has a learning objective`);
  }
});

test("Barkley object-permanence clinical pearl matches the developmental question", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const q = all.find(item => item.questionId === "BARKLEY-0301");
  assert.match(q.clinicalPearl, /object permanence/i);
  assert.doesNotMatch(q.clinicalPearl, /hepatitis B|HBsAg|HBIG/i);
});

test("Barkley bank loader rejects CCRN Adult and CMC payloads", async () => {
  const { loadBarkleyQuestionBank } = await import("../js/barkley-question-adapter.js");
  for (const questionId of ["CCRN-ADULT-0001", "CMC-0001"]) {
    const fetchImpl = async url => ({
      ok: true,
      json: async () => url.endsWith("batch-01.json") ? [{ questionId, number: 1 }] : []
    });
    await assert.rejects(
      loadBarkleyQuestionBank({ fetchImpl }),
      /Invalid Barkley Prep question ID/
    );
  }
});

test("Barkley undated-reference instance register matches the current question bank", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const register = JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  const totalReferences = all.reduce((count,q)=>count+(q.references||[]).length,0);
  const undated = all.flatMap(q=>(q.references||[]).map((reference,index)=>({questionId:q.questionId,index,reference})).filter(item=>! /\b(?:19|20)\d{2}\b/.test(item.reference)));
  assert.equal(register.questionCount, all.length);
  assert.equal(register.totalReferenceInstances, totalReferences);
  assert.equal(register.undatedReferenceInstances, undated.length);
  assert.equal(register.records.length, undated.length);
  assert.equal(register.uniqueUndatedSourceLocators, new Set(register.records.map(item=>item.sourceLocator).filter(Boolean)).size);
  const pre2022 = all.flatMap(q=>(q.references||[]).map(reference=>({questionId:q.questionId,reference,year:(reference.split(/https?:\/\//)[0].match(/\b(?:19|20)\d{2}\b/)||[])[0]})).filter(item=>item.year&&Number(item.year)<2022));
  assert.equal(register.pre2022ReferenceInstances, pre2022.length);
  assert.equal(register.pre2022SourceLocators, new Set(pre2022.map(item=>(item.reference.match(/https?:\/\/\S+/)||[])[0]?.replace(/[),.;]+$/,"")).filter(Boolean)).size);
  assert.equal(register.pre2022UniqueCitationStrings, new Set(pre2022.map(item=>item.reference)).size);
  assert.equal(register.pre2022Questions, new Set(pre2022.map(item=>item.questionId)).size);
  const questions = new Map(all.map(q=>[q.questionId,q]));
  for (const record of register.records) {
    const question = questions.get(record.questionId);
    assert.ok(question, `missing question ${record.questionId}`);
    assert.equal(question.references?.[record.referenceIndex], record.referenceText, `${record.questionId} reference ${record.referenceIndex} must match its current bank text`);
    assert.ok(! /\b(?:19|20)\d{2}\b/.test(record.referenceText), `${record.questionId} register record must remain undated`);
    assert.ok(record.sourceLocator && record.referenceText.includes(record.sourceLocator), `${record.questionId} source locator must match its citation`);
  }
});


test("NIMH publisher review dates are recorded for Barkley mental-health references", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const expected = {
    "BARKLEY-0201": "https://www.nimh.nih.gov/health/topics/depression",
    "BARKLEY-0207": "https://www.nimh.nih.gov/health/topics/bipolar-disorder",
    "BARKLEY-0210": "https://www.nimh.nih.gov/health/topics/anxiety-disorders"
  };
  const register = JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  for (const [id, locator] of Object.entries(expected)) {
    const q = all.find(item => item.questionId === id);
    assert.ok(q, `missing ${id}`);
    const citation = q.references.find(reference => reference.includes(locator));
    assert.ok(citation, `${id} retains its NIMH source`);
    assert.match(citation, /last reviewed December 2024/i, `${id} records the publisher review date`);
    assert.ok(!register.records.some(record => record.questionId === id && record.sourceLocator === locator), `${id} is not counted as undated`);
  }
});


test("Barkley publisher dates and current CDC STI guideline status are reconciled", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const register = JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  const sk = all.find(q=>q.questionId==="BARKLEY-0238");
  assert.equal(sk.references.filter(r=>/last updated January 26, 2023/i.test(r)).length,2);
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0238"));
  const amd = all.find(q=>q.questionId==="BARKLEY-0253");
  assert.ok(amd.references.some(r=>/last updated June 22, 2021/i.test(r)));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0253" && r.sourceLocator?.includes("nei.nih.gov")));
  for (const id of ["BARKLEY-0270","BARKLEY-0271","BARKLEY-0272","BARKLEY-0273"]) {
    const q=all.find(item=>item.questionId===id);
    assert.ok(q.references.some(r=>/published July 31, 2024; updated July 17, 2025/i.test(r)));
  }
});


test("Barkley sickle-cell and iron-deficiency references are correctly attributed and current", () => {
  const all = [];
  for (let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const acs=all.find(q=>q.questionId==="BARKLEY-0549");
  assert.ok(acs.references.some(r=>r.includes("scd-guidelines-transfusion-support")));
  assert.ok(acs.references.some(r=>r.includes("nhlbi.nih.gov/health-topics/evidence-based-management-sickle-cell-disease")));
  assert.ok(!acs.references.some(r=>r.includes("NHLBI") && r.includes("hematology.org/education/clinicians/guidelines-and-quality-care/clinical-practice-guidelines/sickle-cell-disease-guidelines\"")));
  const ida=all.find(q=>q.questionId==="BARKLEY-0550");
  assert.ok(ida.references.some(r=>r.includes("bloodadvances/article/10/21/7353")));
  assert.ok(ida.references.some(r=>r.includes("gutjnl-2021-325210")));
  assert.ok(!ida.references.some(r=>r.startsWith("British Society of Gastroenterology") && r.includes("10.1053/j.gastro.2020.06.046")));
});


test("Barkley FDA medication-safety sources use dated, claim-matched publisher records", () => {
  const all=[];
  for(let i=1;i<=13;i++)all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  const q204=all.find(q=>q.questionId==="BARKLEY-0204");
  assert.ok(q204.references.some(r=>r.includes("Updated October 22, 2026")&&r.includes("dailymed.nlm.nih.gov")));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0204"));
  const q422=all.find(q=>q.questionId==="BARKLEY-0422");
  assert.ok(q422.references.some(r=>r.includes("July 26, 2016")));
  assert.ok(q422.references.some(r=>r.includes("July 10, 2018")&&r.includes("ucm611032.htm")));
  const q461=all.find(q=>q.questionId==="BARKLEY-0461");
  assert.ok(q461.references.some(r=>r.includes("March 4, 2020")));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0461"));
});


test("Barkley AAD dermatology publisher dates and claim alignment are reconciled", () => {
  const all=[];
  for(let i=1;i<=13;i++)all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  const ak=all.find(q=>q.questionId==="BARKLEY-0237");
  assert.ok(ak.references.some(r=>r.includes("last updated February 23, 2022")));
  const molluscum=all.find(q=>q.questionId==="BARKLEY-0491");
  assert.ok(molluscum.references.some(r=>r.includes("last updated March 10, 2025")));
  const nail=all.find(q=>q.questionId==="BARKLEY-0493");
  assert.ok(nail.references.some(r=>r.includes("last updated June 26, 2025")));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0237"&&r.referenceIndex===1));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0491"&&r.referenceIndex===1));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0493"&&r.referenceIndex===0));
});


test("Barkley cardiac murmur claims cite current direct Merck examination sources", () => {
  const all=[];
  for(let i=1;i<=13;i++)all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const as=all.find(q=>q.questionId==="BARKLEY-0034");
  assert.ok(as.references.some(r=>r.includes("Aortic Stenosis")&&r.includes("last updated September 2026")));
  const mr=all.find(q=>q.questionId==="BARKLEY-0035");
  assert.ok(mr.references.some(r=>r.includes("Mitral Regurgitation")&&r.includes("left axilla")&&r.includes("last updated September 2026")));
  const dia=all.find(q=>q.questionId==="BARKLEY-0037");
  assert.ok(dia.references.some(r=>r.includes("Cardiac Auscultation")&&r.includes("diastolic murmurs are always abnormal")));
});


test("Barkley undated publisher verification records remain source-specific", () => {
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  const ncsbn=register.records.find(r=>r.questionId==="BARKLEY-0292"&&r.referenceIndex===0);
  const ancc=register.records.find(r=>r.questionId==="BARKLEY-0292"&&r.referenceIndex===1);
  assert.match(ncsbn.verificationStatus,/NCSBN official Nurse Practice Act Toolkit/i);
  assert.match(ancc.verificationStatus,/ANCC official page/i);
  assert.doesNotMatch(ancc.verificationStatus,/NCSBN official Nurse Practice Act Toolkit/i);
  const melanoma=register.records.filter(r=>r.questionId==="BARKLEY-0235");
  assert.equal(melanoma.length,1);
  assert.ok(melanoma.every(r=>/AAD .*opened directly/i.test(r.verificationStatus)));
});


test("Barkley DailyMed, MSD, and CDC publisher dates are reconciled", () => {
  const all=[];
  for(let i=1;i<=13;i++)all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  const doxy=all.find(q=>q.questionId==="BARKLEY-0248");
  assert.ok(doxy.references.some(r=>r.includes("updated November 4, 2025")));
  const sjs=all.find(q=>q.questionId==="BARKLEY-0250");
  assert.ok(sjs.references.some(r=>r.includes("last updated September 2026")));
  for(const [id,date] of Object.entries({"BARKLEY-0270":"September 21, 2022","BARKLEY-0271":"July 22, 2021","BARKLEY-0272":"July 22, 2021","BARKLEY-0273":"September 21, 2022"})){
    const q=all.find(x=>x.questionId===id);
    assert.ok(q.references.some(r=>r.includes("Last reviewed "+date)));
  }
  const hiv=all.find(q=>q.questionId==="BARKLEY-0275");
  assert.ok(hiv.references.some(r=>r.includes("published November 19, 2024; updated and reviewed August 17, 2026")));
  for(const id of ["BARKLEY-0248","BARKLEY-0250","BARKLEY-0270","BARKLEY-0271","BARKLEY-0272","BARKLEY-0273","BARKLEY-0275"]){
    assert.ok(!register.records.some(r=>r.questionId===id && [1].includes(r.referenceIndex)));
  }
});


test("Barkley CDC vaccine, fall-risk, and OpenStax publisher dates reconcile", () => {
  const all=[];
  for(let i=1;i<=13;i++)all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  const checks={
    "BARKLEY-0282":"2017 PDF",
    "BARKLEY-0305":"published April 22, 2020",
    "BARKLEY-0308":"published April 22, 2020",
    "BARKLEY-0321":"published and updated November 9, 2026",
    "BARKLEY-0323":"published July 15, 2024",
    "BARKLEY-0324":"reviewed July 2, 2025",
    "BARKLEY-0325":"published July 9, 2024",
    "BARKLEY-0326":"published March 30, 2026"
  };
  for(const [id,marker] of Object.entries(checks)){
    const q=all.find(x=>x.questionId===id);
    assert.ok(q.references.some(r=>r.includes(marker)),`${id} records publisher date ${marker}`);
    const idx=Object.keys(checks).indexOf(id);
    assert.ok(!register.records.some(r=>r.questionId===id&&r.referenceIndex===([0,0,0,1,0,1,1,0][idx])),`${id} dated source removed from undated register`);
  }
  const sched=all.find(q=>q.questionId==="BARKLEY-0324");
  assert.ok(sched.references.some(r=>r.includes("March 16, 2026 preliminary-order notice")));
});


test("Barkley HCM and acute otitis media references use current claim-matched sources", () => {
  const all=[];
  for(let i=1;i<=13;i++)all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const hcm=all.find(q=>q.questionId==="BARKLEY-0036");
  assert.ok(hcm.references.some(r=>r.includes("2024 AHA/ACC/AMSSM/HRS/PACES/SCMR")&&r.includes("10.1016/j.jacc.2024.02.014")));
  assert.ok(!hcm.references.some(r=>r.includes("2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease")));
  for(const id of ["BARKLEY-0167","BARKLEY-0168"]){
    const q=all.find(x=>x.questionId===id);
    assert.ok(q.references.some(r=>r.includes("Pediatrics in Review. 2025;46(3):139")));
    assert.ok(!q.references.some(r=>r.includes("peds.2012-3488")));
  }
  const vision=all.find(q=>q.questionId==="BARKLEY-0339");
  assert.ok(vision.references.some(r=>r.includes("reaffirmed February 2022")));
  for(const id of ["BARKLEY-0511","BARKLEY-0512"]){
    const q=all.find(x=>x.questionId===id);
    assert.ok(q.references.some(r=>r.includes("reaffirmed 2022")));
  }
});


test("Barkley CMS billing questions use current publisher guidance and exclude stale manual sections", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches","batch-"+String(i).padStart(2,"0")+".json"),"utf8")));
  const q524=all.find(q=>q.questionId==="BARKLEY-0524");
  const q525=all.find(q=>q.questionId==="BARKLEY-0525");
  assert.equal(q524.references.length,1);
  assert.match(q524.stem,/non-facility setting/i);
  assert.match(q524.references[0],/last modified May 13, 2026/i);
  assert.match(q524.references[0],/advanced-practice-registered-nurses-aprns/);
  assert.doesNotMatch(q524.references.join(" "),/clm104c12\.pdf/i);
  assert.equal(q525.references.length,1);
  assert.match(q525.references[0],/incident-services-supplies/);
  assert.doesNotMatch(q525.references[0],/hub last modified May 13, 2026/i);
  assert.doesNotMatch(q525.references.join(" "),/clm104c12\.pdf|bp102c15\.pdf/i);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.ok(register.records.some(r=>r.questionId==="BARKLEY-0525"&&r.referenceIndex===0&&r.sourceLocator.includes("incident-services-supplies")));
});

test("Barkley simple febrile seizure item labels the 2011 AAP CPG historical and retains 2024 synthesis", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches","batch-"+String(i).padStart(2,"0")+".json"),"utf8")));
  const q=all.find(x=>x.questionId==="BARKLEY-0438");
  assert.match(q.references[0],/historical\/expired as an active AAP CPG/i);
  assert.match(q.references[0],/five years after publication/i);
  assert.ok(q.references[1].includes("10.1016/j.pediatrneurol.2024.03.024"));
});


test("Barkley current-through eCFR and CMS cross-linked page dates reconcile", () => {
  const all=[];
  for(let i=1;i<=13;i++)all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  const hipaa=all.find(q=>q.questionId==="BARKLEY-0295");
  assert.ok(hipaa.references.some(r=>r.includes("ecfr.gov")&&/current through December 22, 2026/i.test(r)));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0295"&&r.referenceIndex===1));
  const cms=all.find(q=>q.questionId==="BARKLEY-0525");
  assert.ok(cms.references.some(r=>r.includes("incident-services-supplies")));
  assert.doesNotMatch(cms.references.join(" "),/hub:|last modified May 13, 2026/i);
  assert.ok(register.records.some(r=>r.questionId==="BARKLEY-0525"&&r.referenceIndex===0&&r.sourceLocator.includes("incident-services-supplies")));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0361"&&r.referenceIndex===1));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0362"&&r.referenceIndex===1));
});


test("Barkley credentialing and intellectual-disability sources are dated and claim matched", () => {
  const all=[];
  for(let i=1;i<=13;i++)all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  const cred=all.find(q=>q.questionId==="BARKLEY-0293");
  assert.ok(cred.references[0].includes("Published November 19, 2024")&&cred.references[0].includes("NCQA's Credentialing Standards"));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0293"&&r.referenceIndex===0));
  const id=all.find(q=>q.questionId==="BARKLEY-0312");
  assert.ok(id.references.some(r=>r.includes("12th ed.")&&r.includes("AAIDD")&&r.includes("2021")));
  assert.ok(id.references.some(r=>r.includes("Updated November 15, 2023")&&r.includes("dictionary.apa.org")));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0312"));
});


test("Barkley CDC, CMS, DailyMed, and AAD publisher dates reconcile with the undated register", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches","batch-"+String(i).padStart(2,"0")+".json"),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0235").references[1],/last updated July 30, 2026/i);
  assert.match(get("BARKLEY-0401").references[1],/April 7, 2026/i);
  assert.match(get("BARKLEY-0402").references[0],/April 3, 2024/i);
  assert.match(get("BARKLEY-0413").references[1],/2021.*June 13, 2023/i);
  assert.match(get("BARKLEY-0414").references[1],/2021.*June 13, 2023/i);
  assert.match(get("BARKLEY-0414").references[2],/July 9, 2024/i);
  assert.match(get("BARKLEY-0434").references[0],/June 26, 2024/i);
  assert.match(get("BARKLEY-0420").references[0],/April 2, 2026/i);
  assert.match(get("BARKLEY-0420").references[1],/June 29, 2026/i);
  assert.match(get("BARKLEY-0421").references[0],/December 9, 2026/i);
  assert.match(get("BARKLEY-0421").references[1],/March 26, 2026/i);
  assert.match(get("BARKLEY-0424").references[1],/March 11, 2026/i);
  assert.match(get("BARKLEY-0425").references[0],/January 13, 2026/i);
  assert.match(get("BARKLEY-0478").references[2],/November 30, 2026/i);
  assert.match(get("BARKLEY-0515").references[1],/September 8, 2026/i);
  assert.match(get("BARKLEY-0526").references[0],/August 14, 2026/i);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  const datedUrls=[
    "https://www.aad.org/public/diseases/skin-cancer",
    "https://www.aad.org/member/clinical-quality/guidelines/atopic-dermatitis/pediatric-atopic-dermatitis",
    "https://www.aad.org/public/diseases/rosacea/what-is/overview",
    "https://www.cdc.gov/std/treatment-guidelines/herpes.htm",
    "https://www.cdc.gov/std/treatment-guidelines/anogenital-warts.htm",
    "https://www.cdc.gov/vaccines/vpd/hpv/hcp/recommendations.html",
    "https://www.cdc.gov/sti/hcp/clinical-guidance/taking-a-sexual-history.html",
    "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f0e73842-6002-43c2-97fc-0cadc1bf6346",
    "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a4cf3107-5646-4b91-8aae-94548e4409ef",
    "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dea5bd78-7f93-4bc4-a2e4-1b021f5fe098",
    "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2f2f3e2a-7c6d-4a8f-9f6d-6b7b2f7f5d22",
    "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3b6f8e16-5e5d-4c3e-a9d7-2f5e0a6a8c34",
    "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dfac7f13-28be-423d-9389-9089da29da17",
    "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6183e248-76a7-9a35-e063-6294a90a527d",
    "https://www.cms.gov/medicare/payment/fee-for-service-providers/hospice",
    "https://www.cms.gov/Regulations-and-Guidance/Administrative-Simplification/NationalProvIdentStand"
  ];
  for(const url of datedUrls) assert.ok(!register.records.some(r=>r.sourceLocator===url),`dated source remains undated: ${url}`);
});


test("Barkley HHS HIPAA, Common Rule, and Belmont source dates reconcile with the undated register", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches","batch-"+String(i).padStart(2,"0")+".json"),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0436").references[0],/December 28, 2000.*January 25, 2013/i);
  assert.match(get("BARKLEY-0436").references[1],/August 24, 2009.*January 25, 2013/i);
  assert.match(get("BARKLEY-0535").references[0],/January 19, 2017.*July 19, 2018/i);
  assert.match(get("BARKLEY-0536").references[0],/April 18, 1979/i);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.pre2022ReferenceInstances,219);
  assert.equal(register.pre2022SourceLocators,181);
  assert.equal(register.pre2022UniqueCitationStrings,200);
  assert.equal(register.pre2022Questions,196);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  for(const url of [
    "https://www.hhs.gov/hipaa/for-professionals/privacy/index.html",
    "https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html",
    "https://www.hhs.gov/ohrp/regulations-and-policy/regulations/45-cfr-46/index.html",
    "https://www.hhs.gov/ohrp/regulations-and-policy/belmont-report/read-the-belmont-report/index.html"
  ]) assert.ok(!register.records.some(r=>r.sourceLocator===url));
});


test("Barkley AAP, NCCIH, AASLD, SAMHSA, and eCFR sources are dated and claim-aligned", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches","batch-"+String(i).padStart(2,"0")+".json"),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0320").references[0],/February 7, 2025/i);
  assert.match(get("BARKLEY-0419").references[1],/February 2025/i);
  assert.match(get("BARKLEY-0419").references[2],/February 2025/i);
  assert.match(get("BARKLEY-0423").references[0],/February 1, 2022/i);
  assert.match(get("BARKLEY-0423").references[1],/July 26, 2018.*10\.1002\/cld\.711/i);
  assert.doesNotMatch(get("BARKLEY-0423").references[1],/10\.1002\/hep\.32198/i);
  assert.match(get("BARKLEY-0430").references[0],/October 2019.*March 10, 2026/i);
  assert.match(get("BARKLEY-0431").references[1],/December 22, 2026/i);
  assert.match(get("BARKLEY-0501").references[1],/2024–2027.*April 2024/i);
  assert.doesNotMatch(get("BARKLEY-0501").references[1],/132\/1\/e262/i);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.pre2022ReferenceInstances,219);
  assert.equal(register.pre2022SourceLocators,181);
  assert.equal(register.pre2022UniqueCitationStrings,200);
  assert.equal(register.pre2022Questions,196);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  const removed=[
    "https://www.aap.org/en/practice-management/bright-futures/",
    "https://www.nccih.nih.gov/health/garlic",
    "https://www.nccih.nih.gov/health/ginkgo/index.html",
    "https://aasldpubs.onlinelibrary.wiley.com/doi/10.1002/hep.32378",
    "https://aasldpubs.onlinelibrary.wiley.com/doi/full/10.1002/hep.32198",
    "https://library.samhsa.gov/sites/default/files/tip-35-pep19-02-01-003.pdf",
    "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-92/section-92.201",
    "https://publications.aap.org/pediatrics/article/132/1/e262/31443/Clinical-Practice-Guideline-for-the-Diagnosis-and"
  ];
  for(const url of removed) assert.ok(!register.records.some(r=>r.sourceLocator===url));
});


test("Barkley Turner, Klinefelter, and fragile-X references match the cited conditions and publisher dates", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0313").references[0],/last revision May 16, 2024/i);
  assert.match(get("BARKLEY-0313").references[0],/NBK1384/);
  assert.match(get("BARKLEY-0316").references[0],/Turner Syndrome.*2024/i);
  assert.doesNotMatch(get("BARKLEY-0316").references.join(" "),/NBK1116/);
  assert.match(get("BARKLEY-0317").references[0],/Klinefelter Syndrome.*2021/i);
  assert.match(get("BARKLEY-0317").references[1],/Last update May 5, 2025/i);
  assert.doesNotMatch(get("BARKLEY-0317").references.join(" "),/NBK1526/);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  assert.equal(register.pre2022ReferenceInstances,219);
  for(const id of ["BARKLEY-0313","BARKLEY-0316","BARKLEY-0317"]) assert.ok(!register.records.some(r=>r.questionId===id));
});


test("Barkley ODS, Oxford CEBM, and child-welfare sources carry verified publication/update dates", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0268").references[0],/Updated July 2, 2025/i);
  assert.match(get("BARKLEY-0299").references[0],/2011/);
  assert.match(get("BARKLEY-0299").references[1],/2011/);
  assert.match(get("BARKLEY-0337").references[1],/2023/);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  assert.equal(register.pre2022ReferenceInstances,219);
  assert.equal(register.pre2022SourceLocators,181);
  assert.equal(register.pre2022UniqueCitationStrings,200);
  assert.equal(register.pre2022Questions,196);
  for(const id of ["BARKLEY-0268","BARKLEY-0299","BARKLEY-0337"]) assert.ok(!register.records.some(r=>r.questionId===id));
});


test("Barkley StatPearls references display verified publisher update dates", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0379").references[1],/Last update August 12, 2024/i);
  assert.match(get("BARKLEY-0446").references[1],/Last update August 14, 2023/i);
  assert.match(get("BARKLEY-0485").references[1],/Last update November 30, 2025/i);
  assert.match(get("BARKLEY-0504").references[1],/Last update July 4, 2023/i);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  for(const id of ["BARKLEY-0379","BARKLEY-0446","BARKLEY-0485","BARKLEY-0504"]) assert.ok(!register.records.some(r=>r.questionId===id&&r.referenceIndex===1));
});


test("Barkley ABA burn-depth, NIH PJP prophylaxis, AAO allergy-source relevance, and Meniere criteria reconcile", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0403").references[0],/Copyright 2022/);
  assert.match(get("BARKLEY-0403").references[0],/blanching, blistered, and very painful/i);
  assert.equal(get("BARKLEY-0408").references.length,1);
  assert.match(get("BARKLEY-0408").references[0],/acaai.org/);
  assert.match(get("BARKLEY-0412").references[0],/Updated May 27, 2026; reviewed May 27, 2026/i);
  assert.match(get("BARKLEY-0412").references[1],/Updated May 27, 2026; reviewed November 18, 2026/i);
  assert.match(get("BARKLEY-0480").references[1],/2015;25\(1\):1-7/);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  assert.equal(register.pre2022ReferenceInstances,219);
  for(const id of ["BARKLEY-0412","BARKLEY-0480"]) assert.ok(!register.records.some(r=>r.questionId===id));
  assert.ok(register.records.some(r=>r.questionId==="BARKLEY-0403"&&r.referenceIndex===1));
  assert.ok(register.records.some(r=>r.questionId==="BARKLEY-0408"&&r.referenceIndex===0));
});


test("Barkley dizziness, ankylosing-spondylitis, stenosis, oral-cancer, and TMD references are claim-matched and dated", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.equal(get("BARKLEY-0479").references.length,1);
  assert.match(get("BARKLEY-0488").references[1],/1984;27\(4\):361-368/);
  assert.match(get("BARKLEY-0488").references[1],/6231933/);
  assert.doesNotMatch(get("BARKLEY-0488").references.join(" "),/286194/);
  assert.match(get("BARKLEY-0489").references[1],/Completed 2011/);
  assert.match(get("BARKLEY-0505").references[1],/Last revised March 23, 2026/i);
  assert.match(get("BARKLEY-0506").references[0],/Last reviewed September 2026/i);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  assert.equal(register.pre2022ReferenceInstances,219);
  assert.equal(register.pre2022SourceLocators,181);
  assert.equal(register.pre2022UniqueCitationStrings,200);
  assert.equal(register.pre2022Questions,196);
  for(const id of ["BARKLEY-0479","BARKLEY-0488","BARKLEY-0489","BARKLEY-0505","BARKLEY-0506"]) assert.ok(!register.records.some(r=>r.questionId===id));
  assert.ok(register.records.some(r=>r.questionId==="BARKLEY-0513"));
  assert.ok(register.records.some(r=>r.questionId==="BARKLEY-0515"));
});


test("Barkley SOAP, childhood leukemia, pediatric lipid screening, ASA statistics, and ANA ethics sources are current or correctly dated", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0435").references[0],/Last update August 28, 2023/i);
  assert.match(get("BARKLEY-0410").references[0],/Last revised July 22, 2025/i);
  assert.equal(get("BARKLEY-0410").references.length,1);
  assert.equal(get("BARKLEY-0464").references.length,1);
  assert.match(get("BARKLEY-0464").references[0],/2026 ACC\/AHA/);
  assert.match(get("BARKLEY-0464").references[0],/children 9–11 years/i);
  assert.match(get("BARKLEY-0534").references[0],/March 7, 2016/);
  assert.match(get("BARKLEY-0537").references[0],/revised 2025 edition/i);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  assert.equal(register.pre2022ReferenceInstances,219);
  assert.equal(register.pre2022SourceLocators,181);
  assert.equal(register.pre2022UniqueCitationStrings,200);
  assert.equal(register.pre2022Questions,196);
  for(const [id,index] of [["BARKLEY-0435",0],["BARKLEY-0410",1],["BARKLEY-0464",0],["BARKLEY-0534",0],["BARKLEY-0537",0]]) assert.ok(!register.records.some(r=>r.questionId===id&&r.referenceIndex===index));
});


test("Barkley teach-back, Hirschsprung, infant GERD, and pediatric inhaler-device sources have publisher-confirmed dates/status", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0432").references[1],/last reviewed May 2023/i);
  assert.match(get("BARKLEY-0451").references[0],/Last reviewed November 2021/i);
  assert.match(get("BARKLEY-0452").references[0],/Published March 2018/i);
  assert.match(get("BARKLEY-0462").references[0],/last updated November 5, 2026/i);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  assert.equal(register.pre2022ReferenceInstances,219);
  assert.equal(register.pre2022SourceLocators,181);
  assert.equal(register.pre2022UniqueCitationStrings,200);
  assert.equal(register.pre2022Questions,196);
  for(const [id,index] of [["BARKLEY-0432",1],["BARKLEY-0451",0],["BARKLEY-0452",0],["BARKLEY-0462",0]]) assert.ok(!register.records.some(r=>r.questionId===id&&r.referenceIndex===index));
});


test("Barkley AHA syncope, De Quervain, Cochrane NNT, KDIGO hyperkalemia, and transgender screening references are reconciled", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.equal(get("BARKLEY-0338").references.length,1);
  assert.match(get("BARKLEY-0400").references[1],/Full Review: May 2024; Last Updated: May 2024/i);
  assert.match(get("BARKLEY-0429").references[0],/Last Updated November 2026/i);
  assert.match(get("BARKLEY-0472").references[0],/Published online June 17, 2020/i);
  assert.equal(get("BARKLEY-0540").references.length,1);
  assert.match(get("BARKLEY-0540").references[0],/American College of Obstetricians.*Published February 2021/);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  assert.equal(register.pre2022ReferenceInstances,219);
  assert.equal(register.pre2022SourceLocators,181);
  assert.equal(register.pre2022UniqueCitationStrings,200);
  assert.equal(register.pre2022Questions,196);
  for(const [id,index] of [["BARKLEY-0338",1],["BARKLEY-0400",1],["BARKLEY-0429",0],["BARKLEY-0472",0],["BARKLEY-0540",1]]) assert.ok(!register.records.some(r=>r.questionId===id&&r.referenceIndex===index));
});


test("Barkley citation-body dates exclude URL digits and current guideline/publisher corrections are retained", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0066").references[0],/Published online February 19, 2026/);
  for(const id of ["BARKLEY-0082","BARKLEY-0083","BARKLEY-0084"]) assert.match(get(id).references[0],/Published December 2014/);
  assert.match(get("BARKLEY-0085").references[0],/Published October 2016/);
  assert.match(get("BARKLEY-0106").references[0],/Published June 14, 2021/);
  assert.match(get("BARKLEY-0132").references[1],/Published February 1, 2020/);
  assert.match(get("BARKLEY-0134").references[0],/2025 AHA\/ACC.*Published online August 14, 2025/);
  assert.match(get("BARKLEY-0135").references[1],/DailyMed.*Revised December 12, 2025/);
  assert.equal(get("BARKLEY-0136").references.length,1);
  assert.match(get("BARKLEY-0136").references[0],/Practice Bulletin No. 222.*Published June 2020.*interim update 2025/);
  assert.match(get("BARKLEY-0139").references[0],/Published October 2018/);
  assert.match(get("BARKLEY-0147").references[0],/Published September 2024/);
  assert.equal(get("BARKLEY-0309").references.length,1);
  assert.match(get("BARKLEY-0339").references[1],/Published 2022/);
  assert.match(get("BARKLEY-0360").references[1],/Published November 2014/);
  assert.match(get("BARKLEY-0398").references[1],/Published June 15, 2019/);
  assert.match(get("BARKLEY-0442").references[1],/2026 label/);
  assert.match(get("BARKLEY-0446").references[0],/Published February 2024/);
  assert.match(get("BARKLEY-0528").references[0],/Published Spring 2005/);
  assert.match(get("BARKLEY-0540").references[0],/Published February 2021/);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.pre2022ReferenceInstances,219);
  assert.equal(register.pre2022SourceLocators,181);
  assert.equal(register.pre2022UniqueCitationStrings,200);
  assert.equal(register.pre2022Questions,196);
});


test("Barkley hemochromatosis, acute hip imaging, and orbital cellulitis sources are publisher-dated", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0481").references[1],/updated July 2011/);
  assert.match(get("BARKLEY-0487").references[1],/2024 Update.*published May 2025/i);
  assert.match(get("BARKLEY-0501").references[0],/Last updated August 12, 2026/);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  assert.equal(register.pre2022ReferenceInstances,219);
  assert.equal(register.pre2022SourceLocators,181);
  assert.equal(register.pre2022UniqueCitationStrings,200);
  assert.equal(register.pre2022Questions,196);
  for(const [id,index] of [["BARKLEY-0481",1],["BARKLEY-0487",1],["BARKLEY-0501",0]]) assert.ok(!register.records.some(r=>r.questionId===id&&r.referenceIndex===index));
});


test("Barkley elder-abuse, office E/M, and Orem theory references have current or dated publisher support", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const get=id=>all.find(q=>q.questionId===id);
  assert.match(get("BARKLEY-0516").references[1],/Last modified March 25, 2025/i);
  assert.match(get("BARKLEY-0519").references[0],/2023 CPT.*Effective January 1, 2023/i);
  assert.match(get("BARKLEY-0530").references[0],/Published online April 20, 2021/i);
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  assert.equal(register.totalReferenceInstances,773);
  assert.equal(register.undatedReferenceInstances,42);
  assert.equal(register.uniqueUndatedSourceLocators,39);
  assert.equal(register.pre2022ReferenceInstances,219);
  assert.equal(register.pre2022SourceLocators,181);
  assert.equal(register.pre2022UniqueCitationStrings,200);
  assert.equal(register.pre2022Questions,196);
  for(const [id,index] of [["BARKLEY-0516",1],["BARKLEY-0519",0],["BARKLEY-0530",0]]) assert.ok(!register.records.some(r=>r.questionId===id&&r.referenceIndex===index));
});


test("Barkley panic and predictive-value citations resolve to current claim-aligned sources", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const register=JSON.parse(fs.readFileSync(path.join(root,"docs/barkley-undated-reference-instance-register-2026-12-26.json"),"utf8"));
  const panic=all.find(q=>q.questionId==="BARKLEY-0391");
  assert.ok(panic.references.some(r=>r.includes("medlineplus.gov/ency/article/000924.htm") && /May 15, 2026/.test(r)));
  assert.ok(panic.references.some(r=>r.includes("msdmanuals.com/professional/") && /April 2026/.test(r)));
  assert.ok(!panic.references.some(r=>r.includes("psychiatry.org/patients-families/anxiety-disorders/panic-disorder")));
  const ppv=all.find(q=>q.questionId==="BARKLEY-0428");
  assert.ok(ppv.references.some(r=>r.includes("merckmanuals.com/professional/") && /April 2026/.test(r)));
  assert.ok(!ppv.references.some(r=>r.includes("archive.cdc.gov")));
  const glossary=all.find(q=>q.questionId==="BARKLEY-0407");
  assert.ok(glossary.references.some(r=>r.includes("cdc.gov/reproductive-health/glossary") && /May 15, 2024/.test(r)));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0407"));
  assert.ok(!register.records.some(r=>r.questionId==="BARKLEY-0391" || r.questionId==="BARKLEY-0428"));
});


test("Barkley older essential-tremor and antipsychotic-monitoring sources are reconciled with current evidence", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const tremor=all.find(q=>q.questionId==="BARKLEY-0197");
  assert.match(tremor.stem,/commonly used medication options/i);
  assert.match(tremor.rationale.correctAnswer,/2026/i);
  assert.match(tremor.rationale.correctAnswer,/insufficient for confident efficacy conclusions/i);
  assert.ok(tremor.references.some(r=>r.includes("doi.org/10.1002/mds.70184") && /January 20, 2026/.test(r)));
  const monitoring=all.find(q=>q.questionId==="BARKLEY-0213");
  assert.ok(monitoring.references.some(r=>r.includes("Standards of Care in Diabetes—2026") && /2.16b/.test(r)));
  assert.ok(!monitoring.references.some(r=>r.includes("2004;27:596-601")));
});


test("Barkley RhIg, PCOS, and tinea capitis references use accessible current primary sources", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const rh=all.find(q=>q.questionId==="BARKLEY-0141");
  assert.ok(rh.references.some(r=>r.includes("pmc.ncbi.nlm.nih.gov/articles/PMC13344329") && /endorsed by ACOG June 2026/i.test(r)));
  assert.ok(rh.references.some(r=>r.includes("doi.org/10.1097/AOG.0000000000002232")));
  assert.ok(!rh.references.some(r=>r.includes("acog.org/womens-health/faqs/the-rh-factor")));
  const pcos=all.find(q=>q.questionId==="BARKLEY-0152");
  assert.equal(pcos.references.length,1);
  assert.ok(pcos.references[0].includes("2023 International Evidence-based Guideline"));
  const tinea=all.find(q=>q.questionId==="BARKLEY-0244");
  assert.equal(tinea.references.length,1);
  assert.ok(tinea.references[0].includes("2024–2027 Report of the Committee on Infectious Diseases"));
});


test("Barkley bronchiolitis and rotavirus references use current guidance rather than expired/obsolete guidelines", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const bronchiolitis=all.find(q=>q.questionId==="BARKLEY-0171");
  assert.ok(bronchiolitis.references.some(r=>r.includes("nice.org.uk/guidance/ng9") && /last updated August 9, 2021/i.test(r)));
  assert.ok(!bronchiolitis.references.some(r=>r.includes("peds.2014-2742")));
  assert.match(bronchiolitis.clinicalPearl,/NICE NG9.*90%/);
  const rota=all.find(q=>q.questionId==="BARKLEY-0323");
  assert.ok(rota.references.some(r=>r.includes("child-adolescent-catch-up.html") && /2025/.test(r)));
  assert.ok(!rota.references.some(r=>r.includes("mmwrhtml/rr5802a1")));
});


test("Barkley evidence hierarchy question cites Oxford CEBM for the level-of-evidence claim", () => {
  const all=[];
  for(let i=1;i<=13;i++) all.push(...JSON.parse(fs.readFileSync(path.join(root,"data/barkley/batches",`batch-${String(i).padStart(2,"0")}.json`),"utf8")));
  const item=all.find(q=>q.questionId==="BARKLEY-0531");
  assert.ok(item.references.some(r=>r.includes("cebm.ox.ac.uk/resources/levels-of-evidence/levels-of-evidence-introductory-document")));
  assert.ok(item.references.some(r=>r.includes("cochrane.org/evidence/what-are-systematic-reviews")));
  assert.equal(item.correctOptionId,"C");
});

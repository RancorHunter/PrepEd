import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeCmcQuestion } from "../js/cmc-question-adapter.js";
import { getCertification } from "../js/certification-registry.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = relative => JSON.parse(fs.readFileSync(path.join(root, relative), "utf8"));
const batches = Array.from({ length: 23 }, (_, index) => {
  const number = String(index + 1).padStart(3, "0");
  const batch = read("content/cmc/batches/batch-" + number + ".json");
  return Array.isArray(batch) ? batch : batch.questions;
});
const questions = batches.flat();

test("CMC bank contains 1,029 sequential, unique question IDs", () => {
  assert.equal(questions.length, 1030);
  const ids = questions.map(question => question.id);
  assert.equal(new Set(ids).size, 1030);
  assert.equal(ids[0], "CMC-0001");
  assert.equal(ids.at(-1), "CMC-1030");
  ids.forEach((id, index) => assert.equal(id, "CMC-" + String(index + 1).padStart(4, "0")));
});

test("CMC domain counts reconcile to the current AACN blueprint inventory", () => {
  const blueprint = read("data/cmc/blueprint.json");
  const counts = Object.fromEntries(blueprint.domains.map(domain => [domain.id, 0]));
  for (const question of questions) {
    const domain = blueprint.domains.find(item => item.label === question.domain);
    assert.ok(domain, "known domain for " + question.id);
    counts[domain.id]++;
  }
  for (const domain of blueprint.domains) assert.equal(counts[domain.id], domain.bankQuestions, domain.label);
  assert.equal(Object.values(counts).reduce((sum, count) => sum + count, 0), 1030);
});

test("all CMC source questions normalize through the learner adapter", () => {
  for (const source of questions) {
    const normalized = normalizeCmcQuestion(source);
    assert.equal(normalized.questionId, source.id);
    assert.equal(normalized.options.length, 4);
    assert.equal(normalized.correctOptionId, source.correctAnswer);
    assert.equal(normalized.rationale.distractors.length, 3);
    assert.equal(normalized.references.length, source.references.length);
  }
});

test("CMC normalized question stems contain no exact duplicates", () => {
  const stems = new Map();
  const duplicates = [];
  for (const question of questions) {
    const normalized = question.stem.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (stems.has(normalized)) duplicates.push([stems.get(normalized), question.id].sort().join("|"));
    else stems.set(normalized, question.id);
  }
  assert.deepEqual(duplicates, []);
});


test("CMC VF and pulseless-VT items test distinct defibrillation-cycle decisions", () => {
  const vf = questions.find(question => question.id === "CMC-0089");
  const pvt = questions.find(question => question.id === "CMC-0325");
  assert.equal(vf.subcategory, "Defibrillation");
  assert.equal(pvt.subcategory, "Post-defibrillation CPR cycle");
  assert.match(pvt.stem, /receives an unsynchronized defibrillation shock/i);
  assert.equal(pvt.correctAnswer, "B");
  assert.match(pvt.rationale, /resume high-quality CPR for 2 minutes/i);
  assert.match(pvt.rationale, /reassess the rhythm at the end of the cycle/i);
});

test("standard CMC availability includes the evidence-based verified bank", () => {
  const statuses = getCertification("cmc").releaseStatuses;
  assert.deepEqual(statuses, ["evidence_based_verified", "release_approved"]);
  assert.equal(questions.filter(question => statuses.includes(question.clinicalReviewStatus)).length, 1030);
  assert.ok(questions.every(question => question.authoringStatus === "complete_draft"));
});


// Keep these inventory assertions synchronized with data/cmc/reference-audit.json and all three detail shards.
test("all CMC references have publication years and match the maintained audit inventory", () => {
  const allReferences = questions.flatMap(question => question.references || []);
  assert.equal(allReferences.length, 1169);
  assert.ok(allReferences.every(reference => Number.isInteger(reference.year)));
  const audit = read("data/cmc/reference-audit.json");
  assert.equal(audit.questionCount, 1030);
  assert.equal(audit.referenceInstances, allReferences.length);
  const detailShards = [
    read("data/cmc/reference-audit-batches-001-010.json"),
    read("data/cmc/reference-audit-batches-011-021.json"),
    read("data/cmc/reference-audit-batches-022-023.json")
  ];
  assert.equal(detailShards.reduce((sum, shard) => sum + shard.referenceInstances, 0), audit.referenceInstances);
  const normalizedUrls = new Set(detailShards.flatMap(shard => shard.sources.map(source => source.url.replace(/\/$/, "").toLowerCase())));
  assert.equal(normalizedUrls.size, audit.uniqueNormalizedUrls);
  assert.equal(audit.uniqueNormalizedUrls, 364);
  assert.equal(audit.pre2022ReferenceInstances, 284);
  assert.equal(audit.missingYearReferenceInstances, 0);
  assert.equal(audit.missingUrlReferenceInstances, 0);
  const pendingSources = detailShards.flatMap(shard => shard.sources).filter(source => source.currencyStatus === "pending_individual_review");
  const normalizeUrl = url => String(url || "").replace(/\/$/, "").toLowerCase();
  const pendingUniqueUrls = new Set(pendingSources.map(source => normalizeUrl(source.url)));
  assert.equal(pendingUniqueUrls.size, audit.pendingCurrencyReviewSourceGroups);
  assert.equal(audit.pendingCurrencyReviewSourceGroups, 0);
  assert.equal(pendingSources.reduce((sum, source) => sum + source.referenceInstances, 0), audit.pendingCurrencyReviewReferenceInstances);
  assert.equal(audit.pendingCurrencyReviewReferenceInstances, 0);
  for (const shard of detailShards) {
    assert.equal(shard.uniqueNormalizedUrls, new Set(shard.sources.map(source => normalizeUrl(source.url))).size);
  }
  const referenceShards = detailShards;
  const rawByShard = [new Map(), new Map(), new Map()];
  questions.forEach(question => {
    const questionNumber = Number(question.id.split("-")[1]);
    const shardIndex = questionNumber <= 500 ? 0 : questionNumber <= 1029 ? 1 : 2;
    for (const reference of question.references || []) {
      const key = normalizeUrl(reference.url);
      if (!rawByShard[shardIndex].has(key)) rawByShard[shardIndex].set(key, []);
      rawByShard[shardIndex].get(key).push(question.id);
    }
  });
  referenceShards.forEach((shard, shardIndex) => {
    for (const source of shard.sources) {
      const key = normalizeUrl(source.url);
      const questionIds = rawByShard[shardIndex].get(key) || [];
      assert.equal(source.referenceInstances, questionIds.length, "reference instance count for " + source.url);
      assert.deepEqual([...source.questionIds].sort(), [...new Set(questionIds)].sort(), "question mapping for " + source.url);
    }
    for (const [key, questionIds] of rawByShard[shardIndex]) {
      const source = shard.sources.find(item => normalizeUrl(item.url) === key);
      assert.ok(source, "source inventory includes " + key);
      assert.deepEqual([...source.questionIds].sort(), [...new Set(questionIds)].sort(), "all questions mapped for " + key);
    }
  });
  assert.equal(audit.pre2022ReferenceInstances, allReferences.filter(reference => Number.isInteger(reference.year) && reference.year < 2022).length);

});


test("CMC-0048 and CMC-0145 test distinct low- and high-venous-saturation interpretations", () => {
  const low = questions.find(question => question.id === "CMC-0048");
  const high = questions.find(question => question.id === "CMC-0145");
  assert.match(low.stem, /mixed venous oxygen saturation/i);
  assert.match(high.stem, /ScvO₂ is 86%/);
  assert.equal(high.correctAnswer, "B");
  assert.match(high.rationale, /impaired cellular oxygen extraction|microcirculatory shunting/i);
  assert.ok(high.references.some(reference => reference.url === "https://doi.org/10.1097/CCM.0000000000007075" && reference.year === 2026));
});


test("CMC HLH recognition question includes current early-recognition guidance", () => {
  const question = questions.find(item => item.id === "CMC-0567");
  assert.match(question.stem, /^An adult critically ill patient/);
  assert.match(question.rationale, /no single criteria set is sufficient/i);
  assert.ok(question.references.some(reference => reference.url === "https://pmc.ncbi.nlm.nih.gov/articles/PMC11017727/" && reference.year === 2023));
  assert.ok(question.references.some(reference => reference.url === "https://doi.org/10.1016/S2665-9913(23)00273-4" && reference.year === 2024));
});


test("CMC catheter-infection and acute-liver-failure questions use current guidance", () => {
  const catheter = questions.find(question => question.id === "CMC-0117");
  assert.ok(catheter.references.some(reference => reference.url === "https://doi.org/10.1093/cid/ciae104" && reference.year === 2024));
  assert.ok(!catheter.references.some(reference => reference.url.includes("369414")), "archived 2009 catheter guideline removed");
  for (const id of ["CMC-0165", "CMC-0813", "CMC-0822"]) {
    const question = questions.find(item => item.id === id);
    assert.ok(question.references.some(reference => reference.url === "https://www.aasld.org/practice-guidelines/acute-liver-failure" && reference.year === 2024), id);
    assert.ok(!question.references.some(reference => reference.url === "https://www.aasld.org/practice-guidelines/management-acute-liver-failure"), id);
  }
  const hypoxicHepatitis = questions.find(question => question.id === "CMC-0966");
  assert.ok(hypoxicHepatitis.references.some(reference => reference.url === "https://www.aasld.org/practice-guidelines/management-acute-liver-failure" && reference.year === 2011));
});


test("CMC pheochromocytoma questions no longer cite the retired 2014 Endocrine Society guideline", () => {
  for (const id of ["CMC-0544", "CMC-0713"]) {
    const question = questions.find(item => item.id === id);
    assert.ok(question.references.some(reference => reference.url === "https://www.jstage.jst.go.jp/article/endocrj/73/1/73_EJ25-0165/_html/-char/en" && reference.year === 2026), id);
    assert.ok(!question.references.some(reference => reference.url.includes("jc.2014-1498") || reference.url.includes("/99/6/1915/2537399")), id);
  }
});


test("CMC Ebstein anomaly question uses the 2025 adult congenital heart disease guideline", () => {
  const question = questions.find(item => item.id === "CMC-0409");
  assert.ok(question.references.some(reference => reference.url === "https://www.jacc.org/doi/full/10.1016/j.jacc.2025.09.006" && reference.year === 2025));
  assert.ok(!question.references.some(reference => reference.url.includes("5898606")));
});

test("CMC near-duplicate remediation distinguishes pancreatitis severity from local complications and pacemaker failure modes",()=>{
  const byId=new Map(questions.map(question=>[question.id,question]));
  const pancreatitis=byId.get("CMC-0416");
  assert.match(pancreatitis.stem,/acute peripancreatic fluid collection/i);
  assert.match(pancreatitis.rationale,/local complication/i);
  assert.equal(pancreatitis.correctAnswer,"B");
  const pacing=byId.get("CMC-0475");
  assert.match(pacing.stem,/no pacing spikes/i);
  assert.match(pacing.subcategory,/failure to pace/i);
  assert.equal(pacing.correctAnswer,"A");
  assert.notEqual(pacing.subcategory,byId.get("CMC-0037").subcategory);
});

test("CMC-0220 TRALI question cites the correct 2019 consensus DOI",()=>{
  const question=questions.find(item=>item.id==="CMC-0220");
  assert.equal(question.references[0].url,"https://doi.org/10.1111/trf.15311");
  assert.match(question.references[0].title,/transfusion-related acute lung injury/i);
  assert.ok(!question.references.some(reference=>reference.url==="https://doi.org/10.1161/CIRCULATIONAHA.119.040631"));
});

test("current CMC guideline companions cover hemodynamic monitoring, sarcoidosis, LVAD support, and SCAD",()=>{
  const byId=new Map(questions.map(question=>[question.id,question]));
  const has=(id,url)=>assert.ok(byId.get(id).references.some(reference=>reference.url===url),id+" includes its current guideline companion");
  const esicm="https://pure.eur.nl/ws/portalfiles/portal/215348682/ESICM_guidelines_on_circulatory_shock_and_hemodynamic_monitoring_2025.pdf";
  for(const id of ["CMC-0196","CMC-0345","CMC-0495","CMC-0548","CMC-0549","CMC-0697","CMC-0797","CMC-0845","CMC-0846","CMC-0948"])has(id,esicm);
  for(const id of ["CMC-0359","CMC-0746"])has(id,"https://doi.org/10.1161/CIR.0000000000001240");
  for(const id of ["CMC-0274","CMC-0684","CMC-0744"])has(id,"https://www.jhltonline.org/article/S1053-2498(23)01842-9/fulltext");
  for(const id of ["CMC-0252","CMC-0707"])has(id,"https://doi.org/10.1161/cir.0000000000001038");
  has("CMC-0469","https://doi.org/10.1053/j.akdh.2025.03.002");
});

test("CMC current companions refresh toxicology, status epilepticus, POCUS, and eosinophilic pneumonia sources",()=>{const byId=new Map(questions.map(q=>[q.id,q]));const has=(id,url)=>assert.ok(byId.get(id).references.some(r=>r.url===url),id+" includes current companion");has("CMC-0119","https://doi.org/10.1161/CIR.0000000000001380");has("CMC-0294","https://www.nice.org.uk/guidance/ng217/chapter/treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures");has("CMC-0396","https://www.scielo.br/scielo.php?pid=S0066-782X2026000405005&script=sci_arttext&tlng=en");has("CMC-0466","https://www.msdmanuals.com/professional/pulmonary-disorders/interstitial-lung-diseases/acute-eosinophilic-pneumonia");});


test("CMC current-source refreshes replace superseded primary-prevention guidance and support fulminant CDI", () => {
  const primary = questions.find(question => question.id === "CMC-0599");
  assert.ok(primary.references.some(reference => reference.url === "https://doi.org/10.1016/j.jacc.2026.08.038" && reference.year === 2026));
  assert.ok(!primary.references.some(reference => reference.url === "https://www.ahajournals.org/doi/10.1161/CIR.0000000000000678"));
  const audit = read("data/cmc/reference-audit-batches-011-021.json");
  assert.ok(audit.sources.some(source => source.url === "https://doi.org/10.1016/j.jacc.2026.08.038" && source.currencyStatus === "current_2026_guideline"));
  assert.ok(audit.supersededSources.some(source => source.url === "https://www.ahajournals.org/doi/10.1161/CIR.0000000000000678" && source.supersededBy === "https://doi.org/10.1016/j.jacc.2026.08.038"));
  for (const id of ["CMC-0520", "CMC-0819"]) {
    const question = questions.find(item => item.id === id);
    assert.ok(question.references.some(reference => reference.url === "https://doi.org/10.1016/j.cgh.2026.05.007" && reference.year === 2026));
  }
  assert.ok(audit.sources.some(source => source.url === "https://doi.org/10.1016/j.cgh.2026.05.007" && source.questionIds.includes("CMC-0520") && source.questionIds.includes("CMC-0819")));
});

test("CMC current-source audit includes current Tokyo, STS, HRS, WAO, and ISHNE guidance", () => {
  const audit = read("data/cmc/reference-audit-batches-011-021.json");
  const expected = [
    "https://doi.org/10.1002/jhbp.512",
    "https://doi.org/10.1016/j.athoracsur.2021.03.033",
    "https://doi.org/10.1016/j.hrthm.2019.03.002",
    "https://doi.org/10.1016/j.waojou.2020.100472",
    "https://doi.org/10.1111/anec.12447"
  ];
  for (const url of expected) {
    const source = audit.sources.find(item => item.url === url);
    assert.ok(source, "current source exists: " + url);
    assert.equal(source.currencyStatus, "current_guideline_checked");
  }
  const sts = audit.sources.find(item => item.url === "https://doi.org/10.1016/j.athoracsur.2021.03.033");
  assert.equal(sts.referenceInstances, 3);
  assert.deepEqual(sts.questionIds, ["CMC-0580", "CMC-0717", "CMC-0720"]);
});

test("CMC final source-currency batch has current companions and no pending groups",()=>{const byId=new Map(questions.map(q=>[q.id,q]));const expected=[["CMC-0564","https://doi.org/10.1002/jhm.70199"],["CMC-0612","https://doi.org/10.1097/DCR.0000000000002159"],["CMC-0613","https://doi.org/10.1016/j.euros.2025.01.017"],["CMC-0715","https://pubmed.ncbi.nlm.nih.gov/39213184/"],["CMC-0814","https://doi.org/10.1136/ard-2022-223764"],["CMC-0852","https://doi.org/10.1097/HS9.0000000000000750"],["CMC-0862","https://www.sccm.org/clinical-resources/guidelines/guidelines/guidelines-for-the-administration-of-neuromuscular-blockade"],["CMC-0871","https://academic.oup.com/eurheartj/article/44/37/3503/7246608"],["CMC-0916","https://www.msdmanuals.com/professional/pulmonary-disorders/interstitial-lung-diseases/acute-eosinophilic-pneumonia"]];for(const [id,url] of expected)assert.ok(byId.get(id).references.some(r=>r.url===url),id+" includes current companion");const audit=read("data/cmc/reference-audit-batches-011-021.json");assert.equal(audit.sources.find(s=>s.url==="https://doi.org/10.1164/rccm.201610-2075ST").currencyStatus,"superseded_guideline");assert.equal(audit.sources.find(s=>s.url==="https://www.jacc.org/doi/10.1016/j.jacc.2020.09.011").currencyStatus,"superseded_guideline");assert.equal(audit.pendingCurrencyReviewSourceGroups,0);assert.equal(audit.pendingCurrencyReviewReferenceInstances,0);});

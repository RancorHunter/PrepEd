import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const questions = [];
const manualReviewData = JSON.parse(fs.readFileSync(path.join(root, "data/cmc/overlap-manual-review.json"), "utf8"));
const manualReviewByPair = new Map(manualReviewData.dispositions.map(item => [item.ids.slice().sort().join("|"), item]));
for (let batchNumber = 1; batchNumber <= 23; batchNumber++) {
  const file = path.join(root, "content/cmc/batches/batch-" + String(batchNumber).padStart(3, "0") + ".json");
  const batch = JSON.parse(fs.readFileSync(file, "utf8"));
  questions.push(...(Array.isArray(batch) ? batch : batch.questions));
}
const stop = new Set([
  "which","what","when","where","most","appropriate","patient","patients","adult","adults","with","that","this","have","does","after","before","there","their","from","while","should","would","about","following","best","years","year","reports","presents","history","examination","reveals","shows","management","assessment","current","initial","next","likely","because","given","setting","clinical","care","use","using","without","normal","acute","chronic","severe"
]);
const normalize = value => String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const tokens = value => new Set(normalize(value).split(/\s+/).filter(word => word.length > 2 && !stop.has(word)));
const subtopic = value => normalize(value);
const tokenSets = questions.map(question => tokens(question.stem));
const answerText = question => question.options?.[question.correctAnswer] || "";
const answerSets = questions.map(question => tokens(answerText(question)));
const exact = new Map();
const candidates = [];
for (let i = 0; i < questions.length; i++) {
  const a = questions[i];
  const normalizedA = normalize(a.stem);
  if (exact.has(normalizedA)) {
    candidates.push({ questionA: exact.get(normalizedA), questionB: a, similarity: 1, exactStem: true, sameSubcategory: subtopic(exact.get(normalizedA).subcategory) === subtopic(a.subcategory) });
  } else exact.set(normalizedA, a);
  for (let j = i + 1; j < questions.length; j++) {
    const b = questions[j];
    const A = tokenSets[i], B = tokenSets[j];
    let intersection = 0;
    for (const token of A) if (B.has(token)) intersection++;
    const similarity = intersection / Math.max(1, A.size + B.size - intersection);
    const answerA = answerText(a);
    const answerB = answerText(b);
    const answerTokensA = answerSets[i], answerTokensB = answerSets[j];
    let answerIntersection = 0;
    for (const token of answerTokensA) if (answerTokensB.has(token)) answerIntersection++;
    const answerSimilarity = answerIntersection / Math.max(1, answerTokensA.size + answerTokensB.size - answerIntersection);
    const sameCorrectAnswer = normalize(answerA) === normalize(answerB);
    const sameSubcategory = subtopic(a.subcategory) === subtopic(b.subcategory);
    if (similarity >= 0.42 || (sameSubcategory && similarity >= 0.3) || (sameCorrectAnswer && similarity >= 0.25) || (answerSimilarity >= 0.75 && similarity >= 0.2)) {
      candidates.push({ questionA: a, questionB: b, similarity: Number(similarity.toFixed(4)), answerSimilarity: Number(answerSimilarity.toFixed(4)), sameCorrectAnswer, correctAnswerA: answerA, correctAnswerB: answerB, exactStem: normalizedA === normalize(b.stem), sameSubcategory });
    }
  }
}
const deduped = new Map();
for (const item of candidates) {
  const key = [item.questionA.id, item.questionB.id].sort().join("|");
  if (!deduped.has(key) || item.similarity > deduped.get(key).similarity) deduped.set(key, item);
}
const sorted = [...deduped.values()].sort((a, b) => Number(b.exactStem) - Number(a.exactStem) || Number(b.sameCorrectAnswer) - Number(a.sameCorrectAnswer) || b.similarity - a.similarity);
const report = {
  generatedAt: new Date().toISOString(),
  scope: { questions: questions.length, firstId: questions[0]?.id, lastId: questions.at(-1)?.id, batches: 23 },
  manualReviewSource: "data/cmc/overlap-manual-review.json",
  manuallyReviewedDistinctPairCount: 0,
  unresolvedCandidatePairCount: 0,
  unmatchedManualReviewCount: 0,
  method: { metric: "Jaccard similarity over normalized clinical-stem and correct-answer tokens", tokenSimilarityThreshold: 0.42, sameSubcategoryThreshold: 0.3, sameCorrectAnswerStemThreshold: 0.25, answerSimilarityThreshold: 0.75, combinedAnswerStemThreshold: 0.2, stopwordCount: stop.size },
  exactStemPairs: sorted.filter(item => item.exactStem).map(item => ({ ids: [item.questionA.id, item.questionB.id], similarity: item.similarity })),
  candidatePairCount: sorted.length,
  candidates: sorted.map(item => ({
    ids: [item.questionA.id, item.questionB.id],
    similarity: item.similarity,
    answerSimilarity: item.answerSimilarity || 0,
    sameCorrectAnswer: Boolean(item.sameCorrectAnswer),
    correctAnswerA: item.correctAnswerA || answerText(item.questionA),
    correctAnswerB: item.correctAnswerB || answerText(item.questionB),
    exactStem: item.exactStem,
    sameDomain: item.questionA.domain === item.questionB.domain,
    sameSubcategory: item.sameSubcategory,
    domainA: item.questionA.domain,
    domainB: item.questionB.domain,
    subcategoryA: item.questionA.subcategory,
    subcategoryB: item.questionB.subcategory,
    stemA: item.questionA.stem,
    stemB: item.questionB.stem,
    manualReview: manualReviewByPair.get([item.questionA.id, item.questionB.id].sort().join("|")) || null
  }))
};
const matchedManualReviewKeys = new Set(report.candidates.filter(item => item.manualReview).map(item => item.ids.slice().sort().join("|")));
report.manuallyReviewedDistinctPairCount = report.candidates.filter(item => item.manualReview?.disposition === "DISTINCT_OBJECTIVES").length;
report.unresolvedCandidatePairCount = report.candidates.filter(item => !item.manualReview || item.manualReview.disposition !== "DISTINCT_OBJECTIVES").length;
report.unmatchedManualReviewCount = manualReviewData.dispositions.filter(item => !matchedManualReviewKeys.has(item.ids.slice().sort().join("|"))).length;
const output = path.join(root, "data/cmc/duplicate-screen-latest.json");
if (process.argv.includes("--write")) fs.writeFileSync(output, JSON.stringify(report, null, 2) + "\n");
console.log("CMC objective-overlap screen: " + questions.length + " questions; " + report.exactStemPairs.length + " exact-stem pair(s); " + report.candidatePairCount + " similarity candidate pair(s); " + report.manuallyReviewedDistinctPairCount + " manually reviewed as distinct; " + report.unresolvedCandidatePairCount + " unresolved; " + report.unmatchedManualReviewCount + " unmatched manual review(s).");
for (const item of report.candidates.slice(0, 250)) {
  console.log(item.ids.join(" ↔ ") + " | Jaccard " + item.similarity.toFixed(2) + " | " + item.subcategoryA + " / " + item.subcategoryB + " | " + item.stemA + " || " + item.stemB);
}
if (report.candidatePairCount > 250) console.log("Full candidate list written to data/cmc/duplicate-screen-latest.json.");
if (report.exactStemPairs.length || report.unresolvedCandidatePairCount || report.unmatchedManualReviewCount) process.exitCode = 1;

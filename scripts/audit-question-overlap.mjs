import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = path.join(root, "artifacts/fnp-objective-overlap-screen.json");
const manualReviewPath = path.join(root, "data/fnp/overlap-manual-review.json");
const metadata = JSON.parse(fs.readFileSync(path.join(root, "data/fnp/metadata.json"), "utf8"));
const stop = new Set(["which","what","most","appropriate","patient","patients","with","that","this","have","does","after","before","there","their","from","when","while","should","would","about","following","best","years","year","reports","presents","history","examination","reveals","shows","management","assessment"]);
const questions = metadata.categories.flatMap(category =>
  JSON.parse(fs.readFileSync(path.join(root, category.file), "utf8")).map(question => ({
    ...question,
    categoryId: category.id,
    category: category.label
  }))
);
const manualReview = JSON.parse(fs.readFileSync(manualReviewPath, "utf8"));
const pairKey = ids => [...ids].sort().join("::");
const questionIds = new Set(questions.map(question => question.questionId));
const manualPairs = new Map();
for (const item of manualReview.reviewedPairs || []) {
  if (!Array.isArray(item.questionIds) || item.questionIds.length !== 2 || item.questionIds.some(id => !questionIds.has(id))) {
    throw new Error("Manual overlap review must reference two current, unique question IDs.");
  }
  if (!["DISTINCT_OBJECTIVES"].includes(item.disposition) || !item.rationale?.trim()) {
    throw new Error("Manual overlap review requires a supported disposition and written rationale.");
  }
  const key = pairKey(item.questionIds);
  if (manualPairs.has(key)) throw new Error("Duplicate manual overlap review pair: " + key);
  manualPairs.set(key, item);
}

const normalize = value => String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
const words = stem => new Set(normalize(stem).split(" ").filter(word => word.length > 3 && !stop.has(word)));
const tokenSets = questions.map(question => words(question.stem));
const exactMap = new Map();
for (const question of questions) {
  const stem = normalize(question.stem);
  if (!exactMap.has(stem)) exactMap.set(stem, []);
  exactMap.get(stem).push(question.questionId);
}
const exactStemDuplicateGroups = [...exactMap.entries()]
  .filter(([, ids]) => ids.length > 1)
  .map(([normalizedStem, questionIds]) => ({ normalizedStem, questionIds: questionIds.sort() }));
const candidates = [];
for (let i = 0; i < questions.length; i++) {
  for (let j = i + 1; j < questions.length; j++) {
    const a = questions[i], b = questions[j];
    const subtopicA = normalize(a.taxonomy?.subtopic);
    const subtopicB = normalize(b.taxonomy?.subtopic);
    const sameSubtopic = Boolean(subtopicA) && subtopicA === subtopicB;
    const A = tokenSets[i], B = tokenSets[j];
    let intersection = 0;
    for (const token of A) if (B.has(token)) intersection++;
    const similarity = intersection / Math.max(1, A.size + B.size - intersection);
    if (sameSubtopic || similarity >= 0.55) {
      candidates.push({
        questionIds: [a.questionId, b.questionId],
        categories: [a.category, b.category],
        categoryIds: [a.categoryId, b.categoryId],
        subtopics: [a.taxonomy?.subtopic || "", b.taxonomy?.subtopic || ""],
        similarity: Number(similarity.toFixed(4)),
        sameSubtopic,
        stems: [a.stem, b.stem]
      });
    }
  }
}
candidates.sort((a, b) => Number(b.sameSubtopic) - Number(a.sameSubtopic) || b.similarity - a.similarity);
const reviewedCandidates = candidates.map(item => ({
  ...item,
  manualReview: manualPairs.get(pairKey(item.questionIds)) || null
}));
const unresolvedCandidates = reviewedCandidates.filter(item => !item.manualReview);
const unmatchedManualReviews = [...manualPairs.keys()].filter(key =>
  !candidates.some(item => pairKey(item.questionIds) === key)
);
const report = {
  auditVersion: "1.1.0",
  generatedAt: new Date().toISOString(),
  questionCount: questions.length,
  exactStemDuplicateGroupCount: exactStemDuplicateGroups.length,
  exactStemDuplicateGroups,
  candidatePairCount: candidates.length,
  manuallyReviewedDistinctPairCount: reviewedCandidates.length - unresolvedCandidates.length,
  unresolvedCandidatePairCount: unresolvedCandidates.length,
  unmatchedManualReviewCount: unmatchedManualReviews.length,
  similarityThreshold: 0.55,
  candidateRule: "same normalized taxonomy subtopic OR token Jaccard similarity >= 0.55",
  manualReviewSource: "data/fnp/overlap-manual-review.json",
  candidates: reviewedCandidates
};
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(report, null, 2) + "\n");
console.log("FNP overlap screen: " + questions.length + " questions; " + exactStemDuplicateGroups.length + " exact duplicate groups; " + candidates.length + " candidate pairs; " + (reviewedCandidates.length - unresolvedCandidates.length) + " manually reviewed as distinct; " + unresolvedCandidates.length + " unresolved.");
console.log("Wrote " + path.relative(root, outputPath));
if (exactStemDuplicateGroups.length || unresolvedCandidates.length || unmatchedManualReviews.length) {
  for (const item of unresolvedCandidates.slice(0, 40)) {
    console.log(item.questionIds.join(" ↔ ") + " | " + item.similarity.toFixed(2) + " | " + item.subtopics.join(" / "));
  }
  if (unmatchedManualReviews.length) console.error("Manual overlap reviews no longer match current candidate pairs: " + unmatchedManualReviews.join(", "));
  console.error("Resolve exact duplicates, unresolved candidate pairs, or stale manual-review entries before merging.");
  process.exitCode = 1;
}

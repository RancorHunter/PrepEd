import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = path.join(root, "artifacts/fnp-objective-overlap-screen.json");
const metadata = JSON.parse(fs.readFileSync(path.join(root, "data/fnp/metadata.json"), "utf8"));
const stop = new Set(["which","what","most","appropriate","patient","patients","with","that","this","have","does","after","before","there","their","from","when","while","should","would","about","following","best","years","year","reports","presents","history","examination","reveals","shows","management","assessment"]);
const questions = metadata.categories.flatMap(category =>
  JSON.parse(fs.readFileSync(path.join(root, category.file), "utf8")).map(question => ({
    ...question,
    categoryId: category.id,
    category: category.label
  }))
);
const normalize = value => String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\\s+/g, " ");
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
const report = {
  auditVersion: "1.0.0",
  generatedAt: new Date().toISOString(),
  questionCount: questions.length,
  exactStemDuplicateGroupCount: exactStemDuplicateGroups.length,
  exactStemDuplicateGroups,
  candidatePairCount: candidates.length,
  similarityThreshold: 0.55,
  candidateRule: "same normalized taxonomy subtopic OR token Jaccard similarity >= 0.55",
  candidates
};
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(report, null, 2) + "\n");
console.log("FNP overlap screen: " + questions.length + " questions; " + exactStemDuplicateGroups.length + " exact duplicate groups; " + candidates.length + " candidate pairs.");
console.log("Wrote " + path.relative(root, outputPath));
if (exactStemDuplicateGroups.length || candidates.length) {
  for (const item of candidates.slice(0, 40)) {
    console.log(item.questionIds.join(" ↔ ") + " | " + item.similarity.toFixed(2) + " | " + item.subtopics.join(" / "));
  }
  console.error("Review flagged pairs and confirm distinct objectives or revise redundant objectives before merging.");
  process.exitCode = 1;
}

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const metadataPath = path.join(root, "data/fnp/metadata.json");
const metadata = JSON.parse(fs.readFileSync(metadataPath, "utf8"));
const masterPath = path.join(root, metadata.masterQuestionFile);
const questions = JSON.parse(fs.readFileSync(masterPath, "utf8"));
if (!Array.isArray(questions)) throw new Error("The FNP master question file must contain a JSON array.");

const categories = new Map(metadata.categories.map(category => [category.id, []]));
const ids = new Set();
for (const question of questions) {
  if (!question.questionId || ids.has(question.questionId)) throw new Error("Missing or duplicate question ID: " + question.questionId);
  ids.add(question.questionId);
  const subjectId = question.taxonomy?.subjectId;
  if (!categories.has(subjectId)) throw new Error("Unknown FNP subjectId for " + question.questionId + ": " + subjectId);
  categories.get(subjectId).push(question);
}
for (const category of metadata.categories) {
  const rows = categories.get(category.id);
  category.actualCount = rows.length;
  category.authoredCount = rows.length;
  fs.writeFileSync(path.join(root, category.file), JSON.stringify(rows, null, 2) + "\n");
}
const byStatus = status => questions.filter(question => question.reviewStatus === status).length;
metadata.reviewSummary.totalQuestions = questions.length;
metadata.reviewSummary.clinicallyReviewed = byStatus("clinically_reviewed");
metadata.reviewSummary.pendingClinicalReview = byStatus("pending_clinical_review");
metadata.reviewSummary.draft = byStatus("draft");
metadata.reviewSummary.needsRevision = byStatus("needs_revision");
metadata.reviewSummary.approvedForRelease = byStatus("approved_for_release");
fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2) + "\n");
process.stdout.write("Synchronized " + questions.length + " FNP questions across " + metadata.categories.length + " category shards.\n");

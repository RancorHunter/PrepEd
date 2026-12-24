import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = path.join(root, "data/clinical-review-inventory.json");
const writeMode = process.argv.includes("--write");
const readJson = relative => JSON.parse(fs.readFileSync(path.join(root, relative), "utf8"));
const sortedCounts = (items, field) => Object.fromEntries(
  Object.entries(items.reduce((counts, item) => {
    const status = item[field] || "(missing)";
    counts[status] = (counts[status] || 0) + 1;
    return counts;
  }, {})).sort(([a], [b]) => a.localeCompare(b))
);

const metadata = readJson("data/fnp/metadata.json");
const fnpQuestions = metadata.categories.flatMap(category =>
  readJson(category.file).map(question => ({
    ...question,
    categoryId: category.id,
    categoryLabel: category.label
  }))
);
const fnpQueue = fnpQuestions
  .filter(question => question.reviewStatus !== "clinically_reviewed")
  .map(question => ({
    questionId: question.questionId,
    categoryId: question.categoryId,
    category: question.categoryLabel,
    reviewStatus: question.reviewStatus || "(missing)",
    authoringStatus: question.authoringStatus || "(missing)",
    eligibleCertifications: Object.entries(question.examMappings || {})
      .filter(([, mapping]) => mapping?.eligible === true)
      .map(([key]) => key)
      .sort(),
    ...(question.reviewNotes ? { reviewNotes: question.reviewNotes } : {})
  }))
  .sort((a, b) => a.questionId.localeCompare(b.questionId));

const missingFnpReviewMetadata = fnpQueue.filter(question => question.reviewStatus === "(missing)" || question.authoringStatus === "(missing)");
if (missingFnpReviewMetadata.length) {
  throw new Error("FNP review queue has missing review/authoring metadata: " + missingFnpReviewMetadata.map(question => question.questionId).join(", "));
}

const cmcQuestions = [];
for (let batchNumber = 1; batchNumber <= 22; batchNumber++) {
  const batchPath = "content/cmc/batches/batch-" + String(batchNumber).padStart(3, "0") + ".json";
  const batch = readJson(batchPath);
  cmcQuestions.push(...(Array.isArray(batch) ? batch : batch.questions));
}
const cmcQueue = cmcQuestions
  .filter(question => question.clinicalReviewStatus !== "evidence_based_verified")
  .map(question => ({
    questionId: question.id,
    domain: question.domain,
    clinicalReviewStatus: question.clinicalReviewStatus || "(missing)",
    authoringStatus: question.authoringStatus || "(missing)"
  }))
  .sort((a, b) => a.questionId.localeCompare(b.questionId));

const fnpReleaseApproved = fnpQuestions.filter(question => question.reviewStatus === "approved_for_release");
const fnpReleasePending = fnpQuestions.filter(question => question.reviewStatus !== "approved_for_release");
const fnpReviewLifecycle = {
  editorialReview: {
    statusField: "reviewStatus",
    completedStatus: "clinically_reviewed",
    completedCount: fnpQuestions.filter(question => question.reviewStatus === "clinically_reviewed").length,
    queuedCount: fnpQueue.length,
    statusCounts: sortedCounts(fnpQuestions, "reviewStatus")
  },
  independentClinicalReviewAndRelease: {
    status: metadata.allocationStatus,
    approvedStatus: "approved_for_release",
    approvedCount: fnpReleaseApproved.length,
    pendingApprovalCount: fnpReleasePending.length,
    pendingQuestionIds: fnpReleasePending.map(question => question.questionId).sort(),
    note: metadata.reviewSummary?.note || "Independent clinical review and release approval status is not documented."
  }
};

const inventory = {
  schemaVersion: "1.1.0",
  banks: {
    fnp: {
      questionCount: fnpQuestions.length,
      reviewStatusField: "reviewStatus",
      statusCounts: sortedCounts(fnpQuestions, "reviewStatus"),
      queuedCount: fnpQueue.length,
      queue: fnpQueue,
      reviewLifecycle: fnpReviewLifecycle
    },
    cmc: {
      questionCount: cmcQuestions.length,
      reviewStatusField: "clinicalReviewStatus",
      statusCounts: sortedCounts(cmcQuestions, "clinicalReviewStatus"),
      queuedCount: cmcQueue.length,
      queue: cmcQueue
    }
  }
};

if (writeMode) {
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(inventory, null, 2) + "\n");
  console.log("Wrote clinical-review inventory: FNP " + fnpQueue.length + " queued; CMC " + cmcQueue.length + " queued.");
} else {
  if (!fs.existsSync(outputPath)) {
    console.error("Missing data/clinical-review-inventory.json. Run npm run build:clinical-review-inventory.");
    process.exitCode = 1;
  } else {
    const existing = JSON.parse(fs.readFileSync(outputPath, "utf8"));
    if (JSON.stringify(existing) !== JSON.stringify(inventory)) {
      console.error("Clinical-review inventory is stale. Run npm run build:clinical-review-inventory and commit the updated inventory.");
      process.exitCode = 1;
    } else {
      console.log("Clinical-review inventory matches current FNP and CMC question-bank statuses.");
      console.log("FNP: " + fnpQuestions.length + " total, " + fnpQueue.length + " queued.");
      console.log("CMC: " + cmcQuestions.length + " total, " + cmcQueue.length + " queued.");
    }
  }
}

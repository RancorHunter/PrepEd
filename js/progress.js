import { readStored, writeStored } from "./storage.js";

const CERTIFICATION_IDS = new Set(["aanpcb-fnp-c", "ancc-fnp-bc", "cmc", "barkley-prep", "ccrn-adult-direct-care"]);
const MAPPING_KEYS = {
  "aanpcb-fnp-c": "aanpcbFnpC",
  "ancc-fnp-bc": "anccFnpBc",
  cmc: "cmc",
  "barkley-prep": "barkleyPrep",
  "ccrn-adult-direct-care": "ccrnAdultDirectCare"
};

function requireCertification(examId) {
  if (!CERTIFICATION_IDS.has(examId)) throw new Error("A supported certification is required");
  return examId;
}
function scopedKey(kind, examId) {
  return kind + ":" + requireCertification(examId);
}
function attemptsFor(examId, storage) {
  const key = scopedKey("progress", examId);
  const current = readStored(key, null, storage);
  if (current !== null) return Array.isArray(current.attempts) ? current.attempts : [];
  const legacy = readStored("progress", { attempts: [] }, storage);
  const migrated = (Array.isArray(legacy?.attempts) ? legacy.attempts : []).filter(item => item.examId === examId);
  if (migrated.length) writeStored(key, { attempts: migrated }, storage);
  return migrated;
}

export function recordAttempt(question, selectedOptionId, { examId, attemptedAt = new Date().toISOString(), storage } = {}) {
  requireCertification(examId);
  if (!question?.questionId) throw new Error("Question and certification required");
  if (selectedOptionId !== null && !["A", "B", "C", "D"].includes(selectedOptionId)) {
    throw new Error("A valid selected option or null for unanswered is required");
  }
  const mapping = question.examMappings?.[MAPPING_KEYS[examId]];
  if (question.examMappings && Object.keys(question.examMappings).length && (!mapping || mapping.eligible === false)) {
    throw new Error("Question is not mapped to the selected certification");
  }
  const attempt = {
    questionId: question.questionId,
    certificationId: examId,
    examId,
    selectedOptionId,
    unanswered: selectedOptionId === null,
    correct: selectedOptionId === question.correctOptionId,
    subjectId: question.taxonomy?.subjectId ?? null,
    domain: mapping?.practiceDomain ?? mapping?.contentDomain ?? question.taxonomy?.subjectId ?? null,
    attemptedAt
  };
  const record = { attempts: attemptsFor(examId, storage) };
  record.attempts.push(attempt);
  if (!writeStored(scopedKey("progress", examId), record, storage)) {
    throw new Error("Progress could not be saved in this browser.");
  }
  return attempt;
}

export function getProgressSummary({ examId = "aanpcb-fnp-c", storage } = {}) {
  const attempts = attemptsFor(examId, storage);
  const correct = attempts.filter(item => item.correct).length;
  const bySubject = {};
  for (const item of attempts) {
    if (!item.subjectId) continue;
    bySubject[item.subjectId] ??= { attempts: 0, correct: 0, completedQuestionIds: [] };
    bySubject[item.subjectId].attempts++;
    if (item.correct) bySubject[item.subjectId].correct++;
    if (!bySubject[item.subjectId].completedQuestionIds.includes(item.questionId)) {
      bySubject[item.subjectId].completedQuestionIds.push(item.questionId);
    }
  }
  for (const subject of Object.values(bySubject)) {
    subject.completed = subject.completedQuestionIds.length;
  }
  const latestByQuestion = new Map();
  for (const item of attempts) latestByQuestion.set(item.questionId, item);
  const missedQuestionIds = [...latestByQuestion.values()].filter(item => !item.correct).map(item => item.questionId);
  return {
    attempts: attempts.length,
    correct,
    incorrect: attempts.length - correct,
    accuracyPercent: attempts.length ? Math.round(correct / attempts.length * 1000) / 10 : 0,
    missedQuestionIds,
    bySubject
  };
}

export function setBookmarked(id, on = true, options = {}) {
  if (typeof id !== "string" || !id.trim()) throw new Error("Question ID is required");
  const legacyStorage = options && typeof options.getItem === "function";
  const examId = legacyStorage ? "aanpcb-fnp-c" : options.examId || "aanpcb-fnp-c";
  const storage = legacyStorage ? options : options.storage;
  const key = scopedKey("bookmarks", examId);
  const stored = readStored(key, [], storage);
  const bookmarks = new Set(Array.isArray(stored) ? stored : []);
  on ? bookmarks.add(id) : bookmarks.delete(id);
  const changesKey = scopedKey("bookmarkChanges", examId);
  const changes = readStored(changesKey, {}, storage);
  changes[id] = { bookmarked: Boolean(on), updatedAt: Date.now() };
  if (!writeStored(changesKey, changes, storage) || !writeStored(key, [...bookmarks], storage)) {
    throw new Error("Bookmark could not be saved in this browser.");
  }
  return bookmarks.has(id);
}

export function getBookmarkedQuestionIds(examIdOrStorage, storage) {
  const legacyStorage = examIdOrStorage && typeof examIdOrStorage === "object" && typeof examIdOrStorage.getItem === "function";
  const examId = typeof examIdOrStorage === "string" ? examIdOrStorage : "aanpcb-fnp-c";
  const targetStorage = legacyStorage ? examIdOrStorage : storage;
  const value = readStored(scopedKey("bookmarks", examId), [], targetStorage);
  return Array.isArray(value) ? value : [];
}

export function recordSessionResult(examId, result, storage) {
  const key = scopedKey("examHistory", examId);
  if (!result || !Number.isInteger(result.total) || result.total < 0) throw new Error("A valid completed-session result is required");
  const stored = readStored(key, [], storage);
  const history = Array.isArray(stored) ? stored : [];
  const entry = { certificationId: examId, ...result, completedAt: result.completedAt || new Date().toISOString() };
  history.push(entry);
  if (!writeStored(key, history, storage)) throw new Error("Exam history could not be saved in this browser.");
  return entry;
}

export function getExamHistory(examId = "aanpcb-fnp-c", storage) {
  const value = readStored(scopedKey("examHistory", examId), [], storage);
  return Array.isArray(value) ? value : [];
}

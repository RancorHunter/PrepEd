import { readStored, writeStored } from "./storage.js";

const PROGRESS_KEY = "progress";
const BOOKMARKS_KEY = "bookmarks";

function attemptsFor(storage) {
  const value = readStored(PROGRESS_KEY, { attempts: [] }, storage);
  return Array.isArray(value?.attempts) ? value.attempts : [];
}

export function recordAttempt(question, selectedOptionId, {
  examId,
  attemptedAt = new Date().toISOString(),
  storage
} = {}) {
  if (!question?.questionId || !["aanpcb-fnp-c", "ancc-fnp-bc"].includes(examId)) {
    throw new Error("Question and certification required");
  }
  if (selectedOptionId !== null && !["A", "B", "C", "D"].includes(selectedOptionId)) {
    throw new Error("A valid selected option or null for unanswered is required");
  }

  const mapping = examId === "aanpcb-fnp-c"
    ? question.examMappings?.aanpcbFnpC
    : question.examMappings?.anccFnpBc;

  const attempt = {
    questionId: question.questionId,
    examId,
    selectedOptionId,
    unanswered: selectedOptionId === null,
    correct: selectedOptionId === question.correctOptionId,
    subjectId: question.taxonomy?.subjectId ?? null,
    domain: examId === "aanpcb-fnp-c"
      ? mapping?.practiceDomain ?? null
      : mapping?.contentDomain ?? null,
    attemptedAt
  };

  const stored = readStored(PROGRESS_KEY, { attempts: [] }, storage);
  const progress = {
    attempts: Array.isArray(stored?.attempts) ? stored.attempts : []
  };
  progress.attempts.push(attempt);

  if (!writeStored(PROGRESS_KEY, progress, storage)) {
    throw new Error("Progress could not be saved in this browser.");
  }
  return attempt;
}

export function getProgressSummary({ examId, storage } = {}) {
  const attempts = attemptsFor(storage).filter(item => !examId || item.examId === examId);
  const correct = attempts.filter(item => item.correct).length;
  const bySubject = {};

  for (const item of attempts) {
    if (!item.subjectId) continue;
    bySubject[item.subjectId] ??= { attempts: 0, correct: 0 };
    bySubject[item.subjectId].attempts++;
    if (item.correct) bySubject[item.subjectId].correct++;
  }

  const latestByQuestion = new Map();
  for (const item of attempts) latestByQuestion.set(item.questionId, item);
  const missedQuestionIds = [...latestByQuestion.values()]
    .filter(item => !item.correct)
    .map(item => item.questionId);

  return {
    attempts: attempts.length,
    correct,
    incorrect: attempts.length - correct,
    accuracyPercent: attempts.length ? Math.round(correct / attempts.length * 1000) / 10 : 0,
    missedQuestionIds,
    bySubject
  };
}

export function setBookmarked(id, on = true, storage) {
  if (typeof id !== "string" || !id.trim()) {
    throw new Error("Question ID is required");
  }

  const stored = readStored(BOOKMARKS_KEY, [], storage);
  const bookmarks = new Set(Array.isArray(stored) ? stored : []);
  if (on) bookmarks.add(id);
  else bookmarks.delete(id);

  if (!writeStored(BOOKMARKS_KEY, [...bookmarks], storage)) {
    throw new Error("Bookmark could not be saved in this browser.");
  }
  return bookmarks.has(id);
}

export function getBookmarkedQuestionIds(storage) {
  const value = readStored(BOOKMARKS_KEY, [], storage);
  return Array.isArray(value) ? value : [];
}

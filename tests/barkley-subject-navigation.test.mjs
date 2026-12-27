import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { filterQuestions } from "../js/question-engine.js";
import { BARKLEY_SUBJECTS, getBarkleySubjectCategories, getBarkleySubjectQuestions } from "../js/barkley-subjects.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const questions = Array.from({ length: 13 }, (_, index) =>
  JSON.parse(fs.readFileSync(path.join(root, "data/barkley/batches", "batch-" + String(index + 1).padStart(2, "0") + ".json"), "utf8"))
).flat();

test("Barkley subject navigation always exposes all 15 named subjects, including zero-count subjects", () => {
  const categories = getBarkleySubjectCategories(questions);
  assert.equal(BARKLEY_SUBJECTS.length, 15);
  assert.deepEqual(categories.map(({ id }) => id), BARKLEY_SUBJECTS.map(({ id }) => id));
  assert.equal(categories.reduce((sum, category) => sum + category.authoredCount, 0), 553);
});

test("Barkley subject counts and selected-subject results match the actual bank", () => {
  const categories = getBarkleySubjectCategories(questions);
  for (const category of categories) {
    const direct = getBarkleySubjectQuestions(questions, category.id);
    const filtered = filterQuestions(questions.map(question => ({
      ...question, reviewStatus: "draft"
    })), { examId: "barkley-prep", reviewStatuses: ["draft"], subjectIds: [category.id] });
    assert.equal(direct.length, category.authoredCount, category.id + " direct count");
    assert.deepEqual(new Set(filtered.map(question => question.questionId)), new Set(direct.map(question => question.questionId)), category.id + " filter results");
  }
});

test("Barkley subject navigation rejects invalid or inconsistent subject mappings", () => {
  const invalid = [{ questionId: "BARKLEY-TEST", taxonomy: { subjectId: "not-a-subject" }, examMappings: { barkleyPrep: { eligible: true, contentDomain: "not-a-subject" } } }];
  assert.throws(() => getBarkleySubjectCategories(invalid), /invalid subject/);
  const mismatch = [{ questionId: "BARKLEY-TEST", taxonomy: { subjectId: "cardiovascular" }, examMappings: { barkleyPrep: { eligible: true, contentDomain: "respiratory-infectious" } } }];
  assert.throws(() => getBarkleySubjectCategories(mismatch), /mapping mismatch/);
});


test("Barkley hematology/immunology includes reclassified questions and new coverage", () => {
  const hematology = getBarkleySubjectQuestions(questions, "hematology-immunology");
  assert.equal(hematology.length, 26);
  for (const number of [265, 266, 267, 268, 269, 278, 409, 410, 419, 420, 456, 481, 482, 483, 484, 485, 486]) {
    assert.ok(hematology.some(question => question.number === number), "expected hematology question " + number);
  }
  for (const topic of ["Hemophilia A: initial evaluation", "Thrombotic thrombocytopenic purpura", "Disseminated intravascular coagulation", "Heparin-induced thrombocytopenia", "Febrile neutropenia", "Aplastic anemia and bone-marrow failure", "Hereditary spherocytosis", "Sickle cell disease: acute chest syndrome", "Integrated interpretation of CBC, reticulocytes, iron studies, and smear"]) {
    assert.ok(hematology.some(question => question.topic === topic), "missing added topic: " + topic);
  }
});

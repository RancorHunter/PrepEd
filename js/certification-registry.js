import { loadCmcQuestionBank } from "./cmc-question-adapter.js";
import { loadBarkleyQuestionBank } from "./barkley-question-adapter.js";
import { loadPanceQuestionBank } from "./pance-question-adapter.js";

export const CERTIFICATIONS = Object.freeze({
  "pance": Object.freeze({
    id: "pance",
    productId: "pance",
    name: "Physician Assistant National Certifying Examination (PANCE)",
    shortName: "PANCE",
    route: "./fnp.html?certification=pance",
    blueprintPath: "./data/pance/blueprint.json",
    bankPath: "./data/pance/questions.json",
    bankFormat: "pance-native",
    releaseStatuses: ["independently_clinically_verified", "approved_for_release"],
    previewStatuses: ["draft", "evidence_reviewed_pending_independent_clinical_review", "independently_clinically_verified", "approved_for_release"],
    loadQuestionBank: loadPanceQuestionBank
  }),
  "aanpcb-fnp-c": Object.freeze({
    id: "aanpcb-fnp-c",
    productId: "preped-fnp",
    name: "AANPCB Family Nurse Practitioner (FNP-C)",
    shortName: "FNP-C",
    route: "./fnp.html?certification=aanpcb-fnp-c",
    blueprintPath: "./data/fnp/blueprints/aanpcb-fnp-c.json",
    bankPath: "./data/fnp/metadata.json",
    bankFormat: "fnp-native",
    releaseStatuses: ["clinically_reviewed", "approved_for_release"],
    previewStatuses: ["draft", "pending_clinical_review", "needs_revision", "clinically_reviewed", "approved_for_release"]
  }),
  "ancc-fnp-bc": Object.freeze({
    id: "ancc-fnp-bc",
    productId: "preped-fnp",
    name: "ANCC Family Nurse Practitioner (FNP-BC)",
    shortName: "FNP-BC",
    route: "./fnp.html?certification=ancc-fnp-bc",
    blueprintPath: "./data/fnp/blueprints/ancc-fnp-bc.json",
    bankPath: "./data/fnp/metadata.json",
    bankFormat: "fnp-native",
    releaseStatuses: ["clinically_reviewed", "approved_for_release"],
    previewStatuses: ["draft", "pending_clinical_review", "needs_revision", "clinically_reviewed", "approved_for_release"]
  }),
  "cmc": Object.freeze({
    id: "cmc",
    productId: "aacn-cmc",
    name: "AACN Cardiac Medicine Certification (CMC)",
    shortName: "AACN CMC",
    route: "./fnp.html?certification=cmc",
    blueprintPath: "./data/cmc/blueprint.json",
    bankPath: "./content/cmc/batches/",
    bankFormat: "cmc-source-batches",
    releaseStatuses: ["evidence_based_verified", "release_approved"],
    previewStatuses: ["evidence_based_verified", "release_approved"],
    loadQuestionBank: loadCmcQuestionBank
  }),
  "barkley-prep": Object.freeze({
    id: "barkley-prep",
    productId: "barkley-prep",
    name: "Barkley Prep",
    shortName: "Barkley Prep",
    route: "./fnp.html?certification=barkley-prep",
    bankPath: "./data/barkley/batches/",
    bankFormat: "barkley-json-batches",
    releaseStatuses: ["draft"],
    previewStatuses: ["draft"],
    loadQuestionBank: loadBarkleyQuestionBank
  })
});

export function getCertification(certificationId) {
  const certification = CERTIFICATIONS[certificationId];
  if (!certification) throw new Error("Unknown certification: " + certificationId);
  return certification;
}

export function listCertifications() {
  return Object.values(CERTIFICATIONS);
}

import { loadCmcQuestionBank } from "./cmc-question-adapter.js";

export const CERTIFICATIONS = Object.freeze({
  "aanpcb-fnp-c": Object.freeze({
    id: "aanpcb-fnp-c",
    productId: "preped-fnp",
    name: "AANPCB Family Nurse Practitioner (FNP-C)",
    shortName: "FNP-C",
    route: "./fnp.html?certification=aanpcb-fnp-c",
    blueprintPath: "./data/fnp/blueprints/aanpcb-fnp-c.json",
    bankPath: "./data/fnp/metadata.json",
    bankFormat: "fnp-native",
    releaseStatuses: ["approved_for_release"],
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
    releaseStatuses: ["approved_for_release"],
    previewStatuses: ["draft", "pending_clinical_review", "needs_revision", "clinically_reviewed", "approved_for_release"]
  }),
  "cmc": Object.freeze({
    id: "cmc",
    productId: "barkley-prep",
    name: "Barkley Prep · AACN Cardiac Medicine Certification (CMC)",
    shortName: "Barkley Prep",
    route: "./fnp.html?certification=cmc",
    blueprintPath: "./data/cmc/blueprint.json",
    bankPath: "./content/cmc/batches/",
    bankFormat: "cmc-source-batches",
    releaseStatuses: ["release_approved"],
    previewStatuses: ["evidence_based_verified", "release_approved"],
    loadQuestionBank: loadCmcQuestionBank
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

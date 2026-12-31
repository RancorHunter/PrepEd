# PANCE Exams 1–2: Final Audit Reconciliation — 2026-12-31

## Scope and audit boundaries

- Repository: `RancorHunter/PrepEd`
- Branch: `feat/pance-question-bank`
- Exam 1: `PANCE-0001`–`PANCE-0300`, Batches 001–014.
- Exam 2: `PANCE-0301`–`PANCE-0600`, Batches 015–029.
- Blueprint: NCCPA PANCE Content Blueprint effective January 2025.
- This is an author-level content, source-currency, structural, distribution, and targeted semantic-duplicate audit. It is not independent clinician review or release approval.

## Inventory and structural reconciliation

- Exam 1: 300 records; IDs contiguous and unique from PANCE-0001 through PANCE-0300.
- Exam 2: 300 records; IDs contiguous and unique from PANCE-0301 through PANCE-0600.
- Combined: 600 unique questions; no missing IDs in the two exam ranges.
- Structural checks cover four answer options, a valid answer key, three option-specific distractor rationales, at least one reference, a clinical pearl, and required status fields.
- The 80 questions in Batches 024–026 and 028 are currently marked `evidence_based_verified` in the branch. The earlier README/report statements calling them `complete_draft` were stale and have been corrected. All remain `not_independently_reviewed`.

## Clinical-task distribution

The current records were recounted directly. Exam 2's actual task distribution **already matches all eight proportional targets exactly**. The earlier report of 64 clinical-intervention items and a 16-item excess was stale; after the already-committed content-based corrections to PANCE-0364 and PANCE-0405, the actual intervention count is 48. No additional task rebalancing or label manipulation is warranted.

| Clinical task | Exam 1 | Exam 2 | Combined | 600-item target |
|---|---:|---:|---:|---:|
| History taking / physical examination | 48 | 48 | 96 | 96 |
| Diagnostic / laboratory studies | 30 | 30 | 60 | 60 |
| Most likely diagnosis | 54 | 54 | 108 | 108 |
| Health maintenance / prevention | 33 | 33 | 66 | 66 |
| Clinical intervention | 48 | 48 | 96 | 96 |
| Pharmaceutical therapeutics | 45 | 45 | 90 | 90 |
| Foundational scientific concepts | 24 | 24 | 48 | 48 |
| Professional practice | 18 | 18 | 36 | 36 |
| **Total** | **300** | **300** | **600** | **600** |

## Medical-content domain distribution

Domain labels were normalized across the two filesets (for example, EENT and Gastrointestinal/Nutrition naming variants). Exam 1 exactly matches its proportional targets. Exam 2 has one-item deviations in eight domains; these are retained rather than changing medically correct classifications to force arithmetic equality.

| NCCPA domain | Exam 1 | Exam 2 | Combined | Combined target |
|---|---:|---:|---:|---:|
| Cardiovascular | 33 | 33 | 66 | 66 |
| Dermatologic | 12 | 12 | 24 | 24 |
| Endocrine | 18 | 18 | 36 | 36 |
| Eyes/Ears/Nose/Throat | 18 | 17 | 35 | 36 |
| Gastrointestinal/Nutrition | 24 | 23 | 47 | 48 |
| Genitourinary | 12 | 13 | 25 | 24 |
| Hematologic | 15 | 15 | 30 | 30 |
| Infectious Diseases | 21 | 22 | 43 | 42 |
| Musculoskeletal | 24 | 24 | 48 | 48 |
| Neurologic | 21 | 20 | 41 | 42 |
| Professional Practice | 18 | 19 | 37 | 36 |
| Psychiatry/Behavioral | 21 | 21 | 42 | 42 |
| Pulmonary | 27 | 27 | 54 | 54 |
| Renal | 15 | 14 | 29 | 30 |
| Reproductive | 21 | 22 | 43 | 42 |
| **Total** | **300** | **300** | **600** | **600** |

## Pediatric and surgical overlays

| Overlay | Exam 1 | Exam 2 | Combined |
|---|---:|---:|---:|
| Pediatric | 40/300 (13.33%) | 39/300 (13.00%) | 79/600 (13.17%) |
| Surgical | 26/300 (8.67%) | 25/300 (8.33%) | 51/600 (8.50%) |

Both exams remain within the bank's planning ranges: pediatric 12–15%, surgical 8–10%. The previous README/report figures of 41 pediatric and 40 pediatric / 29 surgical for Exams 1 and 2 respectively were not supported by the current question flags; the direct recount above supersedes them.

## Exam 2 evidence and source-currency audit: 80 questions

Scope: Batches 024–026 and 028, IDs PANCE-0481–0540 and PANCE-0561–0580.

- All 80 records currently carry `evidence_based_verified`; none carries `complete_draft`.
- Structural check: 80/80 have four options, a valid key, three distractor rationales, references, and clinical pearls.
- Source-currency review covered the 80 references and the question's tested claim. Older sources that remain the issuing body's current final guidance were retained; age alone was not treated as supersession.
- Examples of older but still-current references in this set include the USPSTF 2018 ECG-screening recommendation, the AAP 2013 acute otitis media guideline, the AASM 2017 adult OSA diagnostic-testing guideline, and ICHD-3 (2018). The recommendations remain in force as of this audit date.
- The 2026 HCM, GINA asthma, GOLD COPD, acute PE, and other newer sources in the set were retained as current.
- The 80 records remain `not_independently_reviewed`; evidence-based authoring status is not a claim of independent clinician review.

Additional Exam 2 source refreshes outside the 80-question scope:
- PANCE-0346 and PANCE-0413: updated knee osteoarthritis references to the 2026 ACR guideline, which supersedes the 2019 ACR/Arthritis Foundation guidance.
- PANCE-0365: updated acute ischemic stroke reference to the 2026 AHA/ASA guideline, superseding the 2019 source.
- PANCE-0588: refreshed severe hypertriglyceridemia references and wording to ADA Standards of Care 2026 and the 2026 ACC/AHA dyslipidemia guideline.
- PANCE-0599: retained EULAR recommendations and added the 2023 AAFP clinical review as current supporting guidance.

## Exam 1 source-currency review

The source-currency screen for Exam 1 identified and corrected two superseded guideline sources affecting three question records:

- PANCE-0005 and PANCE-0213 cited the 2014 Endocrine Society pheochromocytoma/paraganglioma guideline, which was formally retired on December 2, 2022. The retired citation was removed. Current biochemical-assessment and diagnostic references were added, including the 2023 Endocrine Reviews biochemical assessment, the 2025 College of American Pathologists testing module, and the 2025 Japan Endocrine Society guideline (final 2026 publication).
- PANCE-0018 cited the 2019 ACR/Arthritis Foundation osteoarthritis guideline, superseded by the ACR 2026 osteoarthritis guideline. Its reference was updated.

Current-final versus pending-update decisions were documented rather than treating draft work as final guidance:
- PANCE-0036: KDIGO 2012 remains the latest final AKI guideline; the KDIGO 2026 update was still a public-review draft at the time of this audit.
- PANCE-0176: the IDSA uncomplicated-cystitis guideline remains the latest final guidance for its defined population; IDSA lists an update as in development. The newer complicated-UTI update does not replace this population-specific guidance.
- PANCE-0043 and PANCE-0268: the 2018 USPSTF cervical-screening recommendation remains the final USPSTF statement while an update is in progress. The 2024 draft is not a final USPSTF recommendation; separate HRSA women's preventive-services changes take effect for plan years beginning in 2027.
- PANCE-0286: the 2017 USPSTF preschool-vision recommendation remains the final statement while an update is in progress.
- Other older sources were checked against issuing-body pages. Examples retained as current include AAP febrile-seizure, acute otitis media, pediatric sinusitis, and bronchiolitis guidance; IDSA skin/soft-tissue infection guidance; AUA cryptorchidism guidance; AASM OSA testing guidance; AAO-HNS BPPV/OME guidance; and ATA adult thyroid-nodule guidance. The 2025 ATA differentiated-thyroid-cancer update expressly does not replace the adult thyroid-nodule recommendations.

This completes the Exam 1 source-currency review. It does not convert the remaining items into independently clinician-reviewed items or replace the need for a separate full clinical-claim audit.

## Manual cross-exam semantic duplicate adjudication

The previously listed high-overlap clusters were compared using the actual current stems, answer decisions, task, population, and learning objective. Similar disease names alone were not treated as duplicates.

| Cluster | Current item-level disposition |
|---|---|
| Major depressive disorder: PANCE-0031 / 0561 | Not duplicate: MDD diagnosis versus bulimia nervosa diagnosis. |
| Mania / bipolar I: 0033 / 0551 / 0562 | Not duplicate: full manic episode versus cyclothymic disorder versus schizoaffective disorder longitudinal criteria. |
| Parkinson disease: 0029 / 0566 | Not duplicate: Parkinson disease versus myasthenia gravis. |
| Psoriasis: 0054 / 0575 | Not duplicate: plaque psoriasis versus pityriasis rosea. |
| Delirium: 0145 / 0517 | Not duplicate: delirium versus acute stress disorder. |
| PTSD: 0084 / 0518 | Not duplicate: PTSD versus illness anxiety disorder. |
| Capacity / refusal: 0034 / 0379 / 0513 / 0559 / 0576 | Confirmed duplicate decision between 0034 and 0379; 0379 was replaced with medical-record late-entry integrity. 0513 is research voluntariness, 0559 public-health reporting, and 0576 HIPAA access. |
| Informed consent: 0250 / 0357 / 0560 / 0577 | Not duplicate: 0250 tests procedure consent elements; the others test advance-care planning, social-media boundaries, and impaired-colleague response. |
| Medical-error disclosure: 0110 / 0514 | Not duplicate: disclosure of an actual medication error versus internal reporting of a near miss. |
| Interpreter / communication: 0130 / 0230 / 0515 | Not duplicate: qualified interpreter versus telehealth identity/location verification versus teach-back. |
| Adolescent confidentiality: 0229 / 0516 | Not duplicate: routine confidential adolescent care versus a specific imminent-suicide safety exception. |
| Melanoma: 0073 / 0173 / 0351 / 0415 / 0543 | 0173 is erythema nodosum and 0415 is dermatitis herpetiformis; 0351 tests biopsy technique. 0073 and the former 0543 both tested lesion evolution/recognition; 0543 was replaced with personal/familial melanoma-risk history. |
| Acute angle-closure glaucoma: 0116 / 0434 / 0545 | Not duplicate: acute angle-closure crisis versus vestibular neuritis versus retinal detachment. |
| Iron-deficiency anemia: 0046 / 0336 / 0366 / 0409 / 0443 / 0547 / 0597 | Not duplicate: iron-deficiency lab pattern, myeloma monoclonal-protein testing, adult-male occult GI blood-loss evaluation, warm AIHA, hereditary spherocytosis, sideroblastic anemia, and iron-deficiency treatment in pregnancy. |
| Gout: 0016 / 0264 / 0327 / 0372 / 0413 / 0442 / 0549 / 0587 | Not duplicate after adjudication: acute gout pharmacotherapy, rheumatoid arthritis therapy, axial spondyloarthritis therapy, PMR therapy, knee OA therapy, septic arthritis therapy, gout diagnosis, and the Batch 029 replacement osteoporosis item. |
| Cholecystitis: 0077 / 0356 / 0408 / 0449 / 0465 | Not duplicate: initial cholecystitis pharmacotherapy, mesenteric ischemia diagnosis, cholecystitis definitive management, perforated ulcer source control, and cholecystitis diagnosis. |
| Appendicitis: 0014 / 0325 / 0364 / 0402 / 0448 | Not duplicate: adult diagnosis, adult imaging after nondiagnostic ultrasound, pediatric equivocal-ultrasound escalation, pediatric initial ultrasound/surgical assessment, and intussusception imaging. |
| Ectopic pregnancy: 0041 / 0349 / 0370 / 0406 / 0556 | Not duplicate: ruptured ectopic emergency intervention, IPV screening, maternal RSV prevention, postpartum endometritis treatment, and ectopic diagnosis. |
| Testicular torsion: 0045 / 0360 / 0419 | Not duplicate: torsion versus cryptorchidism versus pediatric urethral injury. |
| Pancreatitis: 0011 / 0012 / 0343 / 0417 / 0457 | Not duplicate: pancreatitis diagnosis, mild-pancreatitis management, pancreatic zymogen physiology, biliary physiology, and variceal-bleed management. |
| COPD exacerbation: 0007 / 0377 / 0403 / 0441 / 0572 | 0007 tested the combined exacerbation regimen and overlapped the former antibiotic-indication item 0403. PANCE-0403 was replaced with noninvasive ventilation for acute hypercapnic respiratory failure. The remaining items test steroid duration, asthma exacerbation therapy, and COPD diagnosis. |
| Sinusitis / ABRS: 0237 / 0352 / 0582 / 0583 | Not duplicate: pediatric diagnostic criteria, adult antibiotic choice, pediatric watchful waiting, and adult watchful waiting. |
| Lung-cancer screening: 0089 / 0584 / 0592 | Resolved in Batch 029: 0584 and 0592 were replaced with asymptomatic OSA and COPD screening recommendations. |

Three additional repeated-decision replacements were committed during this adjudication:
- PANCE-0379: replaced the duplicate capacity/refusal item with accurate late-entry medical-record documentation.
- PANCE-0543: replaced the near-duplicate melanoma-evolution item with personal/familial melanoma-risk history.
- PANCE-0403: replaced the duplicate COPD antibiotic-indication item with NIV for acute hypercapnic respiratory failure.

The six earlier Batch 029 replacements (PANCE-0584, 0585, 0587, 0592, 0594, and 0596) remain in place. The listed high-overlap queue is adjudicated; this is not a mathematical proof that no other semantic overlap exists anywhere in the 600-item bank.

## Final disposition

- Both exams contain exactly 300 questions.
- All eight clinical-task distributions match the NCCPA proportional targets in each exam.
- Exam 1's 15 domain allocations match the proportional targets exactly. Exam 2's small domain deviations are shown transparently above and were not distorted by unsupported relabeling.
- The 80 questions in Batches 024–026 and 028 are not drafts in the current branch; all are structurally populated and carry `evidence_based_verified`.
- Targeted duplicate adjudication is complete for the previously identified clusters, with three additional duplicate decisions replaced in this pass.
- No Exam 3 work, merge, or production deployment is included.
- Independent clinician review remains outstanding for all questions. Do not describe either exam as independently reviewed or release-approved.

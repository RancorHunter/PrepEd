# Barkley Prep subject-classification and metadata audit

**Repository:** `RancorHunter/PrepEd`  
**Source branch audited:** `Unified-PrepEd-release`  
**Audit branch:** `audit/barkley-subject-classification`  
**Question bank:** `data/barkley/batches/`  
**Verified inventory:** 553 questions in 13 batches

## Method and scope

The review compares each question's topic, clinical stem, answer, rationale, clinical pearl, taxonomy subtopic, stated learning objective, and Barkley exam mapping. Keyword matches are screening signals only; comorbidities and contextual details do not override the primary learning objective.

This pass found subject-classification errors and cross-record metadata contamination, including topic/subtopic labels and clinical pearls unrelated to the actual question. Corrections below are limited to clear, directly evidenced mismatches. This is not a declaration that all 553 items have completed a new independent clinical evidence review.

## Documented corrections

| Question ID | Previous subject / metadata | Corrected subject / metadata | Reason |
|---|---|---|---|
| BARKLEY-0054 | Endocrine / Metabolic | Respiratory / Infectious | COPD controller escalation and inhaled corticosteroid use are respiratory-disease management objectives. |
| BARKLEY-0058 | Endocrine / Metabolic | Respiratory / Infectious | The primary objective is outpatient community-acquired pneumonia treatment; diabetes and COPD are comorbidities. |
| BARKLEY-0353 | Gastrointestinal / Hepatobiliary | Respiratory / Infectious | The question tests acute COPD exacerbation management. |
| BARKLEY-0362 | Cardiovascular | Endocrine / Metabolic | The objective is eligibility for anti-obesity pharmacotherapy; hypertension is a qualifying comorbidity. |
| BARKLEY-0401 | Endocrine / Metabolic; unrelated CYP3A4 topic, distractor explanation, and clinical pearl | Dermatology; pediatric atopic dermatitis | Repaired unrelated carryover content and aligned subject/exam mapping to the actual skin condition. |
| BARKLEY-0403 | Renal / Genitourinary; unrelated acetaminophen-hepatotoxicity topic | General Primary Care; thermal burn depth classification | Repaired unrelated topic and aligned to the existing clinical-review disposition. |
| BARKLEY-0455 | Renal / Genitourinary; unrelated scarlet-fever subtopic | Renal / Genitourinary; Wilms tumor | Corrected unrelated subtopic and added explicit learning objective. |
| BARKLEY-0456 | Hematology / Immunology; unrelated dyslipidemia subtopic | Hematology / Immunology; neuroblastoma | Corrected unrelated subtopic and added explicit learning objective. |
| BARKLEY-0306 | Pediatrics / Development; unrelated Jones-criteria topic | Pediatrics / Development; Erikson autonomy stage | Corrected unrelated topic metadata; the stem tests toddler psychosocial development. |
| BARKLEY-0409 | Hematology / Immunology; unrelated number-needed-to-treat subtopic | Hematology / Immunology; fever in sickle cell disease | Corrected unrelated subtopic and added explicit fever-emergency objective. |
| BARKLEY-0410 | Hematology / Immunology; unrelated motivational-interviewing subtopic | Hematology / Immunology; childhood leukemia workup | Corrected unrelated subtopic and aligned it to CBC/peripheral-smear evaluation. |
| BARKLEY-0451 | GI / Hepatobiliary; unrelated hemochromatosis subtopic | GI / Hepatobiliary; Hirschsprung disease | Corrected unrelated subtopic and added neonatal bowel-obstruction objective. |
| BARKLEY-0452 | GI / Hepatobiliary; unrelated head-lice subtopic | GI / Hepatobiliary; physiologic infant reflux | Corrected unrelated subtopic and aligned it to conservative management. |
| BARKLEY-0453 | Dermatology; unrelated onychomycosis subtopic | Dermatology; candidal diaper dermatitis | Corrected unrelated subtopic and aligned it to fold involvement and satellite lesions. |
| BARKLEY-0454 | Respiratory / Infectious; unrelated pediatric lipid subtopic and hyponatremia pearl | Pediatrics / Development; aspirin and Reye syndrome | Reclassified the pediatric medication-safety objective and replaced the unrelated clinical pearl. |
| BARKLEY-0457 | Renal / Genitourinary; unrelated hip-fracture subtopic and rubella pearl | Renal / Genitourinary; imaging after febrile UTI | Corrected subtopic and replaced the unrelated clinical pearl with UTI imaging follow-up. |
| BARKLEY-0458 | Respiratory / Infectious; unrelated hordeolum subtopic | Respiratory / Infectious; preschool asthma reliever | Corrected unrelated subtopic and added explicit SABA-reliever objective. |
| BARKLEY-0459 | Respiratory / Infectious; unrelated chalazion subtopic | Respiratory / Infectious; preschool persistent-asthma controller | Corrected unrelated subtopic and added explicit daily-ICS controller objective. |
| BARKLEY-0326 | Preventive Health; generic “Age 16” topic | Preventive Health; routine MenACWY booster at age 16 | Replaced the overly generic topic/subtopic with the actual adolescent immunization objective. |
| BARKLEY-0412 | Preventive Health; generic “TMP-SMX” metadata | Respiratory / Infectious; PJP prophylaxis in HIV | Synchronized the source classification with the existing clinical-review finding and actual opportunistic-infection prevention objective. |
| BARKLEY-0418 | Women's Health / Pregnancy; truncated “St” topic | Women's Health / Pregnancy; St. John's wort interaction with hormonal contraception | Repaired truncated topic/subtopic and stated the enzyme-induction learning objective. |
| BARKLEY-0420 | Respiratory / Infectious; generic “TMP-SMX” metadata | Hematology / Immunology; TMP-SMX–warfarin interaction | Synchronized taxonomy with the existing review finding and anticoagulation/bleeding-risk objective. |
| BARKLEY-0517 | Professional Role / Evidence; generic “ICD-10-CM” label | Professional Role / Evidence; ICD-10-CM diagnosis coding | Expanded topic/subtopic and stated the distinction between diagnosis and service coding. |
| BARKLEY-0518 | Professional Role / Evidence; generic “CPT” label | Professional Role / Evidence; CPT evaluation-and-management coding | Expanded topic/subtopic and stated the professional service coding objective. |

| BARKLEY-0084 | Eyes / Ears / Nose / Throat | Endocrine / Metabolic; levothyroxine administration | Reclassified the thyroid medication administration objective to Endocrine / Metabolic. |
| BARKLEY-0088 | Eyes / Ears / Nose / Throat | Endocrine / Metabolic; Cushing syndrome | Reclassified the endocrine disorder evaluation objective to Endocrine / Metabolic. |
| BARKLEY-0128 | Eyes / Ears / Nose / Throat | Cardiovascular; sildenafil/nitrate safety | Reclassified the acute chest-pain and nitrate-interaction objective to Cardiovascular. |
| BARKLEY-0352 | Renal / Genitourinary; MVP stem paired with seizure-workup answer/rationale/pearl | Cardiovascular; coherent mitral valve prolapse item | Replaced the unrelated seizure-workup option, answer rationale, and pearl with MVP-specific content; aligned taxonomy and mapping. |
| BARKLEY-0356 | GI / Hepatobiliary; neuropathy subtopic | Respiratory / Infectious; sarcoidosis/Löfgren syndrome | Reclassified the pulmonary/systemic sarcoidosis objective and corrected topic/subtopic metadata. |
| BARKLEY-0363 | Eyes / Ears / Nose / Throat | GI / Hepatobiliary; constipation management | Reclassified the chronic constipation management objective to GI / Hepatobiliary. |
| BARKLEY-0372 | Dermatology | Renal / Genitourinary; paraphimosis | Reclassified paraphimosis as a urologic emergency. |
| BARKLEY-0385 | Eyes / Ears / Nose / Throat | Neurology / Psychiatry; concussion return-to-sport | Reclassified concussion management and graduated return-to-sport guidance to Neurology / Psychiatry. |
| BARKLEY-0404 | Renal / Genitourinary; seat-belt topic/rationale/pearl and amiodarone option conflicted with burn stem | General Primary Care; adult Rule of Nines | Rebuilt options, key, rationale, distractor explanations, and pearl for adult arm TBSA = 9%; aligned topic and subject. |
| BARKLEY-0411 | Eyes / Ears / Nose / Throat | Respiratory / Infectious; ART initiation in HIV | Reclassified HIV treatment initiation to Respiratory / Infectious. |
| BARKLEY-0416 | Neurology / Psychiatry; generic doxycycline topic | Respiratory / Infectious; Rocky Mountain spotted fever | Reclassified tick-borne infectious disease treatment and completed the topic label. |
| BARKLEY-0422 | Preventive Health | General Primary Care; fluoroquinolone safety | Reclassified medication-safety counseling for uncomplicated sinus symptoms to General Primary Care. |
| BARKLEY-0431 | Pediatrics / Development | Professional Role / Evidence; qualified medical interpreter | Reclassified language-access and interpreter-use responsibilities to Professional Role / Evidence. |
| BARKLEY-0441 | Eyes / Ears / Nose / Throat | Endocrine / Metabolic; pediatric BMI category | Reclassified pediatric overweight classification to Endocrine / Metabolic. |
| BARKLEY-0461 | Respiratory / Infectious | General Primary Care; montelukast boxed warning | Reclassified medication boxed-warning counseling to General Primary Care. |

| BARKLEY-0501 | Pediatrics / Development | Eyes / Ears / Nose / Throat; orbital cellulitis | Reclassified the pediatric ocular emergency to EENT, consistent with the orbital/ocular learning objective. |

| BARKLEY-0304 | Pediatrics / Development; correct stem/answer but rationale and pearl described precocious puberty | Pediatrics / Development; Piaget formal-operational stage | Replaced unrelated endocrine rationale and pearl with abstract/hypothetical reasoning content. |
| BARKLEY-0307 | Pediatrics / Development; correct stem/answer but rationale and pearl described infective endocarditis | Pediatrics / Development; Erikson initiative versus guilt | Replaced unrelated endocarditis rationale and pearl with preschool developmental teaching. |
| BARKLEY-0504 | Pediatrics / Development; correct infant-thrush stem/options but rationale and pearl described POLST | Pediatrics / Development; oral candidiasis | Replaced unrelated POLST/Medicare rationale and pearl with infant oral-candidiasis diagnosis and management teaching. |

| BARKLEY-0351 | Cardiovascular; unrelated painless-testicular-mass topic/subtopic | Cardiovascular; aortic regurgitation | Corrected unrelated topic/subtopic metadata; stem, answer, rationale, and pearl consistently test aortic regurgitation. |
| BARKLEY-0302 | Pediatrics / Development; correct Piagetian stem but nitroglycerin option, answer rationale, and pearl | Pediatrics / Development; Piaget preoperational stage | Rebuilt the option set, answer key, rationale, and pearl after detecting cross-record contamination. |
| BARKLEY-0405 | Dermatology; unrelated hypokalemia/digoxin topic and pinworm clinical pearl | Dermatology; acute urticaria | Corrected unrelated topic/subtopic and replaced the pinworm pearl with urticaria treatment and anaphylaxis safety guidance. |
| BARKLEY-0408 | Eyes / Ears / Nose / Throat; unrelated positive-predictive-value topic | Eyes / Ears / Nose / Throat; allergic conjunctivitis | Corrected unrelated topic/subtopic and added an explicit ocular learning objective. |

| BARKLEY-0094 | Truncated “Confirming H” | Confirming Helicobacter pylori eradication | Completed topic/subtopic and learning objective. |
| BARKLEY-0111 | Truncated “Assessing fibrosis risk in metabolic” | FIB-4 assessment of liver fibrosis risk in MASLD | Completed topic/subtopic and learning objective. |
| BARKLEY-0135 | Truncated “Antihypertensive medications contraindicated in” | ACE inhibitors are contraindicated during pregnancy | Completed topic/subtopic and learning objective. |
| BARKLEY-0345 | Truncated amoxicillin answer text used as topic | Infective endocarditis prophylaxis before dental procedures | Replaced answer-fragment topic with the clinical objective. |
| BARKLEY-0414 | Truncated anogenital-wart topic | HPV types 6 and 11 cause most anogenital warts | Completed topic/subtopic and learning objective. |
| BARKLEY-0417 | Truncated “Ritonavir strongly inhibits CYP3A and” | Nirmatrelvir-ritonavir and CYP3A drug interactions | Completed topic/subtopic and learning objective. |
| BARKLEY-0425 | Truncated “Hypokalemia increases digoxin binding to the” | Hypokalemia increases digoxin toxicity risk | Completed topic/subtopic and learning objective. |
| BARKLEY-0426 | Truncated incidence definition | Incidence rate: new cases per person-time | Completed topic/subtopic and learning objective. |
| BARKLEY-0432 | Truncated teach-back definition | Teach-back communication technique | Completed topic/subtopic and learning objective. |
| BARKLEY-0435 | Truncated SOAP assessment definition | SOAP documentation: the assessment section | Completed topic/subtopic and learning objective. |
| BARKLEY-0443 | Truncated rear-facing safety guidance | Rear-facing car seat transition criteria | Completed topic/subtopic and learning objective. |
| BARKLEY-0449 | Truncated septic-joint symptom list | Suspected septic arthritis in a child | Completed topic/subtopic and learning objective. |
| BARKLEY-0471 | Truncated RSV age recommendation | RSV vaccination for adults aged 75 years and older | Completed topic/subtopic and learning objective. |
| BARKLEY-0473 | Truncated thiazide hypokalemia statement | Thiazide-associated hypokalemia | Completed topic/subtopic and learning objective. |
| BARKLEY-0476 | Truncated nephritic-syndrome findings | Acute glomerulonephritis: nephritic syndrome | Completed topic/subtopic and learning objective. |
| BARKLEY-0479 | Truncated dizziness history prompt | Structured symptom history for dizziness | Completed topic/subtopic and learning objective. |
| BARKLEY-0495 | Truncated scarlet-fever definition | Scarlet fever: group A streptococcal toxin-mediated illness | Completed topic/subtopic and learning objective. |

| BARKLEY-0301 | Pediatrics / Development; object-permanence stem with unrelated hepatitis B pearl | Pediatrics / Development; object permanence | Replaced unrelated perinatal hepatitis B pearl with object-permanence developmental teaching. |

For all 65 corrected records, question IDs and source records were preserved. Taxonomy and Barkley exam mappings were synchronized. Corresponding clinical-review register entries were reconciled. Unrelated clinical pearls on BARKLEY-0454 and BARKLEY-0457 were replaced.

## Reconciled inventory

- Total: 553
- Batches 01–10: 50 each (500)
- Batch 11: 41
- Batch 12: 9
- Batch 13: 3
- IDs: BARKLEY-0001 through BARKLEY-0553, unique and sequential
- Taxonomy-to-exam-domain mapping mismatches: 0

## Subject totals after corrections

| Subject | Questions | Share |
|---|---:|---:|
| Cardiovascular | 54 | 9.76% |
| Dermatology | 23 | 4.16% |
| Endocrine / Metabolic | 29 | 5.24% |
| Eyes / Ears / Nose / Throat | 26 | 4.70% |
| Gastrointestinal / Hepatobiliary | 29 | 5.24% |
| General Primary Care | 25 | 4.52% |
| Hematology / Immunology | 26 | 4.70% |
| Musculoskeletal / Rheumatology | 32 | 5.79% |
| Neurology / Psychiatry | 48 | 8.68% |
| Pediatrics / Development | 61 | 11.03% |
| Preventive Health | 47 | 8.50% |
| Professional Role / Evidence | 39 | 7.05% |
| Renal / Genitourinary | 29 | 5.24% |
| Respiratory / Infectious | 45 | 8.14% |
| Women's Health / Pregnancy | 40 | 7.23% |
| **Total** | **553** | **100.00%** |

Percentages are calculated from 553 questions and rounded to two decimal places.

## Separation and validation

- Barkley records retain `BARKLEY-####` IDs.
- Barkley remains loaded through its own adapter and 13-batch source.
- Targeted tests reject CCRN and CMC IDs at the Barkley normalizer.
- CCRN-side reciprocal rejection tests are maintained on the separate CCRN development branch.
- Automated validators confirm inventory, ID uniqueness, and taxonomy/exam-domain consistency.
- Regression tests cover documented topic/subtopic/learning-objective repairs and ensure unrelated clinical pearls are not reintroduced.

## Remaining limitation

The 65 documented item and metadata corrections do not establish complete semantic validation of all 553 questions. The existing audit register's evidence-review status must not be interpreted as a new independent specialist sign-off. Full CI and browser regression must pass after the latest corrections before PR #22 is considered ready.


## Evidence-currency follow-up — 2026-12-26

A targeted currency recheck identified two guideline families with newer material relevant to the bank:

- **Community-acquired pneumonia:** Added the 2025/2026 ATS CAP guideline citation to `BARKLEY-0057` and `BARKLEY-0058`. Their questions test outpatient empiric regimen selection, which remains grounded in the 2019 ATS/IDSA regimen recommendations. The newer ATS update addresses lung ultrasound, antibiotic decisions when respiratory-virus testing is positive, and shorter treatment duration; those topics are not the decision being tested by these two stems. The 2019 ATS/IDSA source is retained, not silently replaced. The IDSA position on the 2025 ATS update should be considered when adding questions specifically about virus-positive CAP.
- **Preeclampsia diagnosis:** Rechecked `BARKLEY-0136` against ACOG Practice Bulletin No. 222 and its 2025 interim update. The urine protein-to-creatinine threshold of 0.30 remains consistent with the item; the current interim-update citation was added.

These are targeted source-currency reconciliations, not a claim that every older-dated reference in the 553-question bank has been rechecked. Older publication dates remain review flags rather than automatic evidence of invalid recommendations.


## Additional evidence-currency reconciliation — 2026-12-26

- **Infective endocarditis (`BARKLEY-0347`):** The former 2015 AHA scientific statement has been superseded by the 2026 AHA scientific statement, *Infective Endocarditis: Diagnosis, Antibiotic Therapy, and Management*, Circulation. 2026;154(15):e593–e619, DOI [10.1161/CIR.0000000000001466](https://doi.org/10.1161/CIR.0000000000001466). The item was updated to cite the 2026 statement and retain the 2023 ESC guideline as complementary guidance. Its tested action—obtain appropriate blood cultures promptly before antibiotics when clinically stable, while not delaying lifesaving treatment in an unstable patient—remains consistent with current guidance. The AHA published corrections to the 2026 statement; the corrected online version is the source to consult.
- **Asthma (`BARKLEY-0459`):** The existing question already cites the 2026 GINA strategy report as well as NHLBI 2020 focused updates. The current 2026 GINA source was checked and retained; the daily low-dose inhaled corticosteroid answer is consistent with the item’s stated preschool persistent-asthma objective. Do not treat the 2020 NHLBI publication date alone as evidence that its focused-update recommendations are invalid.
- **Thyroid references (`BARKLEY-0082`–`BARKLEY-0085`):** The ATA’s official guideline index continues to list the 2014 hypothyroidism guideline and 2016 hyperthyroidism guideline. These were retained as the currently listed ATA disease-specific guidelines. The ATA’s 2026 preconception/pregnancy/postpartum guideline is relevant to pregnancy-specific thyroid care but does not replace the general adult hypothyroidism or Graves-disease diagnostic sources used by these items.
- **IDSA skin/soft-tissue infection references (`BARKLEY-0241`, `BARKLEY-0242`, `BARKLEY-0277`):** IDSA’s current guideline index still labels the 2014 SSTI guideline as current. It was retained for the specific impetigo, abscess, and bite-wound recommendations tested. Monitor the publisher’s index for a replacement.
- **Child passenger safety (`BARKLEY-0443`, `BARKLEY-0444`):** The AAP 2018 policy statement was reaffirmed in February 2025; it remains an appropriate source for the delayed-transition recommendations tested.
- **Preeclampsia (`BARKLEY-0136`):** The register and question already include the 2025 ACOG interim update; the urine protein-to-creatinine threshold of 0.30 remains appropriate for this item. ACOG’s separate 2024 biomarker update addresses risk assessment for progression to severe features and does not change this item’s basic diagnostic threshold.
- **USPSTF screening sources:** The AAA screening recommendation (2019), HIV screening (2019), hepatitis C screening (2020), and colorectal cancer screening (2021) were checked against their current official recommendation pages. The age/risk statements in the associated questions remain consistent with the posted final recommendations. These remain publisher-current recommendations, not replaced merely because their publication dates are older.

### Scope accounting

The current 13 source batches contain 553 questions and 759 reference instances. A date-string screen identifies 126 reference instances across 123 distinct reference strings with an explicit publication year before 2022; 393 reference strings do not expose a parseable publication year in their text and therefore cannot be counted by this simple date screen. The earlier audit inventory flagged 131 pre-2022 instances. The five-instance difference is retained as a reconciliation item rather than silently treated as resolved: the legacy inventory’s extraction method and date attribution must be compared with the present batch-level screen before the older-source count is declared final. The source-specific dispositions above supplement the earlier question-level review; they do not convert undated references into verified-current sources.

**Remaining limitation:** This is not evidence that all 759 individual reference instances have been independently opened and revalidated. Every explicit pre-2022 source string must have a question-level disposition in the audit register, and undated or ambiguous citations must be reviewed for source identity and claim fit. The full release gate remains closed until that accounting is complete and the newest integrated CI result is verified.

## Additional hematology evidence reconciliation — 2026-12-26

- **Hemophilia A (`BARKLEY-0542`):** The question's factor VIII activity answer remains correct. Removed a second reference that reused the WFH DOI while being attributed to the National Hemophilia Foundation; the correctly attributed WFH third-edition guideline remains. WFH continues to list the third edition as its published hemophilia-management guideline.
- **Thrombotic thrombocytopenic purpura (`BARKLEY-0543`):** Corrected the duplicated/misattributed DOI. Retained the 2020 ISTH diagnostic guideline (DOI `10.1111/jth.15006`) for ADAMTS13 testing and the diagnostic approach; replaced the old treatment citation with the **2025 focused update** of the ISTH TTP management guidelines (DOI `10.1016/j.jtha.2025.06.002`). The urgent-treatment rationale remains aligned with the need to initiate plasma exchange without waiting for ADAMTS13 results when clinical suspicion is high.
- **Febrile neutropenia (`BARKLEY-0546`):** The IDSA 2010 cancer-neutropenia guideline page is now explicitly marked archived. Corrected its DOI to `10.1093/cid/cir073` (the former DOI incorrectly resolved to the 2018 ASCO/IDSA outpatient guideline). Kept the 2010 IDSA source only as foundational guidance and retained the separate 2018 ASCO/IDSA guideline (DOI `10.1200/JCO.2017.77.6211`) for prompt triage and first-dose timing. High-risk management must follow current local protocols and susceptibility data.

### Updated date-screen reconciliation

A repeat source-string scan across all 13 batches found 759 reference instances. **135 instances across 111 URL/source locators contain at least one explicit pre-2022 year**; **126 instances** have a most-recent explicit year before 2022, while 10 mixed-year citations contain both legacy and newer dates. The prior 131-instance count came from a different extraction rule and is not directly interchangeable with these current date-string counts. There are 393 reference strings without a parseable year, so the date screen alone cannot classify their currency. The 2026 AHA endocarditis replacement and the corrected 2025 ISTH TTP treatment update are now recorded in the question-level register; other older citations remain subject to source-specific disposition rather than automatic invalidation.

## Additional current-guideline replacements — 2026-12-26

- **Hypertriglyceridemia (`BARKLEY-0468`):** Replaced the 2021 ACC Expert Consensus citation with the 2026 ACC/AHA multisociety dyslipidemia guideline (DOI `10.1161/CIR.0000000000001423`). The new guideline includes a dedicated hypertriglyceridemia section; acute pancreatitis remains the major complication of concern for the severe triglyceride level in the stem.
- **Polycythemia vera (`BARKLEY-0486`):** Replaced the superseded 2016 WHO myeloid-neoplasm classification with the 2022 WHO fifth-edition classification and 2022 International Consensus Classification. The item remains a recognition/consideration question; confirmatory evaluation includes JAK2 mutation testing, erythropoietin assessment, and hematology evaluation.
- **Oral terbinafine (`BARKLEY-0493`):** Replaced the 2012 FDA label PDF with current DailyMed prescribing information updated August 4, 2026. The current label retains the contraindication for chronic/active liver disease and recommends pretreatment transaminases; the question's best next step remains laboratory confirmation of fungal infection before systemic treatment.

The source register now records these replacements at question level. The 2016 WHO classification and 2012 terbinafine label are treated as superseded/outdated references, not as current primary sources.

## Current medication-label replacements — 2026-12-26

- **Bupropion (`BARKLEY-0205`):** Replaced the 2017 FDA label PDF with current DailyMed bupropion XL labeling. The current label continues to contraindicate bupropion in patients with current or prior bulimia nervosa or anorexia nervosa because of seizure risk.
- **Mirtazapine (`BARKLEY-0206`):** Replaced the 2010 FDA label PDF with current DailyMed labeling revised September 2026. Current labeling continues to identify somnolence and increased appetite/weight gain as common adverse reactions, supporting the question's treatment-selection rationale.

## Final reference-currency inventory checkpoint — 2026-12-26

The latest source-batch reconciliation now records **761 reference instances**, including **129 pre-2022 instances across 107 source locators**, associated with 117 questions. There are **393 references without a parseable year**. The 129 old instances are enumerated by source locator and question ID in `docs/barkley-reference-currency-review-2026-12-26.md`; that report distinguishes current replacements, claim-specific retained sources, and source-currentness watchlist items. It explicitly distinguishes existing question-level source/claim review from direct publisher-page rechecks.

The latest documented corrections include the 2026 AHA endocarditis statement, 2025 ISTH TTP management update, corrected/archived IDSA febrile-neutropenia citation, 2026 ACC/AHA dyslipidemia guideline, 2022 WHO/ICC polycythemia vera classifications, and current 2026 DailyMed labels for bupropion, mirtazapine, and terbinafine. These citation-only changes did not alter question stems, answer keys, or taxonomy.

**Current integrated-CI limitation:** the most recent full CI run remains run 51956837729 on commit `4be4095081c7d852b594f1515e8536d2f9925cb3`. It passed the validation job with 22 successful steps and 0 failures; the live-production wait and production-hosted browser smoke steps were skipped. Subsequent evidence/reference and documentation commits require a new full CI run on the current branch head before release approval.

- **Olanzapine metabolic monitoring (`BARKLEY-0213`):** The 2004 ADA/APA consensus is retained as foundational, but no longer stands alone. Added the 2025 University of Washington Psychiatry Consultation Line monitoring schedule and the 2026 FDA olanzapine label, which confirms weight gain, hyperglycemia, dyslipidemia, and regular glucose monitoring.

- **BARKLEY-0213:** paired the foundational 2004 ADA/APA antipsychotic metabolic consensus with current 2025 UW monitoring guidance and the 2026 FDA olanzapine label.

- **BARKLEY-0438:** the 2011 AAP simple-febrile-seizure guideline is labeled legacy pending publisher reaffirmation; paired with the 2024 systematic review of guideline definitions.

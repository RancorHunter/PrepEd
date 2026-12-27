# CCRN Adult evidence-age and guideline-status review

**Review date:** 2026-12-26  
**Bank:** `data/ccrn/questions.json`  
**Scope:** publication-age screening and current official publisher status for high-frequency older guideline citations. This is not a substitute for question-by-question clinical verification.

## Bank-wide age screen

- Reference instances: 740
- Reference instances dated before 2022: 134
- Reference instances dated before 2020: 77
- Distinct older source records (organization/title/year/URL): 97

Age is a review trigger, not proof that a source is invalid. A guideline can remain the latest published authoritative guidance after several years; conversely, a recent source can still fail to support a question's exact recommendation.

## High-frequency older guideline source checks

### KDIGO Acute Kidney Injury Guideline (2012)

The 2012 guideline is cited in **15 reference instances** across these questions:

- CCRN-ADULT-0166
- CCRN-ADULT-0167
- CCRN-ADULT-0168
- CCRN-ADULT-0169
- CCRN-ADULT-0174
- CCRN-ADULT-0184
- CCRN-ADULT-0185
- CCRN-ADULT-0218
- CCRN-ADULT-0230
- CCRN-ADULT-0231
- CCRN-ADULT-0245
- CCRN-ADULT-0263
- CCRN-ADULT-0395
- CCRN-ADULT-0418
- CCRN-ADULT-0463

The official KDIGO AKI/AKD page confirms that a draft guideline was made available for public review and the Work Group is preparing the final publication. The public-review PDF cover identifies the document as the **KDIGO 2027 Clinical Practice Guideline for AKI and AKD**, with a March 2026 draft date; it is not a finalized guideline. The official KDIGO guideline suite continues to list the published 2012 AKI guideline alongside the draft update. It describes substantive updates to AKI/AKD definitions, risk stratification, biomarkers, fluid/hemodynamic management, nephrotoxin stewardship, kidney replacement therapy, and follow-up. Because the official document is still a public-review draft (titled the 2027 guideline, dated March 2026), this review does **not** silently replace the 2012 published guideline citation with draft recommendations. These 14 items are flagged for re-check against the final 2027 guideline publication before release. Until then, the 2012 guideline remains a valid historical foundational source, but not sufficient by itself to claim coverage of recommendations that appear only in the draft update.

Official source: https://kdigo.org/guidelines/acute-kidney-injury/

### ATS/IDSA Hospital-Acquired and Ventilator-Associated Pneumonia Guideline (2016)

Four reference instances cite the 2016 guideline (CCRN-ADULT-0086, CCRN-ADULT-0094, CCRN-ADULT-0116, CCRN-ADULT-0140). The official IDSA guideline page labels the 2016 ATS/IDSA document **CURRENT** and gives its publication date as July 14, 2016. The page's statement that ATS and IDSA collaborated to create updated guidelines is historical text describing the 2016 update over the 2005 edition; it is not evidence of a newly announced update in development. The 2022 SHEA/IDSA VAP-prevention update is a prevention document, not a replacement for the 2016 HAP/VAP diagnosis and treatment guideline. Retain the current official guideline but monitor for a future replacement, and verify exact empiric-antibiotic and duration claims against any new final guideline before release.

Official source: https://www.idsociety.org/practice-guideline/hap_vap/

### Brain Trauma Foundation Severe TBI Guideline, Fourth Edition (2016)

The fourth edition is cited in five reference instances (CCRN-ADULT-0284, CCRN-ADULT-0304, CCRN-ADULT-0339, CCRN-ADULT-0364, CCRN-ADULT-0380). The Brain Trauma Foundation still hosts the fourth edition as its current severe-TBI guideline page. BTF's fourth-edition materials describe a transition to a living-guideline model and explicitly state that BTF does not intend to produce a fifth edition. Retain the currently posted fourth edition as the current guideline, and monitor updates to individual recommendations under the living-guideline model and verify each ICP, neurosurgical, and hemodynamic claim against the applicable recommendation level.

Official source: https://braintrauma.org/coma/guidelines/severe-tbi

## Disposition

- No citation was changed solely because of its publication year.
- The 15 KDIGO AKI references are flagged for final KDIGO AKI/AKD guideline reconciliation.
- The four HAP/VAP references remain linked to the official page's currently designated 2016 guideline; monitor for a replacement guideline rather than interpreting historical wording as a new update announcement.
- The five severe-TBI references remain linked to the currently hosted BTF fourth edition, with living-guideline recommendation updates on the watchlist; BTF does not intend to publish a fifth edition.
- The remaining 110 older reference instances across other sources were included in the 600-item question-level claim-fit review recorded in the tracker and ledger. This focused age-screen pass did not independently reopen every source URL; source currency should be rechecked where a publisher announces an update or a newer authoritative guideline appears.

## Limitation

This pass verifies the age inventory and publisher-maintained status for selected high-frequency older sources. The separate question-level tracker and ledger record clinical/editorial and reference claim-fit review for all 600 items. The 77 pre-2020 reference instances are not automatically invalid; they remain visible currency-monitoring flags, and the 15 KDIGO AKI citations require another review when the final KDIGO AKI/AKD guideline is published. The bank remains in draft pending integrated release validation.


## Date/title clarification — 2026-12-26

The earlier wording called the public-review draft the “2026 guideline.” The public-review PDF itself is titled **KDIGO 2027 Clinical Practice Guideline for Acute Kidney Injury (AKI) and Acute Kidney Disease (AKD)** and bears a March 2026 draft date. It remains a draft, not a published final guideline. Do not treat draft recommendations as finalized standards or silently substitute them for the published 2012 KDIGO AKI guideline. Reassess all 14 references when KDIGO publishes the final version.

Official status sources: https://kdigo.org/guidelines/acute-kidney-injury/ and https://kdigo.org/wp-content/uploads/2026/03/KDIGO-2026-AKI-AKD-Guideline-Public-Review-Draft-Mar-2026.pdf


## Publisher-status verification update — 2026-12-26

A final count reconciliation against the current runtime bank found 15 KDIGO 2012 AKI references (including `CCRN-ADULT-0418`), four ATS/IDSA 2016 HAP/VAP references (including `CCRN-ADULT-0116`), and five Brain Trauma Foundation fourth-edition references (including `CCRN-ADULT-0284` and `CCRN-ADULT-0304`). The remaining older reference instances total 114. The official IDSA page labels the 2016 HAP/VAP guideline CURRENT; its historical introduction describing the creation of the 2016 update was not interpreted as a new update announcement. BTF still hosts the fourth edition and has separately described a planned fifth edition/living-guideline transition.


## Complete older-source inventory reconciliation — 2026-12-26

The ledger was reconciled against the 600-question runtime bank at the reference-instance level. The result is **138 pre-2022 reference instances across 78 unique reference URLs**. The earlier “101 distinct older source records” figure counts distinct metadata identities (organization/title/year/URL combinations); 78 is the distinct-URL count. These are different groupings, not conflicting totals. All 138 older instances now have an explicit verification-basis field; seven previously missing basis labels were reconciled to the existing question-level tracker where the ledger already identified both source identity and claim support as verified there.

- Older instances with verified source identity, claim support, and a currency disposition: **138/138**.
- Unique older URLs with a documented retained-after-currency-review disposition: **78/78**.
- Older reference instances lacking a verification-basis label after reconciliation: **0**.
- Disposition: retain where the reference remains applicable to the precise tested claim, preserve historical foundational trials/definitions where appropriate, and pair with newer guidance when newer recommendations have materially changed. This is not a claim that each URL was newly opened during this pass: the basis column distinguishes prior individual source audits, question-level tracker review, and direct source lookup.

| Year | Source title | Currency disposition | Verification basis | Questions |
|---:|---|---|---|---|
| 2006 | Comparison of Two Fluid-Management Strategies in Acute Lung Injury | retained_after_currency_review | prior_individual_source_audit | CCRN-ADULT-0092 |
| 2009 | Clinical Practice Guidelines for the Diagnosis and Management of Intravascular Catheter-Related Infection | replaced_after_publisher_archived_status | direct_publisher_verification_2026-12-27 | CCRN-ADULT-0209 |
| 2010 | ANA Principles for Nursing Documentation | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0504 |
| 2012 | ANA Principles for Delegation | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0497, CCRN-ADULT-0598 |
| 2012 | Blunt Cardiac Injury, Screening for: Practice Management Guideline | retained_after_currency_review | prior_individual_source_audit | CCRN-ADULT-0054 |
| 2012 | KDIGO Clinical Practice Guideline for Acute Kidney Injury | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0166, CCRN-ADULT-0167, CCRN-ADULT-0168, CCRN-ADULT-0169, CCRN-ADULT-0174, CCRN-ADULT-0184, CCRN-ADULT-0185, CCRN-ADULT-0218, CCRN-ADULT-0230, CCRN-ADULT-0231, CCRN-ADULT-0245, CCRN-ADULT-0263, CCRN-ADULT-0395, CCRN-ADULT-0418, CCRN-ADULT-0463 |
| 2013 | Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0215, CCRN-ADULT-0248, CCRN-ADULT-0404, CCRN-ADULT-0469 |
| 2013 | Surgical Wounds: Incision and Surgical Dehiscence Guideline | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0247 |
| 2014 | Consensus Statement on the Definition and Diagnostic Criteria of Paroxysmal Sympathetic Hyperactivity | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0365 |
| 2014 | Guidelines for the Treatment of Hypothyroidism | replaced_for_myxedema_coma_by_2026_joint_consensus | direct_publisher_verification_2026-12-27 | CCRN-ADULT-0255 |
| 2014 | Guidelines for the Treatment of Hypothyroidism: Prepared by the American Thyroid Association Task Force on Thyroid Hormone Replacement | replaced_for_myxedema_coma_by_2026_joint_consensus | direct_publisher_verification_2026-12-27 | CCRN-ADULT-0199 |
| 2014 | IDSA Practice Guidelines for Skin and Soft Tissue Infections | retained_after_currency_review | direct_source_lookup_2026-12-26 | CCRN-ADULT-0219, CCRN-ADULT-0246 |
| 2014 | Practice Guidelines for the Diagnosis and Management of Skin and Soft Tissue Infections: 2014 Update | retained_after_currency_review | direct_source_lookup_2026-12-26 | CCRN-ADULT-0210 |
| 2014 | SAMHSA's Concept of Trauma and Guidance for a Trauma-Informed Approach | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0317 |
| 2015 | ACMT guidance: Management priorities in salicylate toxicity | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0466, CCRN-ADULT-0476 |
| 2015 | Consensus Statement on Continuous EEG in Critically Ill Adults and Children, Part I: Indications | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0330, CCRN-ADULT-0362 |
| 2015 | EXTRIP Workgroup recommendations: Methanol poisoning | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0465 |
| 2015 | EXTRIP Workgroup: Methanol | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0394 |
| 2015 | Health Literacy Universal Precautions Toolkit, 2nd Edition | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0320, CCRN-ADULT-0486, CCRN-ADULT-0523, CCRN-ADULT-0547 |
| 2015 | Management Priorities in Salicylate Toxicity | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0428 |
| 2016 | 2016 Guidelines for the Management of Thyroid Storm | replaced_by_2026_joint_thyroid_storm_consensus | direct_publisher_verification_2026-12-27 | CCRN-ADULT-0254 |
| 2016 | Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0194 |
| 2016 | Emergency Management of Acute Adrenal Insufficiency (Adrenal Crisis) in Adult Patients | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0155, CCRN-ADULT-0235 |
| 2016 | Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0304 |
| 2016 | Management of Adults With Hospital-acquired and Ventilator-associated Pneumonia: 2016 Clinical Practice Guidelines | retained_after_currency_review | prior_individual_source_audit | CCRN-ADULT-0086, CCRN-ADULT-0094, CCRN-ADULT-0116, CCRN-ADULT-0140 |
| 2016 | Practice Guidelines for the Diagnosis and Management of Aspergillosis: 2016 Update by the Infectious Diseases Society of America | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0213 |
| 2016 | Society for Endocrinology Endocrine Emergency Guidance: Emergency Management of Pituitary Apoplexy | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0333 |
| 2016 | The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3) | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0385 |
| 2017 | ATS/CHEST Clinical Practice Guideline: Liberation from Mechanical Ventilation in Critically Ill Adults | retained_after_currency_review | prior_individual_source_audit | CCRN-ADULT-0123, CCRN-ADULT-0147 |
| 2017 | Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0284, CCRN-ADULT-0339, CCRN-ADULT-0364, CCRN-ADULT-0380 |
| 2017 | Official ERS/ATS Clinical Practice Guidelines: Noninvasive Ventilation for Acute Respiratory Failure | retained_after_currency_review | prior_individual_source_audit | CCRN-ADULT-0100, CCRN-ADULT-0118 |
| 2017 | Official ERS/ATS Clinical Practice Guidelines: Noninvasive Ventilation for Acute Respiratory Failure | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0410 |
| 2017 | SHEA/IDSA 2017 Clinical Practice Guideline Update for Clostridium difficile Infection in Adults and Children | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0182, CCRN-ADULT-0241 |
| 2018 | American Society of Hematology 2018 Guidelines for Management of Venous Thromboembolism: Heparin-Induced Thrombocytopenia | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0158, CCRN-ADULT-0225, CCRN-ADULT-0274 |
| 2018 | American Thyroid Association statement on postoperative hypoparathyroidism | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0478 |
| 2018 | Clinical Practice Guideline for Quality Palliative Care, Fourth Edition | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0396 |
| 2018 | National Consensus Project Clinical Practice Guidelines for Quality Palliative Care, 4th edition | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0495 |
| 2018 | Society for Endocrinology Clinical Guidance: Inpatient Management of Cranial Diabetes Insipidus | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0154, CCRN-ADULT-0253 |
| 2018 | Tokyo Guidelines 2018: Initial Management of Acute Biliary Infection and Flowchart for Acute Cholangitis | retained_after_currency_review | direct_source_lookup_2026-12-26 | CCRN-ADULT-0183 |
| 2019 | A Consensus Redefinition of Transfusion-Related Acute Lung Injury | retained_after_currency_review | prior_individual_source_audit | CCRN-ADULT-0102 |
| 2019 | Diagnosis and Management of Adults with Community-acquired Pneumonia: An Official Clinical Practice Guideline of the American Thoracic Society and Infectious Diseases Society of America | removed_from_0095_as_not_direct_support_for_septic_shock; still_CURRENT_on_IDSA_listing | direct_publisher_verification_2026-12-27 | CCRN-ADULT-0095 |
| 2019 | Diagnosis and Management of Guillain–Barré Syndrome in Ten Steps | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0378 |
| 2019 | Evaluation and Management of Obesity Hypoventilation Syndrome: An Official American Thoracic Society Clinical Practice Guideline | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0410 |
| 2019 | KDOQI Clinical Practice Guideline for Vascular Access: 2019 Update | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0264 |
| 2019 | Management of acute promyelocytic leukemia: updated recommendations from an expert panel of the European LeukemiaNet | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0226 |
| 2019 | Revised International Surveillance Case Definition of Transfusion-Associated Circulatory Overload: A Classification Agreement Validation Study | retained_after_currency_review | direct_source_lookup_2026-12-26 | CCRN-ADULT-0234 |
| 2019 | Wilderness Medical Society accidental hypothermia guideline update | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0408, CCRN-ADULT-0459 |
| 2020 | 2020 ACC Expert Consensus Decision Pathway on Management of Bleeding in Patients on Oral Anticoagulants | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0171 |
| 2020 | Acute Hyperkalemia in the Emergency Department: A Summary from a KDIGO Conference | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0196, CCRN-ADULT-0268, CCRN-ADULT-0271, CCRN-ADULT-0473 |
| 2020 | Acute hyperkalemia in the emergency department: a summary from a Kidney Disease: Improving Global Outcomes conference | retained_after_currency_review | prior_individual_source_audit | CCRN-ADULT-0035 |
| 2020 | American Society of Hematology 2020 guidelines for sickle cell disease: transfusion support | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0191, CCRN-ADULT-0240 |
| 2020 | ASPEN Consensus Recommendations for Refeeding Syndrome | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0220 |
| 2020 | International Consensus Guidance for Management of Myasthenia Gravis | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0282, CCRN-ADULT-0358 |
| 2020 | International Recommendations on the Diagnosis and Treatment of Acquired Hemophilia A | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0258 |
| 2020 | ISTH Guidelines for the Diagnosis of Thrombotic Thrombocytopenic Purpura | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0179, CCRN-ADULT-0192, CCRN-ADULT-0239 |
| 2020 | KDIGO Controversies Conference: Acute hyperkalemia | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0405, CCRN-ADULT-0425 |
| 2020 | Management of opioid analgesic overdose | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0426, CCRN-ADULT-0474 |
| 2020 | Mechanical ventilation in obstructive lung disease | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0399 |
| 2020 | Regional Citrate Anticoagulation in Continuous Renal Replacement Therapy: A Systematic Review and Meta-analysis | retained_after_currency_review | direct_source_lookup_2026-12-26 | CCRN-ADULT-0208 |
| 2020 | SCAI Expert Consensus Statement Update on Best Practices for Transradial Angiography and Intervention | retained_after_currency_review | prior_individual_source_audit | CCRN-ADULT-0062 |
| 2020 | The ASAM Clinical Practice Guideline on Alcohol Withdrawal Management | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0300, CCRN-ADULT-0316, CCRN-ADULT-0342, CCRN-ADULT-0366 |
| 2020 | The ASAM Clinical Practice Guideline on Alcohol Withdrawal Management | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0356 |
| 2020 | World Allergy Organization anaphylaxis guidance 2020 | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0423, CCRN-ADULT-0454, CCRN-ADULT-0471 |
| 2021 | 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure | retained_after_currency_review | prior_individual_source_audit | CCRN-ADULT-0007 |
| 2021 | AACN Standards for Establishing and Sustaining Healthy Work Environments | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0515, CCRN-ADULT-0564 |
| 2021 | ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0160, CCRN-ADULT-0171, CCRN-ADULT-0261 |
| 2021 | ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding | retained_after_currency_review | direct_source_lookup_2026-12-26 | CCRN-ADULT-0214 |
| 2021 | Acute abdomen in the immunocompromised patient: WSES, SIS-E, WSIS, AAST, and GAIS guidelines | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0190 |
| 2021 | Autonomic Dysreflexia: Clinical Practice Guideline | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0278, CCRN-ADULT-0327 |
| 2021 | Care of Adult Patients in Acute Care Facilities With a Tracheostomy: Clinical Practice Guide | retained_after_currency_review | prior_individual_source_audit | CCRN-ADULT-0108 |
| 2021 | Diagnosis, Evaluation, and Management of Ascites, Spontaneous Bacterial Peritonitis and Hepatorenal Syndrome: 2021 Practice Guidance | retained_after_currency_review | direct_source_lookup_2026-12-26 | CCRN-ADULT-0198, CCRN-ADULT-0251 |
| 2021 | Disseminated Intravascular Coagulation: An Update on Pathogenesis, Diagnosis, and Treatment | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0266, CCRN-ADULT-0421, CCRN-ADULT-0460 |
| 2021 | ELSO General Guidelines for All ECLS Cases | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0467 |
| 2021 | ELSO Guidelines for Adult and Pediatric Extracorporeal Membrane Oxygenation Circuits | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0445 |
| 2021 | Evaluation and Management of Autonomic Dysreflexia and Other Autonomic Dysfunctions | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0376 |
| 2021 | Extracorporeal Cardiopulmonary Resuscitation in Adults: Interim Guideline Consensus Statement From the Extracorporeal Life Support Organization | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0444 |
| 2021 | International Consensus Guidance for Management of Myasthenia Gravis: 2021 Update | retained_after_currency_review | existing_question_level_tracker | CCRN-ADULT-0282, CCRN-ADULT-0292, CCRN-ADULT-0329, CCRN-ADULT-0349, CCRN-ADULT-0377 |
| 2021 | Recommendations for Diagnosis and Treatment of Methemoglobinemia | retained_after_currency_review | prior_individual_source_audit | CCRN-ADULT-0114 |

### Current update watchlist

- **KDIGO AKI/AKD:** 15 item citations remain linked to the published 2012 AKI guideline. KDIGO's public-review AKI/AKD document is a draft titled the 2027 guideline, dated March 2026. It is not a final guideline and was not substituted for the published 2012 standard. Reconcile these items when the final guideline is published.
- **HAP/VAP:** Four citations remain linked to the IDSA-designated current 2016 HAP/VAP guideline. Track the planned 2027 Q4 update; the 2022 prevention bundle is not a treatment-guideline replacement.
- **Severe TBI:** Five reference instances retain the currently hosted Brain Trauma Foundation fourth edition while the living-guideline/fifth-edition work remains a watch item.
- **CAP:** The 2019 ATS/IDSA source remains for recommendations not covered by the focused 2026 ATS update; the 2026 source was added where it directly informs the item.
- **IDSA catheter-related infection:** The 2009 guideline remains a historical/current source while the update process is monitored; do not infer an updated final guideline from draft activity.
- **ATA thyroid guidance:** The official ATA index continues to list the 2014 hypothyroidism and 2016 hyperthyroidism guidelines; retain for the specific adult thyroid claims while checking the ATA index periodically.

The ledger remains synchronized to the 600-item bank. This inventory closes the accounting gap for older CCRN references, but it does not turn draft question status into learner-release approval. The bank remains draft pending final integrated validation and owner release decision.


## Final publisher-status reconciliation — 2026-12-27

This section supersedes the earlier source-watchlist dispositions where noted.

### KDIGO AKI/AKD

The official KDIGO page still presents the AKI/AKD update as a public-review draft and continues to list the published 2012 AKI guideline. The draft is titled the KDIGO 2027 AKI/AKD Guideline and remains non-final. Retain the published 2012 guideline only for foundational claims; do not apply draft-only recommendations as finalized standards. Recheck the 15 AKI-related question references when KDIGO publishes the final guideline. Official status: https://kdigo.org/guidelines/acute-kidney-injury/.

### HAP/VAP

IDSA's publisher page explicitly marks the ATS/IDSA 2016 adult HAP/VAP diagnosis-and-treatment guideline CURRENT. IDSA's guideline-development list now schedules a replacement for Diagnosis and Management of HAP/VAP in 2027 Q4; no final replacement is published as of this review. The 2022 SHEA/IDSA/APIC prevention compendium remains a distinct prevention source and does not replace the 2016 treatment guideline. Continue monitoring the 2027 development milestone. Official pages: https://www.idsociety.org/practice-guideline/hap_vap/ and https://www.idsociety.org/guideline-highlights.

### Severe TBI

The Brain Trauma Foundation page marks the fourth-edition adult severe-TBI guideline CURRENT. The BTF current-guideline index also lists the 2020 update to decompressive-craniectomy recommendations. No fifth-edition adult severe-TBI guideline is listed as published. Retain the fourth edition plus the 2020 focused update, and monitor BTF's guideline-development announcements. Official page: https://braintrauma.org/coma/guidelines/severe-tbi.

### Community-acquired pneumonia

The 2026 ATS adult CAP document is a focused update addressing four selected questions (lung ultrasound, empiric antibiotics after a positive respiratory-virus test, antibiotic duration, and systemic corticosteroids); it is not a wholesale replacement of every adult CAP recommendation. The publisher records online publication on July 18, 2025, in the January 2026 journal issue. IDSA's official adult CAP page continues to mark the 2019 ATS/IDSA guideline CURRENT. CCRN-ADULT-0095 tests septic-shock resuscitation, not CAP diagnosis or CAP-specific antibiotic selection; both CAP citations were removed from that question because neither directly supports the tested sepsis-management claim. The 2026 Surviving Sepsis Campaign guideline is the direct source. The 2026 ATS CAP update remains in the bank for CCRN-ADULT-0149. Official sources: https://doi.org/10.1164/rccm.202507-1692ST and https://www.idsociety.org/practice-guideline/community-acquired-pneumonia-cap-in-adults.

### Catheter-related bloodstream infection

IDSA's publisher page now explicitly labels the 2009 intravascular catheter-related infection guideline ARCHIVED and states that it is being updated. It was removed from CCRN-ADULT-0209. The item now cites the KDOQI 2019 vascular-access update (published in 2020), which directly addresses hemodialysis CVC infection, cultures before empiric therapy, and individualized catheter management. CDC dialysis-prevention guidance was also checked as context but was not cited as a treatment authority. The question stem now specifies cultures from the catheter hub and dialysis circuit. Sources: https://www.idsociety.org/practice-guideline/iv-catheter/; https://www.kidney.org/sites/default/files/2026-07/2019-kdoqi-guideline-vascular-access.pdf; https://www.cdc.gov/dialysis-safety/hcp/infection-control/bloodstream-infection.html.

### Thyroid emergencies

The 2026 joint consensus statements specifically address thyroid storm (DOI 10.1530/ETJ-26-0043) and myxedema coma (DOI 10.1530/ETJ-26-0044). The 2016 thyroid-storm source in CCRN-ADULT-0254 and the 2014 general ATA hypothyroidism sources in CCRN-ADULT-0199 and 0255 were replaced with these more directly applicable 2026 consensus statements. The 2014 general hypothyroidism guideline is not represented as the current myxedema-coma emergency guideline.

### Reconciled inventory

The runtime bank was independently recounted after the source corrections: **740 reference instances; 335 distinct URLs; 134 pre-2022 instances; 77 pre-2020 instances**. The previous ledger values (733 instances and 338 URLs) were undercounts and are superseded by the direct runtime-bank recount. The 15 KDIGO AKI references remain on the conditional recheck list pending the final KDIGO publication; this is an external publication dependency, not an unverified current-source claim. The four HAP/VAP items retain the currently designated IDSA treatment guideline pending the 2027 Q4 replacement milestone; the five severe-TBI items retain BTF's currently designated guideline plus the focused 2020 update.


### Additional ICU RRT evidence sources verified — December 27, 2026

The 2026 German/Austrian multidisciplinary ICU RRT guideline (Critical Care, DOI 10.1186/s13054-025-05817-6; published January 14, version of record January 27, 2026) and the 2026 Chinese Society of Critical Care guideline (Journal of Intensive Medicine, DOI 10.1016/j.jointm.2026.08.001; online August 18, 2026) were directly checked against publisher/full-text pages. The former supports RRT initiation for life-threatening fluid/electrolyte/acid-base changes, CRRT or prolonged therapy for hemodynamic instability, regional citrate when heparin is contraindicated by bleeding, and hypophosphatemia monitoring. The latter directly supports phosphate-containing replacement fluids to reduce CRRT-related hypophosphatemia and supplies supplementary adult ICU RRT guidance.

The 2025 SRLF-GFRUP publisher guideline (DOI 10.1186/s13613-025-01517-0) directly supports urgent RRT for refractory hyperkalemia above 6.5 mmol/L, refractory pulmonary edema/hypoxemia, and severe uremic manifestations. The 2026 NEJM ICRAKI trial (DOI 10.1056/NEJMoa2608397; published October 14, 2026) is retained as supplementary comparative evidence with its early-stop limitation documented; it is not treated as a hemodynamic-instability subgroup trial.

Six additional RRT questions and nine reference instances were reviewed and added to the question-level evidence ledger. The ledger now reconciles to all **740 runtime reference instances and 335 distinct URLs**, with no per-question reference mismatches.


## Final authoritative inventory and publisher lifecycle reconciliation — 2026-12-27

- Current runtime inventory: **600 questions; 740 reference instances; 335 distinct URLs; 134 pre-2022 instances across 74 URLs; 77 pre-2020 instances; 97 distinct older source metadata records**. The clinical-quality ledger reconciles to the same 740 reference instances and exact bank blob SHA. All 600 editorial and reference-claim reviews are complete.
- **KDIGO AKI/AKD:** the official page still describes the 2026 update as a public-review draft being prepared for publication; the PDF title uses “KDIGO 2027 Clinical Practice Guideline” and bears a March 2026 draft date. Neither the official page nor the draft makes it a final guideline. Keep the published 2012 guideline as the latest final source until publication of the replacement; recheck the 15 affected instances when the final is issued.
- **HAP/VAP:** IDSA continues to identify the 2016 ATS/IDSA treatment guideline as current and lists its replacement for estimated publication in 2027 Q4.
- **Severe TBI:** BTF labels the fourth-edition guideline current and describes a living-guideline transition. Its fourth-edition source explicitly states that BTF does not intend to produce a fifth edition. Monitor updates to recommendations rather than a presumed fifth-edition release.
- **CAP:** the 2019 ATS/IDSA guideline remains current for recommendations outside the scope of the focused 2026 ATS update. The focused update addresses four questions and is not a wholesale replacement.
- **Catheter-related infection:** IDSA marks the 2009 guideline ARCHIVED and being updated. CCRN-ADULT-0209 now uses NKF KDOQI 2019 Update (published 2020), Guideline 25.1/25.2, for hemodialysis CVC infection treatment and individualized catheter management.
- **ATA:** the current ATA index lists the 2016 adult hyperthyroidism/thyrotoxicosis and 2015 adult nodule guidelines, alongside a distinct 2026 preconception/pregnancy/postpartum guideline. The pregnancy guideline is not treated as a replacement for general adult thyroid guidance.
- The previous 733/338/138/82 ledger snapshot is superseded by the runtime recount: **740 references, 335 URLs, 134 pre-2022, and 77 pre-2020**. Older age remains a review trigger, not an automatic defect.

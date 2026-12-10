# FNP Question Coverage and Reference Audit

Audit date: 2026-12-10  
Branch: `feat/fnp-question-bank-foundation`  
Audit scope: live question JSON files, metadata, schema, blueprint mappings, reference metadata, and repository overlap-screening script.

## Verified bank inventory

- Authored questions: **727** (696 baseline + 31 new drafts).
- Target: **1,000**.
- Remaining: **273**.
- All questions remain `draft`; no question has been clinically approved.
- Machine-readable question inventory: `data/fnp/coverage-inventory.json`.
- Legacy reference inventory: `data/fnp/reference-audit.json`.

## Reference-count reconciliation

The baseline of 696 questions contained 737 reference instances. Thirty-one new questions have since been added: two renal questions share the 2025 IDSA complicated UTI guideline URL; the cardiovascular question adds a 2026 dyslipidemia guideline DOI; the neurology question adds the 2023 SAEM GRACE-3 guideline; the respiratory question adds the 2027 GOLD COPD report; the GI question adds the 2026 ACG cirrhosis preventive-care guideline and its official highlights; the musculoskeletal question adds the 2023 SANJO septic arthritis guideline; and four asthma questions three COPD questions and four hypertension questions add the 2026 VA/DoD COPD and hypertension guidelines; four osteoarthritis questions, three menopause questions, and three tobacco-treatment questions add the 2026 VA/DoD osteoarthritis, menopause, and tobacco-use guidelines. The current count is:

- **769** reference instances.
- **541** unique normalized URLs.
- **228** repeated URL instances (reference instances beyond the first use of each URL).
- **208** reference instances published before 2022, across **169** unique normalized URLs.
- **561** reference instances dated 2022 or later.

Therefore, the previously disputed pre-2022 count of **208** was correct for the baseline and remains 208 after the new question. A repeated URL is not inherently a defect; one guideline can legitimately support several questions.

The file `data/fnp/reference-audit.json` enumerates all 169 older unique URLs, with publication year, organization, title, associated question IDs/subtopics, number of instances, and a currency-review status. All 169 are conservatively inventoried; 11 older source records now have targeted official-page spot-check notes, while the remaining 158 are still marked `pending_individual_review` until their claims and supersession status are checked individually. Publication age alone is not proof that a recommendation is obsolete.

## Source spot-check findings

These are source-status checks, not a completed line-by-line validation of all 169 older URLs:

1. **KDIGO AKI:** KDIGO identifies its 2026 AKI/AKD document as a public-review draft and lists the 2012 AKI guideline as the existing guideline. Do not treat the draft as finalized practice guidance. The affected 2012-reference question(s) remain subject to clinician review.
2. **Complicated UTI:** IDSA published its 2025 complicated UTI guideline, including empiric selection, culture-directed definitive therapy, and IV-to-oral transition. This is a new authoritative source for applicable cUTI content. It does not automatically invalidate the narrower 2010 guideline scope for acute uncomplicated cystitis in nonpregnant women.
3. **Skin and soft tissue infection:** IDSA continues to publish the 2014 SSTI guideline as its guideline page. It remains a candidate current source for relevant recommendations, subject to checking the exact recommendation and any corrections.
4. **Acromegaly:** The Endocrine Society's current clinical-practice-guideline page still lists its 2014 acromegaly guideline.
5. **Linezolid interactions:** FDA labeling from 2025 continues to include serotonin-syndrome warnings and advice regarding serotonergic medicines. The 2011 FDA safety communication should not be used alone when current labeling is available.
6. **Cushing syndrome:** The Endocrine Society still hosts the 2008 diagnostic guideline resource page; its currentness was not conclusively established, so the related question remains flagged.
7. **Acute otitis media:** AAP's guideline collection still lists the 2013 AOM guideline. No replacement AOM guideline was identified in this spot check; verify the specific diagnostic/treatment claims before clinical approval.
8. **Hypothyroidism and acromegaly:** ATA still lists its 2014 adult hypothyroidism guideline, and the Endocrine Society still lists its 2014 acromegaly guideline. These remain source-page spot checks, not a guarantee that every recommendation is current.
9. **Acute otitis externa and adult SVT:** AAO-HNS continues to list its 2014 acute otitis externa update, and ACC's current SVT guideline hub still lists the 2015 adult SVT guideline.
10. **First unprovoked seizure:** The AAN/AES 2015 guideline source remains accessible; no replacement was established in this targeted check.

## Overlap screen

The latest completed deterministic overlap screen ran against 702 questions and flagged one pair at the configured threshold. CI is rerunning the screen against the updated 727-question bank:

- `FNP-APM-0040`: avoidance of strong CYP3A4 inhibitors with finerenone.
- `FNP-APM-0041`: avoidance of clarithromycin with colchicine in renal impairment.

The stems have 0.59 token-Jaccard similarity but different normalized subtopics and different drug-interaction mechanisms. They are related medication-safety items, not exact duplicates. Keep the pair flagged for editorial review. The automated screen found no exact repeated normalized subtopic and no additional stem pair at the configured threshold. This is a screening result, not proof that no semantic overlap exists; a clinician/editor still needs to judge learning objectives and rationales.

## Current mapping distribution

Each question has separate AANPCB and ANCC mapping. Current eligible item counts by mapped domain are:

| AANPCB practice domain | Questions |
|---|---:|
| Assess | 181 |
| Diagnose | 90 |
| Plan | 371 |
| Evaluate | 84 |

| ANCC content domain | Questions |
|---|---:|
| Assessment | 173 |
| Diagnosis | 88 |
| Planning | 128 |
| Implementation | 275 |
| Evaluation | 62 |

These are bank mapping counts, not exam blueprint quotas. They show a relatively plan/implementation-heavy current bank, especially for AANPCB Plan; new content should deliberately strengthen assessment, diagnosis, and evaluation/follow-up coverage where clinically appropriate. The 13 PrepEd category allocations remain the separate content-production plan and must not be mistaken for official exam-domain weights.

## New questions added

Added `FNP-RGU-0049` and `FNP-RGU-0050` for distinct complicated UTI antibiotic-selection and IV-to-oral transition objectives; `FNP-CV-0086` on 30-year PREVENT-ASCVD risk and primary-prevention statin decisions; `FNP-NP-0062` on central HINTS findings in acute vestibular syndrome; `FNP-RI-0060` on inhaled corticosteroid de-escalation after recurrent pneumonia in COPD; `FNP-GI-0063` on follow-up assessment of lactulose response in minimal hepatic encephalopathy; `FNP-MSK-0055` on the diagnostic pitfall that crystals do not exclude concomitant septic arthritis; `FNP-RI-0061` through `FNP-RI-0064` on asthma controller/reliever therapy, LAMA add-on, pregnancy-related step-down risk, and stable-asthma spirometry; `FNP-IMS-0037` and `FNP-IMS-0038` on CKM prevention and risk-based staging; `FNP-APM-0042` on weight-management medication selection in established ASCVD; `FNP-RI-0065` through `FNP-RI-0067` on COPD treatment pending spirometry, pulmonary rehabilitation, and isolated exercise hypoxemia; and `FNP-CV-0087` through `FNP-CV-0090` on automated office BP measurement, resistant hypertension add-on therapy, renal artery stenosis management, and lifestyle recommendations. The new source set includes the 2026 ACC/AHA dyslipidemia guideline, 2023 SAEM GRACE-3 guideline, GOLD 2027 COPD report, 2026 ACG cirrhosis preventive-care guideline, and 2023 SANJO septic arthritis guideline.

- The cardiovascular item maps to AANPCB Plan / ANCC Planning.
- The neurology item maps to AANPCB Diagnose / ANCC Diagnosis.
- The respiratory item maps to AANPCB Plan / ANCC Planning.
- The latest GI item maps to AANPCB Evaluate / ANCC Evaluation.
- The latest musculoskeletal item maps to AANPCB Diagnose / ANCC Diagnosis.
- All thirty-one additions remain `draft`; none has received clinical approval.

## First new question added

Added `FNP-RGU-0049` (IV-to-oral transition in improving bacteremic complicated UTI) and `FNP-RGU-0050` (empiric antibiotic selection using prior culture resistance and recent fluoroquinolone exposure), both based on the published 2025 IDSA guideline. These test distinct learning objectives from existing acute pyelonephritis, uncomplicated cystitis, pregnancy UTI, and other renal topics.

- Category: Renal / Genitourinary.
- AANPCB mapping: Plan.
- ANCC mapping: Implementation.
- Status: `draft`.
- These questions have not received clinical approval.

## Remaining audit work

The full inventory and the overlap screen are now in the repository. The 169 older unique URLs still require individual currentness/claim validation; this report does not claim that all 169 have been cleared. The broader semantic/editorial review of all 727 learning objectives and their rationales also remains a human review task. Keep all affected questions in draft status until that work is completed.

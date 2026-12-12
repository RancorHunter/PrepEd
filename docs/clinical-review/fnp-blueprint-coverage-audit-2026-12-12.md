# PrepEd FNP blueprint coverage audit — 2026-12-12

## Scope and status

The active feature branch now contains **1,020 FNP question records** across the 13 PrepEd subject categories: the original 800, source questions 801–1000, and 20 additional pediatric/evaluation questions numbered 1001–1020. The 200 imported records are not release-approved: All 200 imported records are now `pending_clinical_review`; none is release-approved. The original 200-question JSON source archive is preserved under `data/fnp/source-archive/`.

All 200 imported records have:
- A subject category and unique subtopic mapping.
- One AANPCB life-span age tag (neutral ages were added to 19 originally age-unspecified stems; Q807 was also rewritten with an explicit age).
- Separate preliminary AANPCB and ANCC primary-domain mappings.
- A source-provenance reference. **This is not a clinical reference.** All 200 questions in Q801–1000 and all 20 expansion items now have item-specific clinical citations. References are attached, but item-by-item verification of clinical accuracy and currency remains a release gate.
- Four options, one keyed answer, and three distractor explanations.

The question records are marked eligible for their exam-domain classifications, but their review statuses prevent release. The development preview can load all 1,000; normal release mode remains closed until clinical approval.

The exam-domain and age proportions below are planning targets derived from the published scored-item blueprints. They are not a requirement that a question bank mirror the exact order or quotas of a live exam. Domain mappings must reflect the actual tested objective, not be selected merely to fill numerical gaps.

## Current official exam blueprints

### NPCB/AANPCB FNP-C

Official source: https://www.aanpcert.org/certify/fnp-exam/

- 150 total items; 135 scored; 15 pretest.
- Assess: 43 (32%).
- Diagnose: 36 (26.5%).
- Plan: 36 (26.5%).
- Evaluate: 20 (15%).
- Patient-age classifications total 135: newborn 3, infant 4, toddler 5, child 6, adolescent 12, young adult 30, middle adult 35, older adult 40. Prenatal content is included in adolescent, young-adult, and middle-adult groups.

### ANCC FNP-BC

Official current Test Content Outline, effective October 30, 2026: https://www.nursingworld.org/globalassets/family-nurse-practitioner-tco_08292025-for-webposting.pdf

- 175 total items; 150 scored; 25 pretest.
- Assessment: 29 (19%).
- Diagnosis: 26 (17%).
- Planning: 29 (19%).
- Implementation: 43 (29%).
- Evaluation: 23 (15%).
- Secondary classifications include 13 body systems, 12 drug-agent classes, and 8 age groups. The outline does not publish quotas for those secondary classifications.

## Integrated bank — subject categories

| Subject category | Current | Original 1,000-item target | Difference |
|---|---:|---:|---:|
| Cardiovascular | 109 | 130 | -21 |
| Respiratory/Infectious | 85 | 90 | -5 |
| Endocrine/Metabolic/Hematology | 90 | 100 | -10 |
| Gastrointestinal/Hepatobiliary | 103 | 80 | +23 |
| Women's Health/Pregnancy/Pediatrics | 108 | 110 | -2 |
| Neurology/Psychiatry | 84 | 80 | +4 |
| Musculoskeletal/Rheumatology | 75 | 65 | +10 |
| Renal/Genitourinary | 84 | 65 | +19 |
| Dermatology/HEENT | 73 | 60 | +13 |
| Geriatrics/Prevention/Professional/Mixed | 57 | 60 | -3 |
| Advanced Pharmacology/Medication Safety | 59 | 60 | -1 |
| Integrated Multisystem | 42 | 60 | -18 |
| Population Health/Screening/Prevention | 51 | 40 | +11 |
| **Total** | **1,020** | **1,000** | **+20** |

These category goals are PrepEd's authoring baseline, not official exam percentages. The user has clarified that 1,000 is a milestone, not a ceiling. Categories may expand beyond these values where blueprint coverage and clinical value justify it.

## Preliminary primary-domain distribution — integrated 1,020

### AANPCB

| Domain | Current | Approximate 1,000-item proportional target | Difference |
|---|---:|---:|---:|
| Assess | 252 | 326 | -74 |
| Diagnose | 183 | 275 | -92 |
| Plan | 479 | 275 | +204 |
| Evaluate | 106 | 153 | -47 |
| **Total** | **1,020** | **1,029*** | **-9** |

The largest AANPCB imbalance remains over-assignment to Plan and underrepresentation of Assess, Diagnose, and Evaluate. This is partly an inherited mapping issue in the first 800 and requires a question-by-question remapping audit. The 200 new domain tags are preliminary editorial mappings, not independent clinician validation.

### ANCC

| Domain | Current | Approximate 1,000-item proportional target | Difference |
|---|---:|---:|---:|
| Assessment | 244 | 194 | +50 |
| Diagnosis | 181 | 173 | +8 |
| Planning | 197 | 194 | +3 |
| Implementation | 314 | 296 | +18 |
| Evaluation | 84 | 153 | -69 |
| **Total** | **1,020** | **1,010*** | **+10** |

ANCC Evaluation is the largest remaining domain gap. Additional questions should emphasize response-to-treatment measurement, adverse-effect monitoring, longitudinal clinical data, patient-reported outcomes, and treatment adjustment. The current ANCC outline also explicitly includes responsible technology use, including AI, voice recognition, and EHR documentation.

## AANPCB patient-age distribution — integrated 1,020

| Age group | Current | Approximate 1,000-item proportional target | Difference |
|---|---:|---:|---:|
| Newborn | 8 | 20 | -12 |
| Infant | 10 | 31 | -21 |
| Toddler | 14 | 41 | -27 |
| Child | 21 | 41 | -20 |
| Adolescent | 26 | 92 | -66 |
| Young adult | 222 | 224 | -2 |
| Middle adult | 431 | 265 | +166 |
| Older adult | 288 | 306 | -18 |
| **Total** | **1,020** | **1,020** | **0** |

*Rounded proportional targets do not sum exactly to 1,000.

The pediatric life-span groups remain substantially underrepresented, especially adolescents, newborns, infants, toddlers, and children. Middle-adult items remain overrepresented. The source 200 contributes 0 newborn, 4 infant, 2 toddler, 5 child, 3 adolescent, 46 young-adult, 92 middle-adult, and 48 older-adult items. The 20 new items add 3 newborn, 2 infant, 2 toddler, 3 child, 3 adolescent, 0 young-adult, 2 middle-adult, and 5 older-adult items. The next expansion should prioritize newborn through adolescent care rather than add more middle-adult vignettes.

## Cross-cutting gaps still requiring question development

1. Professional practice, legal and ethical duties: HIPAA, consent/capacity, minors, guardianship, mandatory reporting, reportable diseases, APRN scope and standards, justice/bioethics.
2. Responsible clinical technology: AI decision support, voice recognition, EHR documentation, confidentiality, automation bias, and clinician accountability.
3. SDoH, cultural responsiveness, health literacy, disparities, accessibility, and resource barriers.
4. Care coordination, referrals, transitions, medication reconciliation, and cost-effective resource management.
5. Procedures and practical clinical skills: suturing, I&D, biopsy, splinting, joint procedures, foreign-body removal, and imaging choice.
6. Therapeutic communication, motivational interviewing, shared decision-making, behavior change, pain management, and end-of-life conversations.
7. Pharmacogenetics, medication reconciliation, deprescribing, polypharmacy, renal/hepatic dose adjustment, and adverse-effect monitoring.
8. AANPCB Assess/Diagnose/Evaluate and ANCC Evaluation, especially diagnostic test interpretation and response-to-treatment measurement.
9. Pediatric and adolescent preventive care, development, acute illness, mental health, and family-centered counseling.

## Remaining release gates

1. The 19 duplicate/near-duplicate items identified during review have now been rewritten to distinct objectives and returned to `pending_clinical_review`; the broader 1,000-item bank still requires a final semantic duplicate review.
2. Replace the source-provenance-only citation on the other 164 imported items with current, item-specific clinical references. Verify every key, rationale, distractor, dose, threshold, and escalation instruction against authoritative sources.
3. Independently audit the preliminary AANPCB and ANCC domain mappings for all 200 imported items and remap the inherited 800 where the current domain distribution indicates misclassification.
4. Complete independent clinical review of all 1,000 questions. No item is release-approved at this checkpoint.
5. Expand beyond 1,020 to close newborn, infant, toddler, child, adolescent, and evaluation-domain gaps, and to cover the cross-cutting competencies above. Do not add low-value questions merely to raise the count.
6. Run schema validation, duplicate detection, answer/rationale integrity checks, source URL checks, full automated tests, and real-browser smoke tests after each import batch.
7. Keep all questions out of release mode until clinician review and final approval are recorded.


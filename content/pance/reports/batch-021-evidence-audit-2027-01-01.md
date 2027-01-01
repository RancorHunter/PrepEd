# PANCE Batch 021 — Evidence and Full-Bank Duplicate Audit

**Date:** 2027-01-01  
**Branch:** `feat/pance-question-bank`  
**Scope:** PANCE-0421–PANCE-0440; duplicate comparison against the other 1,180 question records in the 1,200-question inventory.

## Duplicate review

Lexical similarity was used only to identify candidates. Each candidate was adjudicated by the clinical decision being tested, not by shared disease labels or vocabulary. Twelve repeated decisions were replaced:

| ID | Repeated decision removed | New tested decision |
|---|---|---|
| PANCE-0423 | SBP diagnostic neutrophil threshold | Adjunctive albumin regimen in SBP |
| PANCE-0424 | Dental endocarditis prophylaxis eligibility | Monoclonal-protein screen in suspected cardiac amyloidosis |
| PANCE-0425 | Outpatient CAP antibiotic selection | Antibiotic duration after clinical stability |
| PANCE-0426 | DKA hypokalemia before insulin | Immediate treatment of suspected DKA cerebral injury |
| PANCE-0427 | Initial Kawasaki disease treatment | Empiric IV acyclovir for suspected neonatal HSV |
| PANCE-0429 | Compartment syndrome recognition/action | Goal-directed fluid management in rhabdomyolysis |
| PANCE-0430 | Open-fracture initial emergency management | Timing of surgery for older-adult hip fracture |
| PANCE-0431 | Adolescent ovarian torsion management | Initial hormonal pain management for suspected endometriosis |
| PANCE-0433 | Acute adrenal crisis treatment | Mineralocorticoid replacement in primary adrenal insufficiency |
| PANCE-0434 | Vestibular neuritis diagnosis | HINTS assessment in acute vestibular syndrome by a trained clinician |
| PANCE-0435 | Thyroid-storm medication sequence | Antithyroid drug selection in early pregnancy |
| PANCE-0440 | Initial anticoagulation for proximal DVT | Extended anticoagulation after unprovoked VTE |

The remaining close lexical matches were manually reviewed and retained only where the question tested a distinct clinical decision (including second-line status epilepticus treatment versus first-line treatment, antibiotic timing when LP is delayed versus meningococcal empiric treatment, pregnancy ASB treatment versus screening, and warfarin reversal versus factor Xa inhibitor reversal).

## Source and claim verification

All 20 questions received targeted answer-key, rationale, distractor, clinical-pearl, source-currentness, and claim-level checks. Source dates were not treated as a proxy for obsolescence; the specific claims were checked against current issuing-organization material or current professional references.

| ID | Evidence basis and claim checked |
|---|---|
| 0421 | ACEP 2024 and current NICE NG217: second-line IV antiseizure treatment after two benzodiazepine doses. |
| 0422 | WHO 2025 meningitis guidance: do not delay empiric IV antibiotics for CT or delayed LP after obtaining blood cultures promptly. |
| 0423 | AASLD 2021: IV albumin 1.5 g/kg day 1 and 1 g/kg day 3 with SBP antibiotics, especially with renal dysfunction or severe hepatic decompensation. |
| 0424 | ACC 2023: serum free light chains plus serum and urine immunofixation to screen for AL before noninvasive ATTR attribution. |
| 0425 | ATS 2025 guideline: fewer than five antibiotic days (minimum three) for stable adult outpatients with uncomplicated CAP, with individualized exceptions. |
| 0426 | ISPAD 2022: immediate mannitol or 3% hypertonic saline for suspected DKA-associated cerebral injury; do not wait for imaging. |
| 0427 | Current Merck Manual Professional neonatal HSV review: immediate empiric IV acyclovir while PCR is pending. |
| 0428 | Royal Children's Hospital 2023: clinical reduction of classic pulled elbow; reassess atypical or failed reductions. |
| 0429 | AAST 2022: goal-directed crystalloid resuscitation; no routine bicarbonate or diuretics for AKI prevention. |
| 0430 | AAOS 2021: hip-fracture surgery within 24–48 hours when medically feasible. |
| 0431 | NICE NG73: offer combined hormonal contraception or progestogen for suspected/confirmed endometriosis-related pain without requiring laparoscopy first. |
| 0432 | NCBI Bookshelf 2024: PTH renal calcium retention, phosphate excretion, and calcitriol stimulation. |
| 0433 | Current Endocrine Society posted guidance: fludrocortisone for confirmed aldosterone deficiency with clinical/electrolyte monitoring. |
| 0434 | SAEM GRACE-3 (2023): HINTS and hearing assessment by trained clinicians; MRI/MRA for central or equivocal findings; no routine CT. |
| 0435 | ATA 2026 pregnancy guideline: PTU when antithyroid therapy is required before 16 weeks, at the lowest effective dose with monitoring. |
| 0436 | 2014 European society guideline supplemented by 2024 NDT treatment standard: prompt 3% saline for seizure/severe symptoms, frequent sodium checks, and avoidance of overcorrection. |
| 0437 | AHA/ASA 2022: 4-factor PCC plus IV vitamin K for warfarin-associated ICH reversal. |
| 0438 | IDSA 2019: treat asymptomatic bacteriuria during pregnancy with culture-directed pregnancy-appropriate antibiotics. |
| 0439 | Current CDC 2026 adult schedule: age/risk-based vaccination, contraindication review, shared decision-making where applicable, and documentation. |
| 0440 | CHEST 2021: offer extended-phase anticoagulation for unprovoked VTE when appropriate, with bleeding-risk/patient-preference assessment and at least annual reassessment. |

## Structural QA

- 20 questions; sequential unique IDs PANCE-0421–PANCE-0440.
- Four options and one valid keyed answer per question.
- 60 nonempty distractor explanations, keyed only to the three incorrect options.
- Answer distribution: A 5, B 5, C 5, D 5.
- Pediatric overlay: 3; surgical overlay: 1.
- Exam 2 cumulative overlays after this batch: pediatric 23/300; surgical 19/300.

## Limitations

This is a targeted author evidence audit, not independent clinician review. The inventory now records 560/1,200 targeted question-level audits; 640 questions still lack a recorded targeted audit. Full source-by-source adjudication of every reference and every claim in the 1,200-question bank remains incomplete. No merge, deployment, or CI validation is claimed.

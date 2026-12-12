# PrepEd FNP questions 801–1000: clinical QA log

**Review branch:** `review/fnp-801-1000-clinical-qc`  
**Base:** `feat/fnp-question-bank-foundation`  
**Review date:** 2026-12-12  
**Status:** Interim audit — not release-approved. The original Word and JSON backups remain unchanged.

## Scope and standards

- Compare questions 801–1000 against the 800-question bank on the feature branch.
- Distinguish exact/near duplicates from related questions that test a different clinical decision.
- Review answer keys, distractors, rationale safety, guideline currency, and category mapping.
- Preserve the 1,000-question target by rewriting redundant items rather than silently deleting them.
- Do not mark a question release-approved until its final wording, key, rationale, references, and application schema have been checked.

## Confirmed or high-confidence duplicate / near-duplicate candidates against questions 1–800

| New question | Existing question | Topic | Finding |
|---:|---|---|---|
| 815 | FNP-EMH-0006 | Overt primary hypothyroidism | Near duplicate: same symptom/lab pattern and diagnostic decision. |
| 826 | FNP-WHP-0003 | Preeclampsia with severe features | Near duplicate: same severe-range BP plus neurologic symptoms and emergency disposition. |
| 827 | FNP-RI-0045 | Suspected epiglottitis | Near duplicate: same drooling, muffled voice/tripod presentation and airway-first action. |
| 829 | FNP-NP-0017 | Acute stroke | Near duplicate: same sudden focal deficits and emergency stroke pathway. |
| 834 | FNP-RGU-0002 | Acute pyelonephritis | Near duplicate: same fever/flank pain/CVA tenderness and upper-tract infection diagnosis. |
| 836 | FNP-RGU-0009 | Ureteral nephrolithiasis | Near duplicate: same colicky flank-to-groin pain with hematuria and stone diagnosis. |
| 837 | FNP-DH-0016 | Localized tinea corporis | Near duplicate: same annular scaly plaque and topical antifungal decision. |
| 849 | FNP-IMS-0015 | COPD plus heart-failure decompensation | Near duplicate: same comorbid cardiopulmonary deterioration, hypoxemia, congestion and emergency evaluation. |
| 851 | FNP-CV-0012 | PAD / ABI | Near duplicate: same exertional claudication and initial ABI test. |
| 868 | FNP-GI-0011 | Celiac disease serology | Near duplicate: same patient still consuming gluten and tTG-IgA plus total IgA testing. |
| 879 | FNP-MSK-0011 | Polymyalgia rheumatica | Near duplicate: same bilateral shoulder/hip girdle pain, prolonged morning stiffness and inflammatory markers. |
| 880 | FNP-MSK-0010 | Carpal tunnel syndrome | Near duplicate: same median-distribution nocturnal paresthesia and provocative testing. |
| 888 | FNP-DH-0011 | Acute angle-closure glaucoma | Near duplicate: same painful eye, halos, nausea and fixed mid-dilated pupil. |
| 890 | FNP-DH-0018 | Retinal tear/detachment | Near duplicate: same new flashes/floaters and curtain-like visual defect requiring urgent ophthalmology. |
| 947 | FNP-RI-0024 | Acute COPD exacerbation | High-overlap near duplicate: same increased dyspnea, sputum volume and purulence with bronchodilator/steroid/antibiotic decision. New item adds oxygen titration and severity assessment, but the core treatment decision overlaps. |
| 956 | FNP-RI-0028 | Latent TB infection | Near duplicate: positive IGRA, active disease excluded, and short-course preventive treatment decision. |
| 991 | Existing pheochromocytoma-screening item (question 819) | Pheochromocytoma | Near duplicate: episodic headache/diaphoresis/palpitations/paroxysmal hypertension and plasma metanephrine testing. |
| 994 | FNP-RGU-0009 and new Q836 | Ureteral nephrolithiasis | Near duplicate: classic renal colic and noncontrast CT decision. |

### Related but clinically distinct — do not automatically delete

- **823 vs FNP-WHP-0011:** PID recognition versus empiric treatment threshold.
- **832 vs FNP-MSK-0018:** osteoarthritis recognition versus initial management.
- **943 vs FNP-RGU-0035:** SGLT2 kidney protection in diabetic CKD versus nondiabetic CKD; distinct patient population and rationale.
- **879 vs 927:** PMR diagnosis versus treatment.
- **855 vs 945:** DVT suspicion versus structured pretest-probability/testing pathway.
- **899 vs 996:** osteomalacia recognition versus vitamin D replacement.
- **991 vs 1000:** screening for pheochromocytoma versus beta-blockade before alpha-blockade; however, Q991 duplicates question 819, while Q1000 is distinct.

## Clinical findings requiring revision or targeted clarification

### Q901 — primary aldosteronism screening

The answer (aldosterone-to-renin ratio) is correct for resistant hypertension with hypokalemia. Update the rationale to:
- Correct hypokalemia before testing because low potassium can suppress aldosterone and produce a false-negative result.
- Use plasma aldosterone, renin activity, and the aldosterone-to-renin ratio.
- Per the 2025 AHA/ACC hypertension guideline, continue most antihypertensive drugs before initial screening; MRAs are the important exception and require specialist-guided planning. Do not advise indiscriminate medication withdrawal.
- Refer positive screens or persistent suspicion for specialist evaluation.

Primary source: https://www.ahajournals.org/doi/10.1161/CIR.0000000000001356

### Q904 — diabetic foot infection

The keyed answer is directionally correct. The stated erythema extending approximately 2 cm meets the IWGDF/IDSA threshold for a **moderate** infection (erythema ≥2 cm and/or deeper tissue involvement) if there are no systemic manifestations. Clarify severity, assess perfusion and depth, offload the ulcer, obtain an aseptically collected tissue specimen when appropriate, and evaluate for abscess/osteomyelitis. Do not imply topical therapy alone is sufficient.

Primary source: https://academic.oup.com/cid/advance-article/doi/10.1093/cid/ciad527/7287196

### Q919 — febrile 6-week-old infant

The keyed principle (prompt age-appropriate evaluation) is correct. Preserve the distinction between the 29–60-day pathway and the younger infant pathways: urinalysis/urine culture as indicated, blood culture, inflammatory markers, and CSF testing/antibiotics/disposition based on risk markers and shared decision-making. Avoid wording that implies every well-appearing 6-week-old automatically requires lumbar puncture, admission, and empiric antibiotics.

Primary source: https://publications.aap.org/pediatrics/article/148/2/e2021052228/180223/Clinical-Practice-Guideline-for-the-Management-of

### Q942 — spironolactone-associated hyperkalemia

The emergency disposition is correct. Potassium 6.2 mEq/L plus weakness and a substantial creatinine rise warrants urgent monitored assessment and ECG. Clarify that treatment urgency depends on ECG, clinical status, and repeat/confirmatory testing as appropriate; do not delay emergency care for outpatient repeat testing.

### Q943 — SGLT2 inhibitor in diabetic CKD

The keyed answer is correct. Retain the distinction that SGLT2 inhibitor use for kidney/cardiovascular protection is not dependent on glucose-lowering efficacy alone. Include eGFR eligibility, volume status, genital infection counseling, ketosis risk, sick-day withholding, and perioperative interruption.

Primary source: https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf

### Q944 — CKD-related secondary hyperparathyroidism

The mechanism is plausible, but avoid diagnosing or treating CKD-MBD from a single PTH result. State that calcium, phosphate, PTH, and vitamin D should be interpreted serially and together, with modifiable factors addressed. Avoid implying that calcitriol or phosphate binders are automatically indicated in all G3b patients.

### Q947 — COPD exacerbation

The keyed treatment bundle is appropriate. Specify a short course of systemic corticosteroid when indicated (GOLD 2026: typically 5 days), short-acting inhaled bronchodilators, controlled oxygen with a target of 88–92% in patients at risk for hypercapnic respiratory failure, and antibiotics when indicated. GOLD 2026 includes purulent sputum, prior positive sputum bacterial culture, or need for mechanical ventilation among antibiotic indications; this case has purulent sputum.

Primary source: https://goldcopd.org/2026-gold-report-and-pocket-guide/

### Q952–955 — adult vaccine guidance

Initial review supports the keys:
- Q952: one additional dose completes a 2-dose HPV series begun before age 15 when the minimum interval is met; do not restart.
- Q953: one RSV vaccine dose for an unvaccinated adult aged 75 or older; not annual.
- Q954: PCV20 is a valid single-dose option for an unvaccinated adult aged 50 or older; PCV15 followed by PPSV23 is another pathway.
- Q955: two-dose recombinant zoster vaccine is recommended from age 50 even after prior shingles.

Use current CDC schedule notes and eligibility rather than relying on older age thresholds:
https://www.cdc.gov/rsv/hcp/vaccine-clinical-guidance/adults.html
https://www.cdc.gov/pneumococcal/hcp/vaccine-recommendations/
https://www.cdc.gov/vaccines/hcp/imz-schedules/adult-notes.html
https://www.cdc.gov/hpv/hcp/vaccination-considerations/

### Q957 — syphilis in pregnancy

The answer (penicillin G appropriate to stage) is correct. Keep the stage-dependent qualifier prominent: pregnancy treatment follows the recommended regimen for the infection stage; penicillin is the only established therapy that treats fetal infection and prevents congenital syphilis. If allergic, desensitize and treat with penicillin rather than substituting an unproven alternative.

Primary source: https://www.cdc.gov/std/treatment-guidelines/syphilis-pregnancy.htm

### Q962 — isolated severe thrombocytopenia after antibiotic exposure

**Revision needed before release.** The stem mentions a recently completed antibiotic course and platelet count 18,000/µL, but keys primary ITP without identifying the antibiotic or timing. This is ambiguous because drug-induced immune thrombocytopenia (DITP) can cause abrupt, severe isolated thrombocytopenia, often with nadir below 20,000/µL and onset about 5–10 days after a first exposure. Either:
1. Revise the stem to specify a plausible culprit drug (for example, trimethoprim-sulfamethoxazole) and a compatible timeline, add DITP as an answer choice, and key DITP; or
2. Remove the recent-antibiotic clue and specify no new medication exposure so primary ITP is the intended diagnosis.

Do not leave the current version as written.

Evidence review: https://pmc.ncbi.nlm.nih.gov/articles/PMC3728035/

### Q964 — peri-procedural apixaban

The general answer is correct but broad. If this is intended to test a high-bleeding-risk procedure, provide enough procedural and renal-function detail to support a specific hold/resumption plan. The US apixaban label specifies at least 48 hours before elective procedures with moderate/high bleeding risk, at least 24 hours for low-risk procedures, no routine bridging, and resumption after adequate hemostasis; renal function and procedure-specific guidance still matter.

Primary source: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e9481622-7cc6-418b-a8ce-ceae252ea5ba

### Q974 — restless legs syndrome

The key (iron studies) is correct. Add that testing should include ferritin and transferrin saturation, ideally in the morning, and that AASM consensus thresholds for considering iron supplementation in adults differ from general iron-deficiency thresholds (ferritin ≤75 ng/mL or TSAT <20%; IV iron may be considered when ferritin is 75–100 ng/mL).

Primary source: https://pmc.ncbi.nlm.nih.gov/articles/PMC11701286/

### Q980 — adolescent anorexia nervosa

The urgent medical-stabilization disposition is appropriate. A daytime heart rate of 42 beats/min is below the commonly used adolescent hospitalization threshold of 50 beats/min. The rationale should also direct emergency evaluation, ECG, orthostatic vitals, electrolytes/phosphorus, and monitored nutritional rehabilitation/refeeding-risk assessment.

Primary source: https://publications.aap.org/pediatrics/article-abstract/147/1/e2020040279/33504

### Q999 — postmenopausal iron-deficiency anemia

The keyed GI evaluation is correct. AGA recommends bidirectional endoscopy in postmenopausal women and men with iron-deficiency anemia. Consider clarifying that iron replacement can begin while the source is investigated.

Primary source: https://gastro.org/clinical-guidance/gastrointestinal-evaluation-of-iron-deficiency-anemia/

## Category metadata defect

The source text assigns the generic **Category 12: Integrated Multisystem and Clinical Decision-Making** heading to questions beginning at Q901, including clearly cardiovascular, endocrine, pediatric, GI, renal, infectious disease, and preventive-care topics. Reclassify Q901–Q1000 individually to the established 13 PrepEd authoring categories before import. Do not use the repeated source heading as the application category.

## Guideline currency notes

- GOLD 2026 is available and should supersede older COPD-specific citations where applicable.
- ADA Standards of Care 2026 should be used for diabetes pharmacotherapy, DKA, CKD, and foot-care details.
- KDIGO 2024 CKD guidance remains the current published guideline in the retrieved source; a 2027 focused update was only a public-review draft as of this review date.
- CDC vaccine guidance must be checked against the current posted adult schedule and current disease-specific pages.
- The 2025 AHA/ACC hypertension guideline is relevant for Q901 and resistant-hypertension screening.

## Review state

This log captures the completed initial pass, high-confidence duplicate screening, and source checks listed above. It is **not** a claim that all 200 questions have completed line-by-line clinical source verification or that any question is release-approved. The source Word/JSON backups have not been overwritten.
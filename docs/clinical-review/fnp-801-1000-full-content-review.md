# PrepEd FNP Questions 801–1000 — full content review pass

**Review date:** 2026-12-12  
**Source:** `PrepEd_FNP_Questions_801-1000_Backup.json` (200 records; source backup unchanged)  
**Scope completed in this pass:** item-by-item review of all 200 stems, A–D options, keyed answers, rationales, and distractor explanations for clinical plausibility, ambiguity, safety, and overlap with the first 800 questions.  
**Release status:** NOT approved. This pass does not replace source-by-source verification, final editing, application-schema integration, or independent clinician sign-off.

## Disposition summary

- Retain all 200 question numbers; no question is to be deleted solely because it overlaps.
- All 19 identified duplicate/near-duplicate items have now been rewritten to distinct objectives. Q805 was added during the cross-bank test audit and was also rewritten.
- 8 additional items need targeted wording or rationale clarification.
- 36 source items have now received distinct-objective rewrites or replacements, and 29 additional source items have had item-specific clinical references added. These include the original proposed replacements (Q956, Q962, Q991, Q994) and additional cross-bank rewrites discovered by automated subtopic checks. All remain pending independent clinical sign-off.
- The source JSON contains no structured per-question clinical references or exam-domain metadata. All 200 source items have now been imported into the 13 category arrays. They have separate AANPCB/ANCC domain tags and age tags, but the domain assignments are preliminary. All 200 are `pending_clinical_review`; none is `approved_for_release`.

## Required duplicate rewrites

| Question | Overlap | Required distinct objective |
|---:|---|---|
| 815 | Existing primary hypothyroidism item FNP-EMH-0006 | Preserve the item number; test a different thyroid decision (e.g., central hypothyroidism, subclinical disease in pregnancy, or treatment monitoring) with a fully specified scenario. |
| 826 | Existing severe preeclampsia item FNP-WHP-0003 | Test a different obstetric decision, not the same severe-range BP/neurologic emergency disposition. |
| 827 | Existing epiglottitis item FNP-RI-0045 | Test a distinct pediatric airway decision; do not repeat the classic drooling/tripod airway emergency. |
| 829 | Existing acute stroke item FNP-NP-0017 | Test a different stroke competency (e.g., mimic recognition, posterior circulation assessment, or secondary prevention), not generic FAST/emergency activation. |
| 834 | Existing pyelonephritis item FNP-RGU-0002 | Test a different upper-tract UTI decision (culture interpretation, resistant organism, obstruction, or treatment follow-up). |
| 836 | Existing ureteral stone item FNP-RGU-0009 | Test a distinct stone-management decision, not classic renal-colic diagnosis. |
| 837 | Existing tinea corporis item FNP-DH-0016 | Test a different dermatophyte or treatment complication, not routine localized tinea treatment. |
| 845 | Existing opioid/benzodiazepine safety items FNP-APM-0009 and FNP-APM-0028 | Test a distinct controlled-substance safety decision (e.g., naloxone, taper coordination, or opioid use disorder), not the same additive respiratory-depression warning. |
| 849 | Existing COPD/HF decompensation item FNP-IMS-0015 | Test a distinct cardiopulmonary decision; avoid another hypoxemia + congestion + emergency-disposition vignette. |
| 851 | Existing PAD/ABI item FNP-CV-0012 | Test a different PAD decision (e.g., ABI interpretation, noncompressible vessels/TBI, or management), not initial ABI selection. |
| 868 | Existing celiac serology item FNP-GI-0011 | Test a different celiac decision (e.g., IgA deficiency, biopsy confirmation, or testing after gluten restriction). |
| 879 | Existing PMR item FNP-MSK-0011 | Test a different PMR decision (e.g., relapse, steroid taper/monitoring, or GCA red flags), not the same diagnostic pattern. |
| 880 | Existing carpal tunnel item FNP-MSK-0010 | Test a different median neuropathy decision (severity, electrodiagnostics, treatment escalation), not classic symptom recognition. |
| 888 | Existing acute angle-closure glaucoma item FNP-DH-0011 | Test a different urgent eye-care decision, not the same painful red eye/halos/fixed pupil pattern. |
| 890 | Existing retinal detachment item FNP-DH-0018 | Test a different retinal emergency or risk-based evaluation, not the same flashes/floaters/curtain vignette. |
| 896 | Existing serotonin syndrome item FNP-APM-0019 | Test a distinct serotonergic medication-safety competency, not the same clonus/hyperreflexia recognition. |
| 947 | Existing COPD exacerbation item FNP-RI-0024 | Retain only if rewritten to test a clearly distinct oxygen/ventilatory-support decision; otherwise replace the core exacerbation treatment objective. |
| 956 | Existing latent-TB treatment item FNP-RI-0028 | Replace with the post-exposure window-period question described below. |
| 964 | Existing peri-procedural apixaban item FNP-APM-0005 | Replace with a distinct anticoagulation competency (e.g., neuraxial-procedure safety or emergency reversal), not another generic interruption-planning item. |
| 991 | Existing pheochromocytoma screening item Q819 | Replace with acute adrenal-crisis treatment (not another pheochromocytoma screen). |
| 994 | Existing renal-colic imaging items FNP-RGU-0009 and Q836 | Replace with recurrent calcium-oxalate stone prevention, not another noncontrast CT decision. |

Related but distinct items should remain distinct: Q823 vs PID treatment threshold; Q832 vs osteoarthritis management; Q943 diabetic vs nondiabetic CKD; Q879 vs Q927 diagnosis vs treatment (although Q879 itself overlaps an earlier bank item); Q855 vs Q945 DVT suspicion vs formal pretest-probability pathway; Q899 vs Q996 osteomalacia recognition vs vitamin-D replacement; Q843 no-bleeding INR elevation vs major warfarin bleeding; Q897 euglycemic DKA vs conventional DKA; Q1000 alpha-before-beta blockade remains distinct from Q819/Q991 screening.

## Targeted clinical corrections and clarifications

### Q803 — diabetes and LDL management
The key (statin therapy) is correct, but update the rationale to the **2026 ACC/AHA dyslipidemia guideline**: in adults 40–75 with diabetes and no clinical ASCVD, moderate-intensity statin therapy is indicated; high-intensity therapy is reasonable when multiple ASCVD risk factors are present. The stem includes hypertension in addition to diabetes, so explain why high-intensity treatment may be reasonable rather than implying intensity is arbitrary. Reference: https://www.jacc.org/doi/10.1016/j.jacc.2025.11.016

### Q809 and Q947 — COPD exacerbation
Both keys are directionally correct. Make antibiotic criteria explicit. The exacerbation with increased dyspnea, increased sputum volume, and purulent sputum meets the cardinal-symptom criteria for antibiotics. GOLD 2027 states antibiotics are indicated when at least two cardinal symptoms are present and one is sputum purulence, with additional indications for prior positive sputum culture or ventilatory support. Avoid implying antibiotics are indicated for every exacerbation. Use a short course when indicated and assess severity, oxygenation, and alternative diagnoses. Reference: https://goldcopd.org/wp-content/uploads/2026/11/GOLD-Report-2027-FINAL-v1.0-15Nov2026_Reduced_WMV.pdf

### Q810 — suspected outpatient pneumonia
The chest radiograph is a reasonable diagnostic study in this vignette. Keep the rationale qualified: radiography is used when clinically indicated to evaluate an infiltrate; it is not mandatory in every mild ambulatory respiratory illness.

### Q816 — DKA diagnostic wording
The keyed answer (ketonemia plus metabolic acidosis) is correct. Ensure the rationale does not imply that an elevated anion gap alone is diagnostic. State the relevant ketone and acid-base criteria and note that glucose may be less elevated in SGLT2-associated or other euglycemic DKA.

### Q818 — type 2 diabetes with ASCVD
A GLP-1 receptor agonist with demonstrated cardiovascular benefit is appropriate. The rationale should acknowledge that an SGLT2 inhibitor with proven cardiovascular benefit may also be indicated depending on heart failure/CKD status and patient-specific factors; do not imply GLP-1 therapy is the only possible cardiorenal-protective class.

### Q822 — acute pancreatitis
The key is correct. Prefer wording that emphasizes goal-directed isotonic crystalloid resuscitation (often lactated Ringer solution), analgesia, reassessment for fluid overload, and early oral/enteral feeding as tolerated. Do not imply indiscriminate aggressive fluid loading or prolonged NPO status.

### Q863 — HHS
The key is correct, but “elevated serum osmolality” is underspecified. Add actual values demonstrating hyperosmolarity and specify absence of significant ketonemia/acidosis (e.g., beta-hydroxybutyrate, pH, and bicarbonate) so the diagnosis is unambiguous.

### Q883 — uncomplicated cystitis
Specify a nonpregnant adult woman without complicating factors (or revise the clinical pathway for the stated patient), because the current gender-neutral stem does not establish that the uncomplicated-cystitis pathway applies.

### Q904 — diabetic foot infection severity
The treatment key is reasonable, but do not label erythema of approximately 2 cm as moderate infection. Under IWGDF/IDSA criteria, erythema extending **2 cm or less** with infection limited to skin/subcutaneous tissue is generally mild; extension **greater than 2 cm** or deeper tissue involvement supports moderate infection if there are no systemic manifestations. If the item is intended to test moderate infection, specify >2 cm or deep tissue involvement. Prefer an aseptically obtained tissue specimen after cleansing/debridement over a superficial swab when culture is indicated. References: https://www.idsociety.org/practice-guideline/diabetic-foot-infections/ and https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-Guidelines-2023.pdf

### Q919 — febrile 6-week-old infant
The clinical pathway must explicitly state well-appearing, term, 29–60 days, and no exclusion criteria. Apply the AAP age-specific algorithm using urinalysis, blood culture, and inflammatory markers; LP, antibiotics, and admission depend on risk markers and clinical context. Do not teach automatic LP/admission/antibiotics for every well-appearing 29–60-day infant. Reference: https://www.aap.org/en/patient-care/infant-fever/

### Q947 — oxygen target
State 88–92% as a controlled oxygen target when hypercapnic respiratory failure is known or suspected, pending blood gas assessment; avoid implying this is the universal target for every person with COPD.

### Q952 — HPV catch-up
The key is correct if the first dose was given before the 15th birthday and the minimum interval between doses is met. State the interval (at least 5 months for a valid two-dose series) and retain the catch-up recommendation through age 26.

### Q953–954 — adult immunizations
Verify final wording against the current CDC schedule at release. RSV is a single dose, not annual; pneumococcal options should include the current PCV20/PCV21 or PCV15-plus-PPSV23 pathways as appropriate to vaccination history.

### Q956 — replacement: TB window period
Use the proposed revised question in `fnp-801-1000-proposed-question-revisions.md`: immunocompetent adult household contact, negative IGRA obtained too early after exposure, normal chest radiograph/no symptoms; correct next step is repeat IGRA 8–10 weeks after last exposure. State exceptions for selected high-risk contacts.

### Q962 — replacement: drug-induced immune thrombocytopenia
The current stem says “recently completed an antibiotic course” but keys primary ITP. That medication history makes the diagnosis ambiguous. Use the proposed TMP-SMX exposure with a compatible timeline to test drug-induced immune thrombocytopenia (DITP), and explain stopping/avoiding the culprit medication and urgent assessment. Do not present primary ITP as certain without addressing drug-induced causes.

### Q964 — peri-procedural apixaban
The current key is a safe general principle but the item is too broad and overlaps an existing question. If retained, specify procedure bleeding risk, creatinine clearance, and timing; otherwise replace with a distinct anticoagulation objective.

### Q981 — suspected elder abuse
The safety-first response is appropriate. Clarify whether the patient is in a community or regulated care setting and avoid a universal mandatory-reporting claim. Reporting duties vary by jurisdiction and setting. Explain limits of confidentiality, assess immediate danger/capacity, document objectively, and follow applicable adult-protective-services and state law requirements.

### Q991 — replacement: adrenal crisis treatment
Replace duplicate pheochromocytoma screening with the proposed acute adrenal crisis question in the revisions document. Test immediate parenteral hydrocortisone, isotonic fluid resuscitation, and dextrose when hypoglycemic; do not delay treatment for confirmatory testing.

### Q994 — replacement: recurrent calcium oxalate stone prevention
Replace duplicate CT imaging with a distinct prevention question. Test stone analysis/metabolic evaluation when indicated, high fluid intake to achieve urine output around 2.5 L/day, normal dietary calcium with meals, sodium reduction, and targeted therapy based on 24-hour urine findings. Avoid blanket calcium restriction.

## Other content decisions by range

- **Q801–814:** answer keys and distractor logic are acceptable on this pass. Q803 requires updated statin rationale; Q809 needs explicit antibiotic criteria; Q810 needs qualified imaging wording.
- **Q815–840:** Q815, Q826, Q827, Q829, Q834, Q836, and Q837 require duplicate rewrites. Q816, Q818, and Q822 need the clarifications above. Other items have no obvious key error identified.
- **Q841–860:** Q845 and Q849 require duplicate rewrites. Q843's no-bleeding INR pathway is distinct from major bleeding/reversal. Q855 is distinct from Q945. Other keys have no obvious error identified.
- **Q861–880:** Q868, Q879, and Q880 require duplicate rewrites. Q863 requires explicit HHS criteria. Q876 correctly distinguishes panic attacks from panic disorder. Other keys have no obvious error identified.
- **Q881–900:** Q888, Q890, and Q896 require duplicate rewrites. Q883 needs population clarification. Q897 is a distinct euglycemic-DKA concept. Q899 is distinct from Q996. Other keys have no obvious error identified.
- **Q901–920:** keys are directionally sound. Q904 and Q919 require the clarifications above. Q901 should specify potassium correction and medication-interference planning before aldosterone/renin testing.
- **Q921–950:** keys are directionally sound on this pass. Q943 (diabetic CKD) is distinct from the nondiabetic CKD item. Q945 is distinct from Q855. Q947 requires antibiotic and oxygen-target precision.
- **Q951–1000:** keys are directionally sound on this pass except Q956, Q962, Q964, Q991, and Q994, which require replacement or substantial revision. Q1000 is a distinct and important alpha-before-beta blockade safety concept.

## Source age-tag audit

The source stems contain an explicit age in 180 of 200 questions. Applying PrepEd's current age-tagging convention to those explicit ages gives:

| AANPCB age group | Explicitly aged source items |
|---|---:|
| Newborn | 0 |
| Infant | 4 |
| Toddler | 2 |
| Child | 5 |
| Adolescent | 3 |
| Young adult | 42 |
| Middle adult | 80 |
| Older adult | 44 |
| **Total with explicit age** | **180** |

Twenty questions do not state a patient age and therefore cannot be assigned a defensible single AANPCB age group without editing the stem: **Q802, Q804, Q806, Q807, Q811, Q812, Q814, Q816, Q817, Q818, Q819, Q822, Q835, Q843, Q844, Q845, Q855, Q863, Q896, and Q897.** Add clinically neutral ages to these stems where appropriate, then apply exactly one AANPCB age tag matching the stem. Do not use a generic adult tag as a substitute. The source contains no newborn item and very few infant/toddler/child/adolescent items; later expansion must materially improve these life-span gaps.

## Completed implementation artifacts in the active FNP feature branch

- `docs/clinical-review/fnp-801-1000-application-ready-replacements.json` contains schema-shaped replacement candidates for Q956, Q962, Q991, and Q994. These were applied to the live category arrays; additional rewrites are recorded in the question data.
- `docs/clinical-review/fnp-801-1000-category-reclassification.csv` maps the 108 source questions carrying a generic Category 12 heading (Q846–850 and Q898–1000) to the most relevant PrepEd subject category and objective.
- `docs/clinical-review/fnp-801-1000-full-category-mapping.csv` provides the complete 200-row subject-category/objective mapping; it has been applied to the live records.
- `docs/clinical-review/fnp-801-1000-exam-domain-mapping.csv` provides separate AANPCB and ANCC primary-domain tags for all 200 items. The tags are applied to the live records but remain preliminary pending item-level clinical audit.
- The source backup remains unchanged. The review artifacts do not constitute a completed application import or clinical sign-off.

## Remaining release gates

1. Apply all required rewrites and clarifications to the 200 records while preserving question numbers 801–1000.
2. Reclassify every item into the 13 PrepEd subject categories; the source labels Q901–Q1000 generically as “Integrated Multisystem,” which is not a valid subject classification for many of those items.
3. Add current, item-specific references (prefer authoritative primary guidelines and sources within five years; older foundational sources require an explicit currency check).
4. Map each item independently to the current AANPCB and ANCC domains and secondary age/body-system/drug-agent classifications where applicable.
5. Run duplicate detection against all 800 existing items and within Q801–1000 after revisions.
6. Validate schema, answer-option integrity, distractor explanations, source URLs, and application behavior.
7. Keep every question in draft status until clinician review and final release approval.


# PANCE Exam 1–4 semantic duplicate adjudication and correction pass

**Branch:** `feat/pance-question-bank`  
**Date:** 2026-12-31  
**Inventory:** 1,200 questions across Exams 1–4.

## Work completed in this pass

- Reviewed the high-similarity candidate set produced by the existing full-bank audit and adjudicated repeated clinical decisions against current question content.
- Replaced 50 question items that repeated an existing decision with distinct clinical objectives while preserving their IDs, domains, clinical-task categories, four-option structure, and balanced batch answer-key distributions.
- Kept similar-topic items when they tested meaningfully different decisions (for example, diagnosis versus treatment, screening versus confirmation, or initial management versus rescue therapy).
- Rewrote generic distractor rationales in Batch 056, corrected its source references, and corrected the keyed answer for PANCE-1140. Rebalanced answer positions after the corrections.
- Rechecked the known PANCE-1103 factor-inhibitor distractor mapping; the current file now has individualized rationales aligned to the options.
- Rechecked the previously flagged Batch 032/033 rationale and clinical-pearl fields in the current branch files; no remaining field-mapping defect was identified in the inspected items.
- Re-fetched and structurally checked the modified batches. Modified batches contain 20 sequential unique IDs, four options, a valid answer key, a substantive rationale, individualized distractor rationales, a clinical pearl, and at least one HTTPS reference. Answer keys were restored to A5/B5/C5/D5 per batch.

## Replaced questions

| Question ID | Replacement objective |
|---|---|
| PANCE-1126 | Pheochromocytoma preoperative alpha blockade → acromegaly surgery for optic-chiasm compression |
| PANCE-1149 | Variceal-bleed initial medication → hepatic encephalopathy treatment |
| PANCE-1150 | Diverticulitis abscess drainage → acute cholecystitis early surgery |
| PANCE-1156 | Kawasaki IVIG/aspirin → pediatric anaphylaxis epinephrine |
| PANCE-1159 | Postpartum preeclampsia severe hypertension → eclampsia stabilization |
| PANCE-1161 | Cushing screening duplicate → acromegaly IGF-1 screening |
| PANCE-1163 | HHS fluid sequence duplicate → severe hypoglycemia rescue |
| PANCE-1164 | Insulinoma confirmation duplicate → Graves disease etiologic testing |
| PANCE-1172 | Pulmonary hypertension catheterization duplicate → PCP microbiologic diagnosis |
| PANCE-1173 | Perforated ulcer duplicate → toxic megacolon management |
| PANCE-1175 | Hepatorenal syndrome treatment duplicate → acute cholangitis drainage |
| PANCE-1176 | Lower-GI bleed stabilization duplicate → steroid-refractory severe UC rescue |
| PANCE-1185 | Frontotemporal dementia duplicate → progressive supranuclear palsy |
| PANCE-1187 | Anorexia medical-instability duplicate → panic disorder treatment |
| PANCE-1188 | Bulimia CBT duplicate → OCD exposure/response prevention |
| PANCE-1189 | PTSD therapy duplicate → alcohol-use-disorder maintenance treatment |
| PANCE-1192 | Cutaneous vasculitis duplicate → pyoderma gangrenosum |
| PANCE-1193 | Bacterial keratitis/sudden hearing-loss overlap → acute mastoiditis treatment |
| PANCE-1194 | Central retinal vein occlusion duplicate → NAION |
| PANCE-1195 | Postmenopausal bleeding/endometrial cancer duplicate → endometriosis imaging |
| PANCE-1196 | Adenomyosis duplicate → endometrial polyp |
| PANCE-1197 | Congenital hypothyroidism duplicate → neonatal CAH crisis |
| PANCE-1198 | DDH imaging duplicate → scoliosis MRI indications |
| PANCE-1199 | Medical-error disclosure duplicate → impaired-colleague reporting |
| PANCE-1200 | Medication reconciliation duplicate → closed-loop critical-result follow-up |
| PANCE-0834 | Kawasaki treatment duplicate → neonatal HSV empiric treatment |
| PANCE-0868 | Ovarian torsion duplicate → early pregnancy-loss medical management |
| PANCE-0889 | Delayed-negative-CT SAH duplicate → Bell palsy treatment |
| PANCE-0896 | Endocarditis blood-culture duplicate → older-adult bacterial meningitis treatment |
| PANCE-0898 | Croup treatment duplicate → pediatric AOM antibiotics |
| PANCE-0906 | Acute liver failure duplicate → acute pancreatitis supportive care |
| PANCE-0850 | DDH imaging duplicate → pediatric OSA polysomnography |
| PANCE-1064 | Scleroderma renal-crisis ACE-inhibitor duplicate → acute gout flare in CKD |
| PANCE-1066 | Shoulder-dystocia maneuver duplicate → placenta previa hemorrhage management |
| PANCE-1071 | Optic-neuritis diagnosis duplicate → NMOSD |
| PANCE-1072 | Myasthenic-crisis intervention duplicate → LEMS amifampridine |
| PANCE-1116 | CTEPH V/Q-screening duplicate → bronchiectasis HRCT diagnosis |
| PANCE-1123 | PBC diagnosis duplicate → autoimmune hepatitis |
| PANCE-0752 | Iron-deficiency anemia diagnosis duplicate → hemophilia mixing study |
| PANCE-0812 | Acute-chest-syndrome general management duplicate → exchange-transfusion indication |
| PANCE-0820 | Testicular torsion intervention duplicate → paraphimosis reduction |
| PANCE-0772 | Compartment-syndrome diagnosis duplicate → Achilles tendon rupture |
| PANCE-0704 | Thyroid-storm sequence duplicate → severe hypercalcemia stabilization |
| PANCE-1029 | CTEPH screening duplicate → PE imaging in pregnancy |
| PANCE-0355 | Nonpurulent cellulitis antibiotic duplicate → nonfulminant C. difficile treatment |
| PANCE-0221 | GBS diagnosis duplicate → degenerative cervical myelopathy |
| PANCE-0406 | Postpartum endometritis antibiotic duplicate → retained-placenta hemorrhage |
| PANCE-0362 | Euglycemic DKA diagnosis duplicate → thyrotoxic periodic paralysis |
| PANCE-0324 | ICS-formoterol reliever duplicate → acute asthma-exacerbation pharmacotherapy |
| PANCE-0564 | Suicide-risk direct-question duplicate → bipolar-spectrum screening before SSRI |

## Duplicate adjudication

The initial candidate list included both genuine repeats and false positives caused by related topics. A pair was retained only when the questions tested distinct clinical decisions. Examples include:
- Takayasu arteritis versus giant cell arteritis.
- Ruptured ectopic pregnancy versus heterotopic pregnancy.
- Optic neuritis versus NMOSD after the NMOSD replacement.
- Diagnosis of compartment syndrome versus the decision to perform fasciotomy.
- Screening for pulmonary hypertension versus confirming a separate pulmonary diagnosis.
- Acute mesenteric ischemia recognition versus etiology-specific management.
- Different steps in celiac disease, lupus, and obstetric care where the question objectives were not the same.

The candidate list in `full-bank-audit-2026-12-31.json` predates this correction pass and should not be treated as a current duplicate inventory. The 50 replacements above supersede affected candidate pairs. A final whole-bank re-index should be run after any further edits.

## Evidence and source-currentness status — not complete

This pass corrected the most obvious generic or mismatched references in the edited batches and added topic-matched references to replacement questions. It did **not** complete a source-by-source verification of every clinical claim and every one of the 1,200 reference records.

The baseline full-bank reference inventory recorded 1,248 references, with 500 question references lacking verified publication/currentness metadata across 408 unique URLs; 124 references were dated before 2020 or marked as update-in-progress. That baseline inventory predates this pass and requires regeneration. The 408-URL pending count is a source-inventory workload, not 408 proven outdated sources. Older guidelines are not automatically obsolete, but each must be checked against the issuing organization’s current status and any superseding update.

**No question should be labelled fully evidence-current solely because it has a URL or a publication date.** A completed evidence audit must verify the source is current, the specific recommendation supports the answer and distractor explanations, and the recommendation is applicable to the population and clinical context in the stem.

## Independent clinician review — not completed

An independent review by a qualified human clinician cannot be performed or represented by this automated workflow. The question bank remains **not independently clinician-reviewed**. A licensed PA/physician reviewer with relevant clinical expertise must independently review the final 1,200 questions, answer keys, rationales, and citations before any release claim.

## Release status

- Draft inventory and structural validation: complete.
- Semantic duplicate correction pass: completed for the identified high-similarity candidate set; final re-index still required.
- Full source-currentness and claim-level evidence audit: outstanding.
- Independent human clinician review: outstanding.
- Release approval: not granted.

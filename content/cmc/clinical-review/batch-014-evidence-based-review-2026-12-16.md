# CMC Batch 14 — Evidence-Based Review

**Questions:** CMC-0651–CMC-0700  
**Disposition:** Complete; 50/50 evidence-based verified.

## Major remediation
This batch contained placeholder distractor options and generic explanations. All 150 incorrect answer choices were replaced with plausible, clinically relevant alternatives, and every incorrect option received an item-specific explanation. The generic main rationales were also replaced with clinical reasoning tied to the correct answer.

## Topics and evidence checked
Systemic vasculitis/coronary aneurysm, septic coronary embolism, aortic intramural hematoma and BAV aortopathy, cor triatriatum, PDA, pulmonary artery aneurysm, atrial tachyarrhythmias and tachy-brady syndrome, NBTE, cardiac metastasis, transplant TMA, ROSC, high-risk PE, mesenteric venous thrombosis, septic shock, methanol and baclofen poisoning, acute hepatic porphyria, neuroleptic malignant syndrome, G6PD hemolysis, transcatheter tricuspid/TAVR strategies, LAA exclusion, AF anticoagulation and AV-node ablation, CRT/conduction-system pacing, CIED extraction, VA-ECMO weaning/limb perfusion, LVAD RV failure/bleeding, PAH pregnancy/vasoreactivity, CTEPH interventions, recurrent pericarditis, cardiac sarcoidosis, cardio-oncology, prosthetic valves, diastolic stress echo, thermodilution/Fick, RVSP, CMR T1, and exercise PH.

## Repository verification
Fetched back and verified 50 records, CMC-0651–CMC-0700; all 50 have four meaningful options, specific distractor explanations, and `clinicalReviewStatus: evidence_based_verified`. No placeholder options remain.

**Batch 14 is closed.**

## Post-audit integration correction — CMC-0663

During runtime normalization, a second pass identified an inconsistency in CMC-0663 that the original batch audit had not caught: the stored answer key pointed to the option describing a fall in ETCO2, while the stem and rationale described a sustained abrupt rise suggesting ROSC; options A and C also duplicated the ROSC answer. The integrated question was corrected:

- Correct answer: A, Return of spontaneous circulation.
- Option C was changed to an immediate need to increase ventilation rate.
- The B, C, and D distractors now each have a distinct explanation.
- The rationale and clinical pearl clarify that an abrupt sustained ETCO2 increase may indicate ROSC, but rhythm and pulse confirmation are required.

Evidence checked: 2025 AHA Guidelines for CPR and ECC, Part 9: Adult Advanced Life Support. The AHA describes ETCO2 as a surrogate for cardiac output and reports that an abrupt increase is associated with ROSC; it does not establish one absolute ETCO2 cutoff. The corrected question retains `evidence_based_verified` status.

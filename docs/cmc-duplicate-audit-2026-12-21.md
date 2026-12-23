# AACN CMC Duplicate and Near-Duplicate Audit — 2026-12-21

## Scope and method

- Full bank: 1,026 questions across 21 batches, IDs CMC-0001 through CMC-1026.
- Exact duplicate check: normalized question stems.
- Near-duplicate screen: normalized token Jaccard similarity; pairs at or above the configured candidate threshold are sent for objective-level review. A similarity score is a screening signal, not a probability that two questions are duplicates.

## Results

- Questions screened: **1,026**
- Duplicate IDs: **0**
- Exact normalized-stem pairs: **0**
- Similarity candidates: **15**
- Candidate pairs reviewed and retained as distinct: **15**
- Confirmed duplicate objectives remaining: **0**
- Questions deleted: **0**

## Candidate adjudications

| Pair | Similarity | Distinct objective retained |
|---|---:|---|
| CMC-0542 / CMC-0673 | 0.50 | Transcatheter edge-to-edge repair for secondary mitral regurgitation versus transcatheter intervention for tricuspid regurgitation; different valve pathology and selection criteria. |
| CMC-0103 / CMC-0527 | 0.48 | ECG recognition of right-ventricular infarction versus hemodynamic/preload management after RV infarction. |
| CMC-0089 / CMC-0325 | 0.47 | Ventricular fibrillation versus pulseless ventricular tachycardia; distinct rhythm identification, despite shared shockable-rhythm treatment. |
| CMC-0648 / CMC-0748 | 0.47 | Coronary flow reserve as a measure of microvascular vasodilatory capacity versus acetylcholine provocation for vasomotor dysfunction. |
| CMC-0370 / CMC-0390 | 0.46 | HUS pathophysiology/recognition versus supportive management and complication prevention. |
| CMC-0066 / CMC-0342 | 0.44 | Recognition of euglycemic DKA versus its acute treatment priorities. |
| CMC-0269 / CMC-0421 | 0.44 | Serotonin-syndrome diagnostic features versus treatment and medication withdrawal/supportive care. |
| CMC-0211 / CMC-0925 | 0.41 | Unstable pre-excited atrial fibrillation requiring synchronized cardioversion versus stable pre-excited AF where AV-nodal blockers must be avoided. |
| CMC-0207 / CMC-0952 | 0.41 | Clinical suspicion/recognition of cardiac sarcoidosis versus cardiac MRI findings used in diagnostic evaluation. |
| CMC-0207 / CMC-0692 | 0.39 | Recognition of cardiac sarcoidosis versus treatment strategy for clinically significant cardiac involvement. |
| CMC-0452 / CMC-0701 | 0.32 | Hemodynamic consequences of a coronary artery fistula versus criteria for considering closure. |

| CMC-0356 / CMC-0627 | 0.31 | Recognition/diagnostic assessment of transplant rejection versus treatment/management. |
| CMC-0110 / CMC-0304 | 0.30 | Diagnosis and limb-threat assessment in acute limb ischemia versus immediate anticoagulation/revascularization priorities. |
| CMC-0043 / CMC-0548 | 0.29 | Cardiac index calculation versus Fick cardiac-output calculation; related hemodynamics but different calculations and interpretation. |
| CMC-0061 / CMC-0798 | 0.21 | Clinical recognition of myocarditis versus cardiac MRI diagnostic pattern and tissue characterization. |

## Objective differentiation completed

- CMC-0048 / CMC-0145: low mixed venous oxygen saturation in cardiogenic shock (inadequate oxygen delivery relative to consumption) versus high central venous oxygen saturation in septic shock despite hyperlactatemia (possible impaired extraction or microcirculatory shunting); distinct physiological patterns and clinical interpretations.
- CMC-0416: revised to test moderately severe acute pancreatitis caused by a local peripancreatic fluid collection without organ failure, distinct from CMC-0164's persistent-organ-failure severe classification.
- CMC-0475: revised to test temporary pacemaker failure to pace (absent output despite absent intrinsic activity), distinct from CMC-0037's failure-to-capture pattern (pacing spikes without QRS complexes).

The following previously flagged overlaps were revised by changing the tested objective while preserving question IDs and unique educational content:

- CMC-0005 / CMC-0227: unstable tachycardia management versus vagal maneuvers for stable regular narrow-complex SVT.
- CMC-0082 / CMC-0640: warfarin-associated versus apixaban-associated intracerebral hemorrhage reversal.
- CMC-0204 / CMC-0954: chronic constrictive pericarditis/pericardiectomy versus transient inflammatory constriction/anti-inflammatory treatment.
- CMC-0101 / CMC-0230 / CMC-0767: papillary-muscle-rupture recognition and management versus pulmonary capillary wedge V-wave interpretation.
- CMC-0190 / CMC-0337: IV magnesium as an adjunct in severe asthma versus recognition of impending respiratory failure and intubation.
- CMC-0111 / CMC-0537: postoperative tamponade recognition versus initial assessment of abruptly non-draining mediastinal chest tubes.
- CMC-0410 / CMC-0908: CIED infection extraction/management versus FDG-PET/CT evaluation after nondiagnostic echocardiography.
- CMC-0026 / CMC-0116 / CMC-0130: HIT recognition, immediate non-heparin anticoagulation, and reversal of premature warfarin initiation are separated into distinct objectives.
- CMC-0177 / CMC-0281 / CMC-0412: prone positioning, VV-ECMO evaluation, and selected neuromuscular blockade in ARDS are distinct interventions.
- CMC-0907 / CMC-0908: TEE for suspected prosthetic-valve endocarditis versus FDG-PET/CT as adjunct imaging for suspected CIED infection.
- CMC-0648 / CMC-0762: coronary flow reserve physiology versus interpretation of invasive coronary function testing for microvascular angina.
- CMC-0009 / CMC-0155: acute pericarditis recognition versus first-line anti-inflammatory treatment.

## Conclusion

The latest full-bank screen (run 51194426663 on 2026-12-22) contains 1,026 questions, 0 exact normalized-stem pairs, and 15 similarity candidates. All 15 remaining candidates were adjudicated as distinct clinical decisions, diagnostic tasks, monitoring interpretations, or treatment actions. The two former near-duplicate pairs (CMC-0164/CMC-0416 and CMC-0037/CMC-0475) were differentiated by revising the latter question in each pair. No duplicate objectives remain unresolved; all question IDs and all 1,026 records are preserved.

Re-run the full-bank overlap screen after any future CMC content changes. Review new candidates at the objective, answer, rationale, and reference level rather than deleting questions based on text similarity alone.

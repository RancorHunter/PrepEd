# CMC objective-overlap review — 2026-12-23

## Screening scope

The CMC overlap screen examined all 1,026 sequential questions. The initial run found zero exact normalized-stem duplicate groups and 15 heuristic candidate pairs. The candidate screen uses normalized clinical-stem and correct-answer tokens, with taxonomy/subcategory overlap as additional signals. A candidate pair is a prompt for manual review, not proof of duplication.

## Manual dispositions

| Candidate pair | Review disposition |
|---|---|
| CMC-0542 / CMC-0673 | Distinct: transcatheter mitral edge-to-edge repair versus tricuspid intervention. |
| CMC-0103 / CMC-0527 | Distinct: right-ventricular infarction ECG lead selection versus preload/hemodynamic management. |
| CMC-0089 / CMC-0325 | Too similar in the initial version because both asked for the first shockable-rhythm intervention. CMC-0325 was revised to test the post-defibrillation CPR cycle, IV/IO access, and timing of rhythm reassessment. |
| CMC-0648 / CMC-0748 | Distinct: coronary flow reserve versus acetylcholine vasoreactivity testing. |
| CMC-0370 / CMC-0390 | Distinct: Shiga toxin-associated HUS pathophysiology versus supportive management. |
| CMC-0066 / CMC-0342 | Distinct: recognition of euglycemic DKA versus its treatment. |
| CMC-0269 / CMC-0421 | Distinct: serotonin-syndrome initial management versus diagnosis. |
| CMC-0211 / CMC-0925 | Distinct: unstable pre-excited atrial fibrillation requiring electrical treatment versus medication avoidance in a currently stable patient. |
| CMC-0207 / CMC-0952 | Distinct: recognition of cardiac sarcoidosis versus imaging for active myocardial inflammation. |
| CMC-0207 / CMC-0692 | Distinct: recognition of cardiac sarcoidosis versus management of established disease. |
| CMC-0452 / CMC-0701 | Distinct: coronary artery fistula shunt physiology versus indications for closure. |
| CMC-0356 / CMC-0627 | Distinct: antibody-mediated rejection diagnostic assessment versus management principle. |
| CMC-0110 / CMC-0304 | Distinct: recognition of acute limb ischemia versus immediate anticoagulation principle. |
| CMC-0043 / CMC-0548 | Distinct: cardiac index calculation versus cardiac output by the Fick principle. |
| CMC-0061 / CMC-0798 | Distinct: clinical recognition of myocarditis versus interpretation of a cardiac MRI pattern. |

## Change made

CMC-0325 retains its ID, domain, correct option B, and 2025 AHA reference. Its learning objective is now specifically the immediate post-shock sequence: resume high-quality CPR for 2 minutes, obtain IV/IO access during that cycle, and reassess rhythm after the cycle. A regression assertion protects the distinction from CMC-0089.

The latest CI run on the production branch (51504256681) completed successfully and regenerated the CMC overlap artifact: zero exact-stem duplicate pairs and 14 heuristic candidate pairs remain. The revised CMC-0089/CMC-0325 pair no longer appears in the candidate list. All 14 remaining pairs were manually reviewed and retained because they assess complementary clinical decisions rather than repeat the same question objective.

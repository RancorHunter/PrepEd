# PANCE source-bank cross-bank overlap screen

Audit date: 2026-12-30
Sources: FNP-C/FNP-BC bank (1,093 items) and Barkley Prep bank (553 items), both read from `Unified-PrepEd-release`.

## Method and limitations

- Compared normalized question stems using token-set Jaccard similarity after removing common clinical question words.
- A pair at or above 0.45 is flagged for manual review; 0.60 or higher is a higher-priority near-duplicate candidate.
- Exact normalized stem equality was also checked.
- Topic-label equality was separately checked.
- This is a heuristic triage screen, not a clinical equivalence determination. Different stems can test the same learning objective; similar stems can test distinct decisions. Final inclusion decisions require human review of the complete vignette, key, options, rationale, and references.

## Results

| Screen | Count |
|---|---:|
| FNP source questions | 1,093 |
| Barkley source questions | 553 |
| Exact normalized stem matches | 0 |
| Exact normalized topic-label matches | 38 |
| Stem-similarity pairs at Jaccard ≥0.45 | 76 |
| Stem-similarity pairs at Jaccard ≥0.60 | 21 |

## Highest-priority candidate overlaps

| Barkley item | FNP comparison | Similarity | Topic |
|---|---|---:|---|
| BARKLEY-0001 | FNP-PH-0007 | 1.000 | Colorectal cancer screening |
| BARKLEY-0099 | FNP-GI-0003 | 0.857 | Acute pancreatitis |
| BARKLEY-0117 | FNP-RGU-0002 | 0.833 | Acute pyelonephritis |
| BARKLEY-0376 | FNP-WHP-0870 | 0.778 | Uterine leiomyomas |
| BARKLEY-0170 | FNP-RI-0045 | 0.737 | Epiglottitis |
| BARKLEY-0096 | FNP-GI-0820 | 0.727 | Gallstones/biliary colic |
| BARKLEY-0125 | FNP-RGU-0023 | 0.700 | Testicular torsion |
| BARKLEY-0149 | FNP-WHP-0014 | 0.700 | Bacterial vaginosis |
| BARKLEY-0009 | FNP-PH-0011 | 0.692 | Hepatitis C screening |
| BARKLEY-0066 | FNP-IMS-0014 | 0.684 | Pulmonary embolism |
| BARKLEY-0064 | FNP-RI-0020 | 0.680 | Latent tuberculosis evaluation |
| BARKLEY-0322 | FNP-WHP-1005 | 0.667 | Infant immunization schedule |
| BARKLEY-0489 | FNP-MSK-0037 | 0.667 | Lumbar spinal stenosis |
| BARKLEY-0188 | FNP-NP-0015 | 0.654 | Giant cell arteritis |
| BARKLEY-0402 | FNP-DH-0022 | 0.650 | Rosacea |
| BARKLEY-0220 | FNP-MSK-0017 | 0.633 | Acute low-back pain imaging |
| BARKLEY-0228 | FNP-MSK-0011 | 0.615 | Polymyalgia rheumatica |
| BARKLEY-0260 | FNP-RI-0811 | 0.615 | Group A streptococcal pharyngitis |
| BARKLEY-0171 | FNP-RI-0918 | 0.613 | Bronchiolitis |
| BARKLEY-0014 | FNP-PH-0001 | 0.600 | Recombinant zoster vaccination |
| BARKLEY-0112 | FNP-GI-0869 | 0.600 | Painless jaundice/pancreatic malignancy red flags |

## PANCE disposition

- Do not select both source variants solely because their question IDs or stems differ.
- Prefer the clearer, better-referenced version after reviewing both source records and the PANCE blueprint.
- Preserve only one item for a learning objective unless the clinical decision being tested is meaningfully different.
- The 13 FNP-derived PANCE adaptations currently in the bank were compared with the FNP source by provenance; their similarity to source items is expected. They remain pending independent PANCE review.
- No Barkley item has yet been added to the PANCE bank.
- The full 553-item Barkley source-to-PANCE suitability audit remains outstanding; this report is an overlap triage screen only.

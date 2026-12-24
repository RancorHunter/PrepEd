# CMC Reference Currency Review — 2026-12-22

## Current inventory

- Questions: **1,026**
- Reference instances: **1,164**
- Normalized URL groups: **361**
- References dated before 2022: **284**
- Missing publication years: **0**
- Missing URLs: **0**
- Remaining pending currency queue: **19 source groups / 19 reference instances**

## Source groups checked on 2026-12-22

Twelve source groups / seventeen reference instances were checked against official society or publisher pages and cleared from the pending queue:

1. **STS/SCA/AmSECT CPB anticoagulation (2018):** remains listed by STS and AmSECT; the 2023 AmSECT perfusion standards continue to cite it.
2. **Updated Lake Louise CMR criteria (2018):** explicitly incorporated in the 2025 ESC myocarditis/pericarditis guideline; no replacement of the criteria framework was identified.
3. **EACVI/SCMR myocardial iron-overload recommendations (2021):** remain relevant for myocardial T2* quantification; the 2023 ESC cardiomyopathy guideline continues to recommend T2* mapping for suspected haemochromatosis. The 2026 cardio-oncology CMR consensus is complementary for oncology populations.
4. **AHA/ACC/HRS ventricular-arrhythmia guideline (2017):** remains listed in the official ACC guideline hub and AHA Professional Heart Daily; no replacement US multisociety guideline was identified.
5. **AHA Chagas cardiomyopathy statement (2018):** remains hosted as the current AHA statement identified; no replacement AHA statement was found.
6. **Revised Atlanta Classification (2012):** remains the standard acute-pancreatitis severity/morphology classification and is explicitly reaffirmed by the 2025 iLATAM guideline.
7. **ASRA LAST checklist (2020):** ASRA's official page says the checklist is under review and an update is expected in early 2027; it remains the latest published checklist as of this audit date.
8. **ELSO adult/pediatric anticoagulation guidance:** ELSO's official guideline page continues to list the anticoagulation guidance; no replacement was identified.
9. **Society for Endocrinology inpatient AVP-deficiency/DI guidance (2018):** the current society page continues to link the inpatient guideline; 2024 resources supplement rather than replace it.
10. **EXTRIP baclofen recommendations:** the official EXTRIP page continues to publish the current extracorporeal-treatment recommendations.
11. **ACC TAVR conduction-disturbance pathway (2020):** the ACC hub continues to host the pathway; no replacement ACC pathway was identified.
12. **Wilderness Medical Society accidental-hypothermia guideline (2019):** remains the latest WMS practice-guideline update identified.

The current CMC source queue is **19 groups / 19 instances**. The remaining sources require objective-specific review; older publication year alone is not evidence of supersession.


## Final CMC source-currency reconciliation — 2026-12-22

All 19 remaining source groups / 19 reference instances were reviewed and cleared. Nine current companion references were added:

- 2025/2026 Journal of Hospital Medicine review of hyperleukocytosis and leukostasis (CMC-0564).
- 2021 ASCRS guideline for acute colonic pseudo-obstruction (CMC-0612).
- 2025 post-obstructive hyperdiuresis mini-review (CMC-0613).
- 2024 trauma-focused fat-embolism syndrome review (CMC-0715).
- 2024 EULAR ANCA-associated vasculitis recommendations (CMC-0814).
- 2022 EHA guideline for antithrombotic therapy in cancer-associated thrombocytopenia (CMC-0852).
- 2026 SCCM guideline for neuromuscular blockade in adult ARDS (CMC-0862).
- 2023 ESC cardiomyopathy guideline with a dedicated Takotsubo section (CMC-0871).
- 2025 MSD Manual Professional review of acute eosinophilic pneumonia (CMC-0916).

The 2017 SCCM NMBA guideline was marked superseded by the 2026 SCCM guideline. The 2020 ACC AF/VTE-PCI pathway was marked superseded for ACS-specific recommendations by the 2025 ACC/AHA ACS guideline. Earlier sources for hyperleukocytosis, post-obstructive diuresis, fat embolism, Takotsubo, cancer-associated thrombocytopenia, acute eosinophilic pneumonia, and acute phosphate nephropathy were retained as historical/foundational context where appropriate. Landmark trials (BRUISE CONTROL INFECTION, OCT plaque erosion, and LAAOS III) remain retained as current landmark evidence.

Final CMC inventory: **1,164 reference instances / 361 normalized URL groups / 284 pre-2022 instances / 0 pending source groups / 0 pending reference instances**.


## Final CMC reference-currency closure — 2026-12-23

All remaining CMC source groups were reviewed and cleared. The final consolidated CMC reference inventory is **1,161 reference instances / 358 normalized URL groups / 287 pre-2022 instances / 0 pending source groups / 0 pending reference instances**. This supersedes the earlier checkpoint figures above; the current root manifest and both audit shards are synchronized.

Validated integration head: `963546f66c0521d600530313794f3d95e70456c0`; question-bank validation and hosted preview smoke passed.


## Final source-year and validator reconciliation — 2026-12-23

- CMC-0371 and CMC-0419 now cite the AAOS acute-compartment-syndrome guideline published November 18, 2025.
- CMC-0420, CMC-0439, and CMC-0472 now cite the direct PVA autonomic-dysreflexia guideline PDF (publication date June 2023), replacing a general guideline-index URL and correcting the stale 2021 year on CMC-0472.
- CMC-0962 and CMC-0970 now cite the exact 2025 AHA palliative-care scientific statement DOI. CMC-1011 now cites the exact 2021 AHA psychological-health statement DOI rather than the generic Circulation journal page.
- The 284 pre-2022 reference instances are all linked to completed source-audit records with currency dispositions and review notes. The CMC validator now enforces this linkage and reports zero unresolved pre-2022 currency reviews instead of emitting age-only warnings.

Final inventory: **1,164 reference instances / 361 normalized URL groups / 284 pre-2022 instances / 0 pending source groups / 0 pending reference instances**.


Final production validation: GitHub Actions run 51504256681 (run 3397) passed all 161 unit/structural/reference tests, real-browser regression, cross-certification browser/storage-failure smoke, and production-hosted browser smoke. The CMC source-currency check reported 284/284 pre-2022 references linked to completed reviews, with zero unresolved. The production deployment for application-content commit 971bb271dc4fc2b8db222fe8b0882308d9e0b7bf is live (dep-dcm9ebbbc2fs73bodsl0).

# PANCE Batch 012 — complete source-currentness and claim-level evidence audit

**Audit date:** 2027-01-01  
**Scope:** PANCE-0251–PANCE-0270  
**Branch:** `feat/pance-question-bank`

## Outcome

All 20 questions received source-currentness and exact-claim review in addition to the existing answer/rationale and distractor audit. Four significant source updates were made:
- PANCE-0256 uses the **ASCRS 2026 diverticulitis guideline**.
- PANCE-0257 cites both the **AASLD 2024 portal-hypertension/varices guidance** and **AASLD 2025 noninvasive portal-hypertension guideline**.
- PANCE-0260 includes the **ISTH 2025 focused treatment update** while retaining the 2020 diagnostic guideline.
- PANCE-0262 uses the **Surviving Sepsis Campaign 2026 guideline**.
- PANCE-0267 uses **GINA 2026**.
- PANCE-0268 incorporates **ACOG 2026** and **HRSA/WPSI 2025** screening guidance.

## Question-level findings and claim checks

| ID | Evidence finding |
|---|---|
| 0251 | **ACC/AHA 2025 ACS guideline:** new exertional pressure with jaw radiation and diaphoresis is concerning for myocardial ischemia; resolution does not exclude ACS. |
| 0252 | **ACC/AHA 2025 ACS guideline:** default DAPT for at least 12 months when bleeding risk is not high, plus high-intensity statin therapy after ACS. |
| 0253 | **ADA Standards of Care 2026:** annual comprehensive diabetic foot evaluation includes skin/deformity inspection, protective sensation and vascular assessment. |
| 0254 | **ADA Standards of Care 2026:** SGLT2-associated DKA can occur with modest glucose elevation; high-anion-gap acidosis and ketonemia support euglycemic DKA. |
| 0255 | **AAO-HNSF 2020 Nosebleed guideline:** assess bleeding volume, duration/frequency/laterality, anticoagulants/antiplatelets, bleeding history, trauma/manipulation, intranasal medications, hypertension and posterior-bleeding symptoms. |
| 0256 | **ASCRS 2026 and AGA 2021 diverticulitis guidance:** CT abdomen/pelvis is the most appropriate initial imaging in suspected acute diverticulitis; sigmoid wall thickening and pericolic fat stranding support the diagnosis and help assess complications. |
| 0257 | **AASLD 2024/2025 portal-hypertension guidance:** cirrhotic fibrosis and regenerative nodules increase intrahepatic resistance; elevated portal pressure promotes portosystemic collateral circulation, including esophageal varices. |
| 0258 | **ACOG 2023 UTI-in-pregnancy consensus:** screen for asymptomatic bacteriuria with urine culture early in pregnancy; treat detected bacteriuria with targeted pregnancy-appropriate antibiotics. |
| 0259 | **ASH sickle-cell guidance:** a new pulmonary infiltrate with fever and/or respiratory symptoms in a patient with sickle cell disease meets the clinical definition of acute chest syndrome. |
| 0260 | **ISTH 2020 diagnostic guideline and 2025 focused treatment update:** severe ADAMTS13 deficiency is the defining mechanism in immune TTP; urgent disease-directed treatment should not be delayed when clinical suspicion is high. |
| 0261 | **AAN/ACR/IDSA 2020 Lyme guideline:** IDSA continues to list the guideline as current; erythema migrans in a compatible exposure setting is a clinical diagnosis. |
| 0262 | **Surviving Sepsis Campaign 2026:** obtain blood cultures before antimicrobials if this does not cause clinically important delay; never postpone urgent antibiotics in an unstable patient. |
| 0263 | **AAOS 2022 ACL guideline:** the Lachman test assesses anterior tibial translation and endpoint integrity; a pivoting injury, pop and rapid hemarthrosis support ACL rupture. |
| 0264 | **ACR 2021 rheumatoid arthritis guideline:** persistent symmetric inflammatory small-joint synovitis and anti-CCP positivity support RA; methotrexate with folic acid is a preferred initial csDMARD for many patients with moderate-to-high activity. |
| 0265 | **AHA 2023 TIA scientific statement:** transient focal deficits require urgent evaluation even after symptoms resolve. |
| 0266 | **USPSTF 2023 adult depression screening recommendation:** screen adults when systems exist for diagnostic confirmation, treatment and follow-up. |
| 0267 | **GINA 2026:** use an ICS-containing asthma regimen; SABA-only treatment is not recommended. |
| 0268 | **USPSTF 2018, ACOG 2026 and HRSA/WPSI 2025:** ACOG prefers clinician-collected primary hrHPV every 5 years for ages 30–65. Cotesting every 5 years is acceptable when primary HPV testing is unavailable or chosen after counseling; cytology every 3 years is acceptable when HPV-based options are unavailable or chosen after counseling. HRSA/WPSI's updated recommendation applies to plan years beginning in 2027. |
| 0269 | **HHS HIPAA right-of-access guidance:** covered entities generally must act on a valid access request within 30 calendar days, with one permitted extension when properly documented and explained. |
| 0270 | **HHS HIPAA family-disclosure FAQ:** a provider may share relevant information with family involved in care if the capable patient agrees or does not object; an explicit objection bars routine disclosure absent another valid legal basis. |

## QA reconciliation

- Corrected the stale **PANCE-0264** QA mapping from gout to rheumatoid arthritis.
- Corrected the previously pending **PANCE-0255**, **PANCE-0256**, and **PANCE-0270** claim checks.
- Updated **PANCE-0268** rationale and clinical pearl to distinguish ACOG's preferred primary hrHPV strategy from conditional acceptable alternatives.
- QA source arrays are synchronized to the batch question file.

## Currentness and limitations

- Current/recent guidance: ADA 2026 (0253–0254), ASCRS 2026 (0256), AASLD 2025 (0257), ISTH 2025 update (0260), Surviving Sepsis Campaign 2026 (0262), GINA 2026 (0267), ACOG 2026/HRSA-WPSI 2025 (0268).
- Older but still current posted guidance: AAO-HNSF 2020 epistaxis (0255), ACOG 2023 pregnancy UTI (0258), ASH 2020 sickle cell (0259), ISTH 2020 TTP diagnosis (0260), IDSA 2020 Lyme (0261), AAOS 2022 ACL (0263), ACR 2021 RA (0264), AHA 2023 TIA (0265), USPSTF 2023 depression (0266).
- The USPSTF cervical-screening update remains in progress; do not present the 2018 USPSTF recommendation as the only current U.S. guidance.

All 20 items retain their original IDs and answer keys. Full semantic duplicate adjudication remains separate. Independent clinician review has not been performed.

This is an AI-assisted evidence audit, not independent clinician review.

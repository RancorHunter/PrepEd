# PANCE Batch 045 — final source-currentness and claim-level evidence audit

**Audit date:** 2027-01-01  
**Scope:** PANCE-0901–PANCE-0920  
**Branch:** `feat/pance-question-bank`

All 20 questions were rechecked for exact clinical claim, answer key, rationale, clinical pearl, source currency, and all distractor explanations. The pre-existing QA claimed source verification was complete while its sourceCurrency field said the whole-batch audit remained incomplete. This contradiction is corrected. Blank keyed-answer placeholders were also found in every distractor map and removed.

## Question-level evidence findings

| ID | Source/currentness and claim result |
|---|---|
| 0901 | **AHA/ACC/HFSA 2022 US guideline**, corroborated by the **2026 ESC heart-failure guideline**: the four foundational HFrEF groups are RAS inhibition/ARNI, evidence-based beta blocker, MRA, and SGLT2 inhibitor. SGLT2 inhibitors reduce HF hospitalization and cardiovascular death irrespective of diabetes. |
| 0902 | **ESC ventricular-arrhythmia guideline (2022):** spontaneous type 1 Brugada ECG includes ≥2-mm coved ST elevation in V1/V2 followed by a negative T wave. Syncope warrants urgent electrophysiology assessment; ICD candidacy depends on arrhythmic attribution and clinical risk, not the ECG alone. |
| 0903 | **ERS 2025 and CHEST 2026 bronchiectasis guidelines:** obtain sputum culture before antibiotics when feasible and select therapy using previous microbiology, local susceptibility and severity, especially prior Pseudomonas. |
| 0904 | **USPSTF 2021:** annual LDCT for adults aged 50–80 with ≥20 pack-years who currently smoke or quit within 15 years and are candidates for curative treatment. The 62-year-old current smoker with 25 pack-years qualifies. |
| 0905 | **AASLD 2024 portal-hypertension/variceal guidance** and **Baveno VII:** initiate vasoactive therapy and IV antibiotic prophylaxis as soon as possible in suspected acute variceal bleeding; endoscopy within 12 hours after stabilization. |
| 0906 | **ACG acute pancreatitis guideline (2024):** reassessment-guided crystalloid, analgesia, and early oral feeding as tolerated; no routine prophylactic antibiotics or ERCP without cholangitis/persistent obstruction. |
| 0907 | **Endocrine Society hypoglycemic-disorders guideline (2009)** and current Endotext chapter: supervised fast up to 72 hours when spontaneous hypoglycemia cannot be captured; obtain paired glucose, insulin, C-peptide, proinsulin, beta-hydroxybutyrate and secretagogue screen during hypoglycemia. Older formal guideline date disclosed. |
| 0908 | **EASL haemochromatosis guideline (2022):** transferrin saturation and ferritin are initial markers; elevated TSAT/ferritin support HFE genotyping. |
| 0909 | **CDC current Lyme carditis guidance:** high-grade AV block is severe Lyme carditis; hospitalize, monitor and begin IV ceftriaxone. Permanent pacing is not automatic because conduction often recovers with treatment. |
| 0910 | **KDIGO glomerular disease guideline (2021):** anti-PLA2R supports primary membranous nephropathy; in selected nephrotic patients with preserved kidney function and no atypical features, positive serology may establish diagnosis without biopsy. Evaluate secondary causes. |
| 0911 | **AAFP superficial bursitis review (2017):** aspirate bursal fluid for cell count, Gram stain and culture when septic bursitis is suspected, ideally before antibiotics when safe. Avoid steroid injection before infection is excluded. |
| 0912 | **ACOG Practice Bulletin 174 (2016)** plus the **2023 ACOG ovarian cancer evidence review:** a postmenopausal adnexal mass with ascites or fixed/nodular features warrants gynecologic-oncology consultation/referral. |
| 0913 | **VA/DoD PTSD guideline (2023):** trauma-focused psychotherapy, including trauma-focused CBT, is first-line when psychotherapy is preferred. |
| 0914 | **AAP bronchiolitis guideline (2014)** and **NICE NG9 (2021 update):** supportive care, suction as needed, and hydration/feeding assessment. In a 4-month-old, SpO₂ 93% alone does not require oxygen; routine bronchodilators, corticosteroids, antibiotics and chest physiotherapy are not recommended. |
| 0915 | **AAP febrile infant guideline (2021):** at 35 days, obtain urine evaluation, blood culture and inflammatory markers; use results and shared decision-making to guide CSF testing and disposition. |
| 0916 | **AAP hyperbilirubinemia guideline (2022):** phototherapy threshold depends on age in hours, gestational age and neurotoxicity risk factors; intensive phototherapy and timely reassessment are appropriate above threshold. |
| 0917 | **Scoliosis Research Society current patient guidance:** observation is appropriate for smaller curves, with serial follow-up during growth; management depends on Cobb angle, skeletal maturity and progression. |
| 0918 | **AAP congenital hypothyroidism guidance (2023):** start levothyroxine promptly after biochemical confirmation; do not delay for imaging. |
| 0919 | **AAO Bacterial Keratitis Preferred Practice Pattern (2023; published 2024):** contact lens use is a major risk factor. Arrange urgent ophthalmology assessment and intensive topical antimicrobial treatment; obtain smears/cultures before treatment for central, large, deep, multiple or atypical infiltrates and in other high-risk circumstances. |
| 0920 | **HHS Office for Civil Rights LEP guidance:** qualified interpreter services should be used for consequential clinical communication and informed consent; do not rely on a young child to interpret high-risk procedural information. |

## Corrections and source improvements

- **0901:** Added the 2026 ESC heart-failure guideline as current international corroboration; retained the applicable 2022 AHA/ACC/HFSA US guideline.
- **0902:** Specified the ≥2-mm spontaneous type 1 Brugada ECG pattern and clarified that ICD decisions require individualized assessment of syncope mechanism and risk.
- **0905:** Added AASLD 2024 portal-hypertension/variceal bleeding guidance.
- **0912:** Added ACOG 2023 ovarian cancer evidence review to reinforce referral criteria.
- **0919:** Added the AAO bacterial keratitis PPP and clarified when corneal smears/cultures are indicated.
- Reconciled rationale nuance for **0906**, **0910**, and **0914**.
- Removed keyed-answer placeholders from all 20 distractor maps; each now contains exactly three nonempty explanations mapped only to incorrect options.

## Validation

- Exactly 20 unique sequential questions, PANCE-0901–PANCE-0920.
- Four answer options and one valid keyed answer per question.
- Exactly three nonempty distractor rationales mapped only to non-keyed options (60 total).
- All rationales, clinical pearls and HTTPS references present.
- Answer distribution A5/B5/C5/D5.
- Targeted source-currentness, exact-claim and distractor verification complete for 20/20.
- Older and undated references disclosed; missing dates are not treated as proof of obsolescence.
- Independent clinician review has not been performed. Full-bank semantic duplicate adjudication remains outstanding.

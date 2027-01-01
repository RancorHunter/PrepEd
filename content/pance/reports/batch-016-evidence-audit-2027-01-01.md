# PANCE Batch 016 — source-currentness and claim-level evidence audit

**Audit date:** 2027-01-01  
**Scope:** PANCE-0321–PANCE-0340  
**Branch:** `feat/pance-question-bank`

## Outcome

All 20 questions were rechecked against current evidence for the exact clinical claim, keyed answer, rationale, clinical pearl and distractor explanations. The existing structural QA records 20/20 valid questions and 60/60 individualized distractor explanations. Six stale QA metadata mappings were corrected to match the actual batch content.

## High-impact source updates and QA corrections

- **PANCE-0324 — acute asthma exacerbation:** corrected the QA topic mapping from an anti-inflammatory-reliever strategy to acute exacerbation management. GINA 2026 now provides updated acute-care flowcharts; SABA, ipratropium for moderate/severe exacerbation and systemic corticosteroids for moderate/severe presentations are consistent with the question.
- **PANCE-0325 — appendicitis imaging:** added the 2025 WSES Jerusalem guideline. For adults needing imaging, low-dose CT (<2–3 mSv) is preferred where available; low-dose contrast-enhanced CT after a nondiagnostic ultrasound is appropriate.
- **PANCE-0327 — axial spondyloarthritis:** corrected the QA mapping from gout to axial spondyloarthritis. ASAS-EULAR 2022 remains the latest joint management recommendation located; NSAIDs are first-line pharmacologic treatment when not contraindicated.
- **PANCE-0328 — high-risk noncardioembolic TIA:** corrected the QA mapping from diagnostic workup to early antiplatelet intervention. AHA 2023 TIA and AHA/ASA 2021 stroke-prevention guidance support early antiplatelet treatment and selected short-course DAPT.
- **PANCE-0331 — routine prenatal BP screening:** corrected the QA mapping from severe preeclampsia management to routine prenatal blood-pressure screening.
- **PANCE-0336 — multiple myeloma:** corrected the QA mapping from iron-deficiency anemia to monoclonal protein testing for suspected myeloma.
- **PANCE-0338 — COPD:** updated the question source from GOLD 2025 to GOLD 2026.
- **PANCE-0340 — documentation integrity:** updated the older AHIMA 2012 citation to AHIMA's 2013 update on integrity of the healthcare record.

## Item-level source-currentness and claim findings

| ID | Verification result |
|---|---|
| 0321 | ACC/AHA/ACCP/HRS 2023 AF guideline remains the current U.S. multisociety guideline located; DOACs are preferred in eligible patients without mechanical valves or moderate-to-severe rheumatic mitral stenosis. |
| 0322 | AHA/ACC 2023 chronic coronary disease guideline remains current; beta blockers are appropriate antianginal therapy when no contraindication exists, but are not mandatory lifelong therapy for every CCD patient. |
| 0323 | CDC pneumococcal guidance updated February 25, 2026; adults aged 50+ with no prior PCV or unknown history are eligible for PCV20/PCV21 or PCV15 followed by PPSV23. |
| 0324 | GINA 2026 is current and includes updated acute-care flowcharts. Moderate exacerbations: SABA, add ipratropium, and give systemic corticosteroids. SpO2 93% is above GINA's routine oxygen threshold of <92%. |
| 0325 | WSES 2025 Jerusalem guideline is the current appendicitis update. Low-dose CT (<2–3 mSv) is preferred where available for adults needing imaging; low-dose contrast-enhanced CT is appropriate after nondiagnostic ultrasound. |
| 0326 | KDIGO 2024 CKD guideline remains current; eGFR ≥20 with urine ACR ≥200 mg/g supports SGLT2 inhibitor therapy regardless of diabetes status. |
| 0327 | ASAS-EULAR 2022 axial spondyloarthritis recommendations remain the latest joint management recommendations located; NSAIDs are first-line pharmacologic therapy for active disease when not contraindicated. |
| 0328 | AHA 2023 TIA statement and AHA/ASA 2021 secondary stroke prevention guideline support early antiplatelet therapy after hemorrhage is excluded; selected high-risk noncardioembolic TIA patients may receive short-course DAPT. |
| 0329 | CDC 2021 STI treatment guideline remains the current PID regimen source located; ceftriaxone plus 14 days doxycycline and metronidazole is the recommended outpatient regimen for eligible mild-to-moderate PID. |
| 0330 | USPSTF 2024 final recommendation remains current: biennial mammography ages 40–74 for average-risk women. |
| 0331 | ACOG Practice Bulletin 222 (2020; reaffirmed) remains relevant for hypertensive disorders of pregnancy; routine BP assessment is essential at prenatal visits. |
| 0332 | AAP 2021 febrile-infant guideline remains the current AAP guideline located for well-appearing term infants 8–60 days; age-specific urine evaluation is accurately represented. |
| 0333 | AAOS 2025 rotator cuff guideline is current; empty-can/resisted abduction findings support supraspinatus pathology in this context. |
| 0334 | NIMH 2024 adult outpatient brief suicide safety assessment guide remains current online guidance; a positive screen requires direct structured risk assessment. |
| 0335 | ATA 2014 hypothyroidism treatment guideline remains the latest general adult primary hypothyroidism guideline listed by ATA; reassess TSH about 6–8 weeks after starting/changing levothyroxine. |
| 0336 | IMWG 2024 criteria and NICE NG35 current online guidance support SPEP and serum free light-chain testing, with immunofixation to confirm/characterize monoclonal protein. |
| 0337 | AAO-HNSF 2014 acute otitis externa guideline remains the latest published update listed by the organization; topical therapy is preferred for uncomplicated diffuse AOE. |
| 0338 | GOLD 2026 is current; for persistent breathlessness on bronchodilator monotherapy, LABA plus LAMA is recommended after checking technique/adherence and other causes. |
| 0339 | Current online EAU urolithiasis guideline accessed 2027-01-01: infected obstruction with sepsis requires urgent stent or nephrostomy, immediate antibiotics, and delayed definitive stone removal until infection resolves. |
| 0340 | AHIMA EHR documentation integrity guidance and CMS reviewer guidance support preserving the original signed entry and using a dated, attributable addendum/correction with an audit trail. |

## Older guidance and limitations

- **WSES appendicitis:** 2025 edition supersedes the older 2020 WSES reference for current imaging claims.
- **GOLD COPD:** 2026 report supersedes the 2025 report.
- **AAO-HNSF acute otitis externa (2014), ATA adult hypothyroidism (2014), AAP febrile infant (2021), CDC PID (2021), AHA AF/CCD (2023), and KDIGO CKD (2024):** retained as the latest relevant guidance located for their specific claims; do not infer that these sources were recently updated.
- **NICE NG35:** current online guidance used alongside IMWG 2024; the tests are complementary and no single serum test alone excludes myeloma.
- **Independent clinician review has not been performed.** This is an AI-assisted evidence audit, not clinician sign-off.

## Validation

- 20/20 questions retain their original IDs, four-option format and answer keys.
- Existing QA records 20/20 answer/rationale/clinical-pearl checks and 60/60 individualized distractor explanations.
- Source-currentness and claim-level checks are complete for all 20.
- QA topic/task metadata now matches the actual batch JSON for all 20.
- Full semantic duplicate adjudication remains separate.

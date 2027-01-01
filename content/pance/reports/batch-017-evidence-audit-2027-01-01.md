# PANCE Batch 017 — source-currentness and claim-level evidence audit

**Audit date:** 2027-01-01  
**Scope:** PANCE-0341–PANCE-0360  
**Branch:** `feat/pance-question-bank`

## Outcome

Re-audited the current contents of all 20 question records, not the earlier topic list preserved in the stale QA metadata. All 20 keyed answers, rationales, clinical pearls, all 60 distractor explanations, and their actual references were checked against the precise tested claims. Structural validation passes: 20 unique sequential IDs, four options per question, valid answer keys, three distractor rationales per question, and references on all 20.

A material QA synchronization defect was found: the previous QA file still described superseded question content for PANCE-0343, 0349, and 0355–0360, and contained stale source/topic labels for several other items. The QA item, topic, domain, task, and source maps have now been regenerated from the actual batch JSON. The replaced content is audited below.

## Important source updates

- **PANCE-0342 — HFrEF:** replaced the 2024 ACC pathway with the 2026 AHA/ACC/ADA/ASN cardiovascular-kidney-metabolic guideline. It confirms the four core HFrEF classes: RAS inhibition (ARNI/ACEi/ARB), evidence-based beta blocker, MRA, and SGLT2 inhibitor.
- **PANCE-0344 — diabetes diagnosis:** replaced ADA 2025 with the **ADA Standards of Care 2027**, published January 1, 2027. The two-abnormal-results rule remains the appropriate confirmatory approach in an asymptomatic patient.
- **PANCE-0346 — knee osteoarthritis:** updated to the ACR 2026 OA recommendations, posted September 14, 2026. Exercise and weight loss (for patients meeting overweight/obesity criteria) are strong recommendations.
- **PANCE-0348 — Bell palsy:** added the AAO-HNS December 14, 2026 update page, while retaining the 2013 final guideline for action statements. The 2026 page describes research needs/evidence gaps and does not publish replacement recommendations; steroids within 72 hours and eye protection remain supported by the 2013 guideline.
- **PANCE-0355 — C. difficile:** added the 2026 AGA Clinical Practice Update, which continues to favor fidaxomicin for initial nonfulminant CDI, with oral vancomycin an acceptable alternative.
- **PANCE-0352 — adult sinusitis:** the 2025 AAO-HNSF update supports watchful waiting for uncomplicated ABRS with follow-up; if antibiotics are selected, amoxicillin with or without clavulanate is first-line for 5–7 days. The keyed amoxicillin-clavulanate option is appropriate.

## Item-level currentness and claim findings

| ID | Verification result |
|---|---|
| 0341 | AAP 2014 remains the latest AAP bronchiolitis CPG located. It supports clinical diagnosis, no routine imaging, albuterol, systemic steroids, or antibiotics. At SpO2 93% with adequate feeding and no severe distress, supportive care is appropriate; the source is old and explicitly qualified. |
| 0342 | 2026 multisociety CKM guideline confirms four core HFrEF classes: RASi (ARNI/ACEi/ARB), beta blocker, MRA, and SGLT2i. |
| 0343 | NCBI 2023 pancreatic physiology supports enteropeptidase activation of trypsinogen at the duodenal brush border; trypsin then activates other zymogens. Corrected stale QA metadata that still described pancreatitis fluid resuscitation. |
| 0344 | ADA 2027: in the absence of unequivocal hyperglycemia, diagnosis requires two abnormal diagnostic results; repeat A1c or use a second diagnostic test. |
| 0345 | AHA 2021 remains the relevant endocarditis prophylaxis statement located. Prosthetic cardiac valves qualify; amoxicillin 2 g orally 30–60 minutes before a qualifying dental procedure is correct. |
| 0346 | ACR 2026 OA recommendations strongly support exercise for knee/hip OA and weight loss for patients with overweight/obesity. |
| 0347 | Current online EAU urological-infection guidance supports acute bacterial prostatitis recognition, urine culture, and avoiding prostatic massage because of bacteremia/sepsis risk. |
| 0348 | AAO-HNSF 2013 final guideline supports oral steroids within 72 hours for adults and eye protection with impaired closure. The 2026 update page is an evidence-gap/research-needs summary, not replacement action statements. |
| 0349 | USPSTF June 24, 2025 Grade B recommendation supports private IPV screening for women of reproductive age, including pregnant/postpartum patients, with brief questionnaires and ongoing multicomponent support after a positive screen. |
| 0350 | ASH 2020 remains the current ASH DVT/PE treatment guideline located. DOACs are preferred over VKAs for most eligible patients; routine thrombolysis is not recommended for most proximal DVT. |
| 0351 | AAD guidance supports narrow-margin complete biopsy deep enough for Breslow microstaging. Deep shave/saucerization or punch excision may be acceptable if sufficiently deep; superficial sampling that transects the base can impair staging. |
| 0352 | AAO-HNSF 2025: offer watchful waiting for uncomplicated adult ABRS with assured follow-up; if antibiotics are chosen, amoxicillin with or without clavulanate is first-line for 5–7 days. |
| 0353 | NICE CG113 remains the relevant adult GAD guideline located. CBT/applied relaxation and SSRI pharmacotherapy are evidence-based options; avoid routine long-term benzodiazepine monotherapy. |
| 0354 | KDIGO 2012 remains the current final AKI guideline; the 2026 AKI/AKD update is still a public-review draft. Volume depletion, bland sediment, and FENa 0.4% support prerenal AKI, but FENa is imperfect and context-dependent. |
| 0355 | 2026 AGA expert review favors fidaxomicin for initial nonfulminant CDI because of lower recurrence and narrower spectrum; oral vancomycin remains acceptable. |
| 0356 | WSES 2022 remains the current acute mesenteric ischemia guideline located. Pain out of proportion is an early clue; CTA should be performed without delay. Atrial fibrillation supports an arterial embolic mechanism. |
| 0357 | NIA 2024 supports discussing values/goals, identifying a health care agent, documenting preferences, and making directives accessible. POLST/MOLST is used when a portable medical order is clinically indicated. |
| 0358 | AAP 2013 remains the latest AAP AOM CPG located. In children ≥24 months with nonsevere AOM and reliable follow-up, observation with analgesia and a 48–72-hour safety-net plan is appropriate; source age is explicit. |
| 0359 | Fifth International Workshop 2022 remains the current international consensus source located. Hypercalcemia with elevated/nonsuppressed PTH indicates PTH-dependent hypercalcemia; urinary calcium helps distinguish FHH. |
| 0360 | AUA cryptorchidism guideline (2014; validity confirmed 2025) remains current. No descent by 6 months corrected age warrants referral; orchiopexy should occur within the following year and ideally by 18 months. |

## QA reconciliation and remaining limitations

- All 20 QA item mappings now match the actual batch JSON, including question text topic, domain, clinical task, and source.
- 20/20 structural checks pass; all 60 distractor rationales are individualized and keyed to the incorrect options.
- Source-currentness and exact-claim verification is complete for all 20.
- The 2013 AAP bronchiolitis and AOM guidelines and 2013 Bell palsy guideline are retained only as the latest final guidance located, with their age explicitly noted.
- The KDIGO 2026 AKI/AKD document remains a draft, not a final guideline.
- Cross-batch semantic duplicate review has **not** been reconfirmed after the content replacements for PANCE-0349 and PANCE-0355–0360; this remains outstanding and is not marked passed.
- Independent clinician review has not been performed.

This is an AI-assisted evidence audit, not independent clinician sign-off.

# Barkley reference currency triage — 2026-12-28

**Scope:** read-only review of the 553-question Barkley source bank on `feat/preped-ios-native-foundation`.  
**Purpose:** quantify missing citation-date metadata and record initial publisher-level findings.  
**Status:** preliminary triage; not a complete 632-record publisher audit or independent clinical signoff.

## Reconciled reference inventory

A direct recount of all 13 active Barkley JSON batches found:

| Measure | Count |
|---|---:|
| Questions | 553 |
| Questions with at least one reference | 553 |
| Reference instances | 766 |
| Unique citation strings | 720 |
| Publisher source-register URL records | 632 (627 directly cited + 5 supplemental) |
| Reference instances with a four-digit publication year | 436 |
| Reference instances without a four-digit publication year | 330 |

**Important distinction:** the 632 source records are publisher-source-register records, not questions (the active bank contains 553 questions). A fresh direct recount of all 13 active source batches found 436 citation instances containing a four-digit year and 330 without one. The older 393 and 342 figures are stale. Year presence is not a proxy for currentness: some yearless citations point to dated journal articles, while others point to continuously maintained publisher pages. Each source must be evaluated by source type and publisher status. The reconciled register contains 627 directly cited URLs plus five supplemental publisher-policy/status records (632 total).

The machine-readable source register now records 766 reference instances across 632 unique source URLs for 553 questions. Its counts supersede earlier 756-instance / 609-URL and 629-record narratives. The active source-batch recount confirms 720 unique citation strings, 436 year-bearing citation instances, and 330 without a four-digit year. The source register reconciles exactly to the active batches: 766 citation instances, 720 unique citation strings, 627 directly cited URLs, and five supplemental publisher-status sources.

## Organization-focused triage

| Publisher / organization | Citation instances | Citation instances with no year in stored text |
|---|---:|---:|
| American Academy of Pediatrics (AAP) | 26 | 10 |
| American Academy of Neurology (AAN) | 2 | 0 |
| American College of Obstetricians and Gynecologists (ACOG) | 32 | 13 |

These are text-match counts and may include multiple references for the same question or the same source URL. They are not unique-source totals.

## Publisher policy finding: AAP five-year review cycle

AAP states that policy statements, clinical reports, technical reports, and clinical practice guidelines are reviewed on a five-year cycle; after five years, a policy may be reaffirmed, revised, or retired. AAP also maintains separate categories for current clinical practice guidelines and guidelines under review/expired.

Primary publisher pages:
- AAP policy development and five-year review cycle: https://www.aap.org/en/policy/policy-statement-development-process/
- AAP clinical practice guideline status categories (Current / In Development / Under Review-Expired): https://www.aap.org/en/quality-improvement/clinical-practice-guidelines/

This makes publication date alone insufficient. Older AAP guideline citations must be checked for a formal reaffirmation, revision, retirement, or current replacement before being called current.

## Question-level findings requiring disposition

### BARKLEY-0166 — febrile 16-day-old infant

The question describes a sleepy infant with poor feeding and cites the AAP 2021 guideline for *well-appearing* febrile infants aged 8–60 days. The publisher's stated population excludes infants who appear moderately or severely ill and says the pathway should not be applied when well appearance is uncertain.

The question's rationale correctly warns not to use the well-appearing pathway to minimize concern in this infant. However, the cited guideline is not direct evidence for the ill-appearing presentation described in the stem. The citation-to-claim alignment is therefore incomplete. The 2021 guideline is also beyond the AAP's five-year review cycle as of this audit date unless it has been formally reaffirmed or revised.

**Disposition:** retain the urgent-evaluation concept only after a qualified pediatric reviewer confirms the clinical pathway and an authoritative source specifically addressing ill-appearing febrile neonates is added. Do not present the 2021 well-appearing guideline as direct support for this ill-appearing case.

Publisher source: https://publications.aap.org/pediatrics/article/148/2/e2021052228/179783/Evaluation-and-Management-of-Well-Appearing

### BARKLEY-0167 and BARKLEY-0168 — acute otitis media

Both questions cite the AAP/AAFP 2013 acute otitis media clinical practice guideline. The AAP Clinical Practice Guidelines collection still lists it as current when checked December 28, 2026, and the 2024–2027 AAP Red Book continues to reference it. The publisher-currentness gate is therefore satisfied by the current AAP listing; the high-dose amoxicillin first-line and amoxicillin-clavulanate-after-recent-amoxicillin claims still require direct current-source confirmation and pediatric clinician review.

**Disposition:** publisher-currentness confirmed by AAP's current CPG listing; clinical claim-alignment gate remains open. Do not infer that the recommendations are clinically wrong solely because the guideline is old; recheck every treatment qualifier against current pediatric sources.

Publisher source: https://publications.aap.org/pediatrics/article/131/3/e964/30912/The-Diagnosis-and-Management-of-Acute-Otitis

### BARKLEY-0171 — bronchiolitis

The question cites the AAP 2014 bronchiolitis guideline. AAP's 2026 subcommittee review reports that the bronchiolitis recommendations remain unchanged from the 2014 guideline, so publisher status is current. The question's oxygen threshold and non-routine medication/imaging statements still require claim-by-claim current evidence review.

**Disposition:** publisher-currentness confirmed by AAP's 2026 review; clinical claim-alignment gate remains open. Verify each claim against current authoritative guidance and have a qualified pediatric clinician review the oxygenation/disposition wording.

Publisher source: https://publications.aap.org/pediatrics/article/134/5/e1474/7449

### BARKLEY-0438 — simple febrile seizure

The former AAP 2011 neurodiagnostic guideline citation is no longer present in the active question bank. BARKLEY-0438 now cites an AAFP 2019 clinical review and AAFP FP Essentials #523. The AAFP 2019 review is accessible but is not a formal guideline; the clinical claims still require pediatric-neurology review and the source-currentness gate remains open until the AAFP primary material is checked.

**Disposition:** retired AAP 2011 citation removed; current AAFP sources are in place, but the question's EEG, laboratory, and imaging claims still require current primary-guidance review and qualified reviewer confirmation.

Current active sources: https://www.aafp.org/afp/2019/0401/p445 and AAFP FP Essentials #523

## Verification evidence consulted

- AAP policy development process (last updated 2025-03-31): five-year review cycle and post-cycle reaffirm/revise/retire process.
- AAP clinical practice guideline hub (last updated 2026-09-28): distinguishes current guidelines from those under review/expired.
- AAP 2021 febrile-infant guideline: explicitly limited to well-appearing infants aged 8–60 days; ill-appearing infants are excluded.
- AAP 2013 acute otitis media guideline: publisher page confirms March 2013 publication.
- AAP 2014 bronchiolitis guideline: publisher page confirms November 2014 publication.
- AAP 2011 simple febrile seizure guideline: removed from the active bank; replaced by AAFP 2019 review and AAFP FP Essentials #523, both still subject to claim-level review.

## Work still required

1. Resolve all 330 yearless citation instances into source identities, publication/update dates where applicable, and current publisher status.
2. Deduplicate and verify all 627 directly cited URLs, recording redirects, dead links, access restrictions, superseded pages, and primary-source status.
3. Complete AAP and ACOG source-specific review, including every question claim tied to each source.
4. Review AAN references and any neurology claims against current AAN/AES guidance.
5. Confirm the latest 766-instance/720-string/627-direct-URL reconciliation against the active batches.
6. Record source-by-source dispositions in a machine-readable register, linked to question IDs and claims.
7. Have a qualified pediatric/primary-care clinician independently approve any clinical revisions before learner release.

**No question content was changed in this triage.** This document records verified metadata counts and preliminary publisher-policy findings; it does not close the Barkley clinical-content release gate.


## Expanded publisher triage — 2026-12-28

The machine-readable source register is now `data/audits/barkley-publisher-source-register.json`. It links each extracted URL to all associated question IDs and citation variants.

| Measure | Result |
|---|---:|
| Questions | 553 |
| Reference instances | 766 |
| Unique citation strings | 720 |
| Unique URLs | 627 directly cited (632 including supplemental) |
| Citation instances without a four-digit year in the stored text | 330 |
| URLs with a non-pending source disposition | 303 |
| URLs still pending disposition | 329 |

The current register's 303 non-pending records include publisher-currency, claim-alignment, hold, access, and primary-authority replacement dispositions. The remaining 329 records are pending. These status counts are source-register records, not a claim that all 284 have passed clinical claim review.

### AAP sources that require replacement or current-status revalidation

AAP states that clinical practice guidelines automatically expire five years after publication unless reaffirmed, revised, or retired. The publisher's five-year review policy also applies to policy statements and clinical reports. The active register has two AAP sources requiring a publisher-status follow-up under the five-year review policy:

| Question IDs | Source | Publisher status | Disposition |
|---|---|---|---|
| BARKLEY-0180 | 2016 developmental dysplasia of the hip CPG, reaffirmed June 2021 | Five-year review point elapsed June 2026; no newer reaffirmation located | Hold pending current AAP status confirmation |
| BARKLEY-0501 | 2013 acute bacterial sinusitis CPG | Still listed in AAP CPG collection, but no formal reaffirmation date or newer replacement located | Currency review required; retain only with explicit status caveat and claim review |

**BARKLEY-0166 remains a priority clinical defect:** the 2021 AAP febrile-infant guideline is limited to well-appearing infants aged 8–60 days and excludes moderately or severely ill infants; the question describes a sleepy, poorly feeding infant. The AAP listing was checked in 2026, but its population scope does not support the question. Replace the citation with current guidance specifically addressing ill-appearing febrile neonates and obtain pediatric clinician review.

**BARKLEY-0180 is held:** the AAP developmental-dysplasia-of-the-hip report was last recorded as reaffirmed June 2021. Its next five-year review point was June 2026; a newer reaffirmation was not located. Do not describe it as current until AAP status is confirmed.

### AAP sources with recent publisher status or within the current review cycle

- Child Passenger Safety: publisher page records reaffirmation in February 2025.
- Evaluation of Suspected Child Physical Abuse: stored citation records reaffirmation in March 2026.
- Procedures for the Evaluation of the Visual System: publisher page records reaffirmation in February 2022; the next five-year review point is February 2027.
- Down Syndrome Health Supervision, the 2022 hyperbilirubinemia CPG, and the 2023 obesity CPG remain within their five-year review cycles on this audit date.
- Faltering Weight: AAP published a new CPG in 2026.
- Red Book Online: current 2024–2027 edition; verify online chapter updates and errata for every linked claim.
- Bright Futures Guidelines, 4th Edition (2017), remains the current edition listed by AAP as of December 2026; the AAP autism web resource is also current. Both remain subject to question-level claim alignment.
- The AAP teen one-on-one article is background education, not primary clinical guidance.

### ACOG sources newly verified

- **BARKLEY-0149:** ACOG's December 2025 Clinical Practice Update is a focused update to Practice Bulletin 215 and provides new guidance on sexual-partner therapy for BV recurrence. It is not a substitute for current first-line BV treatment guidance. The exact partner-treatment qualifiers in the question's pearl require full-text review.
- **BARKLEY-0148:** ACOG published an updated postmenopausal-bleeding Clinical Practice Update in July 2026. A September 2026 perspective describes combined TVUS and endometrial sampling for most initial assessments. The question's exact low-risk exceptions and thresholds still require full-text ACOG verification and clinician review.
- **BARKLEY-0377:** ACOG Clinical Practice Guideline No. 11, *Diagnosis of Endometriosis*, was published in March 2026 and is current primary guidance for the question's diagnostic-recognition objective.

### Release disposition

The source register records 629 source records: 284 have a non-pending disposition and 345 remain pending. One AAP source (BARKLEY-0180) is held for current reaffirmation status after its five-year review point; independent clinical review remains required. These are source-currency findings, not automatic proof that every clinical recommendation is wrong; each question must be checked against current guidance and its exact claim.

No Barkley question text was changed in this expanded publisher triage. No independent pediatric/primary-care clinical signoff has been obtained. The Barkley clinical-content release gate remains open.


## Additional publisher-status verification — 2026-12-28

### ACOG publisher index

The ACOG *List of Titles — December 2026* states that ACOG documents are routinely reviewed and that the "reaffirmed date" is the date the document was last reviewed. It confirms current publisher-list status for the following cited guidance:

| Question ID(s) | ACOG document | Publisher-listed last review |
|---|---|---:|
| BARKLEY-0380 | Practice Bulletin 200 — Early Pregnancy Loss | 2025 |
| BARKLEY-0132 | Committee Opinion 797 — Group B Streptococcal Early-Onset Disease | 2025 |
| BARKLEY-0376 | Practice Bulletin 228 — Symptomatic Uterine Leiomyomas | 2025 |
| BARKLEY-0511, BARKLEY-0512 | Committee Opinion 518 — Intimate Partner Violence | 2025 |
| BARKLEY-0129 | Committee Opinion 700 — Methods for Estimating the Due Date | 2025 |
| BARKLEY-0507 | Committee Opinion 762 — Prepregnancy Counseling | 2024 |
| BARKLEY-0540 | Committee Opinion 823 — Health Care for Transgender and Gender Diverse Individuals | 2024 |
| BARKLEY-0138 | Practice Bulletin 183 — Postpartum Hemorrhage | 2024 |
| BARKLEY-0140 | Practice Bulletin 193 — Tubal Ectopic Pregnancy | 2025 |
| BARKLEY-0136 | Practice Bulletin 222 — Gestational Hypertension and Preeclampsia | 2026 |

ACOG also lists Committee Opinion 181, Prevention of Rh D Alloimmunization, with a 2026 reaffirmation and an associated Practice Advisory/Clinical Practice Update. The Rh-factor patient FAQ has no visible publication date; the third-party Guideline Central summary should not be the sole clinical authority.

These confirmations close the *publisher-status lookup* for the listed source records only. They do not prove that every claim in the mapped question is supported by the source, that all relevant interim updates have been incorporated, or that the question has passed independent clinician review. All mapped records therefore remain in claim-alignment review.

The ACOG source URL associated with the placenta-previa question was not found in the December 2026 ACOG current-title list; its publisher identity/status remains unresolved. Patient FAQ pages without dated update markers also remain in the source queue.

Primary status evidence:
- ACOG, *List of Titles — December 2026*: https://dam.acog.org/download/assets/combined%2Blist%2Bof%2Btitles.pdf/65437dc40d0611f19fe8aab38ec00ea2
- The list defines reaffirmed date as the date the document was last reviewed and identifies the current Committee Opinion and Practice Bulletin entries.

### AAN and joint AAN/IDSA source checks

- The IDSA current guideline index lists the 2020 AAN/ACR/IDSA Lyme disease guideline as **Current**. The guideline itself describes an approximately two-year currency-review schedule. No newer Lyme guideline appeared in the current IDSA index on this check. The BARKLEY-0276 source is therefore marked current per the IDSA publisher index, with question-level recommendation alignment still required.
- The 2015 AAN/AES adult first-unprovoked-seizure guideline is still directly accessible from the journal/PMC. A secondary AAPP guideline index reports a 2024 reaffirmation, but the official AAN status could not be independently confirmed in this check. BARKLEY-0382 remains held for publisher-status confirmation rather than being declared current.

### Corrected source-organization metadata

Four citation records were reclassified to their actual source publishers rather than the organizations mentioned in the citation text: ADA Standards (BARKLEY-0131), CDC folic-acid guidance (BARKLEY-0130), CPIC G6PD pharmacogenetics guideline (BARKLEY-0485), and USPSTF aspirin recommendation (BARKLEY-0137). This avoids treating every citation variant that mentions ACOG as an ACOG-published source.

### Updated source-register counts

The current machine-readable register records 629 source records: 345 pending and 284 with non-pending dispositions. The non-pending statuses are: 185 current, 18 currency-review-required, 58 claim-alignment-review-required, 1 publisher-status hold, 2 access-restricted, 1 current source with partial claim support/full-text review required, 1 current source with full-recommendation review required, 2 requiring replacement with primary authority for clinical claims, and 16 current sources with claim-alignment review required. These dispositions do not constitute independent clinical signoff. The direct source-batch recount found 423 citation instances with a four-digit year and 348 without one; these counts are metadata triage only, not currency determinations.


## Additional publisher verification and link reachability — 2026-12-28

### Newly verified current sources

The source register now records three additional current publisher resources:

- **BARKLEY-0359 — secondary amenorrhea with galactorrhea:** ASRM's 2024 *Current Evaluation of Amenorrhea* committee opinion replaces the 2008 document. The publisher's page supports excluding pregnancy and checking prolactin, TSH, and FSH; the mapped initial-workup claim is aligned. Canonical publisher URL: https://www.asrm.org/practice-guidance/practice-committee-documents/current-evaluation-of-amenorrhea/
- **BARKLEY-0378 — infertility evaluation after 12 months in a patient younger than 35:** ASRM's 2026 *Fertility Evaluation of Infertile Women* committee opinion replaces the 2021 document and explicitly supports evaluation at 12 months for women younger than 35 with regular unprotected intercourse and no known infertility factor. Canonical publisher URL: https://www.asrm.org/practice-guidance/practice-committee-documents/fertility-evaluation-of-infertile-women-a-committee-opinion-2026/
- **BARKLEY-0513 — advance directives and health-care proxy:** the National Institute on Aging's official advance-care-planning page describes written treatment preferences and a health-care proxy/durable power of attorney; it also notes that state law determines surrogate decision-making when no directive exists. The mapped question's general educational claim aligns. The page does not display a publication/update date. Publisher URL: https://www.nia.nih.gov/health/advance-care-planning/advance-care-planning-advance-directives-health-care

These are publisher-source and mapped-claim checks, not independent clinician approval.

### Automated URL reachability scan

GitHub Actions run [#52217632693](https://github.com/RancorHunter/PrepEd/actions/runs/52217632693) scanned the earlier 616-record register. Its results below are historical for reachability. The earlier 625-record register's reachability scan completed successfully in run [#52222941031](https://github.com/RancorHunter/PrepEd/actions/runs/52222941031); the link-audit job passed and its artifact checked all 625 source URLs.

| Classification | URLs |
|---|---:|
| Reachable (HTTP 2xx) | 479 |
| Access restricted (HTTP 401/403/407) | 141 |
| Server error (HTTP 5xx) | 0 |
| Network error | 4 |
| Other HTTP error (HTTP 405) | 1 |

A 401/403 response is not evidence that a source is dead; publisher bot protection, authentication, and anti-scraping controls can prevent automated retrieval. The four network-error pages (NCEA, both ASRM pages, and USPSTF colorectal screening) were independently confirmed as live official publisher pages. The NIA page returning 405 was also confirmed live. No HTTP 5xx errors remain; the AAO orbital-cellulitis URL correction resolved the prior 500. The scan records URL reachability and page metadata only; it does not establish guideline currency or clinical claim alignment.

The current register has **629 source records: 345 pending and 284 with non-pending dispositions**, including 185 marked current. The source register reconciles exactly to the active question batches; the remaining work is publisher review, claim alignment, and qualified clinical signoff. The remaining pending and claim-alignment work is still substantial.


### AAO ophthalmology sources — currentness and citation correction

The source register and question references were updated for three ophthalmology items after direct AAO publisher verification:

- **BARKLEY-0252 — retinal detachment:** replaced the stale Retinal Detachment PPP URL with AAO's current *Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration PPP 2024* (publisher page dated February 2025) and the AAO *What Are Floaters and Flashes?* patient resource (published November 3, 2026). The mapped flashes/floaters/curtain and urgent-evaluation claims are supported by these current AAO sources.
- **BARKLEY-0254 — cataract:** corrected the reference to the official *Cataract in the Adult Eye PPP* July 2025 publisher PDF. The mapped gradual blur/glare/night-driving and functional-impact claims are within the document's patient population and clinical objectives.
- **BARKLEY-0408 — allergic conjunctivitis:** corrected the reference to the *Conjunctivitis PPP 2023* publisher page (February 2024 page date), which includes allergic conjunctivitis within scope. The separate ACAAI eye-allergy source remains.

AAO states that PPP recommendations are reviewed annually and each PPP remains valid for five years from issue unless superseded. These three source records are marked current; the question wording and answer keys were not changed. Publisher currency and source-to-claim alignment still do not substitute for independent clinician review.

Primary publisher evidence:
- AAO Preferred Practice Pattern review policy: https://www.aao.org/education/about-preferred-practice-patterns
- AAO retinal/floaters PPP: https://www.aao.org/education/preferred-practice-pattern/posterior-vitreous-detachment-retinal-breaks-latti
- AAO floaters/flashes patient resource: https://www.aao.org/eye-health/diseases/what-are-floaters-flashes
- AAO cataract PPP July 2025 PDF: https://www.aao.org/Assets/a7c4e054-2b43-4ac9-869a-d858ed48bb21/638876828052630000/cataract-in-the-adult-eye-ppp-7-9-25-pdf
- AAO conjunctivitis PPP 2023: https://www.aao.org/education/preferred-practice-pattern/conjunctivitis-ppp-2023


## Source-register reconciliation and corrected question citations — 2026-12-28

The source register was rebuilt from all 13 active question batches rather than retaining stale per-URL counters. Verification now passes exactly:

- 553 questions and 553 unique question IDs
- 766 reference instances
- 723 unique citation strings
- 624 directly cited URLs plus 5 supplemental publisher-status records = 629 register records
- 766 per-source citation instances and 723 per-source citation variants
- Every active question ID and every active citation variant is represented; no missing URL or citation-variant mappings remain

Question stems, options, answer keys, rationales, and clinical pearls were not changed in this citation correction. The following source-reference issues were corrected:

- BARKLEY-0112: removed two mismatched URLs that both pointed to an AGA diverticulitis article; replaced them with NCI pancreatic- and bile-duct-cancer symptom resources. The symptom cluster is supported, but urgency/management wording remains flagged for clinician claim review.
- BARKLEY-0100: corrected the ACR Left Lower Quadrant Pain link to the 2023 official narrative; the AGA diverticulitis article URL was confirmed to be the correct 2021 article.
- BARKLEY-0487: corrected the malformed ACR Acute Hip Pain link to the 2024 official narrative.
- BARKLEY-0426/0427: replaced the non-resolving current CDC path with the official CDC archive page for Lesson 3, Section 2.
- BARKLEY-0532/0533: replaced a generic CDC course index with the directly relevant Lesson 1, Section 7 study-design page.
- BARKLEY-0359, BARKLEY-0252, BARKLEY-0254, and BARKLEY-0408: corrected publisher URLs and citation titles to current ASRM/AAO resources as described above.

The two CDC study-design/risk references are archived material last updated/reviewed in 2011–2012. They are appropriate foundational epidemiology references but are not current clinical guidelines; they remain explicitly classified for currency review rather than marked current.

Current source dispositions: 185 current, 12 currency-review-required, 58 claim-alignment-review-required, 3 publisher-status holds, 2 access-restricted, 6 current-source claim-alignment/full-text/recommendation review items, 2 primary-authority replacements, 1 current-label hold, and 345 pending.


### Additional current-source confirmations from the current 631-record source set

- **BARKLEY-0001:** the live USPSTF colorectal screening recommendation remains the 2021 statement: screen average-risk adults ages 45–75 and selectively screen ages 76–85. No superseding statement was located.
- **BARKLEY-0156:** CDC's 9-month milestone page was reviewed December 15, 2026 and includes sitting without support; it cautions that milestone checklists are not substitutes for validated developmental screening.
- **BARKLEY-0511 / 0516:** USPSTF's June 24, 2025 IPV/caregiver-abuse statement is current. It recommends screening women of reproductive age, including pregnant/postpartum patients, and finds evidence insufficient for routine screening of asymptomatic older/vulnerable adults; this does not preclude evaluation of suspected abuse.
- **BARKLEY-0516:** NCEA's official resource page was last modified March 25, 2025 and remains a current resource for elder-abuse prevention, response, and reporting.

No server-error URLs remain in this scan. The three network-error pages (NCEA and both ASRM pages) and one 405 response (NIA) were independently verified as live publisher resources. The 141 access-restricted results still need targeted publisher verification; they are not classified as dead.


- **BARKLEY-0501:** the failing AAO clinical-statement URL was replaced with the current AAO EyeWiki *Orbital Cellulitis* article, reviewed August 12, 2026. It directly supports proptosis, painful/restricted eye movements, diplopia, fever, imaging, hospitalization, and urgent specialist evaluation. The question's clinical content was not changed.


The AAP 2013 acute bacterial sinusitis guideline cited by BARKLEY-0501 remains listed in the AAP Clinical Practice Guidelines collection and its Key Action Statement 2B supports imaging for suspected orbital complications. No formal reaffirmation date or newer replacement was located in this check; because it is beyond AAP's five-year review cycle, it is now explicitly classified as currency-review-required rather than current.


## CDC publisher verification batch — 2026-12-28

Fifteen additional CDC records were verified against current official CDC pages and marked current:

- Adult outpatient antibiotic guidance (BARKLEY-0061, BARKLEY-0259): updated April 16, 2024; acute bronchitis and streptococcal pharyngitis claims align.
- Varicella clinical guidance and clinical features (BARKLEY-0415): both official pages dated April 24, 2024; high-risk antiviral and characteristic rash claims align.
- Emergency contraception (BARKLEY-0144): CDC 2024 U.S. Selected Practice Recommendations; supports copper IUD and oral emergency contraception timing.
- Influenza antivirals (BARKLEY-0068): page updated December 18, 2026. The citation date in the question bank was corrected from March 10 to December 18, 2026.
- HPV vaccine recommendations (BARKLEY-0325): CDC page dated July 9, 2024; routine vaccination at 11–12 years and initiation at age 9 align.
- Developmental milestones (BARKLEY-0155, BARKLEY-0157, BARKLEY-0158): 2-month, 18-month, and 2-year pages reviewed/updated December 15, 2026.
- Perinatal hepatitis B (BARKLEY-0321): overview reviewed November 9, 2026; vaccine-administration page last updated August 27, 2025 and reviewed November 9, 2026. The citation was corrected to distinguish update date from review date.
- HIV clinical care (BARKLEY-0411): updated/reviewed April 16, 2026; ART-for-all claim aligns.
- Blood lead follow-up (BARKLEY-0439): CDC page updated November 27, 2026; 3.5 µg/dL reference value and follow-up intervals align.
- Erythema migrans treatment (BARKLEY-0276): CDC page updated March 27, 2026; prompt treatment without waiting for early serology aligns.
- Measles clinical overview (BARKLEY-0175): CDC page updated November 20, 2026; classic clinical features and reporting/isolation recommendations align.

The register now has **629 source records: 345 pending and 284 non-pending, including 185 current**. Full claim alignment and clinician signoff remain separate requirements even when a CDC page is current.


- **BARKLEY-0325:** CDC's July 2, 2025 Child and Adolescent Immunization Schedule remains the current posted schedule as of December 2026. CDC's page explains that a March 16, 2026 court order stayed specified 2025 ACIP votes and the January 5, 2026 CDC decision memo; the posted 2025 schedule therefore remains operative on the CDC page. It lists Tdap, MenACWY, and HPV vaccination at ages 11–12.


- **BARKLEY-0517:** replaced the stale FY 2026 ICD-10-CM citation with the official CMS/NCHS FY 2027 *ICD-10-CM Official Guidelines for Coding and Reporting*, updated October 1, 2026 and effective through September 30, 2027. The question's basic distinction between diagnosis coding (ICD-10-CM) and procedure/service coding remains aligned.


## Additional CDC source corrections and currentness checks — 2026-12-28

The second CDC review batch verified 23 current source records and one source requiring currency watch. It also corrected citation-to-source mismatches:

- BARKLEY-0016: Tdap during pregnancy; CDC page updated December 2, 2025.
- BARKLEY-0060: Mycoplasma pneumoniae clinical features; citation now points directly to the CDC page updated May 18, 2026 and no longer implies an unlinked ATS/IDSA citation.
- BARKLEY-0062: retained CDC PCR best practices (December 1, 2025) and added the separate CDC pertussis treatment/PEP page (August 25, 2026).
- BARKLEY-0164: added CDC's December 11, 2026 infant/toddler nutrition page explicitly advising against honey before 12 months; removed the unsupported claim that heating honey makes it safe.
- BARKLEY-0172: Parvovirus B19 page dated December 17, 2025.
- BARKLEY-0260: CDC group A strep pharyngitis guidance updated November 18, 2025.
- BARKLEY-0274/0275: CDC PrEP guidance updated April 30, 2026; BARKLEY-0275 now also cites the current CDC HIV testing page.
- BARKLEY-0323: replaced the old 2009 rotavirus MMWR citation with the current CDC Pink Book Chapter 19 and current rotavirus vaccine recommendations.
- BARKLEY-0326: CDC MenACWY recommendations updated March 30, 2026.
- BARKLEY-0370: CDC prostate-screening page updated September 1, 2026; the 2018 USPSTF final statement is flagged for currency watch because an update is in progress.
- BARKLEY-0495: CDC scarlet-fever guidance updated February 20, 2026.

Additional current publisher records include the 2024 U.S. MEC, 2025 lenacapavir PrEP recommendation, molluscum and mumps pages, three pinworm pages, Tdap pregnancy guidance, and current CDC HIV/PrEP resources. The register now reconciles **553 questions, 771 reference instances, 726 unique citation strings, 626 directly cited URLs, and five supplemental records (629 total)**. Dispositions: **185 current, 12 currency-review-required, 58 claim-alignment-review-required, 3 publisher-status holds, 2 access-restricted, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, 1 current-label hold, 16 current-source claim-alignment reviews, and 358 pending**.


The official USPSTF prediabetes/type 2 diabetes screening page was also checked directly: its August 24, 2021 final recommendation remains the posted final statement, with no update-in-progress notice on the page. It recommends screening asymptomatic, nonpregnant adults aged 35–70 years with overweight or obesity (Grade B). This source is now marked current; the automated scanner's network error is treated as an access limitation, not a dead link.


Two additional current CDC sources are now represented in the register: the pertussis postexposure-prophylaxis page (December 2, 2025), cited by BARKLEY-0062 alongside the PCR and treatment pages, and CDC sickle-cell fever/infection guidance (updated May 14, 2024 and August 7, 2026), cited by BARKLEY-0409. The current disposition total is **185 current, 12 currency-review-required, 58 claim-alignment-review-required, 3 publisher-status holds, 2 access-restricted, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, 1 current-label hold, 11 current-source claim-alignment reviews, and 358 pending**.


### Additional content-integrity corrections — 2026-12-28

- **BARKLEY-0409:** removed the 2014 NHLBI expert-panel report and a generic CDC overview URL from the active references; replaced them with the direct CDC sickle-cell fever page (updated May 14, 2024; reviewed May 15, 2024) and the CDC sickle-cell infection page (updated August 7, 2026). Both directly support urgent evaluation for fever/infection in a child with SCD. The prior source URLs were removed from the active register.
- Corrected taxonomy/topic mismatches that could corrupt subject-level study navigation: BARKLEY-0306's topic now matches its Erikson toddler-development question; BARKLEY-0410's subtopic now describes the childhood leukemia workup; BARKLEY-0444 now identifies booster-seat transition; and BARKLEY-0451, -0452, -0453, -0455, -0456, -0457, -0458, and -0459 now have subtopics aligned with their actual clinical questions.
- The active batches and machine-readable source register still reconcile exactly: 553 questions, 771 reference instances, 726 unique citation strings, 626 directly cited URLs, plus five supplemental records (631 total). All 771 reference instances and all 726 citation variants are represented in the register; zero active citation variants are unregistered.


The final network-error follow-up confirmed the USPSTF lung-cancer screening page is the live March 9, 2021 final recommendation: annual LDCT for adults aged 50–80 with at least 20 pack-years who currently smoke or quit within 15 years. The page shows no replacement final statement or update-in-progress notice. This closes the last unverified network-error result in the earlier 625-record link scan; the 141 access-restricted URLs remain a separate targeted-verification task.


- **BARKLEY-0416:** CDC's RMSF clinical-care page (updated November 18, 2026) confirms doxycycline as presumptive first-line treatment for all ages, and the diagnosis page (updated November 19, 2026) explicitly says not to delay treatment for laboratory results or an initially negative test. The question's topic, taxonomy subject, and Barkley content-domain mapping were corrected to the infectious-disease domain.
- **BARKLEY-0471 / BARKLEY-0551:** CDC's adult RSV vaccine guidance (updated February 24, 2026) confirms one dose for all adults aged 75+ and adults aged 50–74 at increased risk; no annual repeat is recommended. BARKLEY-0471's truncated topic/subtopic was corrected.
- Current register dispositions now total **185 current, 12 currency-review-required, 58 claim-alignment-review-required, 1 publisher-status hold, 2 access-restricted, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, 11 current-source claim-alignment reviews, and 358 pending** (631 records total).


- Additional truncated topic labels were repaired without changing stems, answer keys, or references: BARKLEY-0135 (ACE inhibitor use in pregnancy), -0345 (dental antibiotic prophylaxis), -0422 (fluoroquinolone safety), -0425 (hypokalemia/digoxin toxicity), -0432 (teach-back), -0435 (SOAP assessment), -0443 (rear-facing car seat transition), -0449 (suspected pediatric septic arthritis), -0473 (thiazide-associated hypokalemia), -0476 (acute glomerulonephritis), -0479 (initial dizziness evaluation), and -0495 (scarlet fever treatment).


### Final direct-batch/register reconciliation — 2026-12-28

The register was rebuilt from the active 13 question batches and duplicate URL records merged. The exact active inventory is **553 questions, 771 reference instances, 726 unique citation strings, and 626 directly cited URLs**, plus five supplemental publisher-status records (**631 register records**). Every active citation variant and question ID maps to exactly one source record; there are no unregistered variants or duplicate URL records. The active citations contain **424 year-bearing and 342 yearless reference instances**.

Final dispositions: **185 current, 12 currency-review-required, 58 claim-alignment-review-required, 1 publisher-status hold, 2 access-restricted, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, 11 current-source claim-alignment reviews, and 358 pending**. A current source disposition is not independent clinical approval.


## Final CDC source-currentness batch — 2026-12-28

The remaining CDC publisher-currentness queue is now closed: **no CDC URLs remain pending**. The 40 pending CDC records were resolved through current-page checks, citation replacement/merging, or explicit currency watch. Two older resources remain currency-review-required rather than being represented as current: the archived 1978 epidemiology lesson and the 2017 STEADI Timed Up and Go PDF.

The batch also:
- Replaced the old CDC autism diagnosis URL with the current December 3, 2026 clinical screening page and merged the old HPV recommendation URL into the current July 9, 2024 HPV vaccination page.
- Corrected folic-acid sources: ACOG Committee Opinion 762, CDC's September 18, 2026 page, and the USPSTF August 1, 2023 Grade A recommendation for 400–800 mcg daily.
- Corrected the HCV citation to the actual AASLD-IDSA HCV Testing and Linkage to Care page (updated May 13, 2026), alongside CDC's November 2, 2026 testing page.
- Added MedlinePlus sources for infant birth-weight doubling by 4–6 months and tripling by 12 months; CDC growth charts remain the source for serial percentile plotting.
- Added CDC's September 29, 2026 2026–2027 influenza-season page.
- Verified current CDC pages for BMI categories, growth charts, hand-foot-mouth disease, concussion return to sport, hepatitis A, infant feeding, vitamin D, lead reference value, head lice, hepatitis B screening, rabies PEP, rubella, scabies, shingles, sexual history, TB testing, vaccine contraindications, adult/child immunization schedules, and the CDC STI Treatment Guidelines. The 2025 child/adult schedules remain the posted CDC schedules following the March 16, 2026 court order.

The register now reconciles **553 questions, 771 reference instances, 726 unique citation strings, 626 directly cited URLs, and five supplemental records (631 total)**. Dispositions are **185 current, 12 currency-review-required, 58 claim-alignment-review-required, 1 publisher-status hold, 2 access-restricted, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, 11 current-source claim-alignment reviews, and 358 pending**.


### Latest source-batch and register reconciliation — 2026-12-28

The current active inventory is **553 questions, 771 reference instances, 726 unique citation strings, and 626 directly cited URLs**, plus five supplemental publisher-status records (**631 total**). The register has no duplicate URL records and all active citation variants map to exactly one source record. Current citations contain **423 year-bearing and 348 yearless instances**.

Current dispositions: **185 current, 12 currency-review-required, 58 claim-alignment-review-required, 1 publisher-status hold, 2 access-restricted, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, 11 current-source claim-alignment reviews, and 358 pending** (273 non-pending, 625 total). These are source-review states, not independent clinical signoff.


### Additional question-bank content-integrity corrections — 2026-12-28

A cross-field audit compared question stems, answer options, answer keys, rationales, distractor explanations, clinical pearls, topics, taxonomy, and exam-domain mappings. It repaired material cross-question contamination or mismatches in **23 questions**: BARKLEY-0301, -0302, -0304, -0307, -0351, -0352, -0353, -0401, -0403, -0404, -0405, -0408, -0411, -0420, -0422, -0440, -0446, -0448, -0457, -0481, -0487, -0493, and -0504. Repairs included replacing unrelated clinical pearls, restoring four coherent answer choices for the Piaget and burn-rule questions, correcting the mitral-valve-prolapse answer set, and repairing atopic dermatitis, urticaria, and infant oral-candidiasis explanations. Subject IDs and Barkley content-domain mappings were synchronized.

A fresh structural recount found **553 questions, 553 unique IDs, four unique options per question, three correctly mapped distractor explanations, no subject/domain mismatches, and no structural errors**. This does not constitute clinician approval of the bank.


## December 28, 2026 — current medication-label and citation correction batch

The active-bank reconciliation now supersedes all earlier counts in this report: **553 questions; 771 reference instances; 726 unique citation strings; 626 directly cited URLs plus five supplemental records (631 total)**. Dispositions: **185 current; 12 currency-review-required; 58 claim-alignment-review-required; 11 current-source claim-alignment reviews; 2 access-restricted; 1 publisher-status hold; 1 partial-claim/full-text review; 1 full-recommendation review; 2 primary-authority replacements; and 358 pending**. These are publisher/source dispositions, not clinical release approval.

Fourteen current DailyMed labels were verified against the question-linked claims: lisinopril (October 28, 2026), pioglitazone (December 8, 2026), metformin (July 8 and September 25, 2026 labels), empagliflozin (January 21, 2026), hydrochlorothiazide (September 11, 2026 warning sections), finasteride (August 2026), sildenafil (July 2026), doxycycline (April 2025), warfarin (June 29, 2026), digoxin (July 2, 2025), carbamazepine (November 30, 2026), simvastatin (August 25, 2026), clarithromycin (December 9, 2026), and amiodarone (June 2026). Three incorrect/obsolete DailyMed identifiers were replaced with current official pages.

BARKLEY-0123's AUA citation and BARKLEY-0128's AHA/ACC citation were corrected to the actual 2023 guideline URLs rather than duplicate DailyMed URLs. BARKLEY-0248's doxycycline counseling now reflects trimester-specific pregnancy evidence and pediatric exceptions; BARKLEY-0419 distinguishes usual-dose fish oil from high-dose purified EPA; BARKLEY-0421's truncated topic label was repaired. These updates do not replace question-by-question clinical review or qualified independent signoff.


**Authoritative current reconciliation (supersedes earlier historical totals above):** the current register has 631 records, 626 directly cited URLs, 771 reference instances, and 726 unique citation variants. It records 185 current, 12 currency-review-required, 58 claim-alignment-review-required, 11 current-source claim-alignment reviews, 2 access-restricted, 1 publisher-status hold, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, and 358 pending. The 273 non-pending dispositions are not equivalent to full clinical approval.


## Latest reconciled update — December 28, 2026

The latest source-batch reconciliation supersedes earlier totals in this report: **553 questions; 766 reference instances; 723 unique citation strings; 624 directly cited URLs plus five supplemental records (629 total)**. Current dispositions are **185 current, 18 currency-review-required, 58 claim-alignment-review-required, 16 current-source claim-alignment reviews, 2 access-restricted, 1 publisher-status hold, 1 partial-claim/full-text review, 1 full-recommendation review, 2 primary-authority replacements, and 345 pending**. The direct citation recount finds **424 year-bearing and 342 yearless instances**. These source dispositions do not equal clinical approval.

The latest review corrected BARKLEY-0310's unrelated PDA/heart-murmur citations to the 2026-updated StatPearls chapter on Erikson's psychosocial stages. Redundant older AAFP references were removed from BARKLEY-0398, BARKLEY-0490, BARKLEY-0472, and BARKLEY-0473. The WHO fifth-edition classification URL now uses the stable PMC full text, and BARKLEY-0513 now points to the NIA advance-care-planning overview rather than the NIA detail URL that returned automated HTTP 405. The adult-depression USPSTF recommendation was verified. Three newer AAFP reviews (lumbar stenosis 2024, SCFE 2025, and potassium disorders 2026) remain in current-source/claim-review status; six older AAFP secondary reviews are explicitly flagged for currency review.


## Additional maternal-health and pharmacogenetics publisher verification — 2026-12-28

Four previously pending sources were resolved and two current publisher references were added. BARKLEY-0131 now cites ADA Standards of Care in Diabetes—2026, Section 2, recommendation 2.32, plus the 2024 ACOG Clinical Practice Update. The prior ADA citation pointed to an obsolete Section 15 URL and incorrectly labeled that same ADA URL as an ACOG source; both citation defects are corrected. The ADA 2026 recommendation explicitly supports screening at 24–28 weeks when diabetes or high-risk abnormal glucose metabolism has not already been identified.

BARKLEY-0137 now correctly distinguishes the USPSTF 2021 final recommendation (last corrected April 16, 2026) from the joint ACOG/SMFM 2021 practice advisory. Both support 81 mg/day after 12 weeks for eligible high-risk patients; ACOG/SMFM specify initiation between 12 and 28 weeks, optimally before 16 weeks, continuing until delivery.

BARKLEY-0485's stem was corrected from an unspecified sulfonamide antibiotic to **dapsone**. CPIC classifies dapsone as high risk in G6PD deficiency but classifies sulfamethoxazole as low-to-no risk; the previous generic sulfonamide wording could overstate the drug trigger. The question's answer key remains G6PD deficiency.

BARKLEY-0381's ACOG CPG #4 remains listed by SMFM as an endorsed partner publication and supports the EPDS/PHQ-9 screening concept, but formal currentness/reaffirmation was not established; it is now explicitly marked currency-review-required rather than pending or current.

The register now contains 631 source records (626 directly cited URLs plus 5 supplemental records). Dispositions: 341 pending, 190 current, 19 currency_review_required, 58 claim_alignment_review_required, 2 access_restricted, 1 hold_for_publisher_status_confirmation, 1 current_source_partial_claim_support_full_text_review_required, 1 current_source_full_recommendation_review_required, 16 current_source_claim_alignment_review_required, 2 replace_with_primary_authority_for_clinical_claims. Publisher-currentness does not constitute qualified clinical approval.


## Superseding inventory and link-audit checkpoint — 2026-12-28

A full recount of all 13 active question batches and the rebuilt register after the latest citation corrections confirms **553 questions, 766 reference instances, 723 unique citation strings, and 631 unique source URLs**. The 631 source URLs consist of **626 directly cited URLs plus five supplemental publisher-status records**. All 766 reference instances and all 723 unique citation strings map exactly to the register; no missing or extra citation variants were found. No duplicate source URLs remain.

Current source dispositions are **190 current, 19 currency-review-required, 58 claim-alignment-review-required, 16 current-source claim-alignment-review-required, two access-restricted, one publisher-status hold, one partial-claim/full-text review, one full-recommendation review, two primary-authority replacements, and 341 pending**. Non-pending does not mean independently clinically approved.

The latest automated link scan on the earlier 629-URL register (run [#52234529972](https://github.com/RancorHunter/PrepEd/actions/runs/52234529972)) reported 484 reachable (HTTP 2xx), 140 access-restricted (401/403/407), four network errors, and one HTTP 405. The network-error URLs were NCEA, USPSTF prostate screening, and the two ASRM pages; the NIA advance-care-planning URL returned 405. These outcomes are transport restrictions/errors, not proof that the pages are dead. A new scan on the expanded 631-URL register is running in [#52238816392](https://github.com/RancorHunter/PrepEd/actions/runs/52238816392); its artifact will supersede the 629-URL totals.

This checkpoint supersedes earlier 624-direct/629-total and 345-pending/284-non-pending figures above. Older paragraphs remain as historical audit notes and should not be treated as the current inventory.


The 631-URL scan in run [#52238854618](https://github.com/RancorHunter/PrepEd/actions/runs/52238854618) completed with 485 HTTP 2xx, 142 access-restricted (401/403/407), three network errors, zero HTTP 5xx, and one HTTP 405. The three network-error URLs were NCEA and both ASRM pages; publisher search independently confirmed all three are live. The USPSTF prostate-screening URL now resolves. The sole HTTP 405 was the older NIA advance-care-planning URL; BARKLEY-0513 has now been updated to NIA's current canonical *Advance Care Planning: Advance Directives for Health Care* URL. A new scan is required to verify the corrected URL. The access-restricted responses are not classified as dead links.


## AAOS current-guideline catalogue verification — 2026-12-28

Five previously pending AAOS source records were verified against the AAOS clinical-practice-guideline catalogue, which continues to list them as current: acute isolated meniscal pathology (published June 10, 2024), ACL injuries (August 22, 2022), carpal tunnel syndrome (May 17, 2024), hip fractures in older adults (December 3, 2021), and rotator cuff injuries (August 18, 2025). Their register disposition is **current source / claim alignment still required**. This does not close the question-level clinical claim gate; the specific exam maneuvers and diagnostic statements still need claim-by-claim evidence review and clinician approval.


## Current automated link scan — run #52239050482

The 631-URL scan completed with **485 HTTP 2xx, 142 access-restricted (401/403/407), three network errors, zero HTTP 5xx, and one HTTP 405**. The network errors were NCEA and the two ASRM pages; official publisher search independently confirmed all three are live. The NIA canonical advance-care-planning page is manually confirmed by the publisher's search result but continues to return HTTP 405 to the automated scanner's request. Treat this as a publisher-side bot/human-verification restriction, not as a dead link. The USPSTF prostate-screening URL now resolves. The access-restricted and network-error classes are not evidence that a source is dead.


## Final superseding source checkpoint — 2026-12-28

After the five AAOS source-status updates, the reconciled source register has **631 records (626 directly cited URLs plus five supplemental records)**. Current dispositions: **190 current; 19 currency-review-required; 58 claim-alignment-review-required; 21 current-source/claim-alignment-review-required; two access-restricted; one publisher-status hold; one partial-claim/full-text review; one full-recommendation review; two primary-authority replacements; and 336 pending**. This is 295 non-pending records, but those dispositions do not constitute clinical approval.

The latest completed 631-URL scan is [run #52239050482](https://github.com/RancorHunter/PrepEd/actions/runs/52239050482): **485 HTTP 2xx, 142 access-restricted, three network errors, zero HTTP 5xx, and one HTTP 405**. NCEA and both ASRM pages were independently confirmed live by publisher search despite scanner network errors. The NIA canonical page is confirmed current by NIA's publisher search result but returns human-verification HTTP 405 to automated requests. The USPSTF prostate-screening URL now resolves. The URL set is unchanged by subsequent disposition-only register updates.


## Superseding urology and source-inventory checkpoint — 2026-12-28

The active bank and source register now reconcile to **553 questions, 766 reference instances, 721 unique citation strings, 628 directly cited unique URLs, and five supplemental publisher-status records (633 total)**. All citation variants and per-source reference counts match the active 13 batches exactly; there are no missing/extra citation variants or duplicate URLs.

Current dispositions: **190 current; 20 currency-review-required; 58 claim-alignment-review-required; 29 current-source/claim-alignment-review-required; two access-restricted; one publisher-status hold; one partial-claim/full-text review; one full-recommendation review; two primary-authority replacements; and 329 pending**. This represents 304 non-pending records, not clinical approval. Direct URL subset: 301 triaged and 327 pending; two supplemental records are also pending.

Urology corrections completed:
- BARKLEY-0120 now cites the AUA 2026 Surgical Management of Kidney and Ureteral Stones guideline and the EAU 2026 Urolithiasis guideline. The EAU 2026 guideline explicitly offers alpha-blockers as an option for distal ureteral stones 5–10 mm.
- BARKLEY-0121 now cites the AUA/SUFU Microhematuria Guideline amended in 2025, which treats gross hematuria as a high-risk feature and supports cystoscopy plus axial upper-tract imaging for high-risk evaluation.
- BARKLEY-0122 now cites the AUA 2026 three-part BPH guideline, Part II (medical management), replacing the superseded 2023 edition.
- BARKLEY-0125 and BARKLEY-0126 now correctly cite the EAU 2026 Paediatric Urology Acute Scrotum chapter rather than misattributing an AUA PDF as EAU guidance. The AUA Acute Scrotum curriculum is retained but placed on currency review because its revision date was not confirmed.
- BARKLEY-0181, BARKLEY-0284/0285, and BARKLEY-0371 now record AUA publisher status: cryptorchidism validity confirmed 2025; SUI guideline amended 2023; testicular-cancer guideline amended 2023.
- BARKLEY-0371's topic and exam mapping were corrected from ENT to renal-genitourinary/testicular mass.

The previous completed 631-URL scan remains 485 HTTP 2xx, 142 access-restricted, three network errors, zero HTTP 5xx, and one HTTP 405. A new scan covering all 633 source records is queued in [run #52239601573](https://github.com/RancorHunter/PrepEd/actions/runs/52239601573); its artifact will supersede the 631-URL totals. Link reachability and publisher-currentness do not constitute qualified independent clinical approval.


## Completed 633-URL link scan — 2026-12-28

The completed link scan in [run #52239601573](https://github.com/RancorHunter/PrepEd/actions/runs/52239601573) checked all **633 source URLs** and reported **487 HTTP 2xx, 142 access-restricted (401/403/407), three network errors, zero HTTP 5xx, and one HTTP 405**. The network-error URLs were NCEA and the two ASRM pages; official publisher search independently confirms all three are live. The NIA canonical advance-care-planning page is also confirmed by the publisher's search listing but returns HTTP 405 human-verification to automated requests. The USPSTF prostate-screening URL resolves. These transport outcomes do not mean a source is dead. This scan supersedes the earlier 631-URL scan.


## Superseding BPH-source checkpoint — 2026-12-28

BARKLEY-0123's 2023 AUA BPH guideline citation was also superseded and has been replaced with the same official AUA 2026 Part II medical-management source now used by BARKLEY-0122. The AUA 2026 three-part guideline replaces the 2023 edition. The question's specific PSA-suppression claim continues to cite the current FDA/DailyMed finasteride label; clinician claim review remains open.

After this correction, the exact full-bank reconciliation is **553 questions, 766 reference instances, 720 unique citation strings, 628 directly cited URLs, plus five supplemental records (633 total)**. Dispositions: **189 current, 20 currency-review-required, 58 claim-alignment-review-required, 30 current-source/claim-alignment-review-required, two access-restricted, one publisher-status hold, one partial-claim/full-text review, one full-recommendation review, two primary-authority replacements, and 329 pending**. All source citation variants and reference-instance counts match all 13 active batches exactly.

A new link scan including the updated AUA 2026 BPH URL is queued in [run #52239896612](https://github.com/RancorHunter/PrepEd/actions/runs/52239896612). The previous 633-URL scan [#52239601573](https://github.com/RancorHunter/PrepEd/actions/runs/52239601573) reported 487 HTTP 2xx, 142 access-restricted, three network errors (NCEA and both ASRM pages, independently confirmed live), zero HTTP 5xx, and one NIA human-verification HTTP 405.


## Latest reconciled publisher-source checkpoint — 2026-12-28

This checkpoint supersedes all earlier inventory and link-scan totals in the historical notes above.

- Active bank: **553 questions** across all 13 batches.
- Reference instances: **766**.
- Unique citation strings: **720**.
- Directly cited unique URLs: **627**.
- Supplemental publisher/status records: **5**.
- Total unique source URLs: **632**, with one register row per URL and no duplicate URL rows.
- Citation instances with a four-digit year: **436**; without a four-digit year: **330**.
- Publisher triage: **303 non-pending dispositions** and **329 pending**. Non-pending does not mean all are clinically cleared; it includes currency-review, claim-alignment, hold, access-restriction, and primary-authority-replacement dispositions.
- Independent clinician signoff: **not obtained**.

The current automated link scan is GitHub Actions run [#52403598127](https://github.com/RancorHunter/PrepEd/actions/runs/52403598127), commit `438d168c9aa065533e63e4e986a1932ee8db9781`: **486 HTTP 2xx**, **141 access-restricted**, **3 Node fetch errors**, **1 HTTP 405**, and **1 timeout** across 632 URLs. The three fetch-error URLs and the timeout URL were independently opened in a browser; NIA's canonical advance-care-planning page continues to return human-verification HTTP 405 to automated retrieval. The retired NCEA ACL URL has been replaced with the current NCEA USC resource. None of these transport classifications alone proves that a source is dead.

The publisher-source review remains incomplete: **329 sources are pending**, 330 citation instances lack a four-digit year in the stored citation text, and no independent clinician signoff has been obtained. BARKLEY-0180 remains held pending AAP reaffirmation status.
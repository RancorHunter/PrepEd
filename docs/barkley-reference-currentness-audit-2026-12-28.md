# Barkley reference currency triage — 2026-12-28

**Scope:** read-only review of the 553-question Barkley source bank on `feat/preped-ios-native-foundation`.  
**Purpose:** quantify missing citation-date metadata and record initial publisher-level findings.  
**Status:** preliminary triage; not a complete 609-URL publisher audit or independent clinical signoff.

## Reconciled reference inventory

A direct recount of all 13 active Barkley JSON batches found:

| Measure | Count |
|---|---:|
| Questions | 553 |
| Questions with at least one reference | 553 |
| Reference instances | 756 |
| Unique citation strings | 718 |
| Unique extracted URLs | 609 |
| Reference instances whose citation string contains a four-digit publication year | 363 |
| Reference instances whose citation string contains no four-digit publication year | 393 |

**Important distinction:** 393 is the count of reference *instances* whose stored citation text does not contain a four-digit year. It is not 393 unique sources. The bank has 609 unique extracted URLs. Some yearless citation strings point to dated journal articles; some point to continuously maintained webpages where a publication year may not be the right currency indicator. Each source must be evaluated by source type and publisher status, not by the year regex alone.

The prior content-audit narrative reported 753 reference instances and 715 unique reference strings. The current source-bank recount is 756 instances, 718 unique citation strings, and 609 unique URLs. The audit narrative should be reconciled to this source-derived count before it is reused as a release assertion.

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

Both questions cite the AAP/AAFP 2013 acute otitis media clinical practice guideline. The source page identifies it as a March 2013 guideline. Under the AAP five-year policy, it requires a documented reaffirmation/revision or a current replacement before being described as an active AAP guideline in 2026. The current bank claims high-dose amoxicillin first line and amoxicillin-clavulanate after recent amoxicillin exposure; those claims need direct current-source confirmation and pediatric clinician review.

**Disposition:** source-currentness gate open. Do not infer that the recommendations are clinically wrong solely because the guideline is old; replace or supplement the citation with a currently maintained authoritative source and recheck every treatment qualifier.

Publisher source: https://publications.aap.org/pediatrics/article/131/3/e964/30912/The-Diagnosis-and-Management-of-Acute-Otitis

### BARKLEY-0171 — bronchiolitis

The question cites the AAP 2014 bronchiolitis guideline. The publisher page confirms publication in November 2014. The AAP five-year review policy means the citation requires evidence of formal reaffirmation/revision or a current replacement. The question's oxygen threshold and non-routine medication/imaging statements require claim-by-claim current evidence review; do not rely on the 2014 document alone as proof of currentness.

**Disposition:** source-currentness gate open. Verify each claim against current authoritative guidance and have a qualified pediatric clinician review the oxygenation/disposition wording.

Publisher source: https://publications.aap.org/pediatrics/article/134/5/e1474/7449

### BARKLEY-0438 — simple febrile seizure

The stored citation points to the AAP 2011 guideline for neurodiagnostic evaluation after a simple febrile seizure. The article itself states that AAP clinical practice guidelines automatically expire five years after publication unless reaffirmed, revised, or retired. No current reaffirmation/revision was established in this preliminary search.

**Disposition:** treat the 2011 guideline's active status as unverified and the source-currentness gate as open. Reassess the question's specific EEG, laboratory, and imaging claims against current pediatric neurology guidance and obtain qualified reviewer confirmation.

Publisher source: https://publications.aap.org/pediatrics/article/127/2/389/65189/Febrile-Seizures-Guideline-for-the-Neurodiagnostic

## Verification evidence consulted

- AAP policy development process (last updated 2025-03-31): five-year review cycle and post-cycle reaffirm/revise/retire process.
- AAP clinical practice guideline hub (last updated 2026-09-28): distinguishes current guidelines from those under review/expired.
- AAP 2021 febrile-infant guideline: explicitly limited to well-appearing infants aged 8–60 days; ill-appearing infants are excluded.
- AAP 2013 acute otitis media guideline: publisher page confirms March 2013 publication.
- AAP 2014 bronchiolitis guideline: publisher page confirms November 2014 publication.
- AAP 2011 simple febrile seizure guideline: publisher text states automatic five-year expiration unless reaffirmed, revised, or retired.

## Work still required

1. Resolve all 393 yearless citation instances into source identities, publication/update dates where applicable, and current publisher status.
2. Deduplicate and verify all 609 unique URLs, recording redirects, dead links, access restrictions, superseded pages, and primary-source status.
3. Complete AAP and ACOG source-specific review, including every question claim tied to each source.
4. Review AAN references and any neurology claims against current AAN/AES guidance.
5. Reconcile the 756-instance/718-string/609-URL recount with the audit ledger and prior audit narrative.
6. Record source-by-source dispositions in a machine-readable register, linked to question IDs and claims.
7. Have a qualified pediatric/primary-care clinician independently approve any clinical revisions before learner release.

**No question content was changed in this triage.** This document records verified metadata counts and preliminary publisher-policy findings; it does not close the Barkley clinical-content release gate.

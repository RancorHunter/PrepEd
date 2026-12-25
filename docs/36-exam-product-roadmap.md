# 36-Exam Nursing Product Roadmap

**Status date:** 2026-12-25  
**Purpose:** Preserve the historical 36-exam catalog as a product-planning source without presenting placeholder cards or placeholder question counts as working features.

## Current implementation

| Current product view | Bank | Status |
|---|---:|---|
| AANPCB FNP-C | 1,093 shared FNP questions | Active |
| ANCC FNP-BC | 1,093 shared FNP questions | Active; independent mapping and progress |
| AACN CMC | 1,030 CMC questions | Active additional product; not present in the historical 36-card list |
| Barkley Prep | 553 questions | Active separate preparation bank; not itself a certification |

The historical catalog contains 36 proposed certification/exam entries. Of those entries, AANPCB FNP-C and ANCC FNP-BC are implemented in the current release. The remaining 34 entries are roadmap candidates, not active exams. CMC and Barkley are additional active products outside that historical list.

## Historical 36 candidate exams

The following list is transcribed from the retired 36-card prototype catalog on the repository's `main` branch. The old card question counts were prototype display values and are **not** real question-bank inventories. No candidate below should appear as an active exam until its official credential, current test plan, eligibility rules, original question bank, and application behavior have been verified.

| # | Candidate exam | Issuer | Current PrepEd status |
|---:|---|---|---|
| 1 | CCRN (Adult) | AACN | Roadmap |
| 2 | CCRN (Neonatal) | AACN | Roadmap |
| 3 | CCRN (Pediatric) | AACN | Roadmap |
| 4 | PCCN (Adult) | AACN | Roadmap |
| 5 | FNP-C | AANPCB | **Active** |
| 6 | PMHNP-C | AANPCB | Roadmap |
| 7 | SCRN | ABNN | Roadmap |
| 8 | CAPA | ABPANC | Roadmap |
| 9 | CPAN | ABPANC | Roadmap |
| 10 | CNM | AMCB | Roadmap |
| 11 | AGACNP-BC | ANCC | Roadmap |
| 12 | AGPCNP-BC | ANCC | Roadmap |
| 13 | AMB-BC | ANCC | Roadmap |
| 14 | CV-BC | ANCC | Roadmap |
| 15 | FNP-BC | ANCC | **Active** |
| 16 | PMHNP-BC | ANCC | Roadmap |
| 17 | MEDSURG-BC | ANCC | Roadmap |
| 18 | NE-BC | ANCC | Roadmap |
| 19 | NPD-BC | ANCC | Roadmap |
| 20 | CBRN | BCEN | Roadmap |
| 21 | CEN | BCEN | Roadmap |
| 22 | CFRN | BCEN | Roadmap |
| 23 | CPEN | BCEN | Roadmap |
| 24 | CTRN | BCEN | Roadmap |
| 25 | TCRN | BCEN | Roadmap |
| 26 | CDCES | CBDCE | Roadmap |
| 27 | CFPN | CCI | Roadmap |
| 28 | CNAMB | CCI | Roadmap |
| 29 | CNOR | CCI | Roadmap |
| 30 | CCM | CCMC | Roadmap |
| 31 | CMSRN | MSNCB | Roadmap |
| 32 | CRNA | NBCRNA | Roadmap |
| 33 | CNE | NLN | Roadmap |
| 34 | CPN | PNCB | Roadmap |
| 35 | CPNP-AC | PNCB | Roadmap |
| 36 | CPNP-PC | PNCB | Roadmap |

## Required acceptance criteria for every new exam

A candidate may be promoted from roadmap to active only after all of the following are complete:

1. Verify the credential and issuer directly against the certifying organization's current official site.
2. Obtain the current official exam handbook, test plan, domain weights, item count, time limit, and eligibility requirements.
3. Create a unique certification registry entry and certification-specific progress namespace.
4. Author an original question bank; do not copy proprietary or commercial prep-bank questions.
5. Map every question to the official blueprint and applicable population/domain.
6. Provide four answer choices, one defensible best answer, a complete rationale, explanations for all distractors, a clinical pearl, and authoritative references.
7. Run question-ID, duplicate/near-duplicate, taxonomy, blueprint coverage, reference currency, and item-level review audits.
8. Implement the exam's question selection, mock-exam timing/scoring, and results behavior.
9. Add unit, browser, accessibility, progress-isolation, and cross-certification regression tests.
10. Deploy only after required CI passes and the production-hosted behavior is verified.

## Prioritization

1. Complete certification-specific content and blueprint coverage for the currently active FNP-C, FNP-BC, and CMC products.
2. Prioritize high-demand, adjacent clinical specialties where original content and current blueprints can be supported reliably.
3. Expand the remaining candidate products in controlled releases, with each bank and product independently tested.
4. Never inflate the catalog with inactive credentials, retired exams, unsupported specialties, empty banks, or synthetic question counts.

## Official issuer starting points

- [AACN certification programs](https://www.aacn.org/certification)
- [AANPCB certification exams](https://www.aanpcert.org/certify/)
- [ANCC certifications](https://www.nursingworld.org/certification/)
- [ABNN](https://www.abnncertification.org/)
- [ABPANC](https://www.abpanc.org/)
- [AMCB](https://www.amcbmidwife.org/)
- [BCEN](https://bcen.org/)
- [CBDCE](https://www.cbdce.org/)
- [CCI](https://www.cci-online.org/)
- [CCMC](https://ccmcertification.org/)
- [MSNCB](https://www.msncb.org/)
- [NBCRNA](https://www.nbcrna.com/)
- [NLN](https://www.nln.org/)
- [PNCB](https://www.pncb.org/)

This roadmap is a candidate catalog, not a claim that these exams are already supported or that their blueprints have all been individually revalidated for the current release.

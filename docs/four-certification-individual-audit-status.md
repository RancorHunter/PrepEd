# Four-certification individual content audit — execution baseline

**Branch:** feat/barkley-prep-foundation  
**Baseline commit:** e1b8be50fd297c2152abbd63318e33f8efe12620  
**Audit tracking commits:** FNP b69ca4055cb9383b1ebee3d96852b02706a23a0e; Barkley fb49a98c617145023b98bd9852341eb4b3acec07; CMC ac7d1075df5103a7c8d5c26402acd2bbebc6432f; register tests 87ea915ec87a3dd7ca39ad7abd96e87765c0fd24.

## Authoritative inventory

| Certification view | Questions in view | Unique underlying bank |
|---|---:|---:|
| AANPCB FNP-C | 1,086 | Shared FNP bank |
| ANCC FNP-BC | 1,086 | Shared FNP bank |
| AACN CMC | 1,026 | 1,026 |
| Barkley Prep | 550 | 550 |
| **View entries / unique total** | **3,748** | **2,662** |

FNP content is reviewed once per unique question, with separate AANPCB and ANCC blueprint assessments.

## Existing review evidence versus expanded audit

- **FNP:** 1,086/1,086 records carry reviewStatus: clinically_reviewed. Existing structural and reference artifacts do not prove that every expanded criterion was individually reverified. The new register records both blueprint mappings and explicitly leaves expanded review pending.
- **CMC:** 1,026/1,026 records carry clinicalReviewStatus: evidence_based_verified. Existing question-linked reference inventories and duplicate/blueprint artifacts are retained as prior evidence; they do not by themselves prove the full expanded per-question audit.
- **Barkley:** 550/550 have prior audit entries with corrected_and_verified. Those entries document a defined earlier audit scope. The expanded register preserves each prior finding and identifies the additional checks still requiring explicit evidence.

## New traceability artifacts

- data/audits/fnp-individual-audit-register.json — 1,086 unique FNP records, both certification mappings.
- data/audits/cmc-individual-audit-register.json — 1,026 CMC records.
- data/audits/barkley-expanded-audit-register.json — 550 Barkley records linked to prior audit findings.
- tests/individual-audit-registers.test.mjs — count, uniqueness, applicability, required-field, and disposition checks.

## Current expanded-audit disposition

| Bank | Approved | Corrected in this expanded audit | Further review required |
|---|---:|---:|---:|
| Shared FNP | 0 | 0 | 1,086 |
| CMC | 0 | 0 | 1,026 |
| Barkley | 0 | 0 | 550 |
| **Unique questions** | **0** | **0** | **2,662** |

These are honest expanded-audit statuses, not a claim that the earlier review work was invalid. Existing prior evidence is retained, but the expanded audit will not mark a question approved until the individual criteria and final version are traceably verified.

## Findings and work still required

1. The FNP source has a clinically_reviewed flag, but the question record itself does not contain a full per-question review ledger. The expanded register closes the traceability gap, not the content-review work.
2. CMC uses a mixture of raw-array and wrapped batch JSON representations. The existing adapter/validator supports both. This is a format inconsistency, not by itself a question defect.
3. Existing CMC reference audit reports 1,161 reference instances, including 287 pre-2022 instances; age alone is not treated as supersession. Every question-reference mapping still needs individual content-level verification in the expanded audit.
4. Existing FNP overlap screening reports zero exact normalized-stem duplicates and zero threshold candidates; objective-level near-duplicate review remains necessary.
5. Existing Barkley review entries do not, by themselves, establish all requested fields such as separate evidence notes for each distractor, reference accessibility/currency, detailed learning-objective alignment, and explicit difficulty scoring.

## Release gate

No production deployment is authorized by this audit baseline alone. Content corrections and deployment must follow verified per-question findings, passing full CI, browser regression, and data-integrity checks. Supabase email activation remains deferred.
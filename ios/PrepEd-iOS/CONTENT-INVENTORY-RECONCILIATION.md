# PrepEd native source inventory reconciliation

**Verified source branch:** `feat/preped-ios-native-foundation`  
**Immutable native content source commit:** `119ec75e27e6d1ed87f36572f558a58bdd1cfc33`  
**FNP audit register:** `data/audits/fnp-individual-audit-register-v2.json` (reconciled 2026-12-30)

## Current complete source inventory

| Certification | Complete source records | Current native eligibility |
|---|---:|---:|
| AANPCB FNP-C | 1,093 | 1,091 |
| ANCC FNP-BC | 1,093 | 1,091 |
| Barkley Prep | 553 | 553 draft-practice items |
| AACN CMC | 1,030 | 1,030 mapped eligible (source metadata: `evidence_based_verified`) |
| AACN CCRN Adult | 600 | 600 internal-preview items |

FNP-C and FNP-BC share the same 1,093 source questions but have separate mapping and progress namespaces. Two items (FNP-DH-0994 and FNP-DH-0995) are held for independent clinical review and explicit release approval, leaving 1,091 eligible questions for each FNP certification. CCRN remains an internal preview and is not included in production publishing. These counts are source inventory and adapter eligibility results, not claims of independent certification approval. In particular, CMC's `evidence_based_verified` source label does not replace an independent clinical/reference audit.

## FNP historical count reconciliation

The earlier 1,104 count was a real pre-deduplication repository master, not the expected current learner-bank size.

| Reconciliation step | Change | Running total |
|---|---:|---:|
| Historical master at `f1d370febc16faa12d839def6a3517624c24d37e` | — | 1,104 |
| Archive 20 confirmed duplicate records at `b709d673370eab97796a62e6a066f4202beeda50` | −20 | 1,084 |
| Reintroduce FNP-WHP-0135 and add unique FNP-WHP-0095 | +2 | 1,086 |
| Seven subsequent original additions | +7 | **1,093** |

The 20 removed source records are preserved in `data/fnp/source-archive/fnp-duplicate-records-removed-2026-12-21.json`. They remain provenance records and are not loaded into the active learner bank.

The seven later active additions recorded in the current FNP individual audit register are:

- FNP-CV-1037
- FNP-EMH-1029
- FNP-WHP-0157
- FNP-RI-1023
- FNP-DH-0994
- FNP-DH-0995
- FNP-GPP-1087

Therefore, the difference between the historical 1,104 pre-dedup count and the current 1,093 source count is fully explained by 20 archived duplicate records, two later active WHP records, and seven subsequent additions. It is not an unexplained missing-question discrepancy.

## Automated verification evidence

The current native content-inventory workflow reports:

- FNP shared source: 1,093 unique source records; 1,091 FNP-C eligible; 1,091 FNP-BC eligible; 2 items held for independent clinical review.
- FNP-C mock exam: all 135 scored domain/age marginal slots feasible; 956-item residual pool for 15 simulated pretest items.
- FNP-BC mock exam: all published domain quotas feasible; 941-item residual pool for 25 simulated pretest items.
- Barkley: 553 records across 13 batch files; all 15 subject pools represented and 100-question proportional allocation feasible.
- CMC: 1,030 records across 23 source files; all mapped eligible; current November 19, 2026 test-plan quotas and required topic matches pass.
- CCRN Adult: 600 records; all 600 available only under the internal-preview adapter; production publishing remains excluded.

The structural inventory verifies source counts, unique IDs, decoding, eligibility, audit-register parity, and mock-exam selection feasibility. It does not establish independent clinical sign-off, publisher-level reference verification, or public-release approval. Those remain separate content-quality gates.

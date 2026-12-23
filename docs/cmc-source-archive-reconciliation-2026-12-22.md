# CMC Source Archive Reconciliation — 2026-12-22

## Source artifact

- User-provided source: `CMC Question Bank.zip`
- Uploaded: 2026-12-19
- SHA-256: `85764a9bdfcfa1bf8fb434ecac04d7e5b3734b6956beb13f2387b8dfd6ea8537`
- Archive contains 21 primary JSON batches and 9 + 15 seed-question subsets.
- The seed files contain IDs already present in the corresponding primary batches; they are not additional questions and must not be counted twice.

## Independent archive inventory

The 21 primary batches contain **1,025 questions**, with unique, contiguous IDs `CMC-0001` through `CMC-1025`.

| Measure | Archive result |
|---|---:|
| Primary question records | 1,025 |
| Unique IDs | 1,025 |
| Missing IDs | 0 |
| Non-contiguous/malformed IDs | 0 |
| Missing required core fields | 0 |
| Invalid answer keys | 0 |
| Questions without exactly A–D options | 0 |
| Exact normalized-stem duplicate pairs | 2 |
| Reference instances | 1,092 |
| References missing publication year | 77 |
| References missing URL | 0 |
| References dated before 2022 | 286 |
| `complete_draft` authoring status | 885 |
| `needs_revision` authoring status | 140 |
| `evidence_based_verified` review status | 1,025 |

### Archive domain distribution

| AACN CMC domain | Archive questions |
|---|---:|
| I. Cardiovascular Conditions | 211 |
| II. Non-Cardiovascular Conditions | 216 |
| III. Therapeutic Interventions | 453 |
| IV. Monitoring and Diagnostics | 145 |
| **Total** | **1,025** |

The archive is a dated source snapshot, not a replacement for the later, reconciled integration-branch bank. In particular, the archive's `evidence_based_verified` label coexists with 140 `needs_revision` authoring flags. Those authoring flags must not be ignored or treated as release approval.

## Exact duplicate findings in the archive

Two pairs have identical normalized question stems:

- `CMC-0275` / `CMC-0344`: post-ROSC temperature management.
- `CMC-0288` / `CMC-0343`: bicarbonate use in DKA.

The integration branch retains the original IDs and differentiates the later questions rather than deleting either item:
- `CMC-0344` now tests hemodynamic stabilization after ROSC, distinct from the post-ROSC temperature objective in `CMC-0275`.
- `CMC-0343` now tests transition from IV to subcutaneous insulin after DKA resolution, distinct from the bicarbonate decision in `CMC-0288`.

The branch's full-bank duplicate audit reports zero exact normalized-stem pairs and zero unresolved duplicate objectives. No question records were deleted for these corrections.

## Reconciliation against PrepEd integration PR #5

The integration head at the time of the initial archive comparison was:

- Repository: `RancorHunter/PrepEd`
- Branch: `chore/fnp-content-plan-integration`
- PR: [#5](https://github.com/RancorHunter/PrepEd/pull/5)
- Head: `53b34e594aaf72d84727872356b0469ca98faacd`

The integration branch contains **1,026** CMC questions, IDs `CMC-0001` through `CMC-1026`. Its batch 021 contains 26 questions, including `CMC-1026`, which adds a dedicated item on troubleshooting a persistent pleural chest-tube air leak in alignment with the AACN CMC Test Plan effective 2026-11-19.

The branch's reconciled domain inventory is:

| AACN CMC domain | Integration-branch questions |
|---|---:|
| I. Cardiovascular Conditions | 207 |
| II. Non-Cardiovascular Conditions | 209 |
| III. Therapeutic Interventions | 459 |
| IV. Monitoring and Diagnostics | 151 |
| **Total** | **1,026** |

The archive's domain totals therefore must not be copied over the integration branch's current counts. The later branch contains documented objective and domain reconciliation. Official examination weights remain 21% / 21% / 44% / 14%; bank inventory counts are not examination weights.

The integration branch's maintained reference inventory reports 1,128 reference instances, 350 normalized URL groups, 285 pre-2022 instances, and zero missing publication years or URLs. The current currency queue is 57 deduplicated source groups / 84 reference instances; see `docs/cmc-reference-currency-review-2026-12-22.md`. This is a later, more complete reference inventory than the archive snapshot's 1,092 instances and 77 missing years. Keep the detailed question-level reference shards and summary manifest synchronized.

## Verification on the current integration head

The initial archive-comparison head's GitHub Actions checks completed successfully on 2026-12-22:

- CMC/FNP question-bank validation: success.
- Preview smoke: success.
- Additional validation check: success.

The CMC test suite at that historical head asserted 1,026 sequential unique IDs, blueprint domain-count reconciliation, adapter normalization for every question, zero exact normalized-stem duplicates, reference-manifest consistency, and `complete_draft` authoring status for all 1,026 questions.

## Disposition

1. Preserve the uploaded ZIP as the historical source snapshot and provenance record.
2. Do not overwrite the later integration-branch CMC bank with the older 1,025-question archive.
3. Preserve all 1,025 archive IDs and content lineage; the branch's documented revisions are retained under their existing IDs.
4. Retain `CMC-1026` as the later blueprint-gap addition.
5. Keep authoring completeness, evidence-based verification, clinical review, and release approval as distinct concepts.
6. Continue source-by-source reference currency review; do not reject a source solely because it predates 2022.


## Final source-ID and reference reconciliation — 2026-12-23

The 21 primary batch files in the current integration branch were rechecked. They contain **1,026 questions** with unique contiguous IDs CMC-0001 through CMC-1026. The uploaded source ZIP contains **1,025 questions** with unique contiguous IDs CMC-0001 through CMC-1025. Therefore every source ID is present in the current bank, with CMC-1026 as the sole additional integration-branch item. The source ZIP's seed subsets are duplicates of primary-batch questions and are not additional records.

Current CMC reference audit: **1,161 reference instances / 358 normalized URL groups / 287 pre-2022 instances / 0 pending source groups / 0 pending reference instances**. All current CMC source-currency groups are cleared. The connected GitHub installation still returns 404 for the separate transfer repository, so its Git commit history and exact repository-level content diff cannot be retrieved; the uploaded archive is the verified historical source baseline.

Current validated integration head: `963546f66c0521d600530313794f3d95e70456c0`. Both full validation workflows and the four-certification hosted preview smoke passed.


## Supplemental seed-file collision audit — 2026-12-23

A byte-level review of the uploaded ZIP identified an important distinction that the earlier phrase “duplicate seed subsets” did not fully describe:

- The 21 primary JSON batches contain **1,025 records / 1,025 unique IDs**, CMC-0001 through CMC-1025.
- Two supplemental seed files contain 24 additional rows whose IDs overlap the primary batches: 9 rows in `batch-016-seed-questions.json` (CMC-0751–CMC-0759) and 15 rows in `batch-018-seed-questions.json` (CMC-0851–CMC-0865).
- The ZIP therefore contains 1,049 JSON rows but only 1,025 unique IDs. The 24 supplemental rows are not additional questions.
- These are not all byte-for-byte duplicates. Nine seed rows have a different question stem from the corresponding primary-batch record: CMC-0751, CMC-0753, CMC-0854, CMC-0857, CMC-0858, CMC-0861, CMC-0863, CMC-0864, and CMC-0865. The other 15 retain the same stem but differ in one or more review-status, rationale, distractor, authoring-status, clinical-pearl, or reference fields.

**Canonical-source decision:** the final primary batch records are authoritative for the current PrepEd bank; the supplemental seed rows are retained only as historical provenance and must not overwrite the final versions. The current `loadCmcQuestionBank` adapter requests exactly `batch-001.json` through `batch-021.json` and never loads either seed file. The CMC bank regression test independently reads those same 21 primary files and asserts 1,026 sequential unique IDs, so the conflicting seed rows cannot silently enter the learner bank.

The primary archive domain counts remain 211 / 216 / 453 / 145 (1,025 total). The 24 seed rows are excluded from all primary inventory and blueprint counts. This audit clarifies the archive's version lineage without deleting or renumbering any current question.

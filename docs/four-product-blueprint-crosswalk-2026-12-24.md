# Four-product official-blueprint crosswalk and verified gap disposition

**Audit date:** 2026-12-24  
**Authorized branch:** `feat/barkley-prep-foundation`  
**Scope:** Current official AANPCB FNP-C, ANCC FNP-BC, and AACN CMC test plans, plus Barkley Prep's actual source/product scope.

## Executive result

The four learner-facing products comprise **3,850 product-view question assignments** backed by **2,663 unique question records**:

| Product view | Current question count | Blueprint basis |
|---|---:|---|
| AANPCB FNP-C | 1,087 | AANPCB FNP-C examination blueprint |
| ANCC FNP-BC | 1,087 | ANCC FNP-BC Test Content Outline effective 2026-10-30 |
| AACN CMC | 1,026 | AACN CMC Test Plan effective 2026-11-19 |
| Barkley Prep | 550 | Commercial FNP preparation source scope; not an independent certification blueprint |
| **Total view assignments** | **3,850** | **2,663 unique question records** |

The FNP-C and FNP-BC products intentionally share the same 1,087-question source bank while retaining separate eligibility mappings, exam blueprints, mock-exam configurations, and learner-progress namespaces.

## 1. AANPCB FNP-C

**Official source:** https://www.aanpcert.org/certify/fnp-exam/

- 150 total items: 135 scored and 15 pretest.
- Scored domains:
  - Assess: 43 items (32%).
  - Diagnose: 36 items (26.5%).
  - Plan: 36 items (26.5%).
  - Evaluate: 20 items (15%).
- Published age classifications total 135 scored items:
  - Newborn 3; Infant 4; Toddler 5; Child 6; Adolescent 12; Young Adult 30; Middle Adult 35; Older Adult 40.
- Local blueprint correction: Middle Adult and Older Adult were previously transposed by one. `data/fnp/blueprints/aanpcb-fnp-c.json` now records 35 and 40, respectively. Evidence: `docs/aanpcb-fnp-c-blueprint-age-distribution-correction-2026-12-24.md`.
- Current bank: 1,087 questions, independently mapped to the AANPCB four-domain structure.

**Gap disposition:** The candidate discussions repeatedly emphasize practice questions, rationales, broad disease recognition, age-specific presentations, and reading the stem carefully. Those are preparation/assessment-design signals rather than evidence of a missing clinical subject. The current bank retains all 13 subject categories and the official domain/age mock-exam configuration. No new question was added solely because a Reddit thread mentioned a topic.

## 2. ANCC FNP-BC

**Official source:** https://www.nursingworld.org/globalassets/family-nurse-practitioner-tco_08292025-for-webposting.pdf

- Effective date: 2026-10-30.
- 175 total items: 150 scored and 25 pretest.
- Scored domains:
  - Assessment: 29 (19%).
  - Diagnosis: 26 (17%).
  - Planning: 29 (19%).
  - Implementation: 43 (29%).
  - Evaluation: 23 (15%).
- The current outline's Implementation domain explicitly includes responsible use of information technology, including voice-recognition software, artificial intelligence, and electronic health recording, as well as comprehensive documentation.

**Verified gap and remediation:** A semantic review of the existing 1,086-question bank found an AI-enabled retinal-screening question (`FNP-EMH-0062`), but it did not test responsible verification of AI-generated clinical documentation. That is a distinct current ANCC Implementation objective. Added original question **`FNP-GPP-1087`**, testing verification and correction of an AI-drafted EHR note before authentication. It includes four options, a defensible answer, individual distractor explanations, a clinical pearl, and current AANP/HHS references. It is mapped to ANCC Implementation and AANPCB Assess because it also tests validation of patient medication/allergy information and safe documentation.

The new question is recorded in the master bank, the GPP category shard, the FNP individual audit register, the reference audit, and the clinical-review/coverage inventories.

## 3. AACN CMC

**Official source:** https://www.aacn.org/~/media/aacn-website/certification/get-certified/cmc-test-plan.pdf

- Revised test plan effective 2026-11-19.
- 90 total items: 75 scored and 15 unscored; 120 minutes.
- Official domain weights:
  - I. Cardiovascular Conditions: 21%.
  - II. Non-Cardiovascular Conditions: 21%.
  - III. Therapeutic Interventions: 44%.
  - IV. Monitoring and Diagnostics: 14%.

**Current bank distribution after objective correction:**

| Official domain | Exam weight | Bank questions | Bank share |
|---|---:|---:|---:|
| I. Cardiovascular Conditions | 21% | 206 | 20.1% |
| II. Non-Cardiovascular Conditions | 21% | 210 | 20.5% |
| III. Therapeutic Interventions | 44% | 459 | 44.7% |
| IV. Monitoring and Diagnostics | 14% | 151 | 14.7% |
| **Total** | **100%** | **1,026** | **100%** |

**Verified mapping correction:** `CMC-0909` tested a non-cardiac esophageal cause of chest pain after cardiac assessment but had been placed in Domain I. The current AACN plan places non-cardiac chest pain in Domain II. The item now maps to Domain II; its stem, answer, rationales, pearl, and reference were retained. The blueprint bank counts and individual audit register were reconciled. Evidence: `docs/cmc-domain-reclassification-2026-12-24.md`.

**Thin-coverage review flags:** The current automated 2026 topic screen identified one matching item for each of the following:
- Sleep apnea: `CMC-0881`.
- Pleural chest tubes/drains: `CMC-1026`.
- Non-cardiac chest pain: `CMC-0909`.

All three items were individually inspected against the objective they test. They address distinct clinical decisions: PAP therapy selection, persistent air-leak troubleshooting in a closed pleural drainage system, and evaluation of a non-cardiac cause after cardiac assessment. One item in a topic is a depth flag, not automatic proof of a blueprint deficiency. No extra question was added merely to inflate a keyword count. The 11-rule automated topic screen is a smoke test, not proof that every objective has equal depth; the bank's question-level audit and detailed test-plan mapping remain the governing evidence.

**Current administration caveat:** AACN's December 10, 2026 FAQ states that CMC testing remains suspended and anticipates resumption toward the end of Q2 2027, subject to change. https://www.aacn.org/newsroom/certification-exam-administration-faq-2026. The 2026 test plan remains the correct bank-alignment target, but the Reddit candidate sample contains no firsthand reports from candidates who sat the revised plan.

## 4. Barkley Prep

Barkley Prep contains 550 questions and 15 subject areas. It is a commercial preparation product, **not a separate certifying examination**, and no independent certifying-body blueprint or official domain weighting exists for it.

Accordingly:
- Its 550 source questions are audited against their actual Barkley source objectives, answer keys, explanations, references, and subject classifications.
- Its subjects are useful FNP learning categories, but they must not be presented as a fourth certification blueprint.
- It should be cross-referenced to FNP-C/FNP-BC concepts where the learning objective supports that mapping; do not invent domain percentages or claim that the Barkley bank is a scored mock exam for an independent credential.

## 5. Question-level audit and integrity results

| Bank | Unique questions | Audit disposition | Remaining question-level review queue |
|---|---:|---|---:|
| FNP-C / FNP-BC shared bank | 1,087 | 1,074 approved; 13 corrected | 0 |
| AACN CMC | 1,026 | 1,026 approved; CMC-0909 domain mapping corrected and reverified | 0 |
| Barkley Prep | 550 | 550 corrected in the expanded audit register | 0 |
| **Total unique records** | **2,663** | **Every record has an individual audit disposition** | **0** |

Reference reconciliation:
- FNP: 1,276 reference instances across 777 normalized URLs; 315 pre-2022 instances; no pending currency-review source groups.
- CMC: 1,164 reference instances across 361 normalized URLs; 284 pre-2022 instances matched to completed source-currency reviews; zero unresolved.
- References are checked for whether they support the associated answer; age alone is not treated as proof that a source is superseded.

Duplicate/overlap disposition:
- FNP: zero exact duplicate groups; one heuristic candidate pair manually reviewed and retained as distinct objectives; zero unresolved.
- CMC: zero exact duplicate groups; 14 remaining heuristic candidates individually reviewed and retained as distinct clinical decisions; zero unresolved.
- Barkley: zero exact normalized-stem duplicates; seven high-similarity candidates reviewed, two revised to distinct objectives, and five retained as distinct; zero unresolved.

## 6. Reddit findings applied to the banks

The bounded Reddit inventory contains nine FNP-C threads, eight FNP-BC/ANCC threads, and nine firsthand CMC exam-experience/preparation threads, plus two CMC administration/resource context discussions. Thread frequencies are descriptive of this sample only.

- FNP-C: practice questions/rationales, broad content review, age-specific presentations, and anxiety/pacing recur. No clinical topic was promoted to a new question solely from a single anecdote.
- FNP-BC: question interpretation and practice-rationale use recur. The verified blueprint-specific technology/documentation gap was addressed by `FNP-GPP-1087`.
- CMC: candidates repeatedly mention AACN practice questions, medication decisions, diagnostics, devices/procedures, and critical-care overlap. The current bank already contains broad question-level coverage of these areas; three one-item topic clusters are flagged for depth monitoring, not treated as automatic gaps.
- The CMC Reddit experience sample predates the revised November 19, 2026 test plan because testing is suspended. It cannot validate or predict the new exam's item distribution.

Full source inventory and frequency tables: `docs/reddit-candidate-research-inventory-2026-12-24.md`.

## 7. Regression status

The complete validation workflow on commit `c80119fa125c077d7dc648b39fce4b7df6d8b920` completed successfully:
- `npm run check`: passed.
- Node test suite: 161 passed, 0 failed, 0 skipped.
- `npm run test:browser`: passed.
- Cross-certification browser/storage-failure smoke tests: passed.
- `npm run test:preview-smoke`: passed for FNP-C, FNP-BC, CMC, Barkley Prep, and mobile layout.
- Production-hosted browser smoke: passed.
- FNP and CMC overlap audit artifacts generated and uploaded.

The crosswalk and supporting inventories are committed on this branch. The full validation run on commit `68ad00f82ec23c5239379039b179d9e21539c95e` passed; the final provenance/status-only update is validated by the subsequent branch-head workflow.

## 8. Safeguards

All changes in this assignment remain on `feat/barkley-prep-foundation`. No merge to `main`, no changes to `feat/fnp-question-bank-foundation`, no `xtool` changes, no production deployment, and no Supabase email/SMTP activation are authorized or performed.

# CMC-0909 domain correction and CMC domain reconciliation

**Date:** 2026-12-24  
**Branch:** `feat/barkley-prep-foundation`  
**Source blueprint:** AACN CMC Test Plan effective 2026-11-19  
**Official source:** https://www.aacn.org/~/media/aacn-website/certification/get-certified/cmc-test-plan.pdf

## Finding

A manual comparison of the question's actual learning objective against the current AACN test plan found that **CMC-0909 was assigned to the wrong major domain**.

- Question: `CMC-0909`
- Existing objective: evaluate a likely esophageal cause of recurrent meal-related positional burning after an appropriate acute cardiac assessment.
- Previous mapping: `I. Cardiovascular Conditions`
- Correct mapping: `II. Non-Cardiovascular Conditions`
- Reason: the current AACN test plan explicitly places non-cardiac chest pain in Domain II, Non-Cardiovascular Conditions. The item tests a non-cardiac cause and safe evaluation after cardiac causes have been assessed.

The clinical stem, correct answer, rationale, distractor explanations, clinical pearl, and 2021 AHA/ACC chest-pain guideline reference were retained. The issue was taxonomy/blueprint mapping, not clinical answer-key content.

## Changes

1. Updated `content/cmc/batches/batch-019.json`: CMC-0909 now maps to Domain II.
2. Updated `data/cmc/blueprint.json`: Domain I bank count decreased from 207 to 206; Domain II increased from 209 to 210.
3. Updated `data/audits/cmc-individual-audit-register.json`: recorded the correction and linked this evidence report.

## Reconciled CMC bank distribution

| Official exam domain | Official exam weight | Current bank questions | Current bank share |
|---|---:|---:|---:|
| I. Cardiovascular Conditions | 21% | 206 | 20.1% |
| II. Non-Cardiovascular Conditions | 21% | 210 | 20.5% |
| III. Therapeutic Interventions | 44% | 459 | 44.7% |
| IV. Monitoring and Diagnostics | 14% | 151 | 14.7% |
| **Total** | **100%** | **1,026** | **100%** |

The bank allocation remains close to the official examination weighting. These are bank composition shares, not claims about the number of items on an individual exam form.

## Coverage-depth caveat

The existing automated 2026 CMC topic screen tracks 11 newly explicit topic clusters and currently reports at least one candidate item for each. That is a useful smoke test but not a comprehensive objective-depth audit: the minimum is one question, and matching uses text in the stem, subcategory, rationale, or clinical pearl. In the latest run, the following clusters were represented by only one matching item:

- Sleep apnea — CMC-0881.
- Pleural chest tubes and drains — CMC-1026.
- Non-cardiac chest pain — CMC-0909.

These are **thin-coverage review flags**, not automatic proof of a blueprint deficiency. The questions themselves were inspected for these three objectives. CMC-0881 tests PAP/CPAP selection for symptomatic moderate-to-severe obstructive sleep apnea; CMC-1026 tests safe troubleshooting of a persistent air leak in a closed pleural drainage system; CMC-0909 tests evaluation of an esophageal cause after cardiac assessment. Each is clinically aligned to its stated objective. No additional item is being created solely to increase a keyword count.

The next content pass should expand manual objective-to-question mapping across all detailed CMC test-plan topics and nursing actions, rather than treating this 11-rule keyword screen as proof of full blueprint depth.

## Verification

The branch's GitHub Actions validation run immediately preceding this correction was successful, but it predates these three file updates. A fresh full CI run is required to validate the corrected question, domain counts, and audit register. No production deployment or merge is authorized.

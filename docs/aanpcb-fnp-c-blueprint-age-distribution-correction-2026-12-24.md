# AANPCB FNP-C blueprint age-distribution correction

**Date:** 2026-12-24  
**Branch:** `feat/barkley-prep-foundation`  
**Official source:** https://www.aanpcert.org/certify/fnp-exam/

## Finding

The local AANPCB FNP-C blueprint had the correct total of 135 scored age-classified items but had one item transposed between the middle-adult and older-adult rows.

| Age classification | Previous local value | Current official value |
|---|---:|---:|
| Middle Adult | 34 | 35 |
| Older Adult | 41 | 40 |

The official AANPCB page lists Middle Adult as 35 items (26%) and Older Adult as 40 items (30%). The corrected distribution still totals 135 across the eight age classifications. The four scored domain counts remain Assess 43, Diagnose 36, Plan 36, and Evaluate 20.

## Change

Updated `data/fnp/blueprints/aanpcb-fnp-c.json` and its verification note. No question content, question IDs, subject assignments, or learner progress was changed.

## Verification requirement

The current full CI run must confirm that blueprint-scoring and certification mapping tests pass with the corrected official age distribution. No production deployment or merge is authorized.

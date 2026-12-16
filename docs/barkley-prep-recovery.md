# Barkley Prep recovery and integration record

**Product identity:** Barkley Prep is the separate AACN Cardiac Medicine Certification (CMC) preparation product. It is not the PrepEd FNP product and does not replace either AANPCB FNP-C or ANCC FNP-BC.

## Recovered source foundation

The recovered CMC source implementation is the feat/cmc-certification-foundation branch, source commit cffee55a671ed5272f95694ffa9fe13f77f4e33d. Its complete content/cmc subtree is preserved in the unified integration branch. It includes 21 source batches, the CMC question schema, and clinical-review/evidence-audit records.

The CMC bank contains 1,025 original source items, CMC-0001 through CMC-1025. The 25 items previously described as supplemental are included in the core bank. The official AACN CMC examination distribution remains 21% / 21% / 44% / 14%; source-bank counts are not substituted for those exam weights.

## Source-recovery search

Repository branches, branch-name search, code search, commit search, pull-request search, and connected-repository search were checked for a separately named Barkley implementation. No separate Barkley-named repository, branch, commit, pull request, or code entry point was found in the connected GitHub scope. The CMC foundation branch is the verified source for Barkley Prep's content and blueprint.

The original CMC branch's root index.html was a generic prototype shell with hard-coded demo data; it was not adopted as the application runtime. The unified PrepEd certification application is the runtime. Barkley Prep has its own CMC product identity, question adapter, blueprint, exam settings, and learner-data namespace.

## Runtime integration

- CMC source batches are normalized into the shared question runtime while preserving IDs, options, answer keys, rationales, clinical pearls, references, and domain mappings.
- Both object-wrapped and root-array batch formats are accepted.
- Combined distractor labels (for example, "C and D") and Markdown/bulleted rationale labels are normalized.
- CMC-0663 was corrected after source inspection found a mismatched answer key, duplicate option wording, and missing distractor explanations.
- The shared app exposes Barkley Prep alongside AANPCB FNP-C and ANCC FNP-BC.
- CMC has a 90-item mock exam (75 scored, 15 simulated pretest) with a 120-minute timer.
- Attempts, bookmarks, active sessions, and completed-session history are stored under certification-specific keys.

## Verification

CI run 1232 on commit 315530ed942486668ca6fa7a5e69ac6005fbd4ee passed the 90-test Node suite and the Chromium end-to-end regression. The browser regression exercises certification switching, a CMC focused question session, the full CMC mock exam, scored/pretest separation, feedback, and certification-specific progress/history.

Evidence-based verification records the evidence review of each question. Standard learner mode remains restricted to items explicitly marked release-approved.

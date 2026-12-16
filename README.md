# PrepEd — Unified Certification Exam Prep

PrepEd now has one shared, app-driven certification interface with independent certification configurations and learner records. The root entry point (index.html) opens the shared app at fnp.html.

## Certifications

| Product | Certification | Question bank | Full mock exam |
|---|---|---:|---|
| PrepEd FNP | AANPCB FNP-C | 1,084 shared FNP questions | 150 total · 135 scored · 15 simulated pretest · 180 minutes |
| PrepEd FNP | ANCC FNP-BC | 1,084 shared FNP questions | 175 total · 150 scored · 25 simulated pretest · 210 minutes |
| Barkley Prep | AACN Cardiac Medicine Certification (CMC) | 1,025 CMC questions | 90 total · 75 scored · 15 simulated pretest · 120 minutes |

The two FNP certifications use independent blueprint mappings over the shared FNP bank. Barkley Prep is a separate CMC product with its own question IDs (CMC-0001 through CMC-1025), blueprint, exam configuration, and learner-state namespace. All 25 questions formerly identified as supplemental are included in the 1,025-question CMC core bank.

CMC mock-exam weights retain AACN's published 21% / 21% / 44% / 14% distribution. The counts of questions in the source bank do not replace those official examination weights.

## Shared application experience

The certification selector in the shared app switches between AANPCB FNP-C, ANCC FNP-BC, and Barkley Prep. Each selected certification has its own:

- Question eligibility and blueprint-domain filtering.
- Focused practice and study sessions.
- Blueprint-based mock-exam assembly, timer, and scored/pretest separation.
- Answer feedback, rationales, distractor explanations, clinical pearls, and references.
- Attempts, missed-question lists, bookmarks, active-session recovery, and completed-session history.

Learner records are stored locally in certification-specific browser-storage namespaces. There is no account sync or cloud database.

## Content and release status

- FNP: 1,084 authored question records across 13 subject categories, with separate AANPCB and ANCC mappings.
- CMC / Barkley Prep: 1,025 source questions across 21 batches, with all 25 former supplemental questions in the core bank.
- CMC batch formats (object-wrapped and root-array) are normalized by the CMC adapter without changing source IDs.
- CMC-0663 was corrected during integration after its source item was found to contain a mismatched answer key, duplicate option wording, and incomplete distractor explanations.
- FNP content has 0 questions approved for release.
- CMC questions carry an evidence-based editorial review status; this is not independent clinician sign-off or release approval. Only explicitly release-approved questions are eligible for standard learner sessions.

The internal development preview is available with `?preview=drafts`. To preview Barkley Prep, use `fnp.html?preview=drafts&certification=cmc`. Preview content must not be represented as release-ready or distributed as a learner release.

## Validation

- `npm run check` performs JavaScript syntax checks, FNP question validation, the Node test suite, FNP overlap screening, and a static build.
- `npm run test:browser` runs real-browser end-to-end smoke tests for FNP and Barkley Prep flows.
- The static build copies both FNP and CMC data, including the full CMC batch tree.

See:
- `docs/unified-certification-integration-plan.md`
- `docs/barkley-prep-recovery.md`
- `content/cmc/README.md`
- `docs/project-status.md`

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm ci` from the repository root.
3. Run `npm run dev`.
4. Open `http://localhost:4173/` for the shared app.
5. For internal FNP preview, open `http://localhost:4173/fnp.html?preview=drafts`.
6. For internal Barkley Prep preview, open `http://localhost:4173/fnp.html?preview=drafts&certification=cmc`.

## Release policy

Evidence-based editorial review and automated validation are not equivalent to independent clinical approval. Questions remain excluded from normal learner sessions until the required release status is explicitly recorded. Passing tests does not establish clinical release readiness.

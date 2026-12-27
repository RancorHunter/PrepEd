# PrepEd iOS QA and Release Gates

This checklist is the source of truth for native-app acceptance. A gate is complete only when its evidence is recorded against the tested commit.

## Automated validation

| Gate | Latest evidence | Status |
|---|---|---|
| Swift package manifest | Earlier CI completed `swift package dump-package` successfully | Pass on earlier commit; rerun latest head |
| Full source-bank inventory and structural checks | CI run 52123910891 completed inventory step successfully | Pass on earlier commit; rerun latest head |
| PrepEdCore unit tests | CI run 52123910891 failed because stale source-count assertions remained and the app target also had macOS toolbar availability errors | Fixed in subsequent commits; latest-head run pending |
| PrepEdApp macOS compile validation | Skipped after earlier unit-test failure | Pending |
| iOS simulator build | No simulator build evidence recorded | Pending |
| iOS simulator interaction smoke test | No simulator test evidence recorded | Pending |
| Accessibility audit | No automated or manual report recorded | Pending |
| Offline content and progress recovery | Disk-cache unit tests added; no passing latest-head CI evidence yet | Pending |
| Cross-certification data isolation | Initial mapping and namespaced progress implementation exists; full runtime integration test not recorded | Pending |
| Multi-device cloud progress conflict test | No concurrent-device test recorded; REST read/merge/upsert can still race across devices | Pending |

## Manual device acceptance

| Gate | Evidence required | Status |
|---|---|---|
| Install on physical iPhone | Device model, iOS version, tested commit, install result | Blocked: no connected iPhone available to this environment |
| Launch and navigation | Screenshots or test record for certification selection and overview | Pending |
| Question workflow | Record selection, submit, rationale, next-question and completion behavior | Pending |
| Authentication | Test account sign-in, registration, refresh, sign-out | Pending |
| Progress persistence | Verify local progress after force-quit/relaunch | Pending |
| Cloud progress | Verify account-scoped sync and restore across devices | Pending |
| Offline behavior | Download content, disable network, launch and study; reconnect and verify sync | Pending |
| Certification isolation | Verify FNP-C/FNP-BC, CMC, Barkley and CCRN data do not bleed across products | Pending |

## Release restrictions

- Do not merge or deploy this branch without explicit authorization.
- Do not publish to the App Store or incur paid services.
- Do not modify the separate xtool source repository.
- CCRN remains internal-preview content; its production asset is not configured.
- A successful Swift package build is not an iOS simulator build and is not physical-device acceptance.
- No release-ready claim is permitted until all applicable automated gates and physical-iPhone acceptance pass.

## Latest recorded development state

- Development branch: `feat/preped-ios-native-foundation`
- Latest code commit before this checklist: `2ff242d38d38d62f3edfeba24045931020b4f1c9`
- Latest code changes include native attempt history, browser-compatible progress payload integration, disk-backed per-asset content cache, configurable subject/concept study modes, timed-session expiry, and current-session scoring.
- The newest full CI run for the code commit is queued; its result is not yet known.

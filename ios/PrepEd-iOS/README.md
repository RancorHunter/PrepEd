# PrepEd iOS

A native SwiftUI iOS application project, maintained independently from the browser app inside the PrepEd repository. It consumes the existing PrepEd content and services through read-only adapters; it does not maintain manually edited copies of question banks.

## Project

- Native SwiftUI application entry point: `Sources/PrepEdApp/PrepEdApp.swift`.
- Minimum deployment target: iOS 17.
- Bundle identifier: `com.preped.mobile`.
- Swift Package Manager package with separate `PrepEdApp` and `PrepEdCore` products.
- xtool project configuration: `xtool.yml`.
- The separate `RancorHunter/xtool` source repository is used as the build-tool foundation and is not modified by this project.

## Certification boundaries

| Product | Source and eligibility boundary |
|---|---|
| AANPCB FNP-C | Shared FNP bank, AANPCB mapping and clinical review status |
| ANCC FNP-BC | Shared FNP bank, independent ANCC mapping and clinical review status |
| Barkley Prep | Separate Barkley batch bank, Barkley mapping and browser-compatible draft eligibility |
| AACN CMC | Separate CMC batch bank and evidence-based review status |
| AACN CCRN Adult | Internal preview only; no production source URL is configured by default |

FNP-C and FNP-BC share source questions but retain separate certification IDs, mappings and progress namespaces. CMC and Barkley remain separate products. CCRN cannot load through the production content host unless an explicit internal-preview host is supplied.

## Implemented native experience

- Certification library and certification overview.
- Question presentation, answer selection, scoring feedback, correct-answer rationale, distractor explanations, clinical pearls and references.
- Nine study-mode entry points: Question of the Day, Quick 10, Timed Quiz, Missed Questions, Weakest Subject, Build Your Own, Level Up, Mock Exam and Concept Quiz.
- Subject/concept filters and configurable custom session length.
- Timed-session expiry.
- Account sign-in and registration through the existing PrepEd Supabase authentication endpoints.
- Keychain-backed credential storage and account-scoped local progress.
- Certification-scoped progress sync using the browser `user_progress` payload format.
- Per-source-file persistent cache for offline recovery after content has been downloaded.

Some study modes still need broader parity testing against the browser app, and cloud synchronization needs multi-device concurrency validation. The native app is not release-ready until those tests and the physical-iPhone acceptance gate pass.

## Build and test

From this directory, with Swift 6.1+ and the required Apple SDKs installed:

```sh
swift package dump-package
swift test
swift build --target PrepEdApp
```

With xtool installed and configured:

```sh
xtool dev
```

The first device run requires Apple signing setup and a connected iPhone. A macOS Swift package build is compile validation, not proof of an iOS simulator or physical-device installation.

## Content audit

The inventory script derives counts from checked-in source assets and validates IDs, option structure, answer keys, rationale coverage, references and current eligibility mappings:

```sh
python3 scripts/content_inventory.py
```

This is a structural audit, not a clinical accuracy review, publisher verification, or release approval.

## Release boundary

- The browser app remains intact and is not replaced by this native project.
- This development branch does not authorize production deployment, merging, App Store publication, paid services, or changes to the xtool source repository.
- Simulator and physical-device acceptance must be recorded separately; neither may be inferred from Swift package CI.

# PrepEd iOS

This is a standalone SwiftPM iOS application project inside the PrepEd repository. It uses the separate `RancorHunter/xtool` fork as the build tool; the xtool source repository is not modified.

## Build target

- Native SwiftUI application.
- Minimum deployment target: iOS 17.
- Bundle identifier: `com.preped.mobile`.
- Swift Package Manager project, compatible with xtool's `xtool.yml` project format.

## Current integration boundary

The PrepEd browser application remains the authoritative learner experience and source of certification content. This project must consume the existing PrepEd content and services through explicit, versioned adapters. It must not maintain manually edited copies of question banks.

The current source inventory contains:
- AANPCB FNP-C and ANCC FNP-BC: shared FNP question source, separate certification mappings and progress namespaces.
- AACN CMC: independent CMC content and blueprint.
- Barkley Prep: independent Barkley batches and progress namespace.
- AACN CCRN Adult: 600-question development bank. Its default production static build intentionally excludes the question asset, and it remains internal-preview content.

The first navigation shell displays all five certification identities but does not yet load question content, authenticate users, record attempts, or sync progress. Barkley's existing browser registry permits its current draft-status items in standard sessions; the native app must preserve that behavior. CCRN remains host-gated internal preview only.

## Build with xtool

From this directory, with xtool installed and configured:

```sh
xtool dev
```

The first run requires the Darwin Swift SDK and Apple device pairing/signing setup. A connected iPhone is required for physical-device installation.

## QA

```sh
swift test
```

A successful Swift package test or simulator build does not satisfy the physical-iPhone release gate.

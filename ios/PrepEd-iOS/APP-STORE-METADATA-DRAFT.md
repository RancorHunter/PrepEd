# App Store metadata and legal preparation — draft

**Status:** internal draft only; not legal advice; not approved for publication  
**Product:** PrepEd native iOS  
**Bundle identifier:** `com.preped.mobile`

## Store listing draft

**Display name:** PrepEd

**Subtitle:** Nursing Certification Study

**Promotional text:** Build a focused study routine with certification-specific practice, timed sessions, and progress review.

**Description:**

PrepEd is a nursing certification study companion with separate study areas for FNP-C, FNP-BC, Barkley Prep, CCRN Adult, and CMC.

Study tools include:
- Practice questions with answer explanations and clinical rationales.
- Explanations for answer choices, clinical pearls, and references where provided.
- Short practice sessions, timed quizzes, custom sessions, and mock-exam practice.
- Bookmarks, missed-question review, subject performance, and study history.
- Local progress storage and account-based cloud synchronization where available.

Each certification maintains its own study progress and content eligibility. Some content is explicitly identified as draft practice or internal preview and is not represented as independently approved for examination preparation.

PrepEd is an independent educational product. It is not affiliated with, sponsored by, or endorsed by AACN, AANPCB, ANCC, Barkley, or other examination or content publishers.

**Keywords draft:** nursing,certification,FNP,CCRN,CMC,study,practice,exam prep

**Support URL:** REQUIRED — publish the reviewed standalone [SUPPORT-PAGE-DRAFT.md](SUPPORT-PAGE-DRAFT.md) at a stable public HTTPS URL before submission.  
**Privacy Policy URL:** REQUIRED — publish the reviewed standalone draft in [PRIVACY-POLICY-DRAFT.md](PRIVACY-POLICY-DRAFT.md) at a stable public HTTPS URL before submission.  
**Marketing URL:** optional; do not invent one.  
**Screenshots:** REQUIRED — capture genuine current app screens from the approved build; do not create mock functionality or imply unavailable features.  
**App icon:** an original 1024×1024 icon generator is included at `scripts/generate-app-icon.swift` and is configured through `xtool.yml`; CI must verify the generated PNG in the native build. **Launch experience and screenshots:** still require visual acceptance and genuine screenshots from the accepted build.

## Privacy policy — summary and publication blockers\n\nThe full standalone policy draft is maintained in [PRIVACY-POLICY-DRAFT.md](PRIVACY-POLICY-DRAFT.md). Keep this summary aligned with that file; neither is approved for publication.

### Information handled by PrepEd

PrepEd supports optional username/password accounts. When a person creates an account, the app sends the username and password to the PrepEd authentication service operated through Supabase over HTTPS. The app does not store the password in its own local preferences. Authentication tokens are stored in the device Keychain.

When a person uses the app, study progress may include selected answers, question identifiers, timestamps, bookmarks, completed-session history, and exam-practice results. Study progress is stored locally on the device. When signed in, the app can synchronize supported progress data to the person's account.

The app uses certification-specific progress namespaces so study activity for one certification is not intentionally combined with another certification. Account access controls are enforced by the authentication service and database row-level security.

### Service providers and content delivery

PrepEd uses Supabase for authentication and account-associated progress storage. Certification content is retrieved from PrepEd's configured content host. The CCRN internal-preview source is retrieved from its configured GitHub-hosted source. These services may process network and operational information, such as IP address, request metadata, and security logs, under their own policies.

The current native app source reviewed for this draft does not show an advertising SDK or an analytics SDK. During account creation and password recovery, PrepEd also checks candidate passwords against the Have I Been Pwned Pwned Passwords service using its k-anonymity range API. PrepEd hashes the password locally with SHA-1 and sends only the first five hexadecimal hash characters; the full password and full hash are not sent. The service returns matching suffixes and counts for local comparison. The check fails closed if the service is unavailable. This third-party request must be disclosed and rechecked against the deployed implementation before publication. Sources: https://haveibeenpwned.com/API/V3 and https://haveibeenpwned.com/Passwords.

### Local storage and security

The app stores study data locally to support continued use and session recovery. Authentication credentials/tokens are protected using the iOS Keychain. Network requests to the configured services use HTTPS. No security measure can guarantee absolute security.

### Choices, account access, and deletion

Account sign-in is optional for local study use. Cloud synchronization requires an account. The current development branch now contains one-time recovery-code enrollment and reset flows, plus account deletion requiring the current password. Recovery-code hashes are stored in a private database table; the code itself is displayed once and is not retained by PrepEd. Account deletion revokes sessions, deletes the authentication identity, cascades cloud progress and recovery-code records, and clears account-scoped local progress on the device. These flows are not yet deployed to the production Supabase project or validated against live accounts. Do not publish this policy as final until staging and production behavior, retention, support procedures, and platform requirements have been verified.

### Children's privacy

The intended audience and age rating must be confirmed before publication. Do not claim that the app is directed to children or designed for a particular age group until the product owner completes the App Store age-rating questionnaire and legal review.

### Changes and contact

This policy may be updated as the app's functionality and service providers change. A responsible legal entity name, privacy contact email or address, effective date, retention details, and jurisdiction-specific disclosures must be supplied and reviewed before publication.

**Publication blockers:** legal entity/operator identity; contact channel; exact provider retention terms; account deletion implementation; recovery channel; final SDK/dependency inventory; jurisdictional legal review; public hosting URL.

## Terms of use — preparation notes

The final terms should identify the operator and governing contact details and cover:
- Educational use only; not clinical decision support, medical advice, or a substitute for professional judgment.
- No guarantee of examination eligibility, examination success, certification, or passing score.
- Question explanations and references are educational materials and may contain errors or become outdated.
- Learners must verify current examination requirements and clinical guidance with the relevant official organizations.
- Intellectual-property ownership and permitted personal study use.
- Account security, prohibited misuse, service availability, and suspension/termination.
- Privacy, data retention, account deletion, limitation of liability, and applicable consumer rights.
- A clear statement that PrepEd is independent and does not imply publisher or certification-body endorsement.

Do not publish boilerplate terms that conflict with consumer-protection law or the final data practices. Obtain legal review.

## App Privacy and age-rating preparation

Do not submit App Store privacy labels or age-rating answers from this draft alone. Reconcile the final binary, SDK manifest, backend logs, provider contracts, and retention settings first.

Items requiring final confirmation:
- Whether account identifier/username and study-progress data are collected and linked to an account.
- Whether any diagnostics, crash reporting, analytics, or third-party SDKs are present in the release build.
- Whether service-provider processing and IP/request logs are disclosed accurately.
- Whether the app offers account deletion in-app and how associated server data is removed.
- Whether any user-generated content, external links, or other age-rating triggers exist.
- Exact retention and deletion periods for authentication, progress, backups, and security logs.

## Release checklist

- [ ] Legal operator name and support contact supplied.
- [ ] Privacy policy reviewed against final app binary and backend behavior.
- [ ] Terms reviewed by qualified counsel.
- [ ] Account deletion and user-data deletion implemented and tested.
- [ ] Password recovery/recovery support documented and tested.
- [ ] Supabase, content-host, and GitHub provider terms/retention confirmed.
- [ ] App Privacy questionnaire completed in App Store Connect.
- [ ] Age-rating questionnaire completed.
- [ ] Support and privacy URLs published and tested.
- [ ] Final app icon and launch assets validated.
- [ ] Screenshots captured from the actual release candidate.
- [ ] Store copy reviewed for factual accuracy and publisher independence.

**Current disposition:** listing and legal content are draft material only. No public policy page, legal approval, App Store Connect submission, final icon, or release screenshot set has been created or claimed.


### Security/privacy implementation note (2026-12-28)

The app's registration and recovery Edge Functions now include server-side HIBP Pwned Passwords checks. This is an application-level mitigation. Supabase's native leaked-password-protection dashboard setting is still disabled because Supabase documents it as Pro-plan-and-above; it is not included on Free. The owner has not authorized a paid-plan upgrade. Do not represent the Supabase-native setting as enabled. The custom HIBP flow checks new and reset passwords only; it does not retrospectively scan existing account passwords.

The account recovery, recovery-code issuance, deletion, and atomic progress merge code is committed but not deployed. The privacy policy remains a draft until actual provider configuration, retention, endpoint deployment, and user-flow behavior are verified.


### Asset-generation status (2026-12-28)

The original graphite/ice-blue open-book app icon is generated by `ios/PrepEd-iOS/scripts/generate-app-icon.swift` as a 1024×1024 PNG at `Resources/AppIcon.png`. `xtool.yml` points to that image and the Swift package includes the Resources directory. The CI macOS build generates the PNG before compiling the app. This does not close the screenshot/launch-screen acceptance gate; store screenshots must be captured from the accepted app on actual supported simulator/device configurations.

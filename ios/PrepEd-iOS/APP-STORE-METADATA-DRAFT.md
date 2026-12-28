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

**Support URL:** REQUIRED — provide and publish a maintained support page before submission.  
**Privacy Policy URL:** REQUIRED — publish the reviewed policy below at a stable public URL before submission.  
**Marketing URL:** optional; do not invent one.  
**Screenshots:** REQUIRED — capture genuine current app screens from the approved build; do not create mock functionality or imply unavailable features.  
**App icon / launch assets:** REQUIRED — final production asset-catalog artwork and launch experience are not yet included/verified.

## Privacy policy — publication draft

### Information handled by PrepEd

PrepEd supports optional username/password accounts. When a person creates an account, the app sends the username and password to the PrepEd authentication service operated through Supabase over HTTPS. The app does not store the password in its own local preferences. Authentication tokens are stored in the device Keychain.

When a person uses the app, study progress may include selected answers, question identifiers, timestamps, bookmarks, completed-session history, and exam-practice results. Study progress is stored locally on the device. When signed in, the app can synchronize supported progress data to the person's account.

The app uses certification-specific progress namespaces so study activity for one certification is not intentionally combined with another certification. Account access controls are enforced by the authentication service and database row-level security.

### Service providers and content delivery

PrepEd uses Supabase for authentication and account-associated progress storage. Certification content is retrieved from PrepEd's configured content host. The CCRN internal-preview source is retrieved from its configured GitHub-hosted source. These services may process network and operational information, such as IP address, request metadata, and security logs, under their own policies.

The current native app source reviewed for this draft does not show an advertising SDK or an analytics SDK. This statement must be rechecked against the final release binary and any subsequently connected services before publication.

### Local storage and security

The app stores study data locally to support continued use and session recovery. Authentication credentials/tokens are protected using the iOS Keychain. Network requests to the configured services use HTTPS. No security measure can guarantee absolute security.

### Choices, account access, and deletion

Account sign-in is optional for local study use. Cloud synchronization requires an account. The current service does not yet provide a verified self-service password-recovery or account-deletion flow. Do not publish this policy as final until account recovery, deletion, retention, and support procedures are implemented and confirmed. Users must be given an effective, documented way to request account/data deletion before release if required by applicable platform rules and law.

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

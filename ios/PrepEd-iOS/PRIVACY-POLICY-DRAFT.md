# PrepEd Privacy Policy — publication draft

**Status:** draft for legal review; not approved or published  
**Effective date:** [INSERT EFFECTIVE DATE]  
**Operator:** [INSERT VERIFIED LEGAL ENTITY / OPERATOR NAME]  
**Privacy contact:** [INSERT VERIFIED PRIVACY EMAIL AND MAILING ADDRESS]  
**Public URL:** [PUBLISH AT A STABLE HTTPS URL BEFORE APP STORE SUBMISSION]

## 1. Scope and audience

This policy describes information handled by the PrepEd iOS application and related PrepEd services. PrepEd is an independent nursing-certification study product. The final audience, age rating, operating entity, and applicable jurisdictions must be confirmed before publication.

PrepEd is an educational study aid. It is not a clinical decision-support system or a source of patient-specific medical advice.

## 2. Information we handle

### Account and authentication information

If you create an account, PrepEd processes the username and password you submit for authentication. Passwords are sent securely to the configured authentication provider; the PrepEd app does not intentionally save plaintext passwords in its own local preferences. Authentication tokens are stored in the iOS Keychain.

The authentication provider and hosting infrastructure may process IP addresses, request metadata, security events, and operational logs. Exact log fields and retention periods must be confirmed with each provider before publication.

### Study and progress information

Study activity may include:
- Certification and subject selections.
- Question identifiers and selected answers.
- Correct/incorrect outcomes and completion timestamps.
- Bookmarks and bookmark changes.
- Study-session state, exam-practice results, and session history.
- Progress synchronization metadata.

Study progress is stored locally on the device. When a user signs in, supported progress can be synchronized to the user's account. PrepEd uses separate certification-specific progress namespaces to keep FNP, Barkley, CCRN, and CMC data logically separated.

### Device and diagnostic information

The app may generate operational request metadata when communicating with authentication, content, and hosting services. The final release binary, crash-reporting configuration, operating-system diagnostics, and all third-party SDKs must be inventoried before publication. The current source review did not identify an advertising SDK or analytics SDK; this must be rechecked against the signed release build.

## 3. How information is used

Information is used to:
- Create and authenticate accounts.
- Store and synchronize study progress.
- Restore study sessions and display study history.
- Protect accounts, detect abuse, apply rate limits, and investigate security incidents.
- Operate, maintain, and troubleshoot the service.
- Respond to support requests and comply with legal obligations.

Do not enable additional analytics, advertising, profiling, or unrelated processing without updating this policy and completing applicable review.

## 4. Service providers and disclosures

PrepEd uses or is configured to use the following providers:

- **Supabase:** account authentication and account-associated progress storage.
- **PrepEd content hosting:** delivery of certification content and app configuration.
- **GitHub-hosted content:** delivery of selected internal-preview content, including the CCRN source.
- **Have I Been Pwned (Pwned Passwords):** screening of new or reset passwords using the k-anonymity range API.

For password screening, PrepEd computes a SHA-1 digest locally and sends only the first five hexadecimal characters to the Pwned Passwords range endpoint. The full password and complete hash are not sent. PrepEd compares returned suffixes locally. If the service is unavailable, the current server implementation fails closed. This flow must be rechecked against the deployed endpoints and provider terms before publication.

The final provider list, processing purposes, locations, contractual roles, and retention terms must be verified against the production configuration. This draft does not authorize new providers or data sharing.

## 5. Advertising and sale of information

The current source review did not identify an advertising SDK or targeted-advertising integration. The policy assumes PrepEd does not sell personal information or share it for cross-context behavioral advertising. The operator must verify this assumption against the final binary, provider contracts, analytics settings, and applicable legal definitions before publication.

## 6. Local storage, cloud storage, and security

Study progress may remain on the device when a user does not sign in. Cloud progress is associated with the authenticated account. Authentication tokens are stored in the iOS Keychain. Network traffic to configured services uses HTTPS. Database row-level security is intended to restrict account progress to its owner.

No security measure can guarantee absolute security. Users should protect their devices and account credentials and should not share one-time recovery credentials.

### Recovery codes and account deletion — deployment-dependent

The development branch includes one-time recovery-code enrollment and reset, plus account deletion requiring the current password. Recovery-code hashes are stored in a private database table; the code is displayed once and is not stored in plaintext by PrepEd. The recovery and deletion functions, atomic progress synchronization migration, and matching database changes are not yet deployed to production.

Do not represent recovery-code reset or in-app account deletion as available in the public policy until deployment, security review, and staging/live-account tests confirm the exact behavior. If enabled, the policy must explain how account data is deleted, what remains in backups or security logs, and how long residual data is retained.

## 7. Retention and deletion

**Retention schedule: [LEGAL / OPERATOR INPUT REQUIRED]**

Before publication, specify retention periods for:
- Account identifiers and authentication records.
- Cloud study progress and exam-session history.
- Recovery-code hashes and account-security records.
- IP addresses, rate-limit records, and operational logs.
- Backups and disaster-recovery copies.

Describe the actual account-deletion workflow and the time required for data to disappear from backups and provider systems. Do not promise immediate or complete deletion unless the deployed infrastructure and provider contracts support that promise.

## 8. Your choices and rights

Local study use may be available without an account. Account-based cloud synchronization requires registration. Users may stop using the app at any time.

Applicable privacy laws may provide rights to access, correct, delete, or obtain a copy of personal information, or to object to or restrict certain processing. The operator must identify the rights that apply to its users and provide a verified request channel and response process.

**Privacy request channel: [INSERT VERIFIED EMAIL / WEB FORM]**

## 9. Children's privacy and age rating

The intended audience and App Store age rating have not been finalized. Do not state that PrepEd is directed to children or that it knowingly collects children's information until the product owner completes the age-rating questionnaire and legal review. If the product is not intended for children, state the actual minimum age and enforce any required age restrictions.

## 10. International processing

The locations of all providers, subprocessors, and backup regions must be confirmed. If personal information is transferred across borders, add the required transfer disclosures and safeguards for the jurisdictions in which the service operates.

**Provider locations and transfer mechanism: [LEGAL / PROVIDER CONFIRMATION REQUIRED]**

## 11. Changes to this policy

This policy must be updated when the app's data practices, providers, SDKs, account features, or retention periods change. The effective date should be revised when a material update is published. Provide notice where required by law.

## 12. Contact

[INSERT VERIFIED LEGAL OPERATOR NAME]  
[INSERT VERIFIED PRIVACY EMAIL]  
[INSERT VERIFIED MAILING ADDRESS]

---

## Publication blockers

- [ ] Confirm the legal operator and contracting entity.
- [ ] Confirm intended audience, minimum age, and App Store age-rating answers.
- [ ] Verify the final signed binary, SDK inventory, diagnostics, and network endpoints.
- [ ] Confirm Supabase, hosting, GitHub, and HIBP provider terms, subprocessors, and data locations.
- [ ] Confirm operational-log, progress, recovery-code, and backup retention periods.
- [ ] Deploy and validate account recovery, account deletion, and progress synchronization before describing them as available.
- [ ] Verify actual account deletion and residual backup behavior.
- [ ] Complete jurisdiction-specific privacy review and user-rights workflow.
- [ ] Publish at a stable HTTPS URL and verify public access.
- [ ] Align the App Store privacy label with the final binary and backend.

**This draft is not legal advice and is not publication-ready.**

# PrepEd Support — publication draft

**Status:** draft only; do not publish until contact details and production behavior are verified  
**Support URL:** [PUBLISH AT A STABLE HTTPS URL]  
**Support email:** [INSERT VERIFIED SUPPORT EMAIL]  
**Operator:** [INSERT VERIFIED LEGAL ENTITY / OPERATOR NAME]

## Getting help

For PrepEd app support, contact **[INSERT VERIFIED SUPPORT EMAIL]**. Include:
- App version and build number.
- iOS version and device model.
- The certification area and screen where the issue occurred.
- The steps that reproduce the problem.
- A screenshot only if it does not expose passwords, recovery codes, or other private information.

Never email your password, authentication token, or one-time recovery code. PrepEd support will never ask you to disclose them.

## Account access

### Username and password

Use the username and password created for your PrepEd account. If registration or sign-in fails, confirm that the username is spelled correctly, the device is online, and the app is updated. Do not create multiple accounts to work around an authentication error; contact support if the issue persists.

### Password recovery

**Deployment-dependent:** the development branch implements one-time recovery codes for username-only accounts. This feature is not available to users until the backend endpoint and database migration have been deployed and staging/live-account tests have passed.

If recovery codes are enabled in a future release:
- Save the code securely when it is shown.
- The code is intended for one-time use.
- Do not send the code to support.
- Contact support if a reset attempt reports an ambiguous failure.

### Account deletion

**Deployment-dependent:** in-app account deletion is implemented in the development branch but is not available until deployed and verified. Until then, do not promise that account deletion can be completed from the app. Publish the actual request channel and processing timeline after the operator confirms the workflow and backup-retention behavior.

## Study progress and synchronization

Study progress may be stored locally on the device. Account-based cloud synchronization and multi-device conflict handling are not considered released until the backend migration and Edge Functions have been deployed and validated with dedicated test accounts on multiple devices.

If progress appears missing:
1. Do not uninstall the app or clear its data before contacting support.
2. Confirm the certification and subject selected.
3. Record the approximate last time the progress appeared.
4. Contact support with the app version and non-sensitive reproduction steps.

Do not send exported account data unless support provides a verified secure method.

## Certification content

PrepEd provides educational practice questions and explanations for nursing-certification study. It is not affiliated with or endorsed by AACN, ANCC, AANPCB, Barkley, or other certification bodies unless a written agreement is explicitly disclosed.

Question explanations and references are educational materials, not patient-specific clinical advice. Follow current clinical guidance, institutional policy, and the certifying organization's official materials.

Report suspected errors in a question by providing its question ID, the issue, and a source citation if available. Do not include patient-identifying information.

## Privacy and security

Read the published privacy policy at **[INSERT VERIFIED PRIVACY POLICY URL]**. The policy is currently a draft and must be reviewed against the final app binary, production backend, provider terms, and retention settings before publication.

For privacy requests, contact **[INSERT VERIFIED PRIVACY EMAIL]**. Do not include passwords, recovery codes, or authentication tokens in a request.

## Accessibility feedback

If text sizing, VoiceOver, contrast, keyboard navigation, or another accessibility feature prevents you from using the app, contact support and describe the screen and assistive technology settings involved. Do not include sensitive account credentials.

## Service status

**Status page:** [OPTIONAL — PUBLISH ONLY IF A MAINTAINED STATUS PAGE EXISTS]

If a sign-in, sync, or content-delivery service is unavailable, check the published status page if one exists. Do not claim a service-status page is available until it has been deployed and maintained.

---

## Publication blockers

- [ ] Confirm the legal operator and support owner.
- [ ] Supply a monitored support email and privacy email.
- [ ] Publish this page at a stable HTTPS URL.
- [ ] Publish the reviewed privacy policy and link it here.
- [ ] Confirm recovery-code and account-deletion features are deployed before describing them as available.
- [ ] Confirm cloud progress sync and multi-device support are deployed before promising cross-device continuity.
- [ ] Verify support response expectations and privacy request timelines.
- [ ] Confirm certification-body affiliation language and content disclaimers.
- [ ] Test all public links from outside the developer environment.

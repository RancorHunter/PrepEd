import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";

const base = process.env.SUPABASE_URL;
const anonKey = process.env.SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
assert.ok(base && anonKey && serviceKey, "Local Supabase test environment is incomplete.");

const random = () => randomBytes(12).toString("hex");
const username = "ci" + random().slice(0, 18);
const initialPassword = "PrepEd!" + random() + "Aa9";
const resetPassword = "Reset!" + random() + "Bb8";
const headers = { apikey: anonKey, "Content-Type": "application/json" };

async function request(path, body, token) {
  const response = await fetch(base + path, {
    method: "POST",
    headers: { ...headers, ...(token ? { Authorization: "Bearer " + token } : {}) },
    body: JSON.stringify(body)
  });
  const payload = await response.json().catch(() => ({}));
  return { response, payload };
}
async function signIn(accountUsername, password) {
  const response = await fetch(base + "/auth/v1/token?grant_type=password", {
    method: "POST",
    headers,
    body: JSON.stringify({ email: accountUsername + "@users.preped.invalid", password })
  });
  const payload = await response.json().catch(() => ({}));
  assert.equal(response.status, 200, "Auth sign-in failed: " + (payload.msg || payload.message || response.status));
  return payload;
}

const registration = await request("/functions/v1/username-register", { username, password: initialPassword });
assert.equal(registration.response.status, 201, "Registration failed: " + (registration.payload.error || registration.response.status));
const firstRecoveryCode = registration.payload.recoveryCode;
assert.match(firstRecoveryCode, /^[A-Za-z0-9_-]{32}$/, "Registration did not return a valid one-time recovery code.");
const createdSession = await signIn(username, initialPassword);
const firstRefresh = await fetch(base + "/auth/v1/token?grant_type=refresh_token", {
  method: "POST", headers, body: JSON.stringify({ refresh_token: createdSession.refresh_token })
});
assert.equal(firstRefresh.status, 200, "Initial refresh-token rotation failed: " + await firstRefresh.clone().text());
const rotatedSession = await firstRefresh.json();
assert.ok(rotatedSession.access_token && rotatedSession.refresh_token, "Refresh response omitted session tokens.");
assert.notEqual(rotatedSession.refresh_token, createdSession.refresh_token, "Refresh token was not rotated.");
// Supabase permits replay of the immediate parent token and returns the
// already-active child. Verify that safe retry behavior explicitly.
const parentReplay = await fetch(base + "/auth/v1/token?grant_type=refresh_token", {
  method: "POST", headers, body: JSON.stringify({ refresh_token: createdSession.refresh_token })
});
assert.equal(parentReplay.status, 200, "Immediate parent-token retry was not idempotently accepted.");
const parentReplaySession = await parentReplay.json();
assert.equal(parentReplaySession.refresh_token, rotatedSession.refresh_token, "Parent-token retry did not return the active child token.");
// Supabase intentionally supports retrying the parent of the active refresh
// token, even outside the short reuse interval, because a client may have lost
// the prior response. Do not incorrectly classify this documented recovery
// behavior as a replay vulnerability. The destructive security assertion is
// that a password recovery revokes the previous session's refresh token.
const recoverySession = await signIn(username, initialPassword);
const issue = await request("/functions/v1/issue-recovery-code", { password: initialPassword }, recoverySession.access_token);
assert.equal(issue.response.status, 200, "Recovery-code issuance failed: " + (issue.payload.error || issue.response.status));
const preservedSession = await fetch(base + "/auth/v1/user", {
  headers: { ...headers, Authorization: "Bearer " + recoverySession.access_token }
});
assert.equal(preservedSession.status, 200, "Issuing a recovery code revoked the user's existing device session.");
const currentRecoveryCode = issue.payload.recoveryCode;
assert.match(currentRecoveryCode, /^[A-Za-z0-9_-]{32}$/);
assert.notEqual(currentRecoveryCode, firstRecoveryCode, "Recovery-code rotation did not replace the prior code.");

const rotatedCodeAttempt = await request("/functions/v1/recover-account", {
  username, recoveryCode: firstRecoveryCode, newPassword: resetPassword
});
assert.equal(rotatedCodeAttempt.response.status, 400, "A recovery code remained valid after rotation.");

const reset = await request("/functions/v1/recover-account", {
  username, recoveryCode: currentRecoveryCode, newPassword: resetPassword
});
assert.equal(reset.response.status, 200, "Password recovery failed: " + (reset.payload.error || reset.response.status));

const staleRefresh = await fetch(base + "/auth/v1/token?grant_type=refresh_token", {
  method: "POST", headers, body: JSON.stringify({ refresh_token: recoverySession.refresh_token })
});
assert.notEqual(staleRefresh.status, 200, "Password recovery did not revoke the prior session refresh token.");

const reusedCodeAttempt = await request("/functions/v1/recover-account", {
  username, recoveryCode: currentRecoveryCode, newPassword: initialPassword
});
assert.equal(reusedCodeAttempt.response.status, 400, "Recovery code was reusable.");

const oldPasswordAttempt = await fetch(base + "/auth/v1/token?grant_type=password", {
  method: "POST", headers, body: JSON.stringify({ email: username + "@users.preped.invalid", password: initialPassword })
});
assert.notEqual(oldPasswordAttempt.status, 200, "Old password remained valid after reset.");
const resetSession = await signIn(username, resetPassword);
const userId = resetSession.user.id;
const recoveryRevokedSession = recoverySession;
const progressKey = "preped:fnp:v1:progress:aanpcb-fnp-c";

async function mergeProgress(accessToken, incoming) {
  const response = await fetch(base + "/rest/v1/rpc/merge_user_progress", {
    method: "POST",
    headers: { ...headers, Authorization: "Bearer " + accessToken },
    body: JSON.stringify({ p_incoming: incoming })
  });
  const details = response.status === 200 ? "" : await response.clone().text();
  assert.equal(response.status, 200, "Progress merge failed: " + details);
}

async function readProgress(accessToken, targetUserId) {
  const response = await fetch(
    base + "/rest/v1/user_progress?user_id=eq." + targetUserId + "&select=user_id,payload",
    { headers: { ...headers, Authorization: "Bearer " + accessToken } }
  );
  assert.equal(response.status, 200, "Progress read failed: " + await response.clone().text());
  return response.json();
}

// Two independent sign-in sessions for one account simulate two devices. Both
// write concurrently to the same certification key; the row-locked RPC must
// preserve both attempts regardless of commit order.
const secondDeviceSession = await signIn(username, resetPassword);
await Promise.all([
  mergeProgress(resetSession.access_token, {
    [progressKey]: { attempts: [{ questionId: "SYNC-DEVICE-A", attemptedAt: "2026-12-28T03:30:00.000Z", selectedOptionId: "A" }] }
  }),
  mergeProgress(secondDeviceSession.access_token, {
    [progressKey]: { attempts: [{ questionId: "SYNC-DEVICE-B", attemptedAt: "2026-12-28T03:30:01.000Z", selectedOptionId: "B" }] }
  })
]);
const mergedProgress = await readProgress(secondDeviceSession.access_token, userId);
assert.equal(mergedProgress.length, 1, "The first account did not receive its own progress row.");
const mergedAttempts = mergedProgress[0].payload[progressKey].attempts;
assert.deepEqual(
  mergedAttempts.map(item => item.questionId).sort(),
  ["SYNC-DEVICE-A", "SYNC-DEVICE-B"],
  "Concurrent device writes did not preserve both question attempts."
);
assert.deepEqual(
  await readProgress(recoveryRevokedSession.access_token, userId),
  [],
  "Password recovery left an already-issued access JWT able to read account progress."
);
const recoveryRevokedWrite = await fetch(base + "/rest/v1/rpc/merge_user_progress", {
  method: "POST",
  headers: { ...headers, Authorization: "Bearer " + recoveryRevokedSession.access_token },
  body: JSON.stringify({ p_incoming: { [progressKey]: { attempts: [{ questionId: "REVOKED-RECOVERY", attemptedAt: new Date().toISOString(), selectedOptionId: "A" }] } } })
});
assert.notEqual(recoveryRevokedWrite.status, 200, "Password recovery left an already-issued access JWT able to write account progress.");

// A second account uses the same local-storage key name but must have a
// completely separate cloud row. Cross-account reads must be filtered by RLS.
const secondUsername = "ci" + random().slice(0, 18);
const secondPassword = "Other!" + random() + "Cc7";
// Use the local service-role admin API for the second fixture so this test does
// not weaken or trip the public username-registration rate limit.
const secondAdminCreate = await fetch(base + "/auth/v1/admin/users", {
  method: "POST",
  headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey, "Content-Type": "application/json" },
  body: JSON.stringify({
    email: secondUsername + "@users.preped.invalid",
    password: secondPassword,
    email_confirm: true,
    user_metadata: { username: secondUsername }
  })
});
assert([200, 201].includes(secondAdminCreate.status), "Second-account fixture creation failed: " + await secondAdminCreate.clone().text());
const secondSession = await signIn(secondUsername, secondPassword);
const secondUserId = secondSession.user.id;
await mergeProgress(secondSession.access_token, {
  [progressKey]: { attempts: [{ questionId: "ACCOUNT-TWO-ONLY", attemptedAt: "2026-12-28T03:31:00.000Z", selectedOptionId: "C" }] }
});
const crossAccountRead = await readProgress(secondSession.access_token, userId);
assert.deepEqual(crossAccountRead, [], "RLS exposed the first account's progress to the second account.");
const secondOwnProgress = await readProgress(secondSession.access_token, secondUserId);
assert.equal(secondOwnProgress.length, 1, "The second account's progress was not isolated in its own row.");
assert.deepEqual(
  secondOwnProgress[0].payload[progressKey].attempts.map(item => item.questionId),
  ["ACCOUNT-TWO-ONLY"]
);

const localLogout = await request("/auth/v1/logout?scope=local", {}, resetSession.access_token);
assert([200, 204].includes(localLogout.response.status), "Local sign-out failed.");
assert.deepEqual(
  await readProgress(resetSession.access_token, userId),
  [],
  "Local sign-out left an already-issued access JWT able to read account progress."
);
const localRevokedWrite = await fetch(base + "/rest/v1/rpc/merge_user_progress", {
  method: "POST",
  headers: { ...headers, Authorization: "Bearer " + resetSession.access_token },
  body: JSON.stringify({ p_incoming: { [progressKey]: { attempts: [{ questionId: "REVOKED-LOCAL", attemptedAt: new Date().toISOString(), selectedOptionId: "B" }] } } })
});
assert.notEqual(localRevokedWrite.status, 200, "Local sign-out left an already-issued access JWT able to write account progress.");
assert.equal(
  (await readProgress(secondDeviceSession.access_token, userId)).length,
  1,
  "Local sign-out incorrectly blocked the still-active second device."
);
const revokedRefresh = await fetch(base + "/auth/v1/token?grant_type=refresh_token", {
  method: "POST", headers, body: JSON.stringify({ refresh_token: resetSession.refresh_token })
});
assert.notEqual(revokedRefresh.status, 200, "Local sign-out left the prior refresh token valid.");

const wrongDelete = await request("/functions/v1/delete-account", { password: initialPassword }, secondDeviceSession.access_token);
assert.equal(wrongDelete.response.status, 401, "Account deletion accepted an incorrect current password.");

const deletion = await request("/functions/v1/delete-account", { password: resetPassword }, secondDeviceSession.access_token);
assert.equal(deletion.response.status, 200, "Account deletion failed: " + (deletion.payload.error || deletion.response.status));
assert.equal(deletion.payload.deleted, true);

const adminUser = await fetch(base + "/auth/v1/admin/users/" + userId, {
  headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey }
});
assert.equal(adminUser.status, 404, "Auth identity still exists after deletion.");

const remainingProgress = await fetch(base + "/rest/v1/user_progress?user_id=eq." + userId + "&select=user_id", {
  headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey }
});
assert.equal(remainingProgress.status, 200);
assert.deepEqual(await remainingProgress.json(), [], "Cloud progress did not cascade after account deletion.");

const secondAdminUser = await fetch(base + "/auth/v1/admin/users/" + secondUserId, {
  headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey }
});
assert.equal(secondAdminUser.status, 200, "Deleting the first account affected the second account.");
const secondRemainingProgress = await fetch(base + "/rest/v1/user_progress?user_id=eq." + secondUserId + "&select=user_id,payload", {
  headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey }
});
assert.equal(secondRemainingProgress.status, 200);
const secondRows = await secondRemainingProgress.json();
assert.equal(secondRows.length, 1, "Deleting the first account affected the second account's progress.");

console.log("Local Supabase Auth integration passed: registration, recovery-code rotation, one-time reset, password change, two-device concurrent sync, cross-account RLS isolation, reauthentication, account deletion, and per-account progress cascade.");

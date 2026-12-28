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
async function signIn(password) {
  const response = await fetch(base + "/auth/v1/token?grant_type=password", {
    method: "POST",
    headers,
    body: JSON.stringify({ email: username + "@users.preped.invalid", password })
  });
  const payload = await response.json().catch(() => ({}));
  assert.equal(response.status, 200, "Auth sign-in failed: " + (payload.msg || payload.message || response.status));
  return payload;
}

const registration = await request("/functions/v1/username-register", { username, password: initialPassword });
assert.equal(registration.response.status, 201, "Registration failed: " + (registration.payload.error || registration.response.status));
const firstRecoveryCode = registration.payload.recoveryCode;
assert.match(firstRecoveryCode, /^[A-Za-z0-9_-]{32}$/, "Registration did not return a valid one-time recovery code.");
const createdSession = await signIn(initialPassword);

const issue = await request("/functions/v1/issue-recovery-code", { password: initialPassword }, createdSession.access_token);
assert.equal(issue.response.status, 200, "Recovery-code issuance failed: " + (issue.payload.error || issue.response.status));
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
  method: "POST", headers, body: JSON.stringify({ refresh_token: createdSession.refresh_token })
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
const resetSession = await signIn(resetPassword);
const userId = resetSession.user.id;

const progress = await fetch(base + "/rest/v1/rpc/merge_user_progress", {
  method: "POST",
  headers: { ...headers, Authorization: "Bearer " + resetSession.access_token },
  body: JSON.stringify({ p_incoming: { "preped:fnp:v1:progress:aanpcb-fnp-c": { attempts: [] } } })
});
const progressError = progress.status === 200 ? "" : await progress.clone().text();
assert.equal(progress.status, 200, "Could not create test progress before account deletion: " + progressError);

const wrongDelete = await request("/functions/v1/delete-account", { password: initialPassword }, resetSession.access_token);
assert.equal(wrongDelete.response.status, 401, "Account deletion accepted an incorrect current password.");

const deletion = await request("/functions/v1/delete-account", { password: resetPassword }, resetSession.access_token);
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

console.log("Local Supabase Auth integration passed: registration, recovery-code rotation, one-time reset, password change, reauthentication, account deletion, and progress cascade.");

import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";

const base = process.env.PREPED_STAGING_URL;
const anonKey = process.env.PREPED_STAGING_PUBLISHABLE_KEY;
assert.ok(base && anonKey, "Staging URL and publishable key are required.");
const headers = { apikey: anonKey, "Content-Type": "application/json" };
const random = () => randomBytes(18).toString("hex");
const accounts = [
  { username: "stg" + random().slice(0, 18), password: "Aa9!" + random() },
  { username: "stg" + random().slice(0, 18), password: "Bb8!" + random() }
];
let activeSessionA;
let activeSessionB;

async function post(path, body, token) {
  const response = await fetch(base + path, {
    method: "POST",
    headers: { ...headers, ...(token ? { Authorization: "Bearer " + token } : {}) },
    body: JSON.stringify(body)
  });
  const payload = await response.json().catch(() => ({}));
  return { response, payload };
}
async function signIn(account, password = account.password) {
  const { response, payload } = await post("/auth/v1/token?grant_type=password", {
    email: account.username + "@users.preped.invalid", password
  });
  assert.equal(response.status, 200, "Staging sign-in failed: " + (payload.msg || payload.message || response.status));
  return payload;
}
async function register(account) {
  const result = await post("/functions/v1/username-register", {
    username: account.username, password: account.password
  });
  assert.equal(result.response.status, 201, "Staging registration failed: " + (result.payload.error || result.response.status));
  assert.match(result.payload.recoveryCode, /^[A-Za-z0-9_-]{32}$/);
  return result.payload.recoveryCode;
}
async function deleteAccount(account, session) {
  const result = await post("/functions/v1/delete-account", { password: account.password }, session.access_token);
  assert.equal(result.response.status, 200, "Staging account deletion failed: " + (result.payload.error || result.response.status));
  assert.equal(result.payload.deleted, true);
}

try {
  const originalCode = await register(accounts[0]);
  const firstSession = await signIn(accounts[0]);
  activeSessionA = firstSession;
  const rotated = await post("/auth/v1/token?grant_type=refresh_token", {
    refresh_token: firstSession.refresh_token
  });
  assert.equal(rotated.response.status, 200, "Staging refresh-token rotation failed.");
  assert.notEqual(rotated.payload.refresh_token, firstSession.refresh_token, "Refresh token was not rotated.");
  // Verify Supabase's documented safe retry behavior: replaying the immediate
  // parent returns the already-active child token rather than rotating again.
  const parentReplay = await post("/auth/v1/token?grant_type=refresh_token", {
    refresh_token: firstSession.refresh_token
  });
  assert.equal(parentReplay.response.status, 200, "Immediate parent-token retry was not idempotently accepted.");
  assert.equal(parentReplay.payload.refresh_token, rotated.payload.refresh_token, "Parent-token retry did not return the active child token.");
  // Supabase accepts an immediate parent retry and returns the active child.
  // After rotating that child again and allowing the configured 10-second
  // reuse interval to expire, replaying the original grandparent must terminate
  // the session. Wait 20 seconds to avoid boundary/timing flakiness.
  const secondRotation = await post("/auth/v1/token?grant_type=refresh_token", {
    refresh_token: rotated.payload.refresh_token
  });
  assert.equal(secondRotation.response.status, 200, "Second staging refresh-token rotation failed.");
  assert.notEqual(secondRotation.payload.refresh_token, rotated.payload.refresh_token, "Second staging refresh token was not rotated.");
  await new Promise(resolve => setTimeout(resolve, 20_000));
  const grandparentReplay = await post("/auth/v1/token?grant_type=refresh_token", {
    refresh_token: firstSession.refresh_token
  });
  assert.notEqual(grandparentReplay.response.status, 200, "A superseded staging grandparent refresh token remained reusable after the configured reuse interval.");

  // Replay detection terminates that session; reauthenticate before continuing
  // recovery and multi-device acceptance assertions.
  activeSessionA = await signIn(accounts[0]);

  const issued = await post("/functions/v1/issue-recovery-code", { password: accounts[0].password }, activeSessionA.access_token);
  assert.equal(issued.response.status, 200, "Staging recovery-code rotation failed.");
  assert.match(issued.payload.recoveryCode, /^[A-Za-z0-9_-]{32}$/);
  assert.notEqual(issued.payload.recoveryCode, originalCode, "Recovery code did not rotate.");
  const oldCode = await post("/functions/v1/recover-account", {
    username: accounts[0].username, recoveryCode: originalCode, newPassword: "Cc7!" + random()
  });
  assert.equal(oldCode.response.status, 400, "Superseded recovery code remained valid.");

  const replacementPassword = "Dd6!" + random();
  const recovered = await post("/functions/v1/recover-account", {
    username: accounts[0].username, recoveryCode: issued.payload.recoveryCode, newPassword: replacementPassword
  });
  assert.equal(recovered.response.status, 200, "Staging one-time account recovery failed.");
  accounts[0].password = replacementPassword;
  const reused = await post("/functions/v1/recover-account", {
    username: accounts[0].username, recoveryCode: issued.payload.recoveryCode, newPassword: "Ee5!" + random()
  });
  assert.equal(reused.response.status, 400, "Staging recovery code was reusable.");
  const sessionA = await signIn(accounts[0]);
  activeSessionA = sessionA;

  const codeB = await register(accounts[1]);
  const sessionA2 = await signIn(accounts[0]);
  const sessionB = await signIn(accounts[1]);
  activeSessionB = sessionB;
  const key = "preped:fnp:v1:progress:aanpcb-fnp-c";
  async function merge(session, questionId) {
    const result = await post("/rest/v1/rpc/merge_user_progress", {
      p_incoming: { [key]: { attempts: [{ questionId, attemptedAt: new Date().toISOString(), selectedOptionId: "A" }] } }
    }, session.access_token);
    assert.equal(result.response.status, 200, "Staging progress merge failed: " + (result.payload.message || result.payload.error || result.response.status));
  }
  async function read(session, userId) {
    const response = await fetch(base + "/rest/v1/user_progress?user_id=eq." + userId + "&select=user_id,payload", {
      headers: { ...headers, Authorization: "Bearer " + session.access_token }
    });
    assert.equal(response.status, 200, "Staging progress read failed.");
    return response.json();
  }
  await Promise.all([
    merge(sessionA, "STAGING-DEVICE-A"),
    merge(sessionA2, "STAGING-DEVICE-B"),
    merge(sessionB, "STAGING-ACCOUNT-B")
  ]);
  const ownA = await read(sessionA, sessionA.user.id);
  assert.equal(ownA.length, 1, "Account A did not read its own cloud progress.");
  assert.deepEqual(
    ownA[0].payload[key].attempts.map(item => item.questionId).sort(),
    ["STAGING-DEVICE-A", "STAGING-DEVICE-B"],
    "Concurrent same-account device writes were not both preserved."
  );
  assert.deepEqual(await read(sessionB, sessionA.user.id), [], "Cross-account RLS exposed account A progress.");
  assert.equal((await read(sessionB, sessionB.user.id)).length, 1, "Account B did not read its own cloud progress.");

  await deleteAccount(accounts[0], sessionA);
  const deletedRead = await fetch(base + "/rest/v1/user_progress?user_id=eq." + sessionA.user.id + "&select=user_id", {
    headers: { ...headers, Authorization: "Bearer " + sessionB.access_token }
  });
  assert.equal(deletedRead.status, 200);
  assert.deepEqual(await deletedRead.json(), [], "Deleted account progress was not cascaded.");
  await deleteAccount(accounts[1], sessionB);

  console.log("STAGING ACCEPTANCE PASSED: two synthetic registrations, sign-in, refresh-token rotation/replay rejection, recovery-code rotation, one-time recovery, concurrent independent account progress, cross-account RLS isolation, account deletion, and progress cascade.");
} catch (error) {
  console.error(error);
  // Best-effort cleanup: a failed replay assertion may have correctly revoked
  // the session held above. Reauthenticate with the current synthetic password
  // before giving up, so failed acceptance runs do not strand test accounts.
  for (const [account, session] of [[accounts[0], activeSessionA], [accounts[1], activeSessionB]]) {
    try {
      await deleteAccount(account, session ?? await signIn(account));
    } catch {
      try {
        const freshSession = await signIn(account);
        await deleteAccount(account, freshSession);
      } catch {}
    }
  }
  process.exitCode = 1;
}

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
async function readProgress(session, userId) {
  const response = await fetch(base + "/rest/v1/user_progress?user_id=eq." + userId + "&select=user_id,payload", {
    headers: { ...headers, Authorization: "Bearer " + session.access_token }
  });
  assert.equal(response.status, 200, "Staging progress read failed.");
  return response.json();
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
  // The immediate parent is a documented safe retry, but after another
  // rotation the original token is a grandparent. Outside the 10-second reuse
  // interval it must be rejected and the entire refresh-token family revoked.
  const secondRotation = await post("/auth/v1/token?grant_type=refresh_token", {
    refresh_token: rotated.payload.refresh_token
  });
  assert.equal(secondRotation.response.status, 200, "Second staging refresh-token rotation failed.");
  await new Promise(resolve => setTimeout(resolve, 15_000));
  const grandparentReplay = await post("/auth/v1/token?grant_type=refresh_token", {
    refresh_token: firstSession.refresh_token
  });
  assert.notEqual(grandparentReplay.response.status, 200, "A superseded grandparent refresh token was accepted outside the reuse interval.");
  const activeAfterGrandparentReplay = await post("/auth/v1/token?grant_type=refresh_token", {
    refresh_token: secondRotation.payload.refresh_token
  });
  assert.equal(
    activeAfterGrandparentReplay.response.status,
    200,
    "Rejecting a stale grandparent token must preserve the active child session."
  );
  activeSessionA = { ...firstSession, ...activeAfterGrandparentReplay.payload };
  const issued = await post("/functions/v1/issue-recovery-code", { password: accounts[0].password }, activeSessionA.access_token);
  assert.equal(issued.response.status, 200, "Staging recovery-code rotation failed.");
  assert.match(issued.payload.recoveryCode, /^[A-Za-z0-9_-]{32}$/);
  assert.notEqual(issued.payload.recoveryCode, originalCode, "Recovery code did not rotate.");
  const oldCode = await post("/functions/v1/recover-account", {
    username: accounts[0].username, recoveryCode: originalCode, newPassword: "Cc7!" + random()
  });
  assert.equal(oldCode.response.status, 400, "Superseded recovery code remained valid.");

  const replacementPassword = "Dd6!" + random();
  const recoveryRevokedSession = activeSessionA;
  const recovered = await post("/functions/v1/recover-account", {
    username: accounts[0].username, recoveryCode: issued.payload.recoveryCode, newPassword: replacementPassword
  });
  assert.equal(recovered.response.status, 200, "Staging one-time account recovery failed.");
  accounts[0].password = replacementPassword;
  const staleRefresh = await post("/auth/v1/token?grant_type=refresh_token", {
    refresh_token: activeSessionA.refresh_token
  });
  assert.notEqual(staleRefresh.response.status, 200, "Password recovery did not revoke the prior staging session refresh token.");
  const reused = await post("/functions/v1/recover-account", {
    username: accounts[0].username, recoveryCode: issued.payload.recoveryCode, newPassword: "Ee5!" + random()
  });
  assert.equal(reused.response.status, 400, "Staging recovery code was reusable.");
  const sessionA = await signIn(accounts[0]);
  activeSessionA = sessionA;

  const codeB = await register(accounts[1]);
  let sessionA2 = await signIn(accounts[0]);
  const localLogout = await post("/auth/v1/logout?scope=local", {}, sessionA.access_token);
  assert([200, 204].includes(localLogout.response.status), "Local sign-out failed: " + localLogout.response.status);
  const revokedLocalRefresh = await post("/auth/v1/token?grant_type=refresh_token", {
    refresh_token: sessionA.refresh_token
  });
  assert.notEqual(revokedLocalRefresh.response.status, 200, "Local sign-out left the current device refresh token valid.");
  const survivingDeviceRefresh = await post("/auth/v1/token?grant_type=refresh_token", {
    refresh_token: sessionA2.refresh_token
  });
  assert.equal(survivingDeviceRefresh.response.status, 200, "Local sign-out incorrectly revoked another device session.");
  sessionA2 = { ...sessionA2, ...survivingDeviceRefresh.payload };
  activeSessionA = sessionA2;
  const sessionA3 = await signIn(accounts[0]);
  const sessionB = await signIn(accounts[1]);
  activeSessionB = sessionB;
  const key = "preped:fnp:v1:progress:aanpcb-fnp-c";
  const historyKey = "preped:fnp:v1:examHistory:aanpcb-fnp-c";
  const attemptIdempotencyKey = "preped:fnp:v1:progress:attempt-idempotency-staging";
  const sharedCompletionTime = "2026-12-28T00:02:00.000Z";
  const deviceHistory = [
    { id: "STAGING-SESSION-A", completedAt: sharedCompletionTime, mode: "Mock Exam", total: 100, correct: 80 },
    { id: "STAGING-SESSION-B", completedAt: sharedCompletionTime, mode: "Mock Exam", total: 100, correct: 79 }
  ];
  async function merge(session, questionId, examHistory = null) {
    const p_incoming = {
      [key]: { attempts: [{ questionId, attemptedAt: new Date().toISOString(), selectedOptionId: "A" }] }
    };
    if (examHistory) p_incoming[historyKey] = examHistory;
    const result = await post("/rest/v1/rpc/merge_user_progress", { p_incoming }, session.access_token);
    assert.equal(result.response.status, 200, "Staging progress merge failed: " + (result.payload.message || result.payload.error || result.response.status));
  }
  await Promise.all([
    merge(sessionA2, "STAGING-DEVICE-A", deviceHistory),
    merge(sessionA3, "STAGING-DEVICE-B", deviceHistory),
    merge(sessionB, "STAGING-ACCOUNT-B")
  ]);
  const recoveredAttemptBase = {
    questionId: "STAGING-SESSION-QUESTION",
    sessionID: "STAGING-RECOVERED-SESSION",
    attemptedAt: "2026-12-29T12:00:00.000Z",
    selectedOptionId: "A",
    correct: false
  };
  const recoveredAttemptFirst = await post("/rest/v1/rpc/merge_user_progress", {
    p_incoming: {
      [attemptIdempotencyKey]: {
        attempts: [
          recoveredAttemptBase,
          { ...recoveredAttemptBase, sessionID: "STAGING-OTHER-SESSION", selectedOptionId: "C", correct: true }
        ]
      }
    }
  }, sessionA2.access_token);
  assert.equal(recoveredAttemptFirst.response.status, 200, "Initial session-scoped attempt merge failed.");
  const recoveredAttemptRetry = await post("/rest/v1/rpc/merge_user_progress", {
    p_incoming: {
      [attemptIdempotencyKey]: {
        attempts: [{
          ...recoveredAttemptBase,
          attemptedAt: "2026-12-29T12:00:01.000Z",
          selectedOptionId: "B",
          correct: true
        }]
      }
    }
  }, sessionA3.access_token);
  assert.equal(recoveredAttemptRetry.response.status, 200, "Recovered session-scoped attempt retry failed.");
  const ownA = await readProgress(sessionA2, sessionA2.user.id);
  assert.equal(ownA.length, 1, "Account A did not read its own cloud progress.");
  assert.deepEqual(
    ownA[0].payload[key].attempts.map(item => item.questionId).sort(),
    ["STAGING-DEVICE-A", "STAGING-DEVICE-B"],
    "Concurrent same-account device writes were not both preserved."
  );
  assert.deepEqual(
    ownA[0].payload[historyKey].map(item => item.id).sort(),
    ["STAGING-SESSION-A", "STAGING-SESSION-B"],
    "Concurrent same-time exam sessions with different stable IDs were collapsed."
  );
  const recoveredAttempts = ownA[0].payload[attemptIdempotencyKey].attempts;
  assert.equal(recoveredAttempts.length, 2, "A recovered write duplicated an existing session/question attempt.");
  assert.equal(
    recoveredAttempts.find(item => item.sessionID === "STAGING-RECOVERED-SESSION")?.selectedOptionId,
    "B",
    "The newer recovered answer did not replace the earlier session/question attempt."
  );
  assert.equal(
    recoveredAttempts.find(item => item.sessionID === "STAGING-OTHER-SESSION")?.selectedOptionId,
    "C",
    "A separate session's attempt was lost during idempotent merge."
  );
  assert.deepEqual(
    await readProgress(recoveryRevokedSession, sessionA2.user.id),
    [],
    "Password recovery left an already-issued access JWT able to read account progress."
  );
  assert.deepEqual(
    await readProgress(sessionA, sessionA2.user.id),
    [],
    "Local sign-out left an already-issued access JWT able to read account progress."
  );
  const revokedDeviceWrite = await post("/rest/v1/rpc/merge_user_progress", {
    p_incoming: { [key]: { attempts: [{ questionId: "REVOKED-DEVICE", attemptedAt: new Date().toISOString(), selectedOptionId: "B" }] } }
  }, sessionA.access_token);
  assert.notEqual(revokedDeviceWrite.response.status, 200, "Local sign-out left an already-issued access JWT able to write account progress.");
  assert.deepEqual(await readProgress(sessionB, sessionA2.user.id), [], "Cross-account RLS exposed account A progress.");
  assert.equal((await readProgress(sessionB, sessionB.user.id)).length, 1, "Account B did not read its own cloud progress.");

  await deleteAccount(accounts[0], sessionA2);
  const deletedAccountRefresh = await post("/auth/v1/token?grant_type=refresh_token", {
    refresh_token: sessionA2.refresh_token
  });
  assert.notEqual(deletedAccountRefresh.response.status, 200, "Deleted account refresh token remained valid.");
  assert.deepEqual(
    await readProgress(sessionA2, sessionA2.user.id),
    [],
    "Account deletion left an already-issued access JWT able to read progress."
  );
  const deletedRead = await fetch(base + "/rest/v1/user_progress?user_id=eq." + sessionA.user.id + "&select=user_id", {
    headers: { ...headers, Authorization: "Bearer " + sessionB.access_token }
  });
  assert.equal(deletedRead.status, 200);
  assert.deepEqual(await deletedRead.json(), [], "Deleted account progress was not cascaded.");
  await deleteAccount(accounts[1], sessionB);

  console.log("STAGING ACCEPTANCE PASSED: synthetic registration, refresh rotation/replay handling, recovery-code rotation and one-time recovery, revoked-access-JWT denial after recovery and local sign-out, surviving second-device access, concurrent progress, idempotent session/question attempt recovery, stable exam-history merge, cross-account RLS isolation, account deletion, and progress cascade.");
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

import assert from "node:assert/strict";

const base = process.env.PREPED_STAGING_URL;
const anonKey = process.env.PREPED_STAGING_PUBLISHABLE_KEY;
const username = process.env.PREPED_UI_TEST_USERNAME;
const password = process.env.PREPED_UI_TEST_PASSWORD;
assert.ok(base && anonKey && username && password, "Staging cleanup configuration is required.");

const headers = { apikey: anonKey, "Content-Type": "application/json" };
async function post(path, body, token) {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const response = await fetch(base + path, {
        method: "POST",
        headers: { ...headers, ...(token ? { Authorization: "Bearer " + token } : {}) },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15000)
      });
      const payload = await response.json().catch(() => ({}));
      if ((response.status === 429 || response.status >= 500) && attempt < 4) {
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
        continue;
      }
      return { response, payload };
    } catch (error) {
      lastError = error;
      if (attempt === 4) break;
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
  throw lastError ?? new Error("Staging cleanup request failed after retries.");
}

const session = await post("/auth/v1/token?grant_type=password", {
  email: username + "@users.preped.invalid",
  password
});
if (session.response.status === 400 || session.response.status === 401) {
  console.log("Synthetic native UI account was already deleted or was never created.");
  process.exit(0);
}
assert.equal(
  session.response.status,
  200,
  "Could not sign in to clean up the synthetic native UI account: " + session.response.status
);
const deletion = await post(
  "/functions/v1/delete-account",
  { password },
  session.payload.access_token
);
if (deletion.response.status === 200 && deletion.payload.deleted === true) {
  console.log("Synthetic native UI account cleanup completed.");
} else if (deletion.response.status === 400 || deletion.response.status === 404) {
  console.log("Synthetic native UI account was already deleted.");
} else {
  throw new Error("Synthetic native UI account cleanup failed: " + deletion.response.status + " " + (deletion.payload.error || deletion.payload.message || ""));
}

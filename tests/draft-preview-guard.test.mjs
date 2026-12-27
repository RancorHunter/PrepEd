import test from "node:test";
import assert from "node:assert/strict";
import { isDraftPreviewAllowed } from "../js/draft-preview-guard.js";

test("draft preview is allowed only on local development and the designated integration preview host", () => {
  assert.equal(isDraftPreviewAllowed("localhost"), true);
  assert.equal(isDraftPreviewAllowed("127.0.0.1"), true);
  assert.equal(isDraftPreviewAllowed("preped-integration-preview.onrender.com"), true);

  assert.equal(isDraftPreviewAllowed("preped.onrender.com"), false);
  assert.equal(isDraftPreviewAllowed("www.preped.com"), false);
  assert.equal(isDraftPreviewAllowed("preped-pr-123.onrender.com"), false);
  assert.equal(isDraftPreviewAllowed("example.com"), false);
  assert.equal(isDraftPreviewAllowed(""), false);
  assert.equal(isDraftPreviewAllowed(null), false);
});

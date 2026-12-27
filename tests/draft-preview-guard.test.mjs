import test from "node:test";
import assert from "node:assert/strict";
import { isDraftPreviewAllowed, shouldUseDraftPreview } from "../js/draft-preview-guard.js";

test("draft preview hosts are explicitly allowlisted", () => {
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

test("production CCRN draft preview is blocked without changing other certification preview behavior", () => {
  assert.equal(shouldUseDraftPreview({ hostname: "preped.onrender.com", certificationId: "ccrn-adult-direct-care", requested: true }), false);
  assert.equal(shouldUseDraftPreview({ hostname: "example.com", certificationId: "ccrn-adult-direct-care", requested: true }), false);
  assert.equal(shouldUseDraftPreview({ hostname: "localhost", certificationId: "ccrn-adult-direct-care", requested: true }), true);
  assert.equal(shouldUseDraftPreview({ hostname: "preped-integration-preview.onrender.com", certificationId: "ccrn-adult-direct-care", requested: true }), true);

  assert.equal(shouldUseDraftPreview({ hostname: "preped.onrender.com", certificationId: "aanpcb-fnp-c", requested: true }), true);
  assert.equal(shouldUseDraftPreview({ hostname: "preped.onrender.com", certificationId: "cmc", requested: true }), true);
  assert.equal(shouldUseDraftPreview({ hostname: "preped.onrender.com", certificationId: "barkley-prep", requested: true }), true);
  assert.equal(shouldUseDraftPreview({ hostname: "localhost", certificationId: "ccrn-adult-direct-care", requested: false }), false);
});

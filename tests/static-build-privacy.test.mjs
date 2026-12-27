import test from "node:test";
import assert from "node:assert/strict";
import { getStaticBuildEntries } from "../scripts/build-static-config.mjs";

test("default static production build excludes the unreleased CCRN question JSON", () => {
  const entries = getStaticBuildEntries(false);
  assert.ok(entries.includes("data/ccrn/blueprint.json"), "the public blueprint metadata remains available");
  assert.ok(!entries.includes("data/ccrn/questions.json"), "the draft question bank is not copied into production assets");
});

test("explicit preview build includes the CCRN question JSON for local QA", () => {
  const entries = getStaticBuildEntries(true);
  assert.ok(entries.includes("data/ccrn/questions.json"));
});

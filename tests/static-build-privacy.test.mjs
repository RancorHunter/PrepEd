import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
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

test("Render production configuration uses the default static build without the CCRN draft opt-in", async () => {
  const renderConfig = await readFile(new URL("../render.yaml", import.meta.url), "utf8");
  assert.match(renderConfig, /buildCommand:\\s*npm run check && npm run build:static/);
  assert.doesNotMatch(renderConfig, /PREPED_INCLUDE_CCRN_DRAFTS\\s*=\\s*true/);
});

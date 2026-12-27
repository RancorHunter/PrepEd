const BASE_STATIC_ENTRIES = Object.freeze([
  "index.html",
  "fnp.html",
  "js",
  "data/fnp",
  "data/cmc",
  "data/barkley",
  "data/ccrn/blueprint.json",
  "content/cmc"
]);

export function getStaticBuildEntries(includeCcrnDrafts = false) {
  return includeCcrnDrafts
    ? [...BASE_STATIC_ENTRIES, "data/ccrn/questions.json"]
    : [...BASE_STATIC_ENTRIES];
}

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getStaticBuildEntries } from "./build-static-config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");

await fs.rm(output, { recursive: true, force: true });
await fs.mkdir(output, { recursive: true });

const includeCcrnDrafts = process.env.PREPED_INCLUDE_CCRN_DRAFTS === "true";
for (const entry of getStaticBuildEntries(includeCcrnDrafts)) {
  const source = path.join(root, entry);
  const destination = path.join(output, entry);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.cp(source, destination, { recursive: true });
}

console.log(includeCcrnDrafts
  ? "Built static PrepEd preview site in dist/ with the CCRN draft question bank enabled."
  : "Built static PrepEd production site in dist/ without the unreleased CCRN question bank.");

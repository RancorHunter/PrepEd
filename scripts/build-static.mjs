import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");

await fs.rm(output, { recursive: true, force: true });
await fs.mkdir(output, { recursive: true });

for (const entry of ["index.html", "fnp.html", "js", "data/fnp", "data/cmc", "data/barkley", "data/ccrn/blueprint.json", "data/ccrn/questions.json", "content/cmc"]) {
  const source = path.join(root, entry);
  const destination = path.join(output, entry);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.cp(source, destination, { recursive: true });
}

console.log("Built static PrepEd site in dist/ (HTML, app JavaScript, FNP, Barkley Prep, AACN CMC, and CCRN Adult blueprints and question banks).");

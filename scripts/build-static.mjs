import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");

await fs.rm(output, { recursive: true, force: true });
await fs.mkdir(output, { recursive: true });

async function copyEntry(relativePath) {
  const source = path.join(root, relativePath);
  const destination = path.join(output, relativePath);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.cp(source, destination, { recursive: true });
}

for (const entry of ["index.html", "fnp.html", "js", "css"]) {
  await copyEntry(entry);
}

// Publish only files required by the running app. Keep audit snapshots and
// source archives in the repository, but out of the public static-site build.
for (const entry of ["metadata.json", "blueprints", "questions.json"]) {
  await copyEntry(path.join("data", "fnp", entry));
}

console.log("Built static PrepEd site in dist/ (app files, FNP metadata, blueprints, and active question-bank data).");

import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const syntaxFiles = [
  "js/fnp-app.js",
  "js/library-app.js",
  "js/exam-engine.js",
  "js/question-engine.js",
  "js/progress.js",
  "js/storage.js",
  "scripts/serve.mjs",
  "scripts/build-static.mjs",
  "scripts/audit-question-overlap.mjs",
  "scripts/validate-question-bank.mjs",
  "scripts/verify-static-build.mjs"
];

const checks = [
  ...syntaxFiles.map(file => ({
    label: `JavaScript syntax: ${file}`,
    command: process.execPath,
    args: ["--check", file]
  })),
  { label: "Question-bank validation", command: npm, args: ["run", "validate:questions"] },
  { label: "Node test suite", command: npm, args: ["test"] },
  { label: "Question-overlap audit", command: npm, args: ["run", "audit:overlap"] },
  { label: "Static production build", command: npm, args: ["run", "build:static"] },
  { label: "Static build content verification", command: process.execPath, args: ["scripts/verify-static-build.mjs"] }
];

const failures = [];
for (const check of checks) {
  console.log(`\n=== ${check.label} ===`);
  const result = spawnSync(check.command, check.args, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32"
  });
  if (result.error || result.status !== 0) {
    failures.push(check.label);
    if (result.error) console.error(result.error.message);
  }
}

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed: ${failures.join("; ")}`);
  process.exitCode = 1;
} else {
  console.log(`\nAll ${checks.length} repository checks passed.`);
}

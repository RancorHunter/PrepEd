// Explicit opt-in for local/CI preview builds that need the unreleased CCRN bank.
process.env.PREPED_INCLUDE_CCRN_DRAFTS = "true";
await import("./build-static.mjs");

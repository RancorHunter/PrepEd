const ALLOWED_DRAFT_PREVIEW_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "preped-integration-preview.onrender.com"
]);

export function isDraftPreviewAllowed(hostname) {
  return ALLOWED_DRAFT_PREVIEW_HOSTS.has(String(hostname || "").trim().toLowerCase());
}

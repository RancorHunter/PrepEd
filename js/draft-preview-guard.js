const ALLOWED_DRAFT_PREVIEW_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "preped-integration-preview.onrender.com"
]);

export function isDraftPreviewAllowed(hostname) {
  return ALLOWED_DRAFT_PREVIEW_HOSTS.has(String(hostname || "").trim().toLowerCase());
}

export function shouldUseDraftPreview({ hostname, certificationId, requested }) {
  if (!requested) return false;
  if (certificationId !== "ccrn-adult-direct-care") return true;
  return isDraftPreviewAllowed(hostname);
}

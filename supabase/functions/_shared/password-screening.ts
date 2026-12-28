/**
 * Checks a password against the public Pwned Passwords range API.
 * Only the first five hexadecimal characters of the SHA-1 digest leave this
 * function (k-anonymity); the password and full digest are never transmitted.
 */
export async function isKnownCompromisedPassword(
  password: string,
  fetchImpl: typeof fetch = fetch
): Promise<boolean> {
  const digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(password));
  const hash = Array.from(new Uint8Array(digest))
    .map(value => value.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
  const prefix = hash.slice(0, 5);
  const suffix = hash.slice(5);
  const response = await fetchImpl("https://api.pwnedpasswords.com/range/" + prefix, {
    headers: { "Add-Padding": "true", "User-Agent": "PrepEd password screening" },
    signal: AbortSignal.timeout(5000)
  });
  if (!response.ok) throw new Error("Password screening service unavailable");
  const body = await response.text();
  const lines = body.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (lines.length === 0 || lines.some(line => !/^[0-9A-F]{35}:\d+$/i.test(line))) {
    throw new Error("Password screening service returned an invalid response");
  }
  return lines.some(line => {
    const [candidate, count] = line.split(":");
    return candidate?.toUpperCase() === suffix && Number(count) > 0;
  });
}

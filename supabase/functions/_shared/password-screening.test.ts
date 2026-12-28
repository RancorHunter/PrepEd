import { isKnownCompromisedPassword } from "./password-screening.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}
async function expectRejects(action: () => Promise<unknown>, message: string) {
  let rejected = false;
  try { await action(); } catch { rejected = true; }
  assert(rejected, message);
}

Deno.test("uses only the five-character SHA-1 prefix and detects a compromised password", async () => {
  let requestedUrl = "";
  let requestHeaders = new Headers();
  const fetchMock: typeof fetch = async (input, init) => {
    requestedUrl = String(input);
    requestHeaders = new Headers(init?.headers);
    return new Response("1E4C9B93F3F0682250B6CF8331B7EE68FD8:3\r\n" + "0".repeat(35) + ":0\r\n", { status: 200 });
  };
  const compromised = await isKnownCompromisedPassword("password", fetchMock);
  assert(compromised, "Known compromised password was not detected.");
  assert(requestedUrl === "https://api.pwnedpasswords.com/range/5BAA6", "Unexpected hash-range request URL.");
  assert(!requestedUrl.includes("password") && !requestedUrl.includes("5BAA61E4"), "Full password/hash was transmitted.");
  assert(requestHeaders.get("Add-Padding") === "true", "Pwned Passwords padding header was omitted.");
  assert(requestHeaders.get("User-Agent") === "PrepEd password screening", "Expected service User-Agent was not sent.");
});

Deno.test("returns false for a valid non-compromised suffix", async () => {
  const fetchMock: typeof fetch = async () => new Response("00000000000000000000000000000000000:0\r\n", { status: 200 });
  const compromised = await isKnownCompromisedPassword("password", fetchMock);
  assert(!compromised, "A zero-count suffix was treated as compromised.");
});

Deno.test("fails closed when the screening service returns a non-success status", async () => {
  const fetchMock: typeof fetch = async () => new Response("unavailable", { status: 503 });
  await expectRejects(() => isKnownCompromisedPassword("password", fetchMock), "A service error was treated as a safe password.");
});

Deno.test("fails closed on malformed or empty service responses", async () => {
  const malformed: typeof fetch = async () => new Response("not-a-hash-count-line", { status: 200 });
  const empty: typeof fetch = async () => new Response("", { status: 200 });
  await expectRejects(() => isKnownCompromisedPassword("password", malformed), "Malformed response was accepted.");
  await expectRejects(() => isKnownCompromisedPassword("password", empty), "Empty response was accepted.");
});

Deno.test("propagates network failures so callers can fail closed", async () => {
  const failed: typeof fetch = async () => { throw new Error("network unavailable"); };
  await expectRejects(() => isKnownCompromisedPassword("password", failed), "Network failure was swallowed.");
});

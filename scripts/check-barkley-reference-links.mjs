import { mkdir, readFile, writeFile } from "node:fs/promises";

const inputPath = "data/audits/barkley-publisher-source-register.json";
const outputPath = process.env.BARKLEY_LINK_REPORT || "artifacts/barkley-reference-link-check.json";
const register = JSON.parse(await readFile(inputPath, "utf8"));
const urls = [...new Set(register.sources.map(source => source.url).filter(Boolean))];
const concurrency = 12;
const timeoutMs = 12_000;
const maxBytes = 256 * 1024;
const maxAttempts = 3;
const retryDelayMs = 500;
const results = new Array(urls.length);
let nextIndex = 0;

function classify(status) {
  if (status >= 200 && status < 300) return "reachable";
  if (status === 404 || status === 410) return "not_found";
  if (status === 401 || status === 403 || status === 405 || status === 407) return "access_restricted";
  if (status === 429) return "rate_limited";
  if (status >= 500) return "server_error";
  return "http_error";
}

function metaValue(html, names) {
  for (const name of names) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${escaped}["'][^>]+content=["']([^"']+)["']`, "i"))
      || html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:name|property)=["']${escaped}["']`, "i"));
    if (match?.[1]) return match[1].trim();
  }
  return null;
}

async function inspect(url) {
  const started = Date.now();
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: {
        "User-Agent": "PrepEd-Reference-Link-Audit/1.0 (educational-source verification)",
        "Range": "bytes=0-" + (maxBytes - 1),
        "Accept": "text/html,application/pdf,application/xhtml+xml,*/*;q=0.5"
      },
      signal: AbortSignal.timeout(timeoutMs)
    });
    const status = response.status;
    const contentType = response.headers.get("content-type") || "";
    let html = "";
    if (/text\/html|application\/xhtml\+xml/i.test(contentType) && response.body) {
      const reader = response.body.getReader();
      const chunks = [];
      let total = 0;
      try {
        while (total < maxBytes) {
          const { value, done } = await reader.read();
          if (done) break;
          chunks.push(value);
          total += value.byteLength;
        }
      } finally {
        await reader.cancel().catch(() => {});
      }
      const joined = new Uint8Array(Math.min(total, maxBytes));
      let offset = 0;
      for (const chunk of chunks) {
        const length = Math.min(chunk.byteLength, joined.length - offset);
        if (length <= 0) break;
        joined.set(chunk.subarray(0, length), offset);
        offset += length;
      }
      html = new TextDecoder().decode(joined);
    } else {
      await response.body?.cancel().catch(() => {});
    }
    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g, " ").trim() || null;
    return {
      url,
      finalUrl: response.url,
      status,
      classification: classify(status),
      contentType,
      title,
      datePublished: metaValue(html, ["citation_publication_date", "article:published_time", "datePublished", "DC.date.issued"]),
      dateModified: metaValue(html, ["article:modified_time", "dateModified", "last-modified", "DC.date.modified"]),
      elapsedMs: Date.now() - started
    };
  } catch (error) {
    return {
      url,
      finalUrl: null,
      status: null,
      classification: error?.name === "TimeoutError" ? "timeout" : "network_error",
      error: String(error?.message || error).slice(0, 240),
      elapsedMs: Date.now() - started
    };
  }
}

async function inspectWithRetries(url) {
  let result;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    result = await inspect(url);
    result.attempts = attempt;
    if (!["network_error", "timeout", "rate_limited", "server_error"].includes(result.classification) || attempt === maxAttempts) {
      return result;
    }
    await new Promise(resolve => setTimeout(resolve, retryDelayMs * attempt));
  }
  return result;
}

async function worker() {
  while (true) {
    const index = nextIndex++;
    if (index >= urls.length) return;
    results[index] = await inspectWithRetries(urls[index]);
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, () => worker()));
const counts = {};
for (const result of results) counts[result.classification] = (counts[result.classification] || 0) + 1;
const report = {
  generatedAt: new Date().toISOString(),
  bank: "Barkley Prep",
  registerPath: inputPath,
  questionCount: register.source_question_count,
  uniqueUrlsChecked: urls.length,
  concurrency,
  timeoutMs,
  maxAttempts,
  retryDelayMs,
  classificationCounts: counts,
  results
};
await mkdir("artifacts", { recursive: true });
await writeFile(outputPath, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ uniqueUrlsChecked: urls.length, classificationCounts: counts, reportPath: outputPath }, null, 2));

import { benchmarkEvidence } from "../src/data/benchmarks";
import { voiceMarkets } from "../src/data/markets";
import { pricingWatchRecords } from "../src/data/pricing-watch";

const sources = new Set([
  ...benchmarkEvidence.map((item) => item.sourceUrl),
  ...pricingWatchRecords.map((item) => item.sourceUrl),
  ...voiceMarkets.flatMap((market) => [
    market.regulatorUrl,
    market.pricingUrl,
    ...market.sources.map((source) => source.url),
  ]),
]);

const failures: string[] = [];
const warnings: string[] = [];
const urls = [...sources];
let cursor = 0;

async function worker() {
  while (cursor < urls.length) {
    const url = urls[cursor++];
    if (!url) continue;
    try {
      const response = await fetch(url, {
        headers: { "User-Agent": "Voice-OSS-source-health/1.0 (+https://voice.oss.codes)" },
        redirect: "follow",
        signal: AbortSignal.timeout(20_000),
      });
      if (response.status === 404 || response.status === 410) {
        failures.push(`${response.status} ${url}`);
      } else if (!response.ok) {
        warnings.push(`${response.status} ${url}`);
      }
    } catch (error) {
      warnings.push(`network ${url} ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}

await Promise.all(Array.from({ length: 6 }, () => worker()));

console.log(`Checked ${urls.length} unique source URLs.`);
for (const warning of warnings) console.warn(`warning: ${warning}`);
for (const failure of failures) console.error(`dead: ${failure}`);

if (failures.length > 0) process.exit(1);

import type { APIRoute } from "astro";
import { PRICING_WATCH_VERIFIED_AT, pricingWatchRecords } from "../../data/pricing-watch";

const escapeXml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

export const GET: APIRoute = () => {
  const items = pricingWatchRecords
    .map(
      (record) => `<item>
  <title>${escapeXml(`${record.provider}: ${record.rate}`)}</title>
  <link>${escapeXml(record.sourceUrl)}</link>
  <guid isPermaLink="false">voice-oss-${escapeXml(record.id)}-${record.checkedAt}</guid>
  <pubDate>${new Date(`${record.checkedAt}T00:00:00Z`).toUTCString()}</pubDate>
  <description>${escapeXml(`${record.category}. ${record.note} Status: ${record.status}.`)}</description>
</item>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Voice OSS pricing watch</title>
  <link>https://voice.oss.codes/pricing/changes/</link>
  <description>Source-linked Voice AI pricing baseline checks.</description>
  <lastBuildDate>${new Date(`${PRICING_WATCH_VERIFIED_AT}T00:00:00Z`).toUTCString()}</lastBuildDate>
  ${items}
</channel>
</rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
};

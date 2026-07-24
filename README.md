# Voice OSS

Open, source-linked Voice AI pricing calculators, framework research, and global platform directories for `voice.oss.codes`.

The Astro site includes pipeline and realtime cost calculators, 29-country telephony and SIP comparisons, concurrency and ROI planning, a public latency evidence registry, a pricing-change tracker, an architecture builder, a production-readiness checker, an Asterisk generator and troubleshooter, a browser-only Call Doctor, a call-flow builder, and a local audio quality tester. Crawlable research covers provider pricing history, open-source frameworks, platform alternatives, country deployment and compliance starting points, industry templates, and long-form cost and deployment guides. `/llms.txt` provides an LLM-readable index.

## Commands

```sh
bun install
bun run dev
bun test
bun run test:e2e
bun run check
bun run build
bun run sources:check
bun run preview
```

Pricing data lives in `src/data/pricing.ts`, `src/data/pricing-watch.ts`, and `src/data/sip-comparison.ts`. Country deployment data lives in `src/data/markets.ts`, while public latency evidence lives in `src/data/benchmarks.ts`. Framework and alternative data lives in `src/data/directory.ts`; compliance and industry content have dedicated data modules. Every published rate includes a source URL and the site shows the snapshot date. Update the data and verification constants together after checking official repositories, regulators, and provider pages.

export const BENCHMARKS_VERIFIED_AT = "2026-07-25";

export type BenchmarkScope = "voice-to-voice" | "orchestration" | "carrier-rtt";

export type BenchmarkEvidence = {
  readonly id: string;
  readonly platform: string;
  readonly scope: BenchmarkScope;
  readonly p50Ms: number;
  readonly p95Ms: number | null;
  readonly sample: string;
  readonly measuredBy: string;
  readonly evidence: "official internal" | "third party" | "provider-authored comparison";
  readonly published: string;
  readonly sourceUrl: string;
  readonly caveat: string;
};

export const benchmarkEvidence = [
  {
    id: "twilio-conversation-relay",
    platform: "Twilio ConversationRelay",
    scope: "orchestration",
    p50Ms: 491,
    p95Ms: 713,
    sample: "Internal benchmark using different model configurations",
    measuredBy: "Twilio",
    evidence: "official internal",
    published: "2026",
    sourceUrl: "https://www.twilio.com/en-us/products/conversational-ai/conversationrelay",
    caveat:
      "The product page does not fully define the customer application, model path, or network boundaries.",
  },
  {
    id: "retell-tested-media",
    platform: "Retell AI",
    scope: "voice-to-voice",
    p50Ms: 680,
    p95Ms: 920,
    sample: "500 production calls per platform in March 2026",
    measuredBy: "Tested Media",
    evidence: "third party",
    published: "2026-04-07",
    sourceUrl: "https://tested.media/retell-ai-review/",
    caveat:
      "Reproduce with your own carrier, models, prompts, tools, caller regions, and endpointing settings.",
  },
  {
    id: "vapi-tested-media",
    platform: "Vapi optimized",
    scope: "voice-to-voice",
    p50Ms: 720,
    p95Ms: 1050,
    sample: "500 production calls per platform in March 2026",
    measuredBy: "Tested Media",
    evidence: "third party",
    published: "2026-04",
    sourceUrl: "https://tested.media/retell-vs-vapi-vs-bland-vs-synthflow/",
    caveat: "The result depends on the selected transcriber, model, voice, region, and tuning.",
  },
  {
    id: "bland-tested-media",
    platform: "Bland AI",
    scope: "voice-to-voice",
    p50Ms: 850,
    p95Ms: 1180,
    sample: "500 production calls per platform in March 2026",
    measuredBy: "Tested Media",
    evidence: "third party",
    published: "2026-04",
    sourceUrl: "https://tested.media/retell-vs-vapi-vs-bland-vs-synthflow/",
    caveat:
      "Campaign traffic, tool calls, concurrency, and destination routes can change the result.",
  },
  {
    id: "synthflow-tested-media",
    platform: "Synthflow",
    scope: "voice-to-voice",
    p50Ms: 920,
    p95Ms: 1250,
    sample: "500 production calls per platform in March 2026",
    measuredBy: "Tested Media",
    evidence: "third party",
    published: "2026-04",
    sourceUrl: "https://tested.media/retell-vs-vapi-vs-bland-vs-synthflow/",
    caveat:
      "The published result reflects the tested configuration, not every Synthflow deployment.",
  },
  {
    id: "signalwire-fastest",
    platform: "SignalWire fastest config",
    scope: "orchestration",
    p50Ms: 1090,
    p95Ms: null,
    sample: "Smart Appointment Assistant on a fixed model and tool stack",
    measuredBy: "SignalWire",
    evidence: "provider-authored comparison",
    published: "2026",
    sourceUrl: "https://signalwire.com/c/performance-analysis",
    caveat:
      "SignalWire authored and participated in this comparison. Treat it as reproducible evidence, not an independent award.",
  },
  {
    id: "signalwire-average",
    platform: "SignalWire average",
    scope: "orchestration",
    p50Ms: 1240,
    p95Ms: null,
    sample: "Average across 5 SignalWire configurations",
    measuredBy: "SignalWire",
    evidence: "provider-authored comparison",
    published: "2026",
    sourceUrl: "https://signalwire.com/c/performance-analysis",
    caveat: "The report compares configurations under SignalWire’s stated test design.",
  },
  {
    id: "livekit-tuned-signalwire",
    platform: "LiveKit tuned",
    scope: "orchestration",
    p50Ms: 1750,
    p95Ms: null,
    sample: "Smart Appointment Assistant on a fixed model and tool stack",
    measuredBy: "SignalWire",
    evidence: "provider-authored comparison",
    published: "2026",
    sourceUrl: "https://signalwire.com/c/performance-analysis",
    caveat:
      "SignalWire authored this result. Verify the configuration and rerun it before procurement.",
  },
  {
    id: "telnyx-carrier-rtt",
    platform: "Telnyx",
    scope: "carrier-rtt",
    p50Ms: 118,
    p95Ms: null,
    sample: "Independent carrier-leg network round-trip test cited by Telnyx",
    measuredBy: "Telnyx comparison",
    evidence: "provider-authored comparison",
    published: "2026",
    sourceUrl: "https://telnyx.com/resources/voice-ai-agents-compared-latency",
    caveat:
      "Carrier RTT measures only the network leg. It excludes endpointing, models, tools, synthesis, and playback.",
  },
  {
    id: "twilio-carrier-rtt",
    platform: "Twilio",
    scope: "carrier-rtt",
    p50Ms: 161,
    p95Ms: null,
    sample: "Independent carrier-leg network round-trip test cited by Telnyx",
    measuredBy: "Telnyx comparison",
    evidence: "provider-authored comparison",
    published: "2026",
    sourceUrl: "https://telnyx.com/resources/voice-ai-agents-compared-latency",
    caveat: "Carrier RTT is not comparable with a complete end-of-speech to first-audio result.",
  },
] as const satisfies readonly BenchmarkEvidence[];

export const benchmarkScopeLabels: Record<BenchmarkScope, string> = {
  "voice-to-voice": "Voice-to-voice turn",
  orchestration: "Orchestration path",
  "carrier-rtt": "Carrier-leg RTT",
};

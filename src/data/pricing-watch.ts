import { voiceMarkets } from "./markets";
import {
  carriers,
  llmModels,
  platforms,
  realtimeModels,
  sttModels,
  ttsModels,
  VERIFIED_AT,
} from "./pricing";

export const PRICING_WATCH_VERIFIED_AT = "2026-07-25";

export type PricingWatchRecord = {
  readonly id: string;
  readonly provider: string;
  readonly category: "platform" | "STT" | "LLM" | "TTS" | "realtime" | "carrier" | "country route";
  readonly rate: string;
  readonly checkedAt: string;
  readonly status: "checked baseline";
  readonly sourceUrl: string;
  readonly note: string;
};

const perMinute = (value: number) => `$${value.toFixed(4)}/min`;

export const pricingWatchRecords: readonly PricingWatchRecord[] = [
  ...platforms.map((item) => ({
    id: `platform-${item.id}`,
    provider: item.name,
    category: "platform" as const,
    rate:
      item.monthlyBase > 0
        ? `${perMinute(item.perMinute)} after ${item.includedMinutes.toLocaleString("en-US")} included; $${item.monthlyBase}/mo`
        : perMinute(item.perMinute),
    checkedAt: VERIFIED_AT,
    status: "checked baseline" as const,
    sourceUrl: item.sourceUrl,
    note: item.summary,
  })),
  ...sttModels.map((item) => ({
    id: `stt-${item.id}`,
    provider: item.name,
    category: "STT" as const,
    rate: perMinute(item.perMinute),
    checkedAt: VERIFIED_AT,
    status: "checked baseline" as const,
    sourceUrl: item.sourceUrl,
    note: item.detail,
  })),
  ...llmModels.map((item) => ({
    id: `llm-${item.id}`,
    provider: item.name,
    category: "LLM" as const,
    rate: perMinute(item.perMinute),
    checkedAt: VERIFIED_AT,
    status: "checked baseline" as const,
    sourceUrl: item.sourceUrl,
    note: item.detail,
  })),
  ...ttsModels.map((item) => ({
    id: `tts-${item.id}`,
    provider: item.name,
    category: "TTS" as const,
    rate: perMinute(item.perMinute),
    checkedAt: VERIFIED_AT,
    status: "checked baseline" as const,
    sourceUrl: item.sourceUrl,
    note: item.detail,
  })),
  ...realtimeModels.map((item) => ({
    id: `realtime-${item.id}`,
    provider: item.name,
    category: "realtime" as const,
    rate: `${perMinute(item.inputPerAudioMinute)} audio in; ${perMinute(item.outputPerAudioMinute)} audio out`,
    checkedAt: VERIFIED_AT,
    status: "checked baseline" as const,
    sourceUrl: item.sourceUrl,
    note: item.detail,
  })),
  ...carriers.map((item) => ({
    id: `carrier-${item.id}`,
    provider: item.name,
    category: "carrier" as const,
    rate: `${perMinute(item.perMinute)}${item.monthlyBase > 0 ? `; $${item.monthlyBase}/mo` : ""}`,
    checkedAt: VERIFIED_AT,
    status: "checked baseline" as const,
    sourceUrl: item.sourceUrl,
    note: item.detail,
  })),
  ...voiceMarkets.map((market) => ({
    id: `country-${market.code}`,
    provider: `${market.name} outbound`,
    category: "country route" as const,
    rate: perMinute(market.outboundPerMinute),
    checkedAt: PRICING_WATCH_VERIFIED_AT,
    status: "checked baseline" as const,
    sourceUrl: market.pricingUrl,
    note: `${market.routeLabel}. Destination example, not a domestic carrier quote.`,
  })),
];

export const pricingWatchCategories = [
  "all",
  "platform",
  "STT",
  "LLM",
  "TTS",
  "realtime",
  "carrier",
  "country route",
] as const;

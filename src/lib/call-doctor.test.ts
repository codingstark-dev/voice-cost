import { describe, expect, test } from "bun:test";
import { diagnoseCallLog } from "./call-doctor";

describe("diagnoseCallLog", () => {
  test("finds codec, RTP, and Stasis failures once", () => {
    const findings = diagnoseCallLog(`
      WARNING chan_pjsip.c: Received response 488 codec negotiation failed
      WARNING rtp_engine.c: RTP timeout, no audio received
      ERROR res_stasis.c: Stasis application voice-ai not registered
      ERROR res_stasis.c: Stasis application voice-ai not registered
    `);

    expect(findings.map((finding) => finding.id)).toEqual(["codec", "rtp", "stasis"]);
    expect(findings.every((finding) => finding.evidence.length > 0)).toBe(true);
  });

  test("does not invent a diagnosis for a clean log", () => {
    expect(diagnoseCallLog("PJSIP endpoint registered. Call answered normally.")).toEqual([]);
  });
});

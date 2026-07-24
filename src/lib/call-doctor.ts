export type CallDoctorFinding = {
  readonly id: string;
  readonly severity: "critical" | "warning" | "info";
  readonly title: string;
  readonly evidence: string;
  readonly checks: readonly string[];
};

type Rule = {
  readonly id: string;
  readonly severity: CallDoctorFinding["severity"];
  readonly title: string;
  readonly patterns: readonly RegExp[];
  readonly checks: readonly string[];
};

const rules: readonly Rule[] = [
  {
    id: "sip-auth",
    severity: "critical",
    title: "SIP authentication failed",
    patterns: [/\b(?:401|403)\b.*(?:sip|invite|register)/i, /(?:sip|register).*\b(?:401|403)\b/i],
    checks: [
      "Confirm the trunk username, auth realm, and outbound proxy.",
      "Compare the REGISTER or INVITE Authorization header with the carrier challenge.",
      "Check whether the provider requires IP authentication instead of credentials.",
    ],
  },
  {
    id: "sip-not-found",
    severity: "critical",
    title: "Destination or dialplan route was not found",
    patterns: [/\b404\b.*(?:sip|invite|extension|destination)/i, /no route to destination/i],
    checks: [
      "Verify the DID format and E.164 normalization.",
      "Run `dialplan show` for the inbound context and extension.",
      "Confirm the carrier sends calls to the expected trunk and context.",
    ],
  },
  {
    id: "codec",
    severity: "critical",
    title: "No compatible media codec",
    patterns: [/\b488\b/i, /no compatible codecs?/i, /codec negotiation failed/i],
    checks: [
      "Compare the carrier offer with the endpoint `allow` list.",
      "Start with PCMU or PCMA, then add G.722 or Opus only when both ends support it.",
      "Inspect the SDP offer and answer rather than the SIP status alone.",
    ],
  },
  {
    id: "rtp",
    severity: "critical",
    title: "RTP is missing or timing out",
    patterns: [
      /rtp.*(?:timeout|no audio|missing|inactive)/i,
      /(?:no|zero) rtp/i,
      /strict rtp.*closed/i,
    ],
    checks: [
      "Run `rtp set debug on` and confirm packets arrive in both directions.",
      "Check the RTP port range, firewall, NAT address, and symmetric RTP settings.",
      "Inspect the SDP connection address for a private or stale public IP.",
    ],
  },
  {
    id: "ice",
    severity: "warning",
    title: "ICE connectivity failed",
    patterns: [/ice.*(?:failed|disconnected|timeout)/i, /no candidate pairs?/i],
    checks: [
      "Verify STUN or TURN reachability from the media worker.",
      "Check that host, server-reflexive, and relay candidates match the deployment.",
      "Capture browser or WebRTC statistics before changing codec settings.",
    ],
  },
  {
    id: "ari-auth",
    severity: "critical",
    title: "ARI or WebSocket authentication failed",
    patterns: [/(?:ari|websocket).*\b(?:401|403)\b/i, /\b(?:401|403)\b.*(?:ari|websocket)/i],
    checks: [
      "Confirm the ARI user, password, and read/write permissions.",
      "Keep ARI bound to a private interface or protected tunnel.",
      "Verify the HTTP and WebSocket URL, scheme, port, and TLS certificate.",
    ],
  },
  {
    id: "stasis",
    severity: "critical",
    title: "The Stasis application is unavailable",
    patterns: [/stasis.*(?:not registered|not found|missing|no such)/i, /no such application/i],
    checks: [
      "Start the ARI application before sending a channel into Stasis.",
      "Match the application name in the dialplan and WebSocket subscription.",
      "Check the Asterisk full log for an earlier ARI connection failure.",
    ],
  },
  {
    id: "capacity",
    severity: "warning",
    title: "Carrier or channel capacity was rejected",
    patterns: [/\b(?:486|503)\b.*(?:busy|congestion|capacity|channel)/i, /all circuits.*busy/i],
    checks: [
      "Check trunk concurrency, calls-per-second limits, and account balance.",
      "Compare the dialed destination with the carrier rate deck and permissions.",
      "Add bounded retry and failover instead of redialing immediately.",
    ],
  },
  {
    id: "websocket",
    severity: "warning",
    title: "Media WebSocket closed unexpectedly",
    patterns: [/websocket.*(?:closed|reset|abnormal|1006)/i, /broken pipe/i],
    checks: [
      "Log the close code, reason, call ID, and last acknowledged media frame.",
      "Check idle timeouts, proxy limits, heartbeats, and backpressure.",
      "Ensure one failed session cannot leave an Asterisk channel open.",
    ],
  },
];

export function diagnoseCallLog(log: string): readonly CallDoctorFinding[] {
  const normalized = log.slice(0, 500_000);
  const lines = normalized.split(/\r?\n/);

  return rules.flatMap((rule) => {
    const match = lines.find((line) => rule.patterns.some((pattern) => pattern.test(line)));
    return match
      ? [
          {
            id: rule.id,
            severity: rule.severity,
            title: rule.title,
            evidence: match.trim().slice(0, 220),
            checks: rule.checks,
          },
        ]
      : [];
  });
}

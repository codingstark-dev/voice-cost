export const MARKETS_VERIFIED_AT = "2026-07-25";

export type VoiceMarket = {
  readonly slug: string;
  readonly code: string;
  readonly name: string;
  readonly region: string;
  readonly callingCode: string;
  readonly languages: string;
  readonly regulator: string;
  readonly regulatorUrl: string;
  readonly pricingUrl: string;
  readonly routeLabel: string;
  readonly outboundPerMinute: number;
  readonly complianceUrl?: string;
  readonly phoneNumberNote: string;
  readonly checks: readonly string[];
  readonly sources: readonly { readonly label: string; readonly url: string }[];
};

const priorityMarkets = [
  {
    slug: "bahrain",
    code: "bh",
    name: "Bahrain",
    region: "Gulf",
    callingCode: "+973",
    languages: "Arabic and English",
    regulator: "Telecommunications Regulatory Authority",
    regulatorUrl: "https://www.tra.org.bh/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/bh",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.2267,
    phoneNumberNote:
      "The referenced global CPaaS page does not publish a local inbound number. Confirm local entity, CLI, and number eligibility with a licensed carrier.",
    checks: [
      "Review Bahrain’s Personal Data Protection Law before using phone numbers, transcripts, or recordings.",
      "Provide a working suppression path because data subjects can object to direct marketing.",
      "Confirm whether the chosen carrier can present an approved local caller identity.",
      "Pilot Arabic and English recognition on a real Bahrain route.",
    ],
    sources: [
      {
        label: "Bahrain government personal-data overview",
        url: "https://www.bahrain.gov.bh/wps/portal/en/BNP/HomeNationalPortal/ContentDetailsPage/!ut/p/z0/fYyxDoIwFEV_xYWRvJZQYhwdjIuJg7Fps5QXa2kpCH9vMQ5O7snJPQeKUkhrvMcV72M7XrRjuzwZs1Ixs5qkORd7PMsSW6QItKD_D_EBzwU-iCUofRYM7hSEun-pHB1Hxpy08pWNtFMVEHyErqmxZaIAwgfrkgfdhxvdZHc-Wx6lI5Sw_0D7wvYt8j3ZxD_aJ2RZ9QMtt4vH/",
      },
      {
        label: "TRA Bahrain consumer portal",
        url: "https://consumer.tra.org.bh/en-US/Consumer/Index.aspx",
      },
    ],
  },
  {
    slug: "kuwait",
    code: "kw",
    name: "Kuwait",
    region: "Gulf",
    callingCode: "+965",
    languages: "Arabic and English",
    regulator: "Communication and Information Technology Regulatory Authority",
    regulatorUrl: "https://www.citra.gov.kw/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/kw",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.1026,
    phoneNumberNote:
      "Local caller-name and number presentation are carrier-controlled. Ask the serving carrier about CITRA’s caller-name identification requirements.",
    checks: [
      "Map the campaign to CITRA’s user-protection and privacy rules.",
      "Use an approved business identity and preserve the presented caller number.",
      "Record consent, suppression, calling time, and campaign owner for each list.",
      "Obtain a local carrier confirmation before recording or storing calls.",
    ],
    sources: [
      {
        label: "CITRA user protection and privacy regulation",
        url: "https://www.citra.gov.kw/sites/en/LegalReferences/User_Protection_and_Privacy_Rules_Regulation.pdf",
      },
      {
        label: "CITRA caller-name identification rules",
        url: "https://www.citra.gov.kw/sites/ar/Pages/CITRALaws.aspx?PageIndex=1",
      },
    ],
  },
  {
    slug: "oman",
    code: "om",
    name: "Oman",
    region: "Gulf",
    callingCode: "+968",
    languages: "Arabic and English",
    regulator: "Telecommunications Regulatory Authority",
    regulatorUrl: "https://tra.gov.om/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/om",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.4145,
    phoneNumberNote:
      "Treat local numbers and domestic voice service as a licensed-carrier decision. Confirm VoIP, CLI, and media-streaming approval before launch.",
    checks: [
      "Obtain the required written consent before commercial marketing material is sent.",
      "Publish the data purpose and retention policy before collecting recordings or transcripts.",
      "Validate carrier and VoIP approval with the TRA and a licensed local provider.",
      "Test Arabic endpointing, numerals, dates, and names on the intended route.",
    ],
    sources: [
      {
        label: "Oman Personal Data Protection Law",
        url: "https://decree.om/2022/rd20220006/",
      },
      {
        label: "Oman PDPL executive regulation",
        url: "https://www.ita.gov.om/itaportal/Data/English/DocLibrary/2024115131527120/Issuing%20the%20Executive%20Regulation%20of%20the%20Personal%20Data%20Protection%20Law.pdf",
      },
    ],
  },
  {
    slug: "qatar",
    code: "qa",
    name: "Qatar",
    region: "Gulf",
    callingCode: "+974",
    languages: "Arabic and English",
    regulator: "Communications Regulatory Authority",
    regulatorUrl: "https://www.cra.gov.qa/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/qa",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.3013,
    phoneNumberNote:
      "CRA’s caller-name rollout applies to local legal entities on supported local lines. International presentation can behave differently.",
    checks: [
      "Review the current CRA spam and consumer-protection regulations for the call purpose.",
      "Confirm the official business identity presented through the local carrier.",
      "Keep consent, opt-out, campaign, and complaint evidence tied to the dialed number.",
      "Pilot both Arabic and English speech paths with Ooredoo or Vodafone Qatar routing.",
    ],
    sources: [
      {
        label: "CRA amended spam regulation",
        url: "https://www.cra.gov.qa/-/media/System/1/A/1/B/1A1B31855B7654C4A360A3C20E55D739/Spam-Regulation-Amended-English-Version.ashx",
      },
      {
        label: "CRA consumer protection policy",
        url: "https://www.cra.gov.qa/Law-and-Regulations/Policies-and-Strategy/Consumer-Protection-Policy",
      },
    ],
  },
  {
    slug: "saudi-arabia",
    code: "sa",
    name: "Saudi Arabia",
    region: "Gulf",
    callingCode: "+966",
    languages: "Arabic and English",
    regulator: "Communications, Space and Technology Commission",
    regulatorUrl: "https://www.cst.gov.sa/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/sa",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.1738,
    phoneNumberNote:
      "Confirm local-number eligibility, caller identity, call recording, and domestic traffic treatment with a CST-licensed provider.",
    checks: [
      "Capture prior consent separately from general privacy policies or service contracts.",
      "Use official communication channels and preserve the sending business identity.",
      "Maintain suppression and complaint evidence for unwanted calls.",
      "Test Saudi Arabic, names, addresses, and dates with the intended carrier route.",
    ],
    sources: [
      {
        label: "CST user rights protection rules",
        url: "https://mutasilind.cst.gov.sa/regulations/attachments/DownloadFile/kh2PDCX9YwIubDXphnK0j3VfF4NjBjJRzprlzUh08O0XJ7d0y5TWSnPN1mTTuDB2VP5oPPYqS0gxcKmW6y7xoZXoAz0L8Ef3acXsgH42bfo-",
      },
      {
        label: "CST unwanted-call reporting",
        url: "https://www.cst.gov.sa/en/services/Spam-Reports",
      },
    ],
  },
  {
    slug: "united-arab-emirates",
    code: "ae",
    name: "United Arab Emirates",
    region: "Gulf",
    callingCode: "+971",
    languages: "Arabic, English, Hindi, and Urdu",
    regulator: "Telecommunications and Digital Government Regulatory Authority",
    regulatorUrl: "https://tdra.gov.ae/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/ae",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.3635,
    phoneNumberNote:
      "VoIP offered to subscribers is regulated in the UAE. Use a licensed provider, an approved collaboration, or the required TDRA approval.",
    checks: [
      "Classify the call against the UAE telemarketing-call rules before dialing.",
      "Use a licensed or approved voice route and validate local caller identity.",
      "Screen suppression and consent before each campaign batch.",
      "Pilot Arabic, English, Hindi, and Urdu on the exact production carrier.",
    ],
    sources: [
      {
        label: "TDRA telemarketing definition",
        url: "https://tdra.gov.ae/en/Pages/ict-dictionary",
      },
      { label: "TDRA VoIP FAQ", url: "https://tdra.gov.ae/en/FAQs" },
    ],
  },
  {
    slug: "singapore",
    code: "sg",
    name: "Singapore",
    region: "Asia Pacific",
    callingCode: "+65",
    languages: "English, Mandarin, Malay, and Tamil",
    regulator: "Infocomm Media Development Authority",
    regulatorUrl: "https://www.imda.gov.sg/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/sg",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.0423,
    phoneNumberNote:
      "The referenced CPaaS page does not list a local inbound number. International calls can be labelled or blocked by recipients.",
    checks: [
      "Screen applicable Singapore numbers against the Do Not Call Registry.",
      "Separate consent, ongoing customer relationships, and statutory exceptions.",
      "Preserve caller identity and do not imitate a +65 origin from an international route.",
      "Test all required languages and code-switching on Singapore mobile networks.",
    ],
    sources: [
      {
        label: "IMDA unsolicited communications",
        url: "https://www.imda.gov.sg/infocomm-regulation-and-guides/unsolicited-communications",
      },
      {
        label: "IMDA international-call safeguards",
        url: "https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2024/opt-to-block-incoming-international-calls",
      },
    ],
  },
  {
    slug: "india",
    code: "in",
    name: "India",
    region: "South Asia",
    callingCode: "+91",
    languages: "Hindi, English, and regional languages",
    regulator: "Telecom Regulatory Authority of India",
    regulatorUrl: "https://www.trai.gov.in/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/in",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.0699,
    complianceUrl: "/compliance/india/",
    phoneNumberNote:
      "Global CPaaS documentation is not a substitute for an India carrier and DLT approval. Confirm 140/160 series, CLI, and streaming support.",
    checks: [
      "Register the principal entity and campaign through the applicable DLT process.",
      "Classify service, transactional, and promotional calls before selecting a route.",
      "Verify the current 140 or 160 numbering-series requirement with the carrier.",
      "Run a paid pilot for every target language and telecom circle.",
    ],
    sources: [
      { label: "TRAI TCCCPR hub", url: "https://www.trai.gov.in/tcccpr" },
      {
        label: "TRAI unsolicited commercial communication",
        url: "https://trai.gov.in/telecom/consumer-initiatives/unsolicited-commercial-communication",
      },
    ],
  },
  {
    slug: "united-states",
    code: "us",
    name: "United States",
    region: "North America",
    callingCode: "+1",
    languages: "English and Spanish",
    regulator: "Federal Communications Commission",
    regulatorUrl: "https://www.fcc.gov/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/us",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.014,
    complianceUrl: "/compliance/united-states/",
    phoneNumberNote:
      "Local numbers are widely available, but registration, caller-ID authentication, campaign purpose, state recording law, and carrier filtering still need review.",
    checks: [
      "Treat AI-generated voice as artificial or prerecorded voice for TCPA review.",
      "Classify marketing, informational, healthcare, debt, and political calls separately.",
      "Maintain consent, revocation, internal do-not-call, and campaign records.",
      "Review call-recording rules for every state in scope.",
    ],
    sources: [
      {
        label: "FCC AI-generated voice ruling",
        url: "https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf",
      },
      { label: "47 CFR 64.1200", url: "https://www.ecfr.gov/current/title-47/section-64.1200" },
    ],
  },
  {
    slug: "japan",
    code: "jp",
    name: "Japan",
    region: "Asia Pacific",
    callingCode: "+81",
    languages: "Japanese and English",
    regulator: "Consumer Affairs Agency",
    regulatorUrl: "https://www.caa.go.jp/en/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/jp",
    routeLabel: "Twilio published mobile termination",
    outboundPerMinute: 0.185,
    phoneNumberNote:
      "The example is mobile termination. Confirm domestic number eligibility, caller identity, and local routing with the carrier.",
    checks: [
      "Identify the business and solicitation purpose before selling by telephone.",
      "Stop solicitation and re-solicitation after the consumer refuses.",
      "Publish the purpose for processing identifiable call content and recordings.",
      "Test Japanese names, counters, dates, honorifics, and interruption behavior.",
    ],
    sources: [
      {
        label: "CAA telemarketing sales guide",
        url: "https://www.no-trouble.caa.go.jp/foreignlanguage/english/telemarketing/",
      },
      {
        label: "Japan PPC call-recording FAQ",
        url: "https://www.ppc.go.jp/all_faq_index/faq1-q1-10/",
      },
    ],
  },
  {
    slug: "united-kingdom",
    code: "gb",
    name: "United Kingdom",
    region: "Europe",
    callingCode: "+44",
    languages: "English",
    regulator: "Information Commissioner’s Office",
    regulatorUrl: "https://ico.org.uk/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/gb",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.0158,
    complianceUrl: "/compliance/united-kingdom/",
    phoneNumberNote:
      "Check local-number eligibility, TPS and CTPS screening, caller identity, automated-call consent, and UK GDPR before launch.",
    checks: [
      "Decide whether the agent is treated as a live or automated marketing call.",
      "Screen TPS, CTPS, and internal suppression where applicable.",
      "Obtain the specific consent required for automated marketing calls.",
      "Document UK GDPR legal basis, recording, retention, and processor terms.",
    ],
    sources: [
      {
        label: "ICO live-call guidance",
        url: "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-direct-marketing-using-live-calls/",
      },
    ],
  },
  {
    slug: "australia",
    code: "au",
    name: "Australia",
    region: "Asia Pacific",
    callingCode: "+61",
    languages: "English",
    regulator: "Australian Communications and Media Authority",
    regulatorUrl: "https://www.acma.gov.au/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/au",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.0252,
    phoneNumberNote:
      "Confirm number eligibility, Calling Line Identification, consent, and permitted calling time with the carrier and ACMA guidance.",
    checks: [
      "Wash applicable lists against the Do Not Call Register after the required registration period.",
      "Call only during permitted telemarketing hours and avoid national public holidays.",
      "State the caller, employer, purpose, and a usable return number.",
      "End the call when the recipient asks or indicates they do not want to continue.",
    ],
    sources: [
      { label: "ACMA Do Not Call Register", url: "https://www.acma.gov.au/do-not-call-register" },
      { label: "ACMA telemarketing rules", url: "https://www.acma.gov.au/say-no-to-telemarketers" },
    ],
  },
  {
    slug: "canada",
    code: "ca",
    name: "Canada",
    region: "North America",
    callingCode: "+1",
    languages: "English and French",
    regulator: "Canadian Radio-television and Telecommunications Commission",
    regulatorUrl: "https://crtc.gc.ca/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/ca",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.014,
    phoneNumberNote:
      "Local numbers are broadly available, but DNCL registration, subscriptions, exemptions, caller ID, and automated dialing rules still apply.",
    checks: [
      "Register as a telemarketer and subscribe to the National DNCL when required.",
      "Maintain an internal do-not-call list and process removal requests promptly.",
      "Keep scripts, call logs, DNCL subscription evidence, and vendor contracts.",
      "Test English and French recognition on the intended provincial routes.",
    ],
    sources: [
      {
        label: "CRTC telemarketing and unwanted calls",
        url: "https://crtc.gc.ca/eng/phone/telemarketing/",
      },
      {
        label: "CRTC telemarketer obligations",
        url: "https://web.crtc.gc.ca/eng/phone/telemarketing/tobligations.htm",
      },
    ],
  },
] as const satisfies readonly VoiceMarket[];

const trafficMarkets = [
  {
    slug: "vietnam",
    code: "vn",
    name: "Vietnam",
    region: "Southeast Asia",
    callingCode: "+84",
    languages: "Vietnamese and English",
    regulator: "Viet Nam Telecommunications Authority",
    regulatorUrl: "https://vnta.gov.vn/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/vn",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.1947,
    phoneNumberNote:
      "Confirm local number eligibility, caller identity, and cross-border voice routing with a licensed Vietnamese carrier.",
    checks: [
      "Validate the business purpose, consent basis, and suppression process before dialing.",
      "Confirm local CLI and number-registration rules with the serving carrier.",
      "Document where recordings and transcripts are processed and retained.",
      "Pilot Vietnamese names, tones, dates, and interruptions on the production route.",
    ],
    sources: [{ label: "Viet Nam Telecommunications Authority", url: "https://vnta.gov.vn/" }],
  },
  {
    slug: "malaysia",
    code: "my",
    name: "Malaysia",
    region: "Southeast Asia",
    callingCode: "+60",
    languages: "Malay, English, Mandarin, and Tamil",
    regulator: "Malaysian Communications and Multimedia Commission",
    regulatorUrl: "https://www.mcmc.gov.my/en/home",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/my",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.0555,
    phoneNumberNote:
      "Ask a licensed Malaysian provider to confirm local number eligibility, sender identity, and whether the intended automated calling pattern is supported.",
    checks: [
      "Document consent, call purpose, suppression, and complaint handling.",
      "Verify local CLI and number-registration requirements with the carrier.",
      "Review personal-data handling before storing recordings or transcripts.",
      "Test Malay and common code-switching patterns on local mobile networks.",
    ],
    sources: [
      {
        label: "Malaysian Communications and Multimedia Commission",
        url: "https://www.mcmc.gov.my/en/home",
      },
    ],
  },
  {
    slug: "indonesia",
    code: "id",
    name: "Indonesia",
    region: "Southeast Asia",
    callingCode: "+62",
    languages: "Indonesian and regional languages",
    regulator: "Ministry of Communication and Digital Affairs",
    regulatorUrl: "https://www.komdigi.go.id/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/id",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.1077,
    phoneNumberNote:
      "Confirm domestic routing, caller identity, number registration, and cross-border media handling with a licensed Indonesian provider.",
    checks: [
      "Record the call purpose, consent basis, opt-out path, and campaign owner.",
      "Verify number and CLI presentation on each destination network.",
      "Map recording and transcript storage to the applicable data rules.",
      "Pilot Indonesian speech, local names, addresses, and interruptions.",
    ],
    sources: [
      {
        label: "Indonesia Ministry of Communication and Digital Affairs",
        url: "https://www.komdigi.go.id/",
      },
    ],
  },
  {
    slug: "switzerland",
    code: "ch",
    name: "Switzerland",
    region: "Europe",
    callingCode: "+41",
    languages: "German, French, Italian, and Romansh",
    regulator: "Federal Office of Communications",
    regulatorUrl: "https://www.bakom.admin.ch/en",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/ch",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.0419,
    phoneNumberNote:
      "Confirm Swiss number eligibility, caller identity, language coverage, and recording disclosures before ordering a route.",
    checks: [
      "Define the legal basis and objection path for each call purpose.",
      "Confirm number presentation and registration with the serving provider.",
      "Document recording disclosure, access, retention, and deletion.",
      "Test the exact regional language and accent required by the campaign.",
    ],
    sources: [
      {
        label: "Swiss Federal Office of Communications",
        url: "https://www.bakom.admin.ch/en",
      },
    ],
  },
  {
    slug: "france",
    code: "fr",
    name: "France",
    region: "Europe",
    callingCode: "+33",
    languages: "French",
    regulator: "National Commission on Informatics and Liberty",
    regulatorUrl: "https://www.cnil.fr/en",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/fr",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.0187,
    phoneNumberNote:
      "Check French caller-number use, Bloctel screening, calling windows, and recording disclosure with local counsel and the carrier.",
    checks: [
      "Classify whether the campaign is covered by Bloctel and current solicitation limits.",
      "Preserve the caller identity and an effective objection channel.",
      "Document GDPR purpose, legal basis, processors, retention, and rights.",
      "Test French speech and interruption behavior on the selected carrier.",
    ],
    sources: [
      {
        label: "CNIL direct marketing guidance",
        url: "https://www.cnil.fr/en/commercial-prospecting",
      },
    ],
  },
  {
    slug: "israel",
    code: "il",
    name: "Israel",
    region: "Middle East",
    callingCode: "+972",
    languages: "Hebrew, Arabic, and English",
    regulator: "Ministry of Communications",
    regulatorUrl: "https://www.gov.il/en/departments/ministry_of_communications/govil-landing-page",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/il",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.0294,
    phoneNumberNote:
      "Confirm local number eligibility, caller identity, solicitation rules, and recording requirements with an Israeli carrier and counsel.",
    checks: [
      "Define consent, suppression, and complaint handling for the call purpose.",
      "Verify local CLI registration and cross-border route behavior.",
      "Document how recordings, transcripts, and phone numbers are protected.",
      "Pilot Hebrew and Arabic recognition with real names and addresses.",
    ],
    sources: [
      {
        label: "Israel Ministry of Communications",
        url: "https://www.gov.il/en/departments/ministry_of_communications/govil-landing-page",
      },
    ],
  },
  {
    slug: "poland",
    code: "pl",
    name: "Poland",
    region: "Europe",
    callingCode: "+48",
    languages: "Polish",
    regulator: "Office of Electronic Communications",
    regulatorUrl: "https://uke.gov.pl/en/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/pl",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.1114,
    phoneNumberNote:
      "Confirm Polish number use, marketing consent, caller identity, and recording treatment before launch.",
    checks: [
      "Document the call purpose and the applicable consent or customer basis.",
      "Provide a clear objection path and maintain internal suppression.",
      "Map GDPR processing, processors, transfer, retention, and deletion.",
      "Test Polish inflection, names, dates, and interruption behavior.",
    ],
    sources: [
      { label: "Poland Office of Electronic Communications", url: "https://uke.gov.pl/en/" },
    ],
  },
  {
    slug: "greece",
    code: "gr",
    name: "Greece",
    region: "Europe",
    callingCode: "+30",
    languages: "Greek and English",
    regulator: "Hellenic Telecommunications and Post Commission",
    regulatorUrl: "https://www.eett.gr/en/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/gr",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.0214,
    phoneNumberNote:
      "Confirm Greek caller identity, number eligibility, marketing restrictions, and recording disclosures with the carrier.",
    checks: [
      "Classify the call and screen applicable objection or suppression lists.",
      "Keep consent, identity, time, purpose, and outcome evidence.",
      "Document GDPR handling for recordings, transcripts, and phone numbers.",
      "Pilot Greek recognition and synthesis on the production route.",
    ],
    sources: [
      { label: "Hellenic Telecommunications and Post Commission", url: "https://www.eett.gr/en/" },
    ],
  },
  {
    slug: "argentina",
    code: "ar",
    name: "Argentina",
    region: "Latin America",
    callingCode: "+54",
    languages: "Spanish",
    regulator: "National Communications Agency",
    regulatorUrl: "https://www.enacom.gob.ar/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/ar",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.0604,
    phoneNumberNote:
      "Confirm local number eligibility, national do-not-call screening, caller identity, and recording rules before launch.",
    checks: [
      "Screen the applicable national do-not-call registry before solicitation.",
      "Maintain consent, suppression, caller identity, and campaign evidence.",
      "Review cross-border handling of recordings and personal data.",
      "Test Rioplatense Spanish, names, dates, and interruptions.",
    ],
    sources: [
      { label: "Argentina National Communications Agency", url: "https://www.enacom.gob.ar/" },
    ],
  },
  {
    slug: "colombia",
    code: "co",
    name: "Colombia",
    region: "Latin America",
    callingCode: "+57",
    languages: "Spanish",
    regulator: "Communications Regulation Commission",
    regulatorUrl: "https://www.crcom.gov.co/en",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/co",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.07,
    phoneNumberNote:
      "Confirm local number eligibility, caller identity, consumer-contact restrictions, and recording disclosure with a Colombian provider.",
    checks: [
      "Classify the call and screen applicable consumer exclusion mechanisms.",
      "Keep consent, opt-out, time, caller identity, and outcome evidence.",
      "Document personal-data purpose, access, retention, and transfer.",
      "Test Colombian Spanish and local address formats on real routes.",
    ],
    sources: [
      {
        label: "Colombia Communications Regulation Commission",
        url: "https://www.crcom.gov.co/en",
      },
    ],
  },
  {
    slug: "finland",
    code: "fi",
    name: "Finland",
    region: "Europe",
    callingCode: "+358",
    languages: "Finnish, Swedish, and English",
    regulator: "Finnish Transport and Communications Agency",
    regulatorUrl: "https://www.traficom.fi/en/communications-networks/telecommunications",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/fi",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.044,
    phoneNumberNote:
      "Confirm Finnish number eligibility, direct-marketing rules, caller identity, and recording disclosures before deployment.",
    checks: [
      "Define the call purpose, consent or customer basis, and suppression process.",
      "Validate CLI registration and route behavior with the carrier.",
      "Map GDPR processing and retention for call data and recordings.",
      "Test Finnish and Swedish names, numbers, and interruptions.",
    ],
    sources: [
      {
        label: "Traficom communications guidance",
        url: "https://www.traficom.fi/en/communications-networks/telecommunications",
      },
    ],
  },
  {
    slug: "morocco",
    code: "ma",
    name: "Morocco",
    region: "North Africa",
    callingCode: "+212",
    languages: "Arabic, French, and Amazigh",
    regulator: "National Telecommunications Regulatory Agency",
    regulatorUrl: "https://www.anrt.ma/en",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/ma",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.5307,
    phoneNumberNote:
      "The public international route is expensive. Obtain domestic carrier quotes and confirm local number, CLI, VoIP, and data requirements.",
    checks: [
      "Confirm whether the route and automated call pattern are locally permitted.",
      "Document consent, identity, suppression, and complaint handling.",
      "Review how personal data and recordings cross national borders.",
      "Pilot Moroccan Arabic, French, and code-switching on local networks.",
    ],
    sources: [
      {
        label: "Morocco National Telecommunications Regulatory Agency",
        url: "https://www.anrt.ma/en",
      },
    ],
  },
  {
    slug: "netherlands",
    code: "nl",
    name: "Netherlands",
    region: "Europe",
    callingCode: "+31",
    languages: "Dutch and English",
    regulator: "Authority for Consumers and Markets",
    regulatorUrl: "https://www.acm.nl/en",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/nl",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.0179,
    phoneNumberNote:
      "Confirm Dutch direct-marketing rules, number eligibility, caller identity, and recording disclosures with the carrier and counsel.",
    checks: [
      "Classify the relationship and call purpose before relying on consent or customer status.",
      "Maintain an effective objection and internal suppression process.",
      "Document GDPR purpose, processors, transfers, retention, and deletion.",
      "Test Dutch names, addresses, numbers, and interruption behavior.",
    ],
    sources: [
      { label: "Netherlands Authority for Consumers and Markets", url: "https://www.acm.nl/en" },
    ],
  },
  {
    slug: "rwanda",
    code: "rw",
    name: "Rwanda",
    region: "East Africa",
    callingCode: "+250",
    languages: "Kinyarwanda, English, French, and Swahili",
    regulator: "Rwanda Utilities Regulatory Authority",
    regulatorUrl: "https://www.rura.rw/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/rw",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.5554,
    phoneNumberNote:
      "The public international route is expensive and incomplete for local inbound service. Request domestic carrier quotes before forecasting.",
    checks: [
      "Confirm licensing, caller identity, number use, and automated-call support.",
      "Document consent, purpose, suppression, and complaint handling.",
      "Review processing and storage of recordings and phone-number data.",
      "Pilot Kinyarwanda and the required fallback languages on local networks.",
    ],
    sources: [{ label: "Rwanda Utilities Regulatory Authority", url: "https://www.rura.rw/" }],
  },
  {
    slug: "algeria",
    code: "dz",
    name: "Algeria",
    region: "North Africa",
    callingCode: "+213",
    languages: "Arabic, Tamazight, and French",
    regulator: "Post and Electronic Communications Regulatory Authority",
    regulatorUrl: "https://www.arpce.dz/en",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/dz",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.1161,
    phoneNumberNote:
      "International mobile termination can be much higher than local termination. Obtain destination-level and domestic carrier quotes.",
    checks: [
      "Confirm licensed routing, local number use, and caller identity.",
      "Document consent, suppression, campaign ownership, and complaints.",
      "Review cross-border processing for call audio and personal data.",
      "Test Algerian Arabic, French, names, and interruptions on real routes.",
    ],
    sources: [{ label: "Algeria communications regulator", url: "https://www.arpce.dz/en" }],
  },
  {
    slug: "denmark",
    code: "dk",
    name: "Denmark",
    region: "Europe",
    callingCode: "+45",
    languages: "Danish and English",
    regulator: "Danish Agency for Digital Government",
    regulatorUrl: "https://en.digst.dk/telecom/",
    pricingUrl: "https://www.twilio.com/en-us/voice/pricing/dk",
    routeLabel: "Twilio published local termination",
    outboundPerMinute: 0.024,
    phoneNumberNote:
      "Confirm Danish number eligibility, caller identity, marketing restrictions, and recording disclosures before launch.",
    checks: [
      "Classify the call purpose and document consent or the applicable relationship.",
      "Keep a clear objection path and internal suppression list.",
      "Map GDPR processing, processors, transfers, retention, and deletion.",
      "Test Danish names, numbers, dates, and interruptions.",
    ],
    sources: [{ label: "Danish telecom authority", url: "https://en.digst.dk/telecom/" }],
  },
] as const satisfies readonly VoiceMarket[];

export const voiceMarkets = [...priorityMarkets, ...trafficMarkets] as const;

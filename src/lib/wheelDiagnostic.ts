export type BusinessModel =
  | "b2b"
  | "local"
  | "ecommerce"
  | "solo"
  | "high-ticket";

export type GrowthStage = "early" | "growing" | "established";

export type PrimaryGoal = "inquiries" | "authority" | "local-ai" | "automate";

export type CentralThemeClarity = "clear" | "partial" | "missing";

export type SpokeId =
  | "website-seo"
  | "search"
  | "online-ads"
  | "content-marketing"
  | "pr-influencers"
  | "offline-ads"
  | "social-media"
  | "events"
  | "ai-visibility"
  | "ai-automation-apps";

export interface DiagnosticInput {
  businessModel: BusinessModel;
  stage: GrowthStage;
  goal: PrimaryGoal;
  themeClarity: CentralThemeClarity;
  ratings: Record<SpokeId, number>;
}

export interface SpokeRecommendation {
  id: SpokeId;
  name: string;
  shortLabel: string;
  pillar: "marketing" | "ai";
  recommendedPercent: number;
  currentRating: number;
  idealLevel: 2 | 3 | 4;
  gap: number;
  priority: "Fix First" | "Strengthen" | "Maintain";
  nextAction: string;
}

export interface PriorityMove {
  title: string;
  description: string;
  ctaLabel: string;
  ctaRoute: string;
  external?: boolean;
}

export interface DiagnosticResult {
  overallScore: number;
  aiReadinessScore: number;
  wheelStatus: "Wobbly Wheel" | "Gaining Momentum" | "Balanced & Iconic";
  themeStatusLabel: string;
  spokes: SpokeRecommendation[];
  topPriorities: PriorityMove[];
}

export const BUSINESS_MODELS: Array<{
  id: BusinessModel;
  label: string;
  subtitle: string;
}> = [
  {
    id: "b2b",
    label: "B2B Services & Agencies",
    subtitle: "Consulting, IT, manufacturing, or corporate services",
  },
  {
    id: "local",
    label: "Local Business & Multi-Outlet",
    subtitle: "Clinics, salons, restaurants, retail shops, or showrooms",
  },
  {
    id: "ecommerce",
    label: "E-Commerce & D2C Brand",
    subtitle: "Selling physical products online across India or globally",
  },
  {
    id: "solo",
    label: "Solo Practitioner & Coach",
    subtitle: "Doctors, trainers, advisors, architects, or creators",
  },
  {
    id: "high-ticket",
    label: "Real Estate, Finance & High-Ticket",
    subtitle: "Longer buyer trust cycles needing authority and proof",
  },
];

export const GROWTH_STAGES: Array<{
  id: GrowthStage;
  label: string;
  subtitle: string;
}> = [
  {
    id: "early",
    label: "Early Stage (0 to 2 Years)",
    subtitle: "Building clear foundations and first steady inquiries",
  },
  {
    id: "growing",
    label: "Growing Brand (2 to 7 Years)",
    subtitle: "Ready to scale beyond referrals and remove bottlenecks",
  },
  {
    id: "established",
    label: "Established Market Leader",
    subtitle: "Defending stature and modernizing with AI visibility",
  },
];

export const PRIMARY_GOALS: Array<{
  id: PrimaryGoal;
  label: string;
  subtitle: string;
}> = [
  {
    id: "inquiries",
    label: "Steady Qualified Inquiries",
    subtitle: "Turn website visitors and ads into real buyer conversations",
  },
  {
    id: "authority",
    label: "Become the Recognized Icon",
    subtitle: "Command higher trust through unified messaging and PR",
  },
  {
    id: "local-ai",
    label: "Google Maps & AI Visibility",
    subtitle: "Get recommended on Google Search, ChatGPT, and Gemini",
  },
  {
    id: "automate",
    label: "Save Time With AI Systems",
    subtitle: "Automate follow-ups, reviews, and repetitive team tasks",
  },
];

export const THEME_OPTIONS: Array<{
  id: CentralThemeClarity;
  label: string;
  subtitle: string;
}> = [
  {
    id: "clear",
    label: "Crystal Clear",
    subtitle: "Every page, ad, and post repeats one sharp central idea",
  },
  {
    id: "partial",
    label: "Somewhat Clear",
    subtitle: "We know our strengths, but each channel sounds different",
  },
  {
    id: "missing",
    label: "Not Defined Yet",
    subtitle: "Website, social, and sales pitches tell scattered stories",
  },
];

export interface SpokeQuestionMeta {
  id: SpokeId;
  name: string;
  shortLabel: string;
  pillar: "marketing" | "ai";
  question: string;
  nextAction: string;
}

export const SPOKE_QUESTIONS: SpokeQuestionMeta[] = [
  {
    id: "website-seo",
    name: "Website & SEO",
    shortLabel: "Website & SEO",
    pillar: "marketing",
    question:
      "Does your website explain what you do clearly in 5 seconds and capture inquiries 24x7?",
    nextAction:
      "Sharpen your homepage headline around one central message and wire clear booking or WhatsApp next steps.",
  },
  {
    id: "search",
    name: "Search",
    shortLabel: "Search",
    pillar: "marketing",
    question:
      "When ready buyers search Google for what you offer, do they find helpful dedicated pages for each offering?",
    nextAction:
      "Create clean service-specific pages matching exact everyday phrases buyers search on Google.",
  },
  {
    id: "online-ads",
    name: "Online Ads",
    shortLabel: "Online Ads",
    pillar: "marketing",
    question:
      "Do your Google or social ads point to focused landing pages with clear inquiry tracking?",
    nextAction:
      "Stop sending paid clicks to cluttered generic pages; use dedicated ad-focused pages with one clear next step.",
  },
  {
    id: "content-marketing",
    name: "Content Marketing",
    shortLabel: "Content",
    pillar: "marketing",
    question:
      "Do you publish useful guides, videos, or answers on your site, Quora, or Reddit that answer real buyer questions?",
    nextAction:
      "Publish clear Q&A guides anchored to your Central Theme so both buyers and AI tools recognize your expertise.",
  },
  {
    id: "pr-influencers",
    name: "PR & Influencers",
    shortLabel: "PR & Influencers",
    pillar: "marketing",
    question:
      "Do respected outside publications, podcasts, or industry voices mention your brand positively?",
    nextAction:
      "Build consistent third-person news articles and expert interviews to strengthen human trust and AI recommendations.",
  },
  {
    id: "offline-ads",
    name: "Offline Ads",
    shortLabel: "Offline Ads",
    pillar: "marketing",
    question:
      "Do your brochures, store signs, or packaging carry your central message cleanly and link people online via QR codes?",
    nextAction:
      "Add simple QR codes on print cards, packaging, or office displays linking straight to diagnostics or offers.",
  },
  {
    id: "social-media",
    name: "Social Media",
    shortLabel: "Social Media",
    pillar: "marketing",
    question:
      "Does your LinkedIn, Instagram, or Facebook follow a consistent 3-month message plan that sparks conversations?",
    nextAction:
      "Replace random trend posting with a unified 3-month content calendar aligned to one core message.",
  },
  {
    id: "events",
    name: "Events",
    shortLabel: "Events",
    pillar: "marketing",
    question:
      "Do talks, exhibitions, and business networking meetings turn into trackable follow-ups and warm referrals?",
    nextAction:
      "Follow every networking handshake or event talk with a structured 1-to-1 booking link and warm follow-up.",
  },
  {
    id: "ai-visibility",
    name: "AI Visibility",
    shortLabel: "AI Visibility",
    pillar: "ai",
    question:
      "When prospects ask ChatGPT, Gemini, or check your Google reviews, do strong reviews and outside mentions recommend you?",
    nextAction:
      "Build steady Google and store reviews (ReviewMitra) plus third-person PR and Q&A mentions so AI assistants recommend you.",
  },
  {
    id: "ai-automation-apps",
    name: "AI Automation & Apps",
    shortLabel: "AI Automation & Apps",
    pillar: "ai",
    question:
      "Do simple AI assistants and background automations handle instant inquiry follow-up and repetitive team work?",
    nextAction:
      "Automate slow lead replies, review requests, and reporting workflows, then build practical interactive customer tools.",
  },
];

export const RATING_LEVELS: Array<{ value: number; label: string }> = [
  { value: 0, label: "Not Yet" },
  { value: 1, label: "Sporadic" },
  { value: 2, label: "Basic" },
  { value: 3, label: "Good" },
  { value: 4, label: "Strong" },
];

const MODEL_WEIGHTS: Record<BusinessModel, Record<SpokeId, number>> = {
  b2b: {
    "website-seo": 15,
    search: 12,
    "online-ads": 10,
    "content-marketing": 13,
    "pr-influencers": 9,
    "offline-ads": 4,
    "social-media": 11,
    events: 8,
    "ai-visibility": 9,
    "ai-automation-apps": 9,
  },
  local: {
    "website-seo": 13,
    search: 14,
    "online-ads": 11,
    "content-marketing": 7,
    "pr-influencers": 7,
    "offline-ads": 10,
    "social-media": 10,
    events: 5,
    "ai-visibility": 15,
    "ai-automation-apps": 8,
  },
  ecommerce: {
    "website-seo": 15,
    search: 11,
    "online-ads": 15,
    "content-marketing": 10,
    "pr-influencers": 11,
    "offline-ads": 4,
    "social-media": 12,
    events: 3,
    "ai-visibility": 10,
    "ai-automation-apps": 9,
  },
  solo: {
    "website-seo": 15,
    search: 9,
    "online-ads": 10,
    "content-marketing": 13,
    "pr-influencers": 10,
    "offline-ads": 4,
    "social-media": 13,
    events: 9,
    "ai-visibility": 9,
    "ai-automation-apps": 8,
  },
  "high-ticket": {
    "website-seo": 14,
    search: 10,
    "online-ads": 10,
    "content-marketing": 12,
    "pr-influencers": 13,
    "offline-ads": 8,
    "social-media": 9,
    events: 8,
    "ai-visibility": 8,
    "ai-automation-apps": 8,
  },
};

function normalizeTo100(weights: Record<SpokeId, number>): Record<SpokeId, number> {
  const entries = SPOKE_QUESTIONS.map((s) => ({
    id: s.id,
    raw: Math.max(2, weights[s.id]),
  }));
  const sum = entries.reduce((acc, item) => acc + item.raw, 0);

  const exacts = entries.map((item) => {
    const exact = (item.raw / sum) * 100;
    return {
      id: item.id,
      floor: Math.floor(exact),
      remainder: exact - Math.floor(exact),
    };
  });

  const flooredSum = exacts.reduce((acc, item) => acc + item.floor, 0);
  let remaining = 100 - flooredSum;

  const sortedByRemainder = [...exacts].sort(
    (a, b) => b.remainder - a.remainder
  );
  for (let i = 0; i < sortedByRemainder.length && remaining > 0; i++) {
    sortedByRemainder[i].floor += 1;
    remaining -= 1;
  }

  const out = {} as Record<SpokeId, number>;
  for (const item of exacts) {
    out[item.id] = item.floor;
  }
  return out;
}

export function calculateWheelDiagnostic(
  input: DiagnosticInput
): DiagnosticResult {
  const adjusted: Record<SpokeId, number> = {
    ...MODEL_WEIGHTS[input.businessModel],
  };

  if (input.goal === "inquiries") {
    adjusted["website-seo"] += 2;
    adjusted["online-ads"] += 2;
    adjusted.search += 1;
  } else if (input.goal === "authority") {
    adjusted["pr-influencers"] += 3;
    adjusted["content-marketing"] += 2;
    adjusted["ai-visibility"] += 1;
  } else if (input.goal === "local-ai") {
    adjusted["ai-visibility"] += 4;
    adjusted.search += 2;
    adjusted["pr-influencers"] += 1;
  } else if (input.goal === "automate") {
    adjusted["ai-automation-apps"] += 5;
    adjusted["website-seo"] += 1;
  }

  if (input.stage === "early") {
    adjusted["website-seo"] += 2;
    adjusted["pr-influencers"] = Math.max(3, adjusted["pr-influencers"] - 1);
  } else if (input.stage === "established") {
    adjusted["pr-influencers"] += 2;
    adjusted["ai-visibility"] += 2;
    adjusted["ai-automation-apps"] += 1;
  }

  const normalized = normalizeTo100(adjusted);

  let weightedCoverage = 0;
  const ratingValues: number[] = [];

  const spokes: SpokeRecommendation[] = SPOKE_QUESTIONS.map((meta) => {
    const recPct = normalized[meta.id];
    const current = input.ratings[meta.id] ?? 0;
    ratingValues.push(current);

    const idealLevel: 2 | 3 | 4 =
      recPct >= 11 ? 4 : recPct >= 7 ? 3 : 2;
    const gap = Math.max(0, idealLevel - current);

    const coverageRatio = Math.min(current, idealLevel) / idealLevel;
    weightedCoverage += coverageRatio * recPct;

    let priority: "Fix First" | "Strengthen" | "Maintain" = "Maintain";
    if (gap >= 2 || (gap >= 1 && recPct >= 12)) {
      priority = "Fix First";
    } else if (gap === 1) {
      priority = "Strengthen";
    }

    return {
      id: meta.id,
      name: meta.name,
      shortLabel: meta.shortLabel,
      pillar: meta.pillar,
      recommendedPercent: recPct,
      currentRating: current,
      idealLevel,
      gap,
      priority,
      nextAction: meta.nextAction,
    };
  });

  // Penalize uneven Wobbly Wheel balance across the 10 spokes
  const mean =
    ratingValues.reduce((acc, v) => acc + v, 0) / ratingValues.length;
  const variance =
    ratingValues.reduce((acc, v) => acc + (v - mean) ** 2, 0) /
    ratingValues.length;
  const stdDev = Math.sqrt(variance);
  const imbalancePenalty = Math.min(10, Math.round(stdDev * 4));

  const themeMultiplier =
    input.themeClarity === "clear"
      ? 1.0
      : input.themeClarity === "partial"
      ? 0.88
      : 0.75;

  const rawScore = Math.max(0, weightedCoverage - imbalancePenalty) * themeMultiplier;
  const overallScore = Math.min(98, Math.max(6, Math.round(rawScore)));

  const aiVis = input.ratings["ai-visibility"] ?? 0;
  const aiAuto = input.ratings["ai-automation-apps"] ?? 0;
  const aiReadinessScore = Math.round(((aiVis + aiAuto) / 8) * 100);

  const wheelStatus: DiagnosticResult["wheelStatus"] =
    overallScore < 45
      ? "Wobbly Wheel"
      : overallScore < 75
      ? "Gaining Momentum"
      : "Balanced & Iconic";

  const themeStatusLabel =
    input.themeClarity === "clear"
      ? "Crystal Clear Centre"
      : input.themeClarity === "partial"
      ? "Needs Sharpening"
      : "No Central Hub Yet";

  const topPriorities: PriorityMove[] = [];

  if (input.themeClarity !== "clear") {
    topPriorities.push({
      title: "Anchor Your Wheel With One Central Theme",
      description:
        "Running ads, social posts, or AI tools without one clear central message keeps the wheel wobbly. Lock in your USP, website plan, and 3-month social roadmap first.",
      ctaLabel: "Explore Your GPS for Growth",
      ctaRoute: "/gps-for-growth",
    });
  }

  const aiVisSpoke = spokes.find((s) => s.id === "ai-visibility");
  if (aiVisSpoke && aiVisSpoke.gap >= 1) {
    topPriorities.push({
      title: "Strengthen Google Reviews & AI Visibility",
      description:
        "ChatGPT, Gemini, and local Google Maps rely on steady customer reviews and credible third-person mentions. Automate polite Google review requests and multi-language replies.",
      ctaLabel: "Explore ReviewMitra",
      ctaRoute: "https://reviewmitra.co.in",
      external: true,
    });
  }

  const sortedGaps = [...spokes]
    .filter((s) => s.gap >= 1)
    .sort((a, b) => b.gap * b.recommendedPercent - a.gap * a.recommendedPercent);

  for (const s of sortedGaps) {
    if (topPriorities.length >= 3) break;
    if (s.id === "ai-visibility" && topPriorities.some((p) => p.ctaRoute.includes("reviewmitra"))) {
      continue;
    }

    if (s.id === "website-seo" || s.id === "search" || s.id === "online-ads") {
      if (!topPriorities.some((p) => p.ctaRoute === "/websites")) {
        topPriorities.push({
          title: `Upgrade ${s.name} Into a 24x7 Conversion Path`,
          description: s.nextAction,
          ctaLabel: "Explore 24/7 Websites",
          ctaRoute: "/websites",
        });
      }
    } else if (s.id === "ai-automation-apps") {
      topPriorities.push({
        title: "Automate Lead Follow-Up & Daily Workflows",
        description: s.nextAction,
        ctaLabel: "Explore AI Agents & Automations",
        ctaRoute: "/ai-agents-automations",
      });
    } else {
      topPriorities.push({
        title: `Rebalance Your ${s.name} Spoke (${s.recommendedPercent}% Ideal Share)`,
        description: s.nextAction,
        ctaLabel: "Align via Your GPS for Growth",
        ctaRoute: "/gps-for-growth",
      });
    }
  }

  if (topPriorities.length === 0) {
    topPriorities.push({
      title: "Scale Your Balanced Wheel With AI Assistants",
      description:
        "Your 10 spokes are well-balanced. The highest-leverage next step is automating follow-up speed and expanding AI Visibility across new markets.",
      ctaLabel: "Explore AI Agents & Automations",
      ctaRoute: "/ai-agents-automations",
    });
  }

  return {
    overallScore,
    aiReadinessScore,
    wheelStatus,
    themeStatusLabel,
    spokes,
    topPriorities: topPriorities.slice(0, 3),
  };
}

import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  Printer,
  RotateCcw,
  Sparkles,
  Target,
  Video,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { useConversation } from "@/components/conversion/ConversationContext";
import { wheelSpokes } from "@/lib/content";
import { submitLead } from "@/lib/leads";
import {
  BUSINESS_MODELS,
  BusinessModel,
  calculateWheelDiagnostic,
  CentralThemeClarity,
  DiagnosticResult,
  GROWTH_STAGES,
  GrowthStage,
  PRIMARY_GOALS,
  PrimaryGoal,
  RATING_LEVELS,
  SPOKE_QUESTIONS,
  SpokeId,
  THEME_OPTIONS,
} from "@/lib/wheelDiagnostic";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AscendingRedBrush } from "@/components/ui/AscendingRedBrush";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Stage = "profile" | "spokes" | "unlock" | "report";
type EmailStatus = "idle" | "sending" | "sent" | "pending_config";

const SPOKE_SLICE_COLORS: Record<SpokeId, string> = {
  "website-seo": "#1B4264",
  search: "#22537D",
  "online-ads": "#2B6495",
  "content-marketing": "#3B77AA",
  "pr-influencers": "#4E8CBF",
  "offline-ads": "#6AA2D0",
  "social-media": "#88B8DF",
  events: "#A8CCE9",
  "ai-visibility": "#B39252",
  "ai-automation-apps": "#D98A16",
};

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeDonutArc(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngleDeg: number,
  endAngleDeg: number
): string {
  const outerStart = polarToCartesian(cx, cy, outerR, endAngleDeg);
  const outerEnd = polarToCartesian(cx, cy, outerR, startAngleDeg);
  const innerStart = polarToCartesian(cx, cy, innerR, endAngleDeg);
  const innerEnd = polarToCartesian(cx, cy, innerR, startAngleDeg);
  const largeArcFlag = endAngleDeg - startAngleDeg <= 180 ? "0" : "1";

  return [
    "M",
    outerStart.x.toFixed(2),
    outerStart.y.toFixed(2),
    "A",
    outerR,
    outerR,
    0,
    largeArcFlag,
    0,
    outerEnd.x.toFixed(2),
    outerEnd.y.toFixed(2),
    "L",
    innerEnd.x.toFixed(2),
    innerEnd.y.toFixed(2),
    "A",
    innerR,
    innerR,
    0,
    largeArcFlag,
    1,
    innerStart.x.toFixed(2),
    innerStart.y.toFixed(2),
    "Z",
  ].join(" ");
}

function ringPoint(
  index: number,
  total: number,
  radius: number,
  cx = 270,
  cy = 230
) {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total;
  return {
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle),
    cos: Math.cos(angle),
  };
}

function buildPolygonPoints(
  levels: number[],
  cx = 270,
  cy = 230
): string {
  return levels
    .map((level, idx) => {
      const clamped = Math.max(0.25, Math.min(4, level));
      const r = 34 + (clamped / 4) * 110;
      const pt = ringPoint(idx, levels.length, r, cx, cy);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(" ");
}

export function IconicWheelDiagnostic() {
  const { openConversation } = useConversation();

  const [stage, setStage] = useState<Stage>("profile");
  const [businessModel, setBusinessModel] = useState<BusinessModel>("b2b");
  const [growthStage, setGrowthStage] = useState<GrowthStage>("growing");
  const [primaryGoal, setPrimaryGoal] = useState<PrimaryGoal>("inquiries");
  const [themeClarity, setThemeClarity] =
    useState<CentralThemeClarity>("partial");

  const [ratings, setRatings] = useState<Partial<Record<SpokeId, number>>>({});

  // Unlock form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formLoadedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [emailStatus, setEmailStatus] = useState<EmailStatus>("idle");

  const [selectedSpokeId, setSelectedSpokeId] =
    useState<SpokeId>("website-seo");

  const marketingSpokes = SPOKE_QUESTIONS.filter(
    (s) => s.pillar === "marketing"
  );
  const aiSpokes = SPOKE_QUESTIONS.filter((s) => s.pillar === "ai");
  const ratedCount = Object.keys(ratings).length;

  const completeRatings = useMemo(() => {
    const filled = {} as Record<SpokeId, number>;
    for (const s of SPOKE_QUESTIONS) {
      filled[s.id] = ratings[s.id] ?? 0;
    }
    return filled;
  }, [ratings]);

  const result: DiagnosticResult = useMemo(
    () =>
      calculateWheelDiagnostic({
        businessModel,
        stage: growthStage,
        goal: primaryGoal,
        themeClarity,
        ratings: completeRatings,
      }),
    [businessModel, growthStage, primaryGoal, themeClarity, completeRatings]
  );

  const inspectedSpoke =
    result.spokes.find((s) => s.id === selectedSpokeId) ?? result.spokes[0];
  const inspectedCopy = wheelSpokes.find((s) => s.id === inspectedSpoke.id);

  const marketingTotal = useMemo(
    () =>
      result.spokes
        .filter((s) => s.pillar === "marketing")
        .reduce((sum, s) => sum + s.recommendedPercent, 0),
    [result.spokes]
  );
  const aiTotal = Math.max(0, 100 - marketingTotal);

  const donutSlices = useMemo(() => {
    let cumulative = 0;
    return result.spokes.map((spoke) => {
      const sweep = (spoke.recommendedPercent / 100) * 360;
      const startDeg = cumulative;
      const endDeg = cumulative + sweep;
      cumulative = endDeg;
      const midDeg = (startDeg + endDeg) / 2;
      const rad = ((midDeg - 90) * Math.PI) / 180;
      const pad = sweep > 3 ? 0.7 : 0.2;
      return {
        spoke,
        color: SPOKE_SLICE_COLORS[spoke.id],
        path: describeDonutArc(160, 160, 126, 72, startDeg + pad, endDeg - pad),
        popX: Math.cos(rad) * 7,
        popY: Math.sin(rad) * 7,
      };
    });
  }, [result.spokes]);

  async function sendReportEmail(
    recipientNameVal: string,
    recipientEmailVal: string,
    businessVal: string,
    showManualToast = false
  ): Promise<void> {
    if (!recipientEmailVal || !recipientEmailVal.includes("@")) return;

    setEmailStatus("sending");
    try {
      const res = await fetch("/.netlify/functions/send-wheel-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientName: recipientNameVal,
          recipientEmail: recipientEmailVal,
          businessName: businessVal,
          overallScore: result.overallScore,
          aiReadinessScore: result.aiReadinessScore,
          wheelStatus: result.wheelStatus,
          themeStatusLabel: result.themeStatusLabel,
          spokes: result.spokes,
          topPriorities: result.topPriorities,
          honeypot,
          formLoadedAt,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { ok?: boolean; sent?: boolean };
        if (data.sent) {
          setEmailStatus("sent");
          if (showManualToast) {
            toast.success(
              `Graphical report emailed to ${recipientEmailVal} from samiir@samiirhalady.com.`
            );
          }
          return;
        }
      }
      setEmailStatus("pending_config");
      if (showManualToast) {
        toast.info(
          "Your report is ready on screen. Live SMTP email sending activates once SMTP settings are added in Netlify."
        );
      }
    } catch {
      setEmailStatus("pending_config");
      if (showManualToast) {
        toast.info("Preview mode: email delivery runs once deployed with SMTP configured.");
      }
    }
  }

  function setSpokeRating(id: SpokeId, val: number) {
    setRatings((prev) => ({ ...prev, [id]: val }));
  }

  function handleGoToUnlock() {
    if (ratedCount < SPOKE_QUESTIONS.length) {
      toast.error(
        `Please rate all ${SPOKE_QUESTIONS.length} spokes (${
          SPOKE_QUESTIONS.length - ratedCount
        } remaining) so your wheel balance score is accurate.`
      );
      return;
    }
    setStage("unlock");
  }

  async function handleUnlockReport(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanBusiness = businessName.trim();

    if (!cleanName || !cleanEmail || !cleanEmail.includes("@") || !cleanBusiness) {
      toast.error(
        "Please enter your name, a valid email address, and your business name or website."
      );
      return;
    }

    setSubmitting(true);
    const fixFirstList = result.spokes
      .filter((s) => s.priority === "Fix First")
      .map((s) => `${s.name} (${s.recommendedPercent}% ideal)`);

    const [, ] = await Promise.all([
      submitLead({
        formType: "iconic_wheel_10_spoke_diagnostic",
        name: cleanName,
        email: cleanEmail,
        whatsapp: whatsapp.trim() || undefined,
        website: cleanBusiness,
        message: `10-Spoke Wheel Score: ${result.overallScore}/100 (${result.wheelStatus}), AI Readiness: ${result.aiReadinessScore}/100, Theme: ${result.themeStatusLabel}. Top Gaps: ${
          fixFirstList.join(", ") || "Well Balanced"
        }.`,
        sourcePath: "/tools/media-balance",
        metadata: {
          businessModel,
          growthStage,
          primaryGoal,
          themeClarity,
          overallScore: result.overallScore,
          aiReadinessScore: result.aiReadinessScore,
          wheelStatus: result.wheelStatus,
          ratings: completeRatings,
        },
        honeypot,
        formLoadedAt,
      }),
      sendReportEmail(cleanName, cleanEmail, cleanBusiness, false),
    ]);
    setSubmitting(false);

    const firstGap = result.spokes.find((s) => s.gap >= 1);
    if (firstGap) {
      setSelectedSpokeId(firstGap.id);
    }

    toast.success("Your 10-Spoke Iconic Wheel Plan is ready!");
    setStage("report");
  }

  function handleReset() {
    setRatings({});
    setEmailStatus("idle");
    setStage("profile");
  }

  const stepIndex =
    stage === "profile" ? 1 : stage === "spokes" ? 2 : stage === "unlock" ? 3 : 4;

  const personalizedSummary = `Hi Samiir, I just completed the 10-Spoke Iconic Wheel Diagnostic for ${
    businessName || "my business"
  }. My score is ${result.overallScore}/100 (${result.wheelStatus}) and AI Readiness is ${
    result.aiReadinessScore
  }/100.`;

  return (
    <div className="space-y-6">
      {/* Progress Header */}
      <Card className="bg-white border-slate-200 shadow-sm">
        <CardContent className="p-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <div className="flex items-center gap-2 text-navy">
              <Sparkles className="h-4 w-4 text-gold" />
              <span>10-Spoke Iconic Wheel Assessment</span>
            </div>
            <span className="text-slate-600 tabular-nums">
              Step {stepIndex} of 4
            </span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {[
              { n: 1, label: "1. Business Profile" },
              { n: 2, label: "2. Rate 10 Spokes" },
              { n: 3, label: "3. Get Your Plan" },
              { n: 4, label: "4. 10-Spoke Blueprint" },
            ].map((item) => (
              <div key={item.n} className="space-y-1.5">
                <div
                  className={`h-2 rounded-full transition-colors ${
                    stepIndex >= item.n ? "bg-navy" : "bg-slate-200"
                  }`}
                />
                <div
                  className={`text-[11px] font-medium hidden sm:block ${
                    stepIndex === item.n
                      ? "text-navy font-bold"
                      : "text-slate-500"
                  }`}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* STAGE 1: Business Profile & Central Theme */}
      {stage === "profile" && (
        <Card className="bg-white border-slate-200 shadow-sm">
          <CardHeader>
            <Badge variant="gold" className="w-fit">
              Step 1 of 4 | Quick Context (30 Seconds)
            </Badge>
            <CardTitle className="text-2xl text-navy pt-1">
              Tell Us About Your Business &amp;{" "}
              <span className="text-gold">Central Message</span>
            </CardTitle>
            <CardDescription>
              Every industry needs a slightly different media mix. Choose the
              options closest to your business today.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-7">
            {/* Business Model */}
            <div className="space-y-2.5">
              <Label className="text-sm font-bold text-navy-900">
                1. What best describes your business model?
              </Label>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {BUSINESS_MODELS.map((item) => {
                  const selected = businessModel === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setBusinessModel(item.id)}
                      className={`text-left rounded-xl border p-4 transition-all ${
                        selected
                          ? "border-navy bg-navy-50 ring-2 ring-navy/20"
                          : "border-slate-200 bg-white hover:border-navy/40"
                      }`}
                    >
                      <div className="font-heading text-sm font-bold text-navy">
                        {item.label}
                      </div>
                      <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {item.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Growth Stage & Primary Goal */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2.5">
                <Label className="text-sm font-bold text-navy-900">
                  2. Current Business Stage
                </Label>
                <div className="space-y-2">
                  {GROWTH_STAGES.map((item) => {
                    const selected = growthStage === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setGrowthStage(item.id)}
                        className={`w-full text-left rounded-lg border px-4 py-3 transition-all ${
                          selected
                            ? "border-navy bg-navy-50 ring-1 ring-navy"
                            : "border-slate-200 bg-white hover:border-navy/40"
                        }`}
                      >
                        <div className="text-sm font-semibold text-navy-900">
                          {item.label}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          {item.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <Label className="text-sm font-bold text-navy-900">
                  3. Biggest Priority Over the Next 90 Days
                </Label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {PRIMARY_GOALS.map((item) => {
                    const selected = primaryGoal === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPrimaryGoal(item.id)}
                        className={`text-left rounded-lg border p-3 transition-all ${
                          selected
                            ? "border-gold bg-gold-50 ring-1 ring-gold"
                            : "border-slate-200 bg-white hover:border-gold/50"
                        }`}
                      >
                        <div className="text-sm font-semibold text-navy-900">
                          {item.label}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                          {item.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Central Theme Clarity */}
            <div className="space-y-2.5">
              <Label className="text-sm font-bold text-navy-900">
                4. How clear is your Central Theme of Communication (one clear
                core message across every channel)?
              </Label>
              <div className="grid gap-3 md:grid-cols-3">
                {THEME_OPTIONS.map((item) => {
                  const selected = themeClarity === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setThemeClarity(item.id)}
                      className={`text-left rounded-xl border p-4 transition-all ${
                        selected
                          ? "border-navy bg-navy-50 ring-2 ring-navy/20"
                          : "border-slate-200 bg-white hover:border-navy/40"
                      }`}
                    >
                      <div className="font-heading text-sm font-bold text-navy">
                        {item.label}
                      </div>
                      <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {item.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button size="lg" onClick={() => setStage("spokes")}>
                Next: Rate Your 10 Spokes
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* STAGE 2: Rate All 10 Spokes */}
      {stage === "spokes" && (
        <div className="space-y-6">
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="default">
                  Step 2 of 4 | Part A: 8 Core Marketing Spokes
                </Badge>
                <span className="text-xs font-bold text-navy tabular-nums">
                  {ratedCount} of 10 Spokes Rated
                </span>
              </div>
              <CardTitle className="text-2xl text-navy pt-1">
                How Active Is Each{" "}
                <span className="text-gold">Marketing Channel</span> Today?
              </CardTitle>
              <CardDescription>
                Rate honestly from 0 (Not Yet) to 4 (Strong). Even spotting a 0
                helps balance your wheel cleanly.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {marketingSpokes.map((spoke, index) => {
                const chosen = ratings[spoke.id];
                return (
                  <div
                    key={spoke.id}
                    className={`rounded-xl border p-4 transition-colors ${
                      chosen !== undefined
                        ? "border-navy-200 bg-navy-50/40"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-1 max-w-xl">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-navy tabular-nums">
                            {index + 1}.
                          </span>
                          <span className="font-heading text-sm font-bold text-navy-900">
                            {spoke.name}
                          </span>
                          {chosen !== undefined && (
                            <CheckCircle2 className="h-4 w-4 text-navy" />
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600">
                          {spoke.question}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 shrink-0">
                        {RATING_LEVELS.map((lvl) => {
                          const active = chosen === lvl.value;
                          return (
                            <Button
                              key={lvl.value}
                              type="button"
                              size="sm"
                              variant={active ? "default" : "outline"}
                              onClick={() => setSpokeRating(spoke.id, lvl.value)}
                              className="tabular-nums"
                            >
                              {lvl.value} · {lvl.label}
                            </Button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card className="bg-white border-gold-200 border-t-4 border-t-gold shadow-sm">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="goldSolid">
                  Part B: 2 AI Growth Pillars
                </Badge>
                <span className="text-xs font-bold text-gold-700 tabular-nums">
                  {ratedCount} of 10 Spokes Rated
                </span>
              </div>
              <CardTitle className="text-2xl text-navy pt-1">
                Measure Your <span className="text-gold">AI Visibility</span>{" "}
                &amp; <span className="text-gold">AI Automation</span>
              </CardTitle>
              <CardDescription>
                These 2 AI arms multiply the results of all 8 marketing spokes.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {aiSpokes.map((spoke, index) => {
                const chosen = ratings[spoke.id];
                return (
                  <div
                    key={spoke.id}
                    className={`rounded-xl border p-4 transition-colors ${
                      chosen !== undefined
                        ? "border-gold-200 bg-gold-50/50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-1 max-w-xl">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-gold-700 tabular-nums">
                            {index + 9}.
                          </span>
                          <span className="font-heading text-sm font-bold text-navy-900">
                            {spoke.name}
                          </span>
                          {chosen !== undefined && (
                            <CheckCircle2 className="h-4 w-4 text-gold-700" />
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600">
                          {spoke.question}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 shrink-0">
                        {RATING_LEVELS.map((lvl) => {
                          const active = chosen === lvl.value;
                          return (
                            <Button
                              key={lvl.value}
                              type="button"
                              size="sm"
                              variant={active ? "gold" : "outline"}
                              onClick={() => setSpokeRating(spoke.id, lvl.value)}
                              className="tabular-nums"
                            >
                              {lvl.value} · {lvl.label}
                            </Button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStage("profile")}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Profile
                </Button>
                <Button type="button" size="lg" onClick={handleGoToUnlock}>
                  Next: Unlock My 10-Spoke Plan
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* STAGE 3: Unlock Custom 10-Spoke Plan */}
      {stage === "unlock" && (
        <Card className="bg-white border-navy-200 border-t-4 border-t-navy shadow-sm max-w-2xl mx-auto">
          <CardHeader>
            <Badge variant="gold" className="w-fit">
              Step 3 of 4 | Your 10-Spoke Scorecard Is Ready
            </Badge>
            <CardTitle className="text-2xl text-navy pt-1">
              Where Should We Send Your{" "}
              <span className="text-gold">Custom 10-Spoke Media Mix</span>?
            </CardTitle>
            <CardDescription>
              Enter your details below to view your instant interactive 10-spoke
              radar wheel, ideal budget split, and top 3 priorities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUnlockReport} className="space-y-4">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="diag-company-url">Company Website URL</label>
                <input
                  id="diag-company-url"
                  name="company_website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="diag-name">Your Name *</Label>
                  <Input
                    id="diag-name"
                    required
                    placeholder="e.g. Rajesh Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="diag-email">Email Address *</Label>
                  <Input
                    id="diag-email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="diag-biz">Business Name or Website *</Label>
                  <Input
                    id="diag-biz"
                    required
                    placeholder="e.g. Apex Dental or apexdental.in"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="diag-wa">WhatsApp Number (Optional)</Label>
                  <Input
                    id="diag-wa"
                    type="tel"
                    placeholder="+91 98..."
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStage("spokes")}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Edit Ratings
                </Button>
                <Button type="submit" size="lg" disabled={submitting}>
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  Unlock My 10-Spoke Plan
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* STAGE 4: Full 10-Spoke Interactive Report */}
      {stage === "report" && (
        <div className="space-y-6">
          {/* Top KPI Summary Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-white border-t-4 border-t-navy shadow-sm">
              <CardContent className="p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Wheel Balance Score
                  </span>
                  <Badge
                    variant={
                      result.wheelStatus === "Balanced & Iconic"
                        ? "live"
                        : result.wheelStatus === "Gaining Momentum"
                        ? "goldSolid"
                        : "testing"
                    }
                  >
                    {result.wheelStatus}
                  </Badge>
                </div>
                <div className="font-heading text-3xl font-extrabold text-navy tabular-nums">
                  {result.overallScore}
                  <span className="text-base font-semibold text-slate-400">
                    {" "}
                    / 100
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  Prepared for {businessName || name}. Higher balance reduces
                  ad waste and compounds inquiries.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-t-4 border-t-gold shadow-sm">
              <CardContent className="p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    2-Arm AI Readiness
                  </span>
                  <Zap className="h-4 w-4 text-gold" />
                </div>
                <div className="font-heading text-3xl font-extrabold text-gold-700 tabular-nums">
                  {result.aiReadinessScore}
                  <span className="text-base font-semibold text-slate-400">
                    {" "}
                    / 100
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  Combines AI Visibility (reviews &amp; AI recommendations) and
                  AI Automation &amp; Apps.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-t-4 border-t-navy shadow-sm">
              <CardContent className="p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Central Theme Hub
                  </span>
                  <Target className="h-4 w-4 text-navy" />
                </div>
                <div className="font-heading text-2xl font-extrabold text-navy">
                  {result.themeStatusLabel}
                </div>
                <p className="text-xs text-slate-600">
                  All 10 spokes perform best when anchored to one crisp central
                  message.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Interactive 10-Spoke Radar Wheel + Inspector */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-xl sm:text-2xl text-navy">
                    Your Current Wheel vs.{" "}
                    <span className="text-gold">Ideal 10-Spoke Target</span>
                  </CardTitle>
                  <CardDescription>
                    Click any spoke around the wheel below to inspect your exact
                    gap and next action.
                  </CardDescription>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-navy">
                    <span className="h-3 w-3 rounded-sm bg-navy/30 border-2 border-navy inline-block" />
                    Your Current Wheel
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-gold-700">
                    <span className="h-3 w-3 rounded-sm bg-gold/25 border-2 border-dashed border-gold inline-block" />
                    Recommended Target
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="grid gap-8 lg:grid-cols-12 items-center">
              {/* Custom 10-Spoke SVG Radar Chart */}
              <div className="lg:col-span-7 flex justify-center">
                <svg
                  viewBox="0 0 540 460"
                  className="w-full max-w-[520px] select-none"
                  role="img"
                  aria-label="10-Spoke Iconic Wheel Radar Chart"
                >
                  {/* Concentric reference rings (levels 1 to 4) */}
                  {[1, 2, 3, 4].map((lvl) => (
                    <circle
                      key={lvl}
                      cx="270"
                      cy="230"
                      r={34 + (lvl / 4) * 110}
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="1"
                      strokeDasharray={lvl === 4 ? undefined : "3 3"}
                    />
                  ))}

                  {/* Ideal Target Polygon (Logo Gold) */}
                  <polygon
                    points={buildPolygonPoints(
                      result.spokes.map((s) => s.idealLevel)
                    )}
                    fill="#B39252"
                    fillOpacity="0.16"
                    stroke="#B39252"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />

                  {/* Current User Polygon (Logo Blue) */}
                  <polygon
                    points={buildPolygonPoints(
                      result.spokes.map((s) => s.currentRating)
                    )}
                    fill="#2B6495"
                    fillOpacity="0.24"
                    stroke="#2B6495"
                    strokeWidth="2.5"
                  />

                  {/* 10 Radial Spokes + Clickable Outer Labels */}
                  {result.spokes.map((spoke, idx) => {
                    const rim = ringPoint(idx, result.spokes.length, 144);
                    const labelPos = ringPoint(idx, result.spokes.length, 174);
                    const valPt = ringPoint(
                      idx,
                      result.spokes.length,
                      34 + (Math.max(0.25, spoke.currentRating) / 4) * 110
                    );
                    const isSelected = spoke.id === inspectedSpoke.id;
                    const isAi = spoke.pillar === "ai";
                    const textAnchor =
                      labelPos.cos > 0.25
                        ? "start"
                        : labelPos.cos < -0.25
                        ? "end"
                        : "middle";

                    return (
                      <g
                        key={spoke.id}
                        onClick={() => setSelectedSpokeId(spoke.id)}
                        className="cursor-pointer"
                      >
                        <line
                          x1="270"
                          y1="230"
                          x2={rim.x}
                          y2={rim.y}
                          stroke={isSelected ? "#0F1722" : isAi ? "#B39252" : "#B2D2EC"}
                          strokeWidth={isSelected ? "2.5" : "1.5"}
                        />
                        <circle
                          cx={valPt.x}
                          cy={valPt.y}
                          r={isSelected ? 6 : 4.5}
                          fill={isAi ? "#B39252" : "#2B6495"}
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 4}
                          textAnchor={textAnchor}
                          fontSize="11.5"
                          fontWeight={isSelected ? "700" : "600"}
                          fill={
                            isSelected
                              ? "#0F1722"
                              : isAi
                              ? "#785F2F"
                              : "#2B6495"
                          }
                        >
                          {spoke.shortLabel}
                        </text>
                      </g>
                    );
                  })}

                  {/* Brand Broken-Arc Hub in Center */}
                  <g transform="translate(270, 230)">
                    <circle r="30" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                    <path
                      d="M -26 -4 A 26 26 0 0 1 26 -4"
                      fill="none"
                      stroke="#2B6495"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M -26 4 A 26 26 0 0 0 26 4"
                      fill="none"
                      stroke="#B39252"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <circle cx="-26" cy="0" r="2.2" fill="#B39252" />
                    <circle cx="26" cy="0" r="2.2" fill="#B39252" />
                    <text
                      x="0"
                      y="5"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="800"
                      fill="#2B6495"
                    >
                      {result.overallScore}%
                    </text>
                  </g>
                </svg>
              </div>

              {/* Selected Spoke Inspector Card */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-navy-200 bg-navy-50/70 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      variant={
                        inspectedSpoke.pillar === "ai" ? "goldSolid" : "default"
                      }
                    >
                      {inspectedSpoke.pillar === "ai"
                        ? "AI Growth Pillar"
                        : "Core Marketing Spoke"}
                    </Badge>
                    <Badge
                      variant={
                        inspectedSpoke.priority === "Fix First"
                          ? "testing"
                          : inspectedSpoke.priority === "Strengthen"
                          ? "gold"
                          : "live"
                      }
                    >
                      {inspectedSpoke.priority}
                    </Badge>
                  </div>

                  <div>
                    <h4 className="font-heading text-xl font-bold text-navy">
                      {inspectedSpoke.name}
                    </h4>
                    <div className="mt-1 flex flex-wrap gap-3 text-xs font-semibold text-slate-700 tabular-nums">
                      <span>
                        Your Rating: {inspectedSpoke.currentRating} / 4
                      </span>
                      <span>
                        Ideal Level: {inspectedSpoke.idealLevel} / 4
                      </span>
                      <span className="text-gold-700">
                        Recommended Share: {inspectedSpoke.recommendedPercent}%
                      </span>
                    </div>
                  </div>

                  {inspectedCopy && (
                    <div className="rounded-lg bg-white border border-slate-200 p-3 text-xs text-slate-700 leading-relaxed">
                      <strong className="text-navy block mb-1">
                        Role Inside Your Full Wheel:
                      </strong>
                      {inspectedCopy.iconicOutcome}
                    </div>
                  )}

                  <div className="rounded-lg bg-white border border-gold-200 p-3 text-xs text-slate-700 leading-relaxed">
                    <strong className="text-gold-700 block mb-1">
                      Practical Next Step:
                    </strong>
                    {inspectedSpoke.nextAction}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Email Delivery Confirmation Banner */}
          {emailStatus === "sent" && (
            <div className="rounded-xl border border-navy-200 bg-navy-50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-navy-900">
              <div className="flex items-center gap-2 font-medium">
                <Mail className="h-4 w-4 text-navy shrink-0" />
                <span>
                  Graphical 10-Spoke report emailed to{" "}
                  <strong className="text-navy">{email}</strong> from{" "}
                  <strong className="text-navy">samiir@samiirhalady.com</strong>.
                </span>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  void sendReportEmail(name.trim(), email.trim(), businessName.trim(), true)
                }
              >
                Resend Email
              </Button>
            </div>
          )}

          {/* Complete 10-Spoke Media Mix Breakdown (100% Graphical + Interactive) */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-navy" />
                <CardTitle className="text-xl text-navy">
                  Your Recommended{" "}
                  <span className="text-gold">10-Spoke Media Mix</span> (100%
                  Focus Split)
                </CardTitle>
              </div>
              <AscendingRedBrush size="sm" className="pt-1" />
              <CardDescription>
                Hover or click any slice of the donut chart or any channel bar
                to inspect how your ideal 100% effort splits across Marketing and
                AI.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-8 lg:grid-cols-12 items-center">
              {/* Left: Interactive 10-Slice SVG Donut Chart + Marketing vs. AI Split */}
              <div className="lg:col-span-5 flex flex-col items-center space-y-5">
                <svg
                  viewBox="0 0 320 320"
                  className="w-full max-w-[300px] select-none"
                  role="img"
                  aria-label="Recommended 10-Spoke Media Mix Donut Chart"
                >
                  {donutSlices.map((slice) => {
                    const isActive = slice.spoke.id === inspectedSpoke.id;
                    return (
                      <g
                        key={slice.spoke.id}
                        transform={
                          isActive
                            ? `translate(${slice.popX.toFixed(1)}, ${slice.popY.toFixed(1)})`
                            : undefined
                        }
                        onMouseEnter={() => setSelectedSpokeId(slice.spoke.id)}
                        onClick={() => setSelectedSpokeId(slice.spoke.id)}
                        className="cursor-pointer transition-transform duration-200"
                      >
                        <path
                          d={slice.path}
                          fill={slice.color}
                          opacity={isActive ? 1 : 0.88}
                          stroke="#FFFFFF"
                          strokeWidth={isActive ? "2.5" : "1.5"}
                        />
                        <title>{`${slice.spoke.name}: ${slice.spoke.recommendedPercent}%`}</title>
                      </g>
                    );
                  })}

                  {/* Center Donut Readout */}
                  <circle cx="160" cy="160" r="64" fill="#FFFFFF" />
                  <text
                    x="160"
                    y="153"
                    textAnchor="middle"
                    fontSize="26"
                    fontWeight="800"
                    fill={SPOKE_SLICE_COLORS[inspectedSpoke.id]}
                  >
                    {inspectedSpoke.recommendedPercent}%
                  </text>
                  <text
                    x="160"
                    y="174"
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fill="#0F1722"
                  >
                    {inspectedSpoke.shortLabel}
                  </text>
                  <text
                    x="160"
                    y="191"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill="#64748B"
                  >
                    Recommended Share
                  </text>
                </svg>

                {/* Marketing vs. AI Stacked Summary Ribbon */}
                <div className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                    <span className="text-navy">
                      8 Marketing Arms: {marketingTotal}%
                    </span>
                    <span className="text-gold-700">
                      2 AI Growth Arms: {aiTotal}%
                    </span>
                  </div>
                  <div className="h-3.5 w-full rounded-full overflow-hidden flex border border-slate-200">
                    <div
                      className="h-full bg-navy"
                      style={{ width: `${marketingTotal}%` }}
                    />
                    <div
                      className="h-full bg-gold"
                      style={{ width: `${aiTotal}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-600 text-center">
                    All 10 slices work together as ONE balanced 100% plan.
                  </p>
                </div>
              </div>

              {/* Right: Synced 10-Spoke Horizontal Color Bar Breakdown */}
              <div className="lg:col-span-7 space-y-2.5">
                {result.spokes.map((spoke) => {
                  const isAi = spoke.pillar === "ai";
                  const sliceColor = SPOKE_SLICE_COLORS[spoke.id];
                  const isSelected = selectedSpokeId === spoke.id;
                  return (
                    <button
                      key={spoke.id}
                      type="button"
                      onMouseEnter={() => setSelectedSpokeId(spoke.id)}
                      onClick={() => setSelectedSpokeId(spoke.id)}
                      className={`w-full text-left rounded-lg border p-3 transition-colors ${
                        isSelected
                          ? "border-navy bg-navy-50/70"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-3 w-3 rounded-full shrink-0"
                            style={{ backgroundColor: sliceColor }}
                          />
                          <span className="font-heading text-sm font-bold text-navy-900">
                            {spoke.name}
                          </span>
                          <Badge
                            variant={isAi ? "gold" : "outline"}
                            className="text-[10px]"
                          >
                            {isAi ? "AI Arm" : "Marketing"}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 text-xs font-semibold tabular-nums">
                          <span className="text-slate-600">
                            Current: {spoke.currentRating}/4
                          </span>
                          <span className="text-navy font-bold">
                            Ideal Mix: {spoke.recommendedPercent}%
                          </span>
                          <Badge
                            variant={
                              spoke.priority === "Fix First"
                                ? "testing"
                                : spoke.priority === "Strengthen"
                                ? "gold"
                                : "live"
                            }
                          >
                            {spoke.priority}
                          </Badge>
                        </div>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${Math.min(100, spoke.recommendedPercent * 4)}%`,
                            backgroundColor: sliceColor,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Top 3 Priority Moves */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl text-navy">
                Your Top 3{" "}
                <span className="text-gold">Priority Moves</span>
              </CardTitle>
              <CardDescription>
                Start with these high-impact steps to stop scattered efforts and
                get the wheel moving smoothly.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              {result.topPriorities.map((move, idx) => (
                <div
                  key={move.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <Badge variant={idx === 0 ? "goldSolid" : "default"}>
                      Priority #{idx + 1}
                    </Badge>
                    <h4 className="font-heading text-base font-bold text-navy-900">
                      {move.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {move.description}
                    </p>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    {move.external ? (
                      <a
                        href={move.ctaRoute}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {move.ctaLabel}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link to={move.ctaRoute}>
                        {move.ctaLabel}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Direct Next Step Action Bar */}
          <Card className="border-navy-200 border-t-4 border-t-gold bg-navy-50 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl text-navy">
                Ready to Put Your{" "}
                <span className="text-gold">10-Spoke Plan</span> Into Action?
              </CardTitle>
              <CardDescription className="text-slate-700">
                Walk through your scorecard directly with Samiir on a free
                30-minute call, request a 2-minute email voice review, or start
                a gated WhatsApp chat.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                onClick={() =>
                  openConversation({
                    defaultTab: "book",
                    tidycalKey: "generalInquiry",
                    contextTitle: "10-Spoke Iconic Wheel Result",
                    whatsappPrefill: personalizedSummary,
                  })
                }
              >
                <Calendar className="h-4 w-4" />
                Book Free 30-Min Result Walkthrough
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="bg-white text-navy hover:bg-white/80"
                onClick={() =>
                  openConversation({
                    defaultTab: "review",
                    tidycalKey: "generalInquiry",
                    contextTitle: "10-Spoke Iconic Wheel Result",
                    whatsappPrefill: personalizedSummary,
                  })
                }
              >
                <Video className="h-4 w-4 text-gold-600" />
                Request 2-Min Email Voice Review
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="bg-white text-navy hover:bg-white/80"
                onClick={() =>
                  openConversation({
                    defaultTab: "whatsapp",
                    tidycalKey: "generalInquiry",
                    contextTitle: "10-Spoke Iconic Wheel Result",
                    whatsappPrefill: personalizedSummary,
                  })
                }
              >
                <WhatsAppIcon className="h-4 w-4" />
                Discuss Results on WhatsApp
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="bg-white text-navy hover:bg-white/80"
                disabled={emailStatus === "sending"}
                onClick={() =>
                  void sendReportEmail(name.trim(), email.trim(), businessName.trim(), true)
                }
              >
                {emailStatus === "sending" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Mail className="h-4 w-4 text-navy" />
                )}
                {emailStatus === "sent" ? "Resend Email" : "Email Report"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => window.print()}
              >
                <Printer className="h-4 w-4" />
                Print / Save PDF
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={handleReset}
              >
                <RotateCcw className="h-4 w-4" />
                Retake Diagnostic
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

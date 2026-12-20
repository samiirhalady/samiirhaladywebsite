import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { toast } from "sonner";
import { getTidyCalUrl, solopreneurOffer } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { submitLead } from "@/lib/leads";
import { trackConversion } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AscendingRedBrush } from "@/components/ui/AscendingRedBrush";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type QuizPhase = "hero" | "quiz" | "corporate" | "gate" | "unlocked";

const ASSET_OPTIONS = [
  { id: "website", label: "A Website" },
  { id: "social", label: "Social Media (WhatsApp, Instagram, Facebook, YouTube)" },
  { id: "gmb", label: "Google Business Profile (Google Maps)" },
  { id: "none", label: "None of these yet" },
];

const GOAL_OPTIONS = [
  "Build instant trust when prospects search my name",
  "Get regular client inquiries & bookings",
  "Use Google visibility & detailed reviews to attract inbound leads",
];

const TIMELINE_OPTIONS = [
  "Right away (within 7-10 days)",
  "Within this month",
  "Just exploring for now",
];

export function SolopreneurOfferPage() {
  const [phase, setPhase] = useState<QuizPhase>("hero");
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [professionKey, setProfessionKey] = useState<string>("");
  const [assets, setAssets] = useState<string[]>([]);
  const [goals, setGoals] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string>("");

  // Lead Gate state
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [network, setNetwork] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formLoadedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [unlockedLeadId, setUnlockedLeadId] = useState<string | null>(null);

  // Spin-the-Wheel state (strictly capped at solopreneurOffer.maxDiscountPercent = 12%)
  const [spinning, setSpinning] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [wonDiscount, setWonDiscount] = useState<number | null>(null);

  const selectedPkg =
    solopreneurOffer.packages.find((p) => p.professionKey === professionKey) ??
    solopreneurOffer.packages[0];

  const hasGmb = assets.includes("gmb");
  const deliverables = hasGmb
    ? selectedPkg.deliverables
    : [
        ...selectedPkg.deliverables,
        "Google Business Profile (GMB) Setup for ReviewMitra",
      ];

  const slices = solopreneurOffer.wheelSlices.map((pct) =>
    Math.min(pct, solopreneurOffer.maxDiscountPercent)
  );

  function toggleAsset(id: string) {
    if (id === "none") {
      setAssets((prev) => (prev.includes("none") ? [] : ["none"]));
      return;
    }
    setAssets((prev) => {
      const cleaned = prev.filter((item) => item !== "none");
      return cleaned.includes(id)
        ? cleaned.filter((item) => item !== id)
        : [...cleaned, id];
    });
  }

  function toggleGoal(goal: string) {
    setGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  }

  async function handleUnlockSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim() || !network) {
      toast.error("Please complete all required fields.");
      return;
    }

    setSubmitting(true);
    const res = await submitLead({
      formType: "solopreneur_24x7_offer",
      name: fullName.trim(),
      email: email.trim(),
      whatsapp: phone.trim(),
      sourcePath: "/solopreneur-website-offer",
      metadata: {
        professionKey,
        professionLabel: selectedPkg.professionLabel,
        packageName: selectedPkg.packageName,
        basePriceInr: selectedPkg.basePriceInr,
        assets,
        goals,
        timeline,
        network,
      },
      honeypot,
      formLoadedAt,
    });
    setUnlockedLeadId(res.leadId);
    setSubmitting(false);
    toast.success("Plan unlocked! Spin the wheel for your privilege rate.");
    setPhase("unlocked");
  }

  function handleSpinWheel() {
    if (spinning || wonDiscount !== null) return;
    setSpinning(true);

    const chosenIndex = Math.floor(Math.random() * slices.length);
    const chosenDiscount = Math.min(
      slices[chosenIndex],
      solopreneurOffer.maxDiscountPercent
    );
    const sliceAngle = 360 / slices.length;
    const targetCenter = chosenIndex * sliceAngle + sliceAngle / 2;
    const finalAngle = 360 * 5 + (360 - targetCenter);

    setWheelRotation(finalAngle);

    window.setTimeout(() => {
      setSpinning(false);
      setWonDiscount(chosenDiscount);
      const finalPriceInr = Math.round(
        selectedPkg.basePriceInr * (1 - chosenDiscount / 100)
      );
      void submitLead({
        formType: "solopreneur_wheel_spin_update",
        name: fullName.trim(),
        email: email.trim(),
        whatsapp: phone.trim(),
        sourcePath: "/solopreneur-website-offer",
        metadata: {
          parentLeadId: unlockedLeadId || "",
          professionKey,
          professionLabel: selectedPkg.professionLabel,
          packageName: selectedPkg.packageName,
          basePriceInr: selectedPkg.basePriceInr,
          discountPercent: chosenDiscount,
          finalPriceInr,
          assets,
          goals,
          timeline,
          network,
        },
      });
      trackConversion("solopreneur_wheel_spin", {
        discount_percent: chosenDiscount,
        package_name: selectedPkg.packageName,
      });
      toast.success(
        `Congratulations! You unlocked ${chosenDiscount}% Network Privilege Off.`
      );
    }, 3200);
  }

  const effectiveDiscount = wonDiscount
    ? Math.min(wonDiscount, solopreneurOffer.maxDiscountPercent)
    : 0;
  const discountedPrice = Math.round(
    selectedPkg.basePriceInr * (1 - effectiveDiscount / 100)
  );
  const clarityTidyCalUrl = getTidyCalUrl("solopreneurOffer");
  const generalTidyCalUrl = getTidyCalUrl("generalInquiry");

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Hero Card */}
        {phase === "hero" && (
          <Card className="border-slate-200 bg-white shadow-md">
            <CardHeader className="text-center space-y-4 pb-4">
              <div className="flex justify-center gap-2">
                <Badge variant="gold">45-Second Website Check</Badge>
                <Badge variant="outline">For Solo Practitioners</Badge>
              </div>
              <CardTitle className="text-2xl sm:text-4xl font-extrabold text-navy leading-tight">
                Is Your Website{" "}
                <span className="text-gold">Getting You Leads</span>, or Just
                Sitting Like a Quiet Visiting Card?
              </CardTitle>
              <AscendingRedBrush size="md" align="center" className="pt-1" />
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Answer 4 quick questions in 45 seconds to find the right
                website setup to bring you regular inquiries. Spin the wheel at
                the end for a network privilege discount (up to{" "}
                <strong className="text-navy tabular-nums">
                  {solopreneurOffer.maxDiscountPercent}% Off
                </strong>
                ).
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="font-semibold text-sm text-navy">
                    Tailored Recommendation
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Matched to your profession, current setup &amp; growth goal.
                  </p>
                </div>
                <div className="rounded-lg border border-gold-200 bg-gold-50 p-4">
                  <div className="font-semibold text-sm text-navy">
                    1-Hr Strategy Included
                  </div>
                  <p className="text-xs text-slate-700 mt-1 tabular-nums">
                    Free USP &amp; Theme session + 5% to{" "}
                    {solopreneurOffer.maxDiscountPercent}% spin + ReviewMitra
                    worth ₹
                    {solopreneurOffer.reviewMitraBonusValueInr.toLocaleString(
                      "en-IN"
                    )}
                  </p>
                </div>
              </div>

              <div className="text-center">
                <Button
                  size="lg"
                  onClick={() => {
                    setPhase("quiz");
                    setStep(1);
                  }}
                >
                  Get My Lead-Generating Website
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 4-Step Quiz */}
        {phase === "quiz" && (
          <Card className="bg-white shadow-md">
            <CardHeader className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span className="tabular-nums">Step {step} of 4</span>
                <span>The 24x7 Digital Salesman Finder</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-navy transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
            </CardHeader>

            <CardContent className="space-y-5">
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <h2 className="font-heading text-xl font-bold text-navy">
                      What is your profession or business?
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Note: These package rates are engineered for solo
                      practitioners and self-employed professionals.
                    </p>
                  </div>
                  <div className="grid gap-2.5">
                    {solopreneurOffer.packages.map((pkg) => (
                      <button
                        key={pkg.professionKey}
                        type="button"
                        onClick={() => {
                          setProfessionKey(pkg.professionKey);
                          setStep(2);
                        }}
                        className={cn(
                          "w-full text-left rounded-lg border p-3.5 text-sm font-medium transition-colors hover:border-navy hover:bg-navy-50/40",
                          professionKey === pkg.professionKey
                            ? "border-navy bg-navy-50 text-navy"
                            : "border-slate-200 bg-white text-slate-800"
                        )}
                      >
                        {pkg.professionLabel}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setPhase("corporate")}
                      className="w-full text-left rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm font-medium text-slate-700 hover:border-navy"
                    >
                      Not a Self-Employed Professional (Company / Organization /
                      Other)
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h2 className="font-heading text-xl font-bold text-navy">
                    Which of these do you currently have?{" "}
                    <span className="text-sm font-normal text-slate-500">
                      (Select all that apply)
                    </span>
                  </h2>
                  <div className="grid gap-2.5">
                    {ASSET_OPTIONS.map((opt) => {
                      const active = assets.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleAsset(opt.id)}
                          className={cn(
                            "w-full text-left rounded-lg border p-3.5 text-sm font-medium flex items-center justify-between transition-colors",
                            active
                              ? "border-navy bg-navy-50 text-navy"
                              : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                          )}
                        >
                          <span>{opt.label}</span>
                          {active && (
                            <CheckCircle2 className="h-4 w-4 text-navy" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-between pt-2">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                    <Button
                      disabled={assets.length === 0}
                      onClick={() => setStep(3)}
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h2 className="font-heading text-xl font-bold text-navy">
                    What are your primary goals right now?{" "}
                    <span className="text-sm font-normal text-slate-500">
                      (Select all that apply)
                    </span>
                  </h2>
                  <div className="grid gap-2.5">
                    {GOAL_OPTIONS.map((goal) => {
                      const active = goals.includes(goal);
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => toggleGoal(goal)}
                          className={cn(
                            "w-full text-left rounded-lg border p-3.5 text-sm font-medium flex items-center justify-between transition-colors",
                            active
                              ? "border-navy bg-navy-50 text-navy"
                              : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                          )}
                        >
                          <span>{goal}</span>
                          {active && (
                            <CheckCircle2 className="h-4 w-4 text-navy" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-between pt-2">
                    <Button variant="outline" onClick={() => setStep(2)}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                    <Button
                      disabled={goals.length === 0}
                      onClick={() => setStep(4)}
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <h2 className="font-heading text-xl font-bold text-navy">
                    How soon are you looking to launch?
                  </h2>
                  <div className="grid gap-2.5">
                    {TIMELINE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setTimeline(opt);
                          setPhase("gate");
                        }}
                        className="w-full text-left rounded-lg border border-slate-200 bg-white p-3.5 text-sm font-medium text-slate-800 hover:border-navy hover:bg-navy-50/40"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  <div className="pt-2">
                    <Button variant="outline" onClick={() => setStep(3)}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Corporate Branch */}
        {phase === "corporate" && (
          <Card className="bg-white shadow-md">
            <CardHeader>
              <Badge variant="default" className="w-fit">
                Custom Corporate &amp; Business Strategy
              </Badge>
              <CardTitle className="text-2xl pt-2">
                Let&apos;s Plan Your Custom Digital Architecture
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 text-sm">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1">
                  <div className="font-bold text-navy">
                    For Solo Professionals
                  </div>
                  <p className="text-slate-600">
                    Focused purely on personal brand authority, 1
                    decision-maker, rapid 7 to 10 day delivery, and 1-tap WhatsApp
                    or booking links.
                  </p>
                </div>
                <div className="rounded-lg border border-gold-200 bg-gold-50 p-4 space-y-1">
                  <div className="font-bold text-navy">
                    For Companies &amp; Organizations
                  </div>
                  <p className="text-slate-700">
                    Requires multi-department workflows, corporate guidelines,
                    multi-stakeholder sign-offs, and custom integrations scoped
                    via a complimentary 30-minute consultation call.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a
                    href={generalTidyCalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Calendar className="h-4 w-4" />
                    Book a 30-Minute Meeting With Samiir Halady
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setPhase("quiz");
                    setStep(1);
                  }}
                >
                  Back to Quiz
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Lead Gate */}
        {phase === "gate" && (
          <Card className="bg-white shadow-md">
            <CardHeader>
              <Badge variant="gold" className="w-fit">
                Plan Ready: {selectedPkg.packageName}
              </Badge>
              <CardTitle className="text-2xl pt-2">
                Unlock Your Custom Website Plan &amp; Spin for up to{" "}
                {solopreneurOffer.maxDiscountPercent}% Off
              </CardTitle>
              <p className="text-sm text-slate-600">
                Enter your details below to reveal deliverables and spin the
                wheel for your fellow-network privilege rate.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUnlockSubmit} className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="solo-company-url">Company Website URL</label>
                  <input
                    id="solo-company-url"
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
                    <Label htmlFor="solo-name">Full Name *</Label>
                    <Input
                      id="solo-name"
                      required
                      placeholder="e.g. Dr. Ananya Kulkarni"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="solo-phone">
                      Phone / WhatsApp (10-digit mobile) *
                    </Label>
                    <Input
                      id="solo-phone"
                      type="tel"
                      required
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="solo-email">Email Address *</Label>
                    <Input
                      id="solo-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Network / Community *</Label>
                    <Select value={network} onValueChange={setNetwork}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your network" />
                      </SelectTrigger>
                      <SelectContent>
                        {solopreneurOffer.networks.map((net) => (
                          <SelectItem key={net} value={net}>
                            {net}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  Unlock My Plan &amp; Spin the Wheel!
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Unlocked Plan + Spin-the-Wheel (Max 12% Discount) */}
        {phase === "unlocked" && (
          <div className="space-y-6">
            <Card className="bg-white shadow-md">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="live">Plan Unlocked</Badge>
                  <span className="text-xs font-medium text-slate-500">
                    Delivery: {solopreneurOffer.deliveryTimeline}
                  </span>
                </div>
                <CardTitle className="text-2xl pt-2">
                  {selectedPkg.packageName}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-8 md:grid-cols-12 items-center">
                {/* Deliverables */}
                <div className="md:col-span-7 space-y-4">
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-navy shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Pricing Reveal Box */}
                  <div className="rounded-xl border border-gold-200 bg-gold-50 p-4 space-y-1.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-gold-700">
                      Network Privilege Investment
                    </div>
                    {wonDiscount ? (
                      <div className="flex flex-wrap items-baseline gap-3">
                        <span className="text-2xl font-extrabold text-navy tabular-nums">
                          ₹{discountedPrice.toLocaleString("en-IN")}
                        </span>
                        <span className="text-sm text-slate-500 line-through tabular-nums">
                          ₹{selectedPkg.basePriceInr.toLocaleString("en-IN")}
                        </span>
                        <Badge variant="live" className="tabular-nums">
                          {effectiveDiscount}% Network Off Applied
                        </Badge>
                      </div>
                    ) : (
                      <div className="text-sm text-slate-700 tabular-nums">
                        Standard Package Rate:{" "}
                        <strong className="text-navy">
                          ₹{selectedPkg.basePriceInr.toLocaleString("en-IN")}
                        </strong>{" "}
                        | Spin the wheel to reveal up to{" "}
                        {solopreneurOffer.maxDiscountPercent}% Off!
                      </div>
                    )}
                  </div>
                </div>

                {/* Spin the Wheel Widget */}
                <div className="md:col-span-5 flex flex-col items-center space-y-4">
                  <div className="relative w-56 h-56">
                    {/* Pointer */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[16px] border-l-transparent border-r-transparent border-t-navy" />
                    <svg
                      viewBox="0 0 200 200"
                      className="w-full h-full drop-shadow-md"
                      style={{
                        transform: `rotate(${wheelRotation}deg)`,
                        transition: spinning
                          ? "transform 3.2s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
                          : undefined,
                      }}
                    >
                      {slices.map((pct, i) => {
                        const sliceAngle = 360 / slices.length;
                        const startDeg = i * sliceAngle - 90;
                        const endDeg = startDeg + sliceAngle;
                        const startRad = (startDeg * Math.PI) / 180;
                        const endRad = (endDeg * Math.PI) / 180;
                        const x1 = 100 + 95 * Math.cos(startRad);
                        const y1 = 100 + 95 * Math.sin(startRad);
                        const x2 = 100 + 95 * Math.cos(endRad);
                        const y2 = 100 + 95 * Math.sin(endRad);
                        const midDeg = startDeg + sliceAngle / 2;
                        const midRad = (midDeg * Math.PI) / 180;
                        const tx = 100 + 62 * Math.cos(midRad);
                        const ty = 100 + 62 * Math.sin(midRad);

                        return (
                          <g key={i}>
                            <path
                              d={`M 100 100 L ${x1} ${y1} A 95 95 0 0 1 ${x2} ${y2} Z`}
                              fill={i % 2 === 0 ? "#2B6495" : "#B39252"}
                              stroke="#ffffff"
                              strokeWidth="2"
                            />
                            <text
                              x={tx}
                              y={ty + 4}
                              textAnchor="middle"
                              fill="#ffffff"
                              style={{
                                fontSize: "13px",
                                fontWeight: 800,
                                fontFamily: "Montserrat, sans-serif",
                              }}
                            >
                              {pct}%
                            </text>
                          </g>
                        );
                      })}
                      <circle cx="100" cy="100" r="18" fill="#ffffff" stroke="#0F1722" strokeWidth="3" />
                    </svg>
                  </div>

                  <Button
                    type="button"
                    variant="gold"
                    className="w-full"
                    disabled={spinning || wonDiscount !== null}
                    onClick={handleSpinWheel}
                  >
                    <Sparkles className="h-4 w-4" />
                    {wonDiscount
                      ? `Unlocked ${effectiveDiscount}% Off!`
                      : spinning
                        ? "Spinning..."
                        : `Spin for up to ${solopreneurOffer.maxDiscountPercent}% Off`}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Next Step: Dedicated Clarity Call TidyCal + WhatsApp */}
            <Card className="bg-white border-navy/20">
              <CardHeader>
                <CardTitle className="text-xl">
                  Next Step: Lock In Your Clarity &amp; Strategy Call
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <Button asChild>
                    <a
                      href={clarityTidyCalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Calendar className="h-4 w-4" />
                      Book Special Offer Clarity Call
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a
                      href={buildWhatsAppUrl(
                        `Hi Samiir, I unlocked ${selectedPkg.packageName} (${
                          wonDiscount ? `${effectiveDiscount}% off` : "standard quote"
                        }) from ${network || "your site"} and want to get started.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Confirm on WhatsApp
                    </a>
                  </Button>
                </div>
                <iframe
                  src={clarityTidyCalUrl}
                  title="24x7 Digital Salesman Clarity Call TidyCal"
                  className="w-full h-[460px] rounded-lg border border-slate-200"
                />
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

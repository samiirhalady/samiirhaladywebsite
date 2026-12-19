import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  Bot,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Pause,
  Play,
  Quote,
  XCircle,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { siteSettings, wheelSpokes, WheelSpoke } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useConversation } from "@/components/conversion/ConversationContext";

const WOBBLY_RADII = [142, 74, 134, 68, 148, 82, 126, 70, 138, 86];
const WOBBLY_SYMPTOMS = [
  "Mixed messages across separate agencies and channels",
  "Uneven ad spending that quietly leaks your budget",
  "One-way shouting with zero real customer conversations",
  "Hard to find or trust across Google Search and AI tools",
];

export function RotatingWheel() {
  const [selectedId, setSelectedId] = useState<string>(wheelSpokes[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const { openConversation } = useConversation();

  const activeSpoke: WheelSpoke =
    wheelSpokes.find((s) => s.id === selectedId) ?? wheelSpokes[0];

  // Right (Balanced) Wheel geometry
  const center = 320;
  const ringRadius = 244;

  // Left (Wobbly) Wheel geometry
  const wCenter = 180;
  const wHubX = 188;
  const wHubY = 172;
  const wobblyPolygonPoints = wheelSpokes
    .map((_, i) => {
      const angle = ((i * 36 - 90) * Math.PI) / 180;
      const r = WOBBLY_RADII[i % WOBBLY_RADII.length];
      return `${(wCenter + r * Math.cos(angle)).toFixed(1)},${(
        wCenter +
        r * Math.sin(angle)
      ).toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="space-y-8">
      {/* Layer 1: Exact Philosophy Statement & Cause-and-Effect Chain */}
      <div className="space-y-4">
        <Card className="border-slate-200 border-l-4 border-l-gold bg-white shadow-sm">
          <CardContent className="p-6 sm:p-8 flex flex-col sm:flex-row gap-4 items-start">
            <div className="h-10 w-10 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center shrink-0">
              <Quote className="h-5 w-5 text-gold-700" />
            </div>
            <div className="space-y-2">
              <blockquote className="text-base sm:text-lg font-medium text-navy-900 leading-relaxed">
                &ldquo;{siteSettings.wheelPhilosophyQuote}&rdquo;
              </blockquote>
              <div className="text-xs font-bold uppercase tracking-wider text-gold-700">
                Samiir Halady | Digital-Led Marketing &amp; AI Strategy
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 3-Step Visual Cause-and-Effect Flow */}
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border border-navy-200 bg-white px-4 py-3 flex items-center gap-3 shadow-xs">
            <Badge variant="default" className="shrink-0 tabular-nums">
              1
            </Badge>
            <span className="text-xs sm:text-sm font-semibold text-navy-900">
              Central Theme at the Hub
            </span>
          </div>
          <div className="rounded-lg border border-gold-200 bg-white px-4 py-3 flex items-center gap-3 shadow-xs">
            <Badge variant="goldSolid" className="shrink-0 tabular-nums">
              2
            </Badge>
            <span className="text-xs sm:text-sm font-semibold text-navy-900">
              10 Balanced Media &amp; AI Spokes
            </span>
          </div>
          <div className="rounded-lg border border-navy-900/20 bg-white px-4 py-3 flex items-center gap-3 shadow-xs">
            <Badge variant="dark" className="shrink-0 tabular-nums">
              3
            </Badge>
            <span className="text-xs sm:text-sm font-semibold text-navy-900">
              Wheel Moves → Two-Way Conversations ↔ Branding &amp; Sales
            </span>
          </div>
        </div>
      </div>

      {/* Layer 2: Side-by-Side BEFORE (Left: Wobbly) vs. AFTER (Right: Balanced Rotating Wheel) */}
      <div className="grid gap-6 lg:grid-cols-12 items-stretch">
        {/* LEFT COLUMN: BEFORE | The Wobbly Wheel */}
        <Card className="lg:col-span-5 overflow-hidden border-t-4 border-t-navy-900 bg-white flex flex-col justify-between shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="dark">BEFORE</Badge>
              <span className="text-xs font-semibold text-gold-700 inline-flex items-center gap-1">
                <AlertTriangle className="h-3.5 w-3.5" />
                Merely Known
              </span>
            </div>
            <CardTitle className="text-xl pt-2 text-navy-900">
              The Wobbly Wheel
            </CardTitle>
            <p className="text-xs text-slate-600">
              Disconnected tactics with no central theme
            </p>
          </CardHeader>

          <CardContent className="space-y-5 flex-1 flex flex-col justify-between">
            {/* Animated Unbalanced Jagged Wheel */}
            <div className="flex justify-center py-2">
              <div className="w-full max-w-[300px] aspect-square select-none">
                <svg
                  viewBox="0 0 360 360"
                  className="w-full h-full overflow-visible"
                  role="img"
                  aria-label="Before: Unbalanced Wobbly Wheel with uneven spokes"
                >
                  {/* Reference ideal circle (faint dashed) to show imbalance */}
                  <circle
                    cx={wCenter}
                    cy={wCenter}
                    r={140}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  <g
                    style={{ transformOrigin: `${wCenter}px ${wCenter}px` }}
                    className="animate-wheel-wobble"
                  >
                    {/* Lopsided jagged outer polygon */}
                    <polygon
                      points={wobblyPolygonPoints}
                      fill="#FAF6EE"
                      fillOpacity="0.45"
                      stroke="#B39252"
                      strokeWidth="2.5"
                      strokeDasharray="10 6"
                    />

                    {/* Uneven & disconnected spokes */}
                    {wheelSpokes.map((_, index) => {
                      const angle = ((index * 36 - 90) * Math.PI) / 180;
                      const r = WOBBLY_RADII[index % WOBBLY_RADII.length];
                      const x = wCenter + r * Math.cos(angle);
                      const y = wCenter + r * Math.sin(angle);
                      const isBroken = index % 2 === 1;

                      return (
                        <g key={index}>
                          <line
                            x1={wHubX}
                            y1={wHubY}
                            x2={x}
                            y2={y}
                            stroke={isBroken ? "#B39252" : "#0F1722"}
                            strokeWidth={isBroken ? 1.5 : 2.25}
                            strokeDasharray={isBroken ? "5 5" : undefined}
                            strokeOpacity={0.75}
                          />
                          <circle
                            cx={x}
                            cy={y}
                            r={isBroken ? 5 : 6.5}
                            fill={isBroken ? "#FFFFFF" : "#0F1722"}
                            stroke={isBroken ? "#B39252" : "#0F1722"}
                            strokeWidth="2"
                          />
                        </g>
                      );
                    })}

                    {/* Off-center unstable hub */}
                    <circle
                      cx={wHubX}
                      cy={wHubY}
                      r={44}
                      fill="#0F1722"
                      stroke="#B39252"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />
                    <text
                      x={wHubX}
                      y={wHubY - 4}
                      textAnchor="middle"
                      fill="#E2CFA8"
                      style={{
                        fontSize: "9px",
                        fontWeight: 700,
                        fontFamily: "Montserrat, sans-serif",
                      }}
                    >
                      NO CENTRE
                    </text>
                    <text
                      x={wHubX}
                      y={wHubY + 11}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      style={{
                        fontSize: "9px",
                        fontWeight: 700,
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      UNBALANCED
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-gold-200 bg-gold-50 px-3.5 py-2.5 text-xs font-semibold text-navy-900 text-center">
                Stalled Motion · One-Way Shouting · Wasted Ad Spend
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                {WOBBLY_SYMPTOMS.map((symptom) => (
                  <li key={symptom} className="flex items-start gap-2">
                    <XCircle className="h-4 w-4 text-gold-700 shrink-0 mt-0.5" />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* RIGHT COLUMN: AFTER | The Balanced 10-Spoke Rotating Wheel */}
        <Card className="lg:col-span-7 overflow-hidden border-2 border-navy/25 bg-white shadow-lg flex flex-col justify-between">
          <div>
            {/* Split Logo Blue + Gold Top Accent */}
            <div className="grid grid-cols-2 h-1.5 w-full">
              <div className="bg-navy" />
              <div className="bg-gold" />
            </div>

            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="default">AFTER · MARKETING &amp; AI SOLUTIONS</Badge>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-navy/30 bg-white px-2.5 py-1 text-xs font-medium text-navy-900 hover:bg-navy-50"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3.5 w-3.5 text-navy" />
                      Resume Wheel
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5 text-navy" />
                      Pause Wheel
                    </>
                  )}
                </button>
              </div>
              <CardTitle className="text-xl sm:text-2xl pt-2 text-navy-900">
                The Balanced 10-Spoke Wheel (From Known to Icon)
              </CardTitle>
              <p className="text-xs text-slate-600">
                Hover to pause · Click any spoke to inspect its Strategy &amp; AI
                action plan below
              </p>
            </CardHeader>
          </div>

          <CardContent className="space-y-4">
            <div
              className="relative w-full max-w-[490px] mx-auto aspect-square select-none"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <svg
                viewBox="0 0 640 640"
                className="w-full h-full"
                role="img"
                aria-label="After: Balanced 10-Spoke Rotating Wheel of Communication"
              >
                <circle
                  cx={center}
                  cy={center}
                  r={ringRadius + 28}
                  fill="none"
                  stroke="#D7E8F5"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />

                <g
                  style={{
                    transformOrigin: `${center}px ${center}px`,
                    animationPlayState: isPaused ? "paused" : "running",
                  }}
                  className="animate-wheel-spin"
                >
                  {/* Split Outer Wheel Rim: Top Arc = Logo Blue, Bottom Arc = Logo Gold */}
                  <path
                    d={`M ${center - ringRadius} ${center} A ${ringRadius} ${ringRadius} 0 0 1 ${center + ringRadius} ${center}`}
                    fill="none"
                    stroke="#2B6495"
                    strokeWidth="5"
                  />
                  <path
                    d={`M ${center + ringRadius} ${center} A ${ringRadius} ${ringRadius} 0 0 1 ${center - ringRadius} ${center}`}
                    fill="none"
                    stroke="#B39252"
                    strokeWidth="5"
                  />

                  <circle
                    cx={center}
                    cy={center}
                    r={122}
                    fill="none"
                    stroke="#D7E8F5"
                    strokeWidth="1.5"
                  />

                  {wheelSpokes.map((spoke, index) => {
                    const angleDeg = index * 36 - 90;
                    const angleRad = (angleDeg * Math.PI) / 180;
                    const x = center + ringRadius * Math.cos(angleRad);
                    const y = center + ringRadius * Math.sin(angleRad);
                    const isActive = spoke.id === activeSpoke.id;
                    const isAiPillar = spoke.pillar === "ai";

                    return (
                      <g key={spoke.id}>
                        <line
                          x1={center}
                          y1={center}
                          x2={x}
                          y2={y}
                          stroke={
                            isActive
                              ? "#0F1722"
                              : isAiPillar
                                ? "#B39252"
                                : "#2B6495"
                          }
                          strokeOpacity={isActive ? 1 : isAiPillar ? 0.9 : 0.45}
                          strokeWidth={isActive ? 3.5 : isAiPillar ? 2.5 : 1.75}
                        />

                        <g
                          transform={`translate(${x}, ${y})`}
                          onClick={() => setSelectedId(spoke.id)}
                          className="cursor-pointer"
                        >
                          <g
                            style={{
                              transformOrigin: "0px 0px",
                              animationPlayState: isPaused ? "paused" : "running",
                            }}
                            className="animate-wheel-counter-spin"
                          >
                            <rect
                              x={-61}
                              y={-18}
                              width={122}
                              height={36}
                              rx={18}
                              fill={
                                isActive
                                  ? "#2B6495"
                                  : isAiPillar
                                    ? "#FAF6EE"
                                    : "#FFFFFF"
                              }
                              stroke={
                                isActive
                                  ? "#0F1722"
                                  : isAiPillar
                                    ? "#B39252"
                                    : "#2B6495"
                              }
                              strokeWidth={isActive ? 2.5 : 1.5}
                            />
                            <text
                              x={0}
                              y={4}
                              textAnchor="middle"
                              fill={
                                isActive
                                  ? "#FFFFFF"
                                  : isAiPillar
                                    ? "#785F2F"
                                    : "#0F1722"
                              }
                              style={{
                                fontSize: "10.5px",
                                fontWeight: isActive || isAiPillar ? 700 : 600,
                                fontFamily: "Inter, sans-serif",
                              }}
                            >
                              {spoke.shortLabel}
                            </text>
                          </g>
                        </g>
                      </g>
                    );
                  })}
                </g>

                {/* Central Hub matching the Official Circular Logo (White backdrop, Blue top arc, Gold bottom arc, side gaps & Gold dots) */}
                <g>
                  <circle cx={center} cy={center} r={82} fill="#FFFFFF" />
                  {/* Top Logo Blue Open Arc (-164 deg to -16 deg) */}
                  <path
                    d="M 248.9 299.6 A 74 74 0 0 1 391.1 299.6"
                    fill="none"
                    stroke="#2B6495"
                    strokeWidth="10.5"
                    strokeLinecap="butt"
                  />
                  {/* Bottom Logo Gold Open Arc (+16 deg to +164 deg) */}
                  <path
                    d="M 391.1 340.4 A 74 74 0 0 1 248.9 340.4"
                    fill="none"
                    stroke="#B39252"
                    strokeWidth="10.5"
                    strokeLinecap="butt"
                  />
                  {/* Two Signature Logo Gold Dots in Left & Right Strategic Gaps */}
                  <circle cx={center - 74} cy={center} r={5.5} fill="#B39252" />
                  <circle cx={center + 74} cy={center} r={5.5} fill="#B39252" />

                  <text
                    x={center}
                    y={center - 16}
                    textAnchor="middle"
                    fill="#0F1722"
                    style={{
                      fontSize: "11px",
                      fontWeight: 800,
                      letterSpacing: "0.7px",
                      fontFamily: "Montserrat, sans-serif",
                    }}
                  >
                    CENTRAL THEME
                  </text>
                  <text
                    x={center}
                    y={center + 1}
                    textAnchor="middle"
                    fill="#0F1722"
                    style={{
                      fontSize: "9.5px",
                      fontWeight: 800,
                      letterSpacing: "0.4px",
                      fontFamily: "Montserrat, sans-serif",
                    }}
                  >
                    OF COMMUNICATION
                  </text>
                  <text
                    x={center}
                    y={center + 20}
                    textAnchor="middle"
                    fill="#0F1722"
                    style={{
                      fontSize: "8.5px",
                      fontWeight: 700,
                      letterSpacing: "0.6px",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    FROM KNOWN
                  </text>
                  <text
                    x={center}
                    y={center + 31}
                    textAnchor="middle"
                    fill="#0F1722"
                    style={{
                      fontSize: "8.5px",
                      fontWeight: 700,
                      letterSpacing: "0.6px",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    TO ICON
                  </text>
                </g>
              </svg>
            </div>

            {/* Compact 1-Tap Spoke Selector Pills */}
            <div className="flex flex-wrap justify-center gap-1.5">
              {wheelSpokes.map((spoke) => (
                <button
                  key={spoke.id}
                  type="button"
                  onClick={() => setSelectedId(spoke.id)}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-medium transition-colors border",
                    spoke.id === activeSpoke.id
                      ? "bg-navy text-white border-navy"
                      : spoke.pillar === "ai"
                        ? "bg-gold-50 text-gold-700 border-gold-200 hover:bg-gold-100"
                        : "bg-white text-navy-900 border-slate-200 hover:bg-navy-50"
                  )}
                >
                  {spoke.shortLabel}
                </button>
              ))}
            </div>

            {/* Dynamic Light-Blue Box: Role, Advantages & Conversion Actions */}
            <div className="rounded-xl border border-navy-200 bg-navy-50 p-4 sm:p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant={activeSpoke.pillar === "ai" ? "goldSolid" : "default"}
                  >
                    {activeSpoke.name}
                  </Badge>
                  <span className="text-xs font-bold uppercase tracking-wider text-navy">
                    Role &amp; Advantages in Your Unified Wheel
                  </span>
                </div>
                <span className="text-xs font-semibold text-navy/70 tabular-nums">
                  Spoke{" "}
                  {wheelSpokes.findIndex((s) => s.id === activeSpoke.id) + 1} /{" "}
                  {wheelSpokes.length}
                </span>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-navy-900 leading-relaxed">
                {activeSpoke.strategicAdvantages.map((adv) => {
                  const colonIdx = adv.indexOf(":");
                  const lead = colonIdx > 0 ? adv.slice(0, colonIdx) : "";
                  const rest = colonIdx > 0 ? adv.slice(colonIdx + 1) : adv;

                  return (
                    <li key={adv} className="flex items-start gap-2">
                      <CheckCircle2
                        className={cn(
                          "h-4 w-4 shrink-0 mt-0.5",
                          activeSpoke.pillar === "ai"
                            ? "text-gold-700"
                            : "text-navy"
                        )}
                      />
                      <span>
                        {lead && (
                          <strong className="text-navy-900">{lead}:</strong>
                        )}
                        {rest}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-2 border-t border-navy-200/80 flex items-center gap-2 text-xs font-semibold text-navy-900">
                <ArrowLeftRight className="h-3.5 w-3.5 text-navy shrink-0" />
                <span>
                  When balanced with all 10 spokes → Two-Way Conversations ↔
                  Branding &amp; Sales Conversions
                </span>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                <Button size="sm" className="w-full sm:w-auto" asChild>
                  {activeSpoke.ctaRoute.startsWith("http") ? (
                    <a
                      href={activeSpoke.ctaRoute}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {activeSpoke.ctaLabel}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link to={activeSpoke.ctaRoute}>
                      {activeSpoke.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </Button>
                <Button size="sm" variant="gold" className="w-full sm:w-auto" asChild>
                  <Link to="/tools/media-balance">
                    <BarChart3 className="h-3.5 w-3.5" />
                    Get Your Own Balanced Wheel of Communication
                  </Link>
                </Button>
                <Button size="sm" variant="outline" className="w-full sm:w-auto" asChild>
                  <Link to="/tools/automation-audit">
                    <Bot className="h-3.5 w-3.5 text-navy" />
                    Try Free Automation Audit
                  </Link>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() =>
                    openConversation({
                      defaultTab: "book",
                      tidycalKey: activeSpoke.tidycalKey,
                      contextTitle:
                        "Comprehensive Communication Strategy (Full Wheel)",
                      whatsappPrefill: activeSpoke.whatsappPrefill,
                    })
                  }
                >
                  <Calendar className="h-3.5 w-3.5 text-navy" />
                  Book Holistic Strategy Call
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() =>
                    openConversation({
                      defaultTab: "whatsapp",
                      tidycalKey: activeSpoke.tidycalKey,
                      contextTitle:
                        "Comprehensive Communication Strategy (Full Wheel)",
                      whatsappPrefill: activeSpoke.whatsappPrefill,
                    })
                  }
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  Discuss Full Strategy on WhatsApp
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

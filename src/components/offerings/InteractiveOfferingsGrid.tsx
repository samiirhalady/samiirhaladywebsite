import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";
import {
  getServiceMeta,
  ServiceIconBadge,
} from "@/components/offerings/ServiceIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ChallengeKey = "all" | "scattered" | "website" | "manual" | "custom";

interface ChallengeOption {
  key: ChallengeKey;
  label: string;
  highlightedSlugs: string[];
  recommendation: string;
  actionLabel?: string;
  actionRoute?: string;
  actionTone?: "default" | "gold";
}

const CHALLENGES: ChallengeOption[] = [
  {
    key: "all",
    label: "Show All Offerings",
    highlightedSlugs: [],
    recommendation: "",
  },
  {
    key: "scattered",
    label: "My marketing feels scattered",
    highlightedSlugs: ["gps-for-growth"],
    recommendation:
      "Start with Your GPS for Growth to lock in one central message across every channel, or run the 2-minute wheel check first.",
    actionLabel: "Get Your Own Balanced Wheel of Communication",
    actionRoute: "/tools/media-balance",
    actionTone: "gold",
  },
  {
    key: "website",
    label: "My website doesn't bring inquiries",
    highlightedSlugs: ["websites", "gps-for-growth"],
    recommendation:
      "Pair your Central Theme with The 24/7 Digital Salesperson. Solo practitioners can check our fast 7 to 10 day website finder.",
    actionLabel: "Open 45-Sec Solopreneur Finder",
    actionRoute: "/solopreneur-website-offer",
    actionTone: "default",
  },
  {
    key: "manual",
    label: "We waste hours on repetitive work",
    highlightedSlugs: ["ai-agents-automations", "ai-training"],
    recommendation:
      "Discover exactly which daily tasks can be handed off to AI first and calculate your yearly time and money savings.",
    actionLabel: "Run Free AI Time & Profit Audit",
    actionRoute: "/tools/automation-audit",
    actionTone: "gold",
  },
  {
    key: "custom",
    label: "I want a custom AI tool or 1-on-1 help",
    highlightedSlugs: ["custom-ai-builds", "consulting"],
    recommendation:
      "See the 5 real online products already built and shipped, or book a focused 1-on-1 advisory session.",
    actionLabel: "See 5 Built Products",
    actionRoute: "/products",
    actionTone: "default",
  },
];

export function InteractiveOfferingsGrid() {
  const [activeChallenge, setActiveChallenge] = useState<ChallengeKey>("all");
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>(
    {}
  );

  const selectedChallenge =
    CHALLENGES.find((c) => c.key === activeChallenge) ?? CHALLENGES[0];
  const isFiltering = activeChallenge !== "all";

  function toggleDeliverables(slug: string) {
    setExpandedSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  }

  return (
    <div className="space-y-8">
      {/* Playable "What's Your Biggest Challenge Right Now?" Matcher */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-navy inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-gold-600" />
            Interactive Finder: What&apos;s Your Biggest Challenge Right Now?
          </span>
          {isFiltering && (
            <button
              type="button"
              onClick={() => setActiveChallenge("all")}
              className="text-xs font-semibold text-navy underline underline-offset-4 hover:text-navy-600"
            >
              Reset View
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {CHALLENGES.map((item) => {
            const active = item.key === activeChallenge;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveChallenge(item.key)}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold border transition-all",
                  active
                    ? "bg-navy text-white border-navy shadow-sm scale-[1.01]"
                    : "bg-white text-navy-900 border-slate-200 hover:border-navy/40 hover:bg-navy-50/50"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {isFiltering && (
          <div className="rounded-lg border border-navy-200 bg-white p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-navy-900 leading-relaxed">
              <strong className="text-navy">Recommended Path:</strong>{" "}
              {selectedChallenge.recommendation}
            </p>
            {selectedChallenge.actionLabel && selectedChallenge.actionRoute && (
              <Button
                size="sm"
                variant={selectedChallenge.actionTone ?? "default"}
                asChild
                className="shrink-0"
              >
                <Link to={selectedChallenge.actionRoute}>
                  {selectedChallenge.key === "manual" ? (
                    <Bot className="h-3.5 w-3.5" />
                  ) : selectedChallenge.key === "scattered" ? (
                    <BarChart3 className="h-3.5 w-3.5" />
                  ) : null}
                  {selectedChallenge.actionLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Tactile Icon-Led Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const meta = getServiceMeta(service.slug);
          const isHighlighted =
            !isFiltering ||
            selectedChallenge.highlightedSlugs.includes(service.slug);
          const isExpanded = Boolean(expandedSlugs[service.slug]);
          const isNavy = meta.tone === "navy";

          return (
            <Card
              key={service.slug}
              className={cn(
                "group flex flex-col justify-between border-t-4 transition-all duration-200",
                isNavy ? "border-t-navy" : "border-t-gold",
                isFiltering && isHighlighted
                  ? "ring-2 ring-navy shadow-lg -translate-y-0.5 bg-white"
                  : isFiltering && !isHighlighted
                    ? "opacity-55 hover:opacity-100 bg-white"
                    : "hover:-translate-y-1 hover:shadow-md bg-white"
              )}
            >
              <CardHeader className="space-y-3 pb-3">
                <div className="flex items-start justify-between gap-3">
                  <ServiceIconBadge
                    slug={service.slug}
                    size="md"
                    interactiveHover
                  />
                  <div className="flex flex-col items-end gap-1.5">
                    <Badge variant={isNavy ? "live" : "testing"}>
                      {meta.stage}
                    </Badge>
                    {service.slug === "gps-for-growth" && (
                      <Badge variant="default">Start Here</Badge>
                    )}
                  </div>
                </div>

                <div>
                  <CardTitle className="text-xl text-navy-900">
                    {service.title}
                  </CardTitle>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                    {meta.shortHook}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {meta.pills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-navy-900"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </CardHeader>

              <CardContent className="pt-0 pb-3">
                <button
                  type="button"
                  onClick={() => toggleDeliverables(service.slug)}
                  aria-expanded={isExpanded}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-navy-600 py-1"
                >
                  <span>
                    {isExpanded ? "Hide What's Included" : "See What's Included"}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      isExpanded && "rotate-180"
                    )}
                  />
                </button>

                {isExpanded && (
                  <ul className="mt-2.5 space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                    {service.deliverables.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-navy shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>

              <CardFooter className="pt-1 flex flex-col gap-2">
                <Button
                  variant={
                    isFiltering && isHighlighted ? "default" : "outline"
                  }
                  className="w-full group-hover:bg-navy group-hover:text-white group-hover:border-navy transition-colors"
                  asChild
                >
                  <Link to={service.routePath}>
                    Explore {service.title}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                {service.slug === "ai-agents-automations" && (
                  <Link
                    to="/tools/automation-audit"
                    className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-gold-700 hover:text-navy py-0.5"
                  >
                    <Bot className="h-3.5 w-3.5" />
                    Try Free Automation Audit
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

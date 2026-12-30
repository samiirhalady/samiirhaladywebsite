import { Link, useParams } from "react-router-dom";
import {
  ArrowDown,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Laptop,
  Sparkles,
  Users,
} from "lucide-react";
import { getMasterclassBySlug } from "@/lib/content";
import { AscendingRedBrush } from "@/components/ui/AscendingRedBrush";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PromptBuilderForm } from "@/components/masterclass/PromptBuilderForm";

interface MasterclassDetailPageProps {
  forcedSlug?: string;
}

export function MasterclassDetailPage({
  forcedSlug,
}: MasterclassDetailPageProps) {
  const params = useParams<{ slug: string }>();
  const slug = forcedSlug || params.slug;
  const mc = getMasterclassBySlug(slug);

  if (!mc) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-heading text-3xl font-bold text-navy">
          Masterclass Not Found
        </h1>
        <p className="text-slate-600">
          Please check all upcoming and past sessions on the Masterclasses page.
        </p>
        <Button asChild>
          <Link to="/masterclasses">View All Masterclasses</Link>
        </Button>
      </div>
    );
  }

  const hasStats = Boolean(
    mc.status === "completed" &&
      (mc.postEventStats?.participantsAttended ||
        mc.postEventStats?.assetsBuiltLive ||
        mc.postEventStats?.industriesRepresented)
  );

  return (
    <div className="bg-slate-50">
      {/* Co-Branded Masterclass Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-white via-white to-navy-50/60 py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Masterclasses", to: "/masterclasses" },
              { label: mc.title },
            ]}
          />

          {/* Official Co-Branded Logo Bar */}
          <Card className="bg-white border border-slate-200 shadow-xs w-fit max-w-full">
            <CardContent className="p-4 sm:px-6 sm:py-4 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/samiir-logo.jpg"
                  alt="Samiir Halady | From Known to Icon"
                  className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-contain bg-white border border-slate-200 p-0.5 shrink-0"
                />
                <div className="leading-tight">
                  <div className="font-heading text-sm sm:text-base font-extrabold text-navy">
                    SAMIIR HALADY
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-gold-700">
                    Marketing &amp; AI Solutions
                  </div>
                </div>
              </div>

              {mc.partnerLogo && (
                <>
                  <div className="text-xl font-bold text-slate-300 select-none">
                    ×
                  </div>
                  <div className="flex items-center">
                    <img
                      src={mc.partnerLogo}
                      alt={mc.partnerName || "Partner Logo"}
                      className="h-14 sm:h-16 w-auto max-w-[260px] sm:max-w-[300px] object-contain shrink-0"
                    />
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">{mc.eyebrow}</Badge>
                <Badge
                  variant={mc.status === "upcoming" ? "goldSolid" : "secondary"}
                >
                  {mc.status === "upcoming" ? "Registration Open" : "Completed"}
                </Badge>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy leading-tight">
                Build Your <span className="text-gold">1-Page Lead Machine</span>{" "}
                Live
              </h1>
              <AscendingRedBrush size="lg" className="-mt-1" />

              <p className="text-base sm:text-xl text-slate-700 leading-relaxed max-w-3xl">
                {mc.subtitle}
              </p>

              {/* Date, Time & Format Chips */}
              <div className="flex flex-wrap gap-3 pt-1">
                <div className="inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-navy-900 tabular-nums shadow-xs">
                  <Calendar className="h-4 w-4 text-navy shrink-0" />
                  {mc.dateLabel}
                </div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-gold-200 bg-gold-50/70 px-3.5 py-2 text-xs sm:text-sm font-semibold text-navy-900 tabular-nums shadow-xs">
                  <Clock className="h-4 w-4 text-gold-700 shrink-0" />
                  {mc.timeLabel}
                </div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 shadow-xs">
                  <Laptop className="h-4 w-4 text-navy shrink-0" />
                  {mc.format}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                {mc.enablePromptBuilder && (
                  <Button size="lg" asChild>
                    <a href="#prompt-builder">
                      <Sparkles className="h-4 w-4" />
                      Step 1: Get Your Custom AI Prompt
                      <ArrowDown className="h-4 w-4" />
                    </a>
                  </Button>
                )}

                {mc.registrationUrl && (
                  <Button size="lg" variant="gold" asChild>
                    <a
                      href={mc.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {mc.registrationLabel || "Register Now"}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                )}

                <Button size="lg" variant="outline" asChild>
                  <a href="#prep-checklist">
                    <ClipboardCheck className="h-4 w-4 text-navy" />
                    Before You Join Checklist
                  </a>
                </Button>
              </div>
            </div>

            {/* Right: Samiir Halady Speaking Portrait Upfront */}
            <div className="lg:col-span-5">
              <Card className="overflow-hidden border-2 border-navy/20 bg-white shadow-xl">
                <div className="grid grid-cols-2 h-1.5 w-full">
                  <div className="bg-navy" />
                  <div className="bg-gold" />
                </div>

                <div className="relative bg-white pt-6 px-6 flex justify-center">
                  <div className="relative w-full max-w-[330px] flex justify-center">
                    <div className="absolute inset-x-5 top-3 bottom-0 rounded-t-full border-t-4 border-x-4 border-navy/25 pointer-events-none" />
                    <img
                      src="/images/samiir-masterclass-portrait.jpg"
                      alt="Samiir Halady | Masterclass Facilitator"
                      className="relative z-10 w-full h-auto max-h-[360px] object-contain object-bottom"
                    />
                  </div>
                </div>

                <div className="bg-navy-50 text-navy-900 px-6 py-4 border-t-2 border-t-gold">
                  <div className="font-heading text-base font-bold text-navy">
                    Samiir Halady
                  </div>
                  <div className="text-xs text-gold-700 font-medium mt-0.5">
                    Facilitator · 29+ Yrs Marketing &amp; AI Solutions
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Post-Event Stats (shown once completed) */}
      {hasStats && (
        <section className="border-b-4 border-b-gold bg-navy text-white py-8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-6 sm:grid-cols-3">
            {mc.postEventStats?.participantsAttended && (
              <div>
                <div className="font-heading text-3xl font-extrabold text-gold-200 tabular-nums">
                  {mc.postEventStats.participantsAttended}
                </div>
                <div className="text-xs sm:text-sm text-white/90 mt-1">
                  Participants Attended
                </div>
              </div>
            )}
            {mc.postEventStats?.assetsBuiltLive && (
              <div>
                <div className="font-heading text-3xl font-extrabold text-gold-200 tabular-nums">
                  {mc.postEventStats.assetsBuiltLive}
                </div>
                <div className="text-xs sm:text-sm text-white/90 mt-1">
                  Landing Pages &amp; Lead Magnets Built
                </div>
              </div>
            )}
            {mc.postEventStats?.industriesRepresented && (
              <div>
                <div className="text-sm font-semibold text-gold-200">
                  Industries in the Room
                </div>
                <div className="text-xs sm:text-sm text-white/90 mt-1">
                  {mc.postEventStats.industriesRepresented}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Overview & Outcomes */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <Badge variant="gold">About This Masterclass</Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                What You Will <span className="text-gold">Walk Out With</span>
              </h2>
              <AscendingRedBrush size="sm" />
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {mc.summary}
              </p>
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {mc.outcomes.map((outcome, idx) => (
                <Card
                  key={outcome}
                  className={`border-t-4 bg-slate-50 ${
                    idx % 2 === 0 ? "border-t-navy" : "border-t-gold"
                  }`}
                >
                  <CardContent className="p-5 flex items-start gap-3">
                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 mt-0.5 ${
                        idx % 2 === 0 ? "text-navy" : "text-gold-700"
                      }`}
                    />
                    <p className="text-sm font-medium text-navy-900 leading-relaxed">
                      {outcome}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="w-full rounded-xl border border-navy-200 bg-navy-50/70 px-5 py-4 sm:px-6 sm:py-5 text-sm sm:text-base text-navy-900 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <div className="font-bold text-navy inline-flex items-center gap-1.5 shrink-0">
              <Users className="h-4 w-4" />
              Ideal For:
            </div>
            <p className="leading-relaxed text-slate-700">{mc.whoShouldAttend}</p>
          </div>
        </div>
      </section>

      {/* Handy Pre-Class Prep Checklist */}
      <section
        id="prep-checklist"
        className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200 scroll-mt-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <Badge variant="default">Keep Ready Before We Start</Badge>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
              Before You Join:{" "}
              <span className="text-gold">Your Handy Prep Checklist</span>
            </h2>
            <AscendingRedBrush size="md" />
            <p className="text-sm sm:text-base text-slate-600">
              Please keep these items ready before the session starts so zero
              time is wasted on setup and everyone finishes with a working
              Landing Page and Lead Magnet.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {mc.prepChecklist.map((item, idx) => {
              const isFullWidthLast =
                idx === mc.prepChecklist.length - 1 &&
                mc.prepChecklist.length % 2 === 1;
              return (
                <Card
                  key={item.title}
                  className={`bg-white border border-slate-200 shadow-xs ${
                    isFullWidthLast ? "md:col-span-2" : ""
                  }`}
                >
                  <CardContent className="p-5 flex items-start gap-3.5">
                    <div className="h-8 w-8 rounded-full bg-navy text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-heading text-sm sm:text-base font-bold text-navy-900">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 90-Minute Hands-On Agenda */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <Badge variant="goldSolid">Step-by-Step Flow</Badge>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
              Your <span className="text-gold">90-Minute</span> Hands-On Agenda
            </h2>
            <AscendingRedBrush size="sm" align="center" />
          </div>

          <div className="space-y-3">
            {mc.agenda.map((step, idx) => (
              <Card
                key={step.time}
                className={`bg-slate-50 border-l-4 ${
                  idx % 2 === 0 ? "border-l-navy" : "border-l-gold"
                }`}
              >
                <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                  <Badge
                    variant={idx % 2 === 0 ? "default" : "goldSolid"}
                    className="w-fit shrink-0 tabular-nums"
                  >
                    {step.time}
                  </Badge>
                  <div>
                    <h3 className="font-heading text-base font-bold text-navy-900">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integrated Pre-Workshop Prompt Builder Form */}
      {mc.enablePromptBuilder && (
        <section
          id="prompt-builder"
          className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200 scroll-mt-20"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="space-y-2">
              <Badge variant="default">Pre-Workshop Step</Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Get Your Personalized{" "}
                <span className="text-gold">Google Antigravity Prompt</span>
              </h2>
              <AscendingRedBrush size="md" />
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Fill in your business details below before the session. We will
                immediately generate your custom prompt and email it to you from{" "}
                <strong>samiir@samiirhalady.com</strong> so you are ready to
                paste and build live during the masterclass.
              </p>
            </div>

            <PromptBuilderForm
              masterclassSlug={mc.slug}
              masterclassTitle={mc.title}
              partnerName={mc.partnerName}
            />
          </div>
        </section>
      )}
    </div>
  );
}

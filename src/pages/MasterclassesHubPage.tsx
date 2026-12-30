import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  Clock,
  GraduationCap,
  Users,
} from "lucide-react";
import { masterclasses, siteSettings } from "@/lib/content";
import { AscendingRedBrush } from "@/components/ui/AscendingRedBrush";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function MasterclassesHubPage() {
  const upcoming = masterclasses.filter((m) => m.status === "upcoming");
  const past = masterclasses.filter((m) => m.status === "completed");

  return (
    <div className="bg-slate-50">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Masterclasses" }]}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">Live Hands-On Sessions</Badge>
            <Badge variant="goldSolid">{siteSettings.brandArc}</Badge>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy">
            Live <span className="text-gold">Masterclasses</span> &amp; Partner
            Workshops
          </h1>
          <AscendingRedBrush size="lg" className="-mt-1" />
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Practical, jargon-free Marketing &amp; AI masterclasses conducted
            with leading business networks and institutes. Zero theory dumps:
            participants build real, usable assets live in every session.
          </p>
        </div>
      </section>

      {/* Upcoming Masterclasses */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
              Upcoming <span className="text-gold">Masterclasses</span>
            </h2>
            <p className="text-sm text-slate-600">
              Open the event page for full preparation steps, the 90-minute
              agenda, and your personalized AI prompt builder.
            </p>
          </div>

          {upcoming.length === 0 ? (
            <Card className="bg-white border-slate-200 text-center py-10">
              <CardContent className="space-y-3">
                <GraduationCap className="h-10 w-10 text-navy mx-auto" />
                <p className="text-sm text-slate-600">
                  The next live Masterclass date will be announced shortly.
                  Want to host one for your network or institute?
                </p>
                <Button asChild>
                  <Link to="/ai-training">Explore Bespoke AI Training</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {upcoming.map((mc) => (
                <Card
                  key={mc.slug}
                  className="bg-white border-t-4 border-t-navy shadow-sm overflow-hidden"
                >
                  <CardHeader className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      {/* Co-Brand Logo Lockup */}
                      <div className="flex flex-wrap items-center gap-4">
                        <img
                          src="/images/samiir-logo.jpg"
                          alt="Samiir Halady"
                          className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-contain bg-white border border-slate-200 p-0.5 shrink-0"
                        />
                        {mc.partnerLogo && (
                          <>
                            <span className="text-lg font-bold text-slate-300 select-none">
                              ×
                            </span>
                            <img
                              src={mc.partnerLogo}
                              alt={mc.partnerName || "Partner Logo"}
                              className="h-12 sm:h-16 w-auto max-w-[240px] sm:max-w-[280px] object-contain bg-white shrink-0"
                            />
                          </>
                        )}
                      </div>
                      <Badge variant="goldSolid">Upcoming · Live</Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-gold-700">
                        {mc.partnerName
                          ? `In Association With ${mc.partnerName}`
                          : mc.eyebrow}
                      </div>
                      <CardTitle className="text-2xl sm:text-3xl text-navy">
                        {mc.title}
                      </CardTitle>
                      <AscendingRedBrush size="sm" />
                      <CardDescription className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                        {mc.subtitle}
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold text-navy-900">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-navy-200 bg-navy-50 px-3 py-1.5 tabular-nums">
                        <Calendar className="h-4 w-4 text-navy" />
                        {mc.dateLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-gold-200 bg-gold-50 px-3 py-1.5 tabular-nums">
                        <Clock className="h-4 w-4 text-gold-700" />
                        {mc.timeLabel}
                      </span>
                    </div>
                  </CardContent>

                  <CardFooter className="flex flex-wrap gap-3">
                    <Button size="lg" asChild>
                      <Link to={`/masterclasses/${mc.slug}`}>
                        Open Masterclass Page &amp; Prep List
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    {mc.registrationUrl ? (
                      <Button size="lg" variant="gold" asChild>
                        <a
                          href={mc.registrationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {mc.registrationLabel || "Reserve My Seat"}
                        </a>
                      </Button>
                    ) : (
                      <Button size="lg" variant="gold" asChild>
                        <Link to={`/masterclasses/${mc.slug}#prep-checklist`}>
                          {mc.registrationLabel || "Reserve My Seat"}
                        </Link>
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Past Masterclasses & Impact Archive */}
      {past.length > 0 && (
        <section className="py-12 bg-white border-t border-slate-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
              Past Masterclasses &amp; <span className="text-gold">Impact</span>
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {past.map((mc) => (
                <Card key={mc.slug} className="bg-slate-50 border-t-4 border-t-gold">
                  <CardHeader className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="secondary">Completed</Badge>
                      <span className="text-xs font-medium text-slate-500 tabular-nums">
                        {mc.dateLabel}
                      </span>
                    </div>
                    <CardTitle className="text-xl text-navy">
                      {mc.title}
                    </CardTitle>
                    {mc.partnerName && (
                      <CardDescription>With {mc.partnerName}</CardDescription>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-navy-900">
                    {mc.postEventStats?.participantsAttended && (
                      <div className="flex items-center gap-2 font-semibold">
                        <Users className="h-4 w-4 text-navy" />
                        <span className="tabular-nums">
                          {mc.postEventStats.participantsAttended} Participants
                        </span>
                      </div>
                    )}
                    {mc.postEventStats?.assetsBuiltLive && (
                      <p className="text-slate-700">
                        <strong>Built Live:</strong>{" "}
                        {mc.postEventStats.assetsBuiltLive}
                      </p>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/masterclasses/${mc.slug}`}>
                        View Recap
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

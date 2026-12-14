import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Sparkles,
  Video,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import {
  getFaqsForService,
  getServiceBySlug,
  products,
  services,
  siteSettings,
} from "@/lib/content";
import { useConversation } from "@/components/conversion/ConversationContext";
import { RazorpayConsultModal } from "@/components/conversion/RazorpayConsultModal";
import { EndToEndConversationBand } from "@/components/conversion/EndToEndConversationBand";
import {
  getServiceMeta,
  ServiceIconBadge,
} from "@/components/offerings/ServiceIcon";
import { Button } from "@/components/ui/button";
import { HighlightedText } from "@/components/ui/HighlightedText";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AscendingRedBrush } from "@/components/ui/AscendingRedBrush";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ServiceLandingPageProps {
  forcedSlug?: string;
}

const SERVICE_TITLE_HIGHLIGHTS: Record<string, string[]> = {
  "gps-for-growth": ["Marketing Strategy & AI Roadmap"],
  websites: ["Real Inquiries"],
  "ai-agents-automations": ["AI Agents & Business Automations"],
  "custom-ai-builds": ["Working Software Product", "AI & Marketing Clarity"],
  "ai-training": ["Actually Use AI"],
  consulting: ["Marketing & AI Consulting", "29+ Years"],
};

export function ServiceLandingPage({ forcedSlug }: ServiceLandingPageProps) {
  const params = useParams();
  const { search } = useLocation();
  const isAdsFocusMode = new URLSearchParams(search).get("ads") === "1";
  const slug = forcedSlug ?? params.slug ?? "gps-for-growth";
  const service = getServiceBySlug(slug);
  const { openConversation } = useConversation();
  const [razorpayOpen, setRazorpayOpen] = useState(false);

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-heading text-3xl font-bold text-navy">
          Offering Not Found
        </h1>
        <p className="text-slate-600">
          Let&apos;s get you back to our Marketing &amp; AI Solutions overview.
        </p>
        <Button asChild>
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  const isConsulting = service.slug === "consulting";
  const isWebsites = service.slug === "websites";
  const isCustomBuilds = service.slug === "custom-ai-builds";
  const isAutomation = service.slug === "ai-agents-automations";
  const visualMeta = getServiceMeta(service.slug);

  return (
    <div>
      {/* Focused Google-Ads-Ready Hero */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Offerings", to: "/#services" },
              { label: service.title },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3">
            <ServiceIconBadge slug={service.slug} size="lg" />
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={visualMeta.tone === "navy" ? "live" : "testing"}>
                {visualMeta.stage}
              </Badge>
              <Badge variant="gold">{service.eyebrow}</Badge>
              <Badge variant="outline">Marketing &amp; AI Solutions</Badge>
            </div>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy leading-tight">
            <HighlightedText
              text={service.tagline}
              highlights={SERVICE_TITLE_HIGHLIGHTS[service.slug] ?? []}
            />
          </h1>
          <AscendingRedBrush size="md" className="-mt-2" />

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
            {service.summary}
          </p>

          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 max-w-3xl">
            <strong className="text-navy">Best suited for:</strong>{" "}
            {service.idealFor}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {isConsulting ? (
              <Button size="lg" onClick={() => setRazorpayOpen(true)}>
                <CreditCard className="h-4 w-4" />
                <span className="tabular-nums">
                  Book Paid 1-on-1 Consulting (₹
                  {siteSettings.razorpay.consultingFeeInr.toLocaleString(
                    "en-IN"
                  )}{" "}
                  + GST)
                </span>
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={() =>
                  openConversation({
                    defaultTab: "book",
                    tidycalKey: service.tidycalKey,
                    contextTitle: service.title,
                    whatsappPrefill: service.whatsappPrefill,
                  })
                }
              >
                <Calendar className="h-4 w-4" />
                {service.ctaLabel}
              </Button>
            )}

            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={() =>
                openConversation({
                  defaultTab: "whatsapp",
                  tidycalKey: service.tidycalKey,
                  contextTitle: service.title,
                  whatsappPrefill: service.whatsappPrefill,
                })
              }
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Samiir
            </Button>

            <Button
              size="lg"
              variant="ghost"
              onClick={() =>
                openConversation({
                  defaultTab: "review",
                  tidycalKey: service.tidycalKey,
                  contextTitle: service.title,
                  whatsappPrefill: service.whatsappPrefill,
                })
              }
            >
              <Video className="h-4 w-4 text-gold-600" />
              Request 2-Min Review
            </Button>
          </div>
        </div>
      </section>

      {/* Problem vs Solution */}
      <section className="py-14 bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          <Card className="border-gold-200 border-t-4 border-t-gold bg-gold-50/40">
            <CardHeader>
              <Badge variant="testing" className="w-fit">
                The Bottleneck
              </Badge>
              <CardTitle className="text-lg pt-2 text-navy-900">
                Why Most Efforts Stall Here
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-navy-900 leading-relaxed">
              {service.problemHeadline}
            </CardContent>
          </Card>

          <Card className="border-navy-200 border-t-4 border-t-navy bg-navy-50/40">
            <CardHeader>
              <Badge variant="live" className="w-fit">
                The Samiir Halady Approach
              </Badge>
              <CardTitle className="text-lg pt-2 text-navy-900">
                Strategy First, Systems Next
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-navy-900 leading-relaxed">
              {service.solutionHeadline}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Deliverables & Process */}
      <section className="py-14 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7 space-y-4">
            <h2 className="font-heading text-2xl font-bold text-navy">
              What You <span className="text-gold">Get</span>
            </h2>
            <Card>
              <CardContent className="p-6 space-y-3">
                {service.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-5 space-y-4">
            <h2 className="font-heading text-2xl font-bold text-navy">
              How We <span className="text-gold">Execute</span>
            </h2>
            <Card className="bg-slate-50">
              <CardContent className="p-6 space-y-4">
                {service.processSteps.map((step, index) => (
                  <div key={step} className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-navy text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {index + 1}
                    </div>
                    <span className="text-sm text-slate-700 leading-relaxed">
                      {step}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Consulting Tiers (only on /consulting) */}
      {isConsulting && (
        <section className="py-14 bg-slate-50">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-center space-y-2">
              <Badge variant="gold">Engagement Tiers</Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                4 Ways to <span className="text-gold">Work Together</span>
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <Badge variant="live" className="w-fit">
                    FREE · 30 Minutes
                  </Badge>
                  <CardTitle>Free 30-Min Discovery Call</CardTitle>
                  <CardDescription>
                    Review current communication gaps, explore AI opportunities,
                    and see which model fits best.
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      openConversation({
                        defaultTab: "book",
                        tidycalKey: "generalInquiry",
                        contextTitle: "Free Discovery Call",
                      })
                    }
                  >
                    Book Free Discovery Slot
                  </Button>
                </CardFooter>
              </Card>

              <Card className="border-gold-200 bg-gold-50/40">
                <CardHeader>
                  <Badge variant="gold" className="w-fit tabular-nums">
                    ₹{siteSettings.razorpay.consultingFeeInr.toLocaleString("en-IN")}{" "}
                    + GST · 60 Minutes
                  </Badge>
                  <CardTitle>Paid 1-on-1 Strategic Consulting</CardTitle>
                  <CardDescription>
                    Deep-dive working session via Razorpay checkout, unlocking
                    your immediate TidyCal consulting calendar.
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button
                    className="w-full"
                    onClick={() => setRazorpayOpen(true)}
                  >
                    <CreditCard className="h-4 w-4" />
                    Pay &amp; Book Consulting Slot
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">
                    Pre-Booked · 60 Minutes
                  </Badge>
                  <CardTitle>60-Minute Follow-Up Support</CardTitle>
                  <CardDescription>
                    For existing strategy clients needing directional support on
                    campaigns, launches, or AI rollout.
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      openConversation({
                        defaultTab: "book",
                        tidycalKey: "followUpCall",
                        contextTitle: "60-Min Follow-Up Support",
                      })
                    }
                  >
                    Book Follow-Up Call
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <Badge variant="outline" className="w-fit">
                    Scope-Based · Ongoing
                  </Badge>
                  <CardTitle>Long-Term Monthly Retainership</CardTitle>
                  <CardDescription>
                    Continuous advisory keeping your agency vendors, central
                    theme, and AI scaling aligned month after month.
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      openConversation({
                        defaultTab: "whatsapp",
                        tidycalKey: "generalInquiry",
                        contextTitle: "Long-Term Monthly Retainership",
                        whatsappPrefill:
                          "Hi Samiir, I want to discuss a Long-Term Monthly Retainership for my business.",
                      })
                    }
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Discuss Scope on WhatsApp
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Contextual Bridge Callouts */}
      {isWebsites && (
        <section className="py-10 bg-gold-50 border-b border-gold-200">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-gold-700">
                <Sparkles className="h-4 w-4" />
                Special Solopreneur Offer
              </div>
              <h3 className="font-heading text-lg font-bold text-navy">
                Independent Coach, Doctor, CA, or Local Business?
              </h3>
              <p className="text-sm text-slate-700">
                Take our 45-second finder for a rapid 7 to 10 day 24x7 website
                setup + ReviewMitra subscription + up to 12% privilege discount.
              </p>
            </div>
            <Button asChild className="shrink-0">
              <Link to="/solopreneur-website-offer">
                Open 45-Sec Finder
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      )}

      {isAutomation && (
        <section className="py-10 bg-navy-50 border-b border-slate-200">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-heading text-lg font-bold text-navy">
                Want to Estimate Your Automation ROI First?
              </h3>
              <p className="text-sm text-slate-600">
                Run our free Business Process Automation Audit to see which
                workflows can be automated first.
              </p>
            </div>
            <Button asChild className="shrink-0">
              <Link to="/tools/automation-audit">
                Run Free Automation Audit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      )}

      {isCustomBuilds && (
        <section className="py-14 bg-slate-50 border-b border-slate-200">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-heading text-2xl font-bold text-navy">
              Proof of Execution:{" "}
              <span className="text-gold">5 Products Built &amp; Shipped</span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <Card key={p.slug}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={p.status === "live" ? "live" : "testing"}
                        className="w-fit"
                      >
                        {p.status === "live" ? "Live" : "In Testing"}
                      </Badge>
                      {p.logoUrl && (
                        <img
                          src={p.logoUrl}
                          alt={`${p.name} logo`}
                          className="h-10 w-auto max-w-[110px] rounded-lg bg-white p-1 border border-slate-200 object-contain shrink-0"
                        />
                      )}
                    </div>
                    <CardTitle className="text-base pt-1">{p.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs text-slate-600">
                    {p.summary}
                  </CardContent>
                  <CardFooter>
                    <Button size="sm" variant="outline" asChild>
                      {p.directExternalLanding ? (
                        <a
                          href={p.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Visit {p.name}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <Link to={`/products/${p.slug}`}>Explore {p.name}</Link>
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Offerings & Free Tools (hidden in ?ads=1 focus mode) */}
      {!isAdsFocusMode && (
        <section className="py-14 bg-white border-b border-slate-200">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="space-y-1">
              <Badge variant="gold">Connected Wheel Ecosystem</Badge>
              <h2 className="font-heading text-2xl font-bold text-navy">
                Related Offerings &amp;{" "}
                <span className="text-gold">Free Diagnostic Tools</span>
              </h2>
              <p className="text-sm text-slate-600">
                Every offering connects inside ONE comprehensive strategy rather
                than isolated tactics.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {services
                .filter((s) => s.slug !== service.slug)
                .slice(0, 2)
                .map((rel) => (
                  <Card key={rel.slug} className="bg-slate-50/70">
                    <CardHeader className="pb-2">
                      <Badge variant="outline" className="w-fit text-[10px]">
                        {rel.eyebrow.split("|")[0].trim()}
                      </Badge>
                      <CardTitle className="text-base pt-1 text-navy">
                        {rel.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-xs text-slate-600 leading-relaxed">
                      {rel.summary}
                    </CardContent>
                    <CardFooter>
                      <Button size="sm" variant="outline" asChild>
                        <Link to={rel.routePath}>
                          Explore {rel.title}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              <Card className="bg-navy-50/70 border-navy-200">
                <CardHeader className="pb-2">
                  <Badge variant="goldSolid" className="w-fit text-[10px]">
                    Free 2-Min Check
                  </Badge>
                  <CardTitle className="text-base pt-1 text-navy">
                    10-Spoke Iconic Wheel Diagnostic
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-slate-600 leading-relaxed">
                  Rate all 10 marketing and AI spokes to receive your custom
                  100% media mix chart via instant dashboard and email.
                </CardContent>
                <CardFooter>
                  <Button size="sm" variant="default" asChild>
                    <Link to="/tools/media-balance">
                      Launch Free Diagnostic
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="py-14 bg-slate-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy text-center mb-6">
            Common <span className="text-gold">Questions</span>
          </h2>
          <Card>
            <CardContent className="px-6 py-2">
              <Accordion type="single" collapsible>
                {getFaqsForService(service.slug).map((faq, idx) => (
                  <AccordionItem key={idx} value={`s-faq-${idx}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </section>

      <EndToEndConversationBand
        title={`Ready to Move Forward With ${service.title}?`}
        contextTitle={service.title}
        tidycalKey={isConsulting ? "generalInquiry" : service.tidycalKey}
        whatsappPrefill={service.whatsappPrefill}
      />

      <RazorpayConsultModal open={razorpayOpen} onOpenChange={setRazorpayOpen} />
    </div>
  );
}

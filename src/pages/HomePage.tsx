import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  ExternalLink,
  Glasses,
  Sparkles,
  Star,
  Users,
  Wrench,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import {
  faqs,
  products,
  siteSettings,
  testimonials,
} from "@/lib/content";
import { useConversation } from "@/components/conversion/ConversationContext";
import { RotatingWheel } from "@/components/wheel/RotatingWheel";
import { InteractiveOfferingsGrid } from "@/components/offerings/InteractiveOfferingsGrid";
import { EndToEndConversationBand } from "@/components/conversion/EndToEndConversationBand";
import { Button } from "@/components/ui/button";
import { HighlightedText } from "@/components/ui/HighlightedText";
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

export function HomePage() {
  const { openConversation } = useConversation();
  const liveProducts = products.filter((p) => p.status === "live");
  const labProducts = products.filter((p) => p.status === "testing");

  return (
    <div>
      {/* Hero Section with Portrait Upfront */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-white via-white to-navy-50/60">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">{siteSettings.positioning}</Badge>
                <Badge variant="goldSolid">{siteSettings.brandArc}</Badge>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-navy leading-tight">
                <HighlightedText
                  text={siteSettings.heroHeadline}
                  highlights={["Icon", "Communication & AI"]}
                />
              </h1>

              <p className="text-sm sm:text-base font-bold uppercase tracking-wider text-gold-700">
                {siteSettings.brandSubline}
              </p>
              <AscendingRedBrush size="lg" className="-mt-2" />

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                {siteSettings.heroSubheadline}
              </p>

              <ul className="grid gap-2.5 sm:grid-cols-2 text-sm text-navy-900">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-navy shrink-0 mt-0.5" />
                  <span>10-Spoke Wheel anchored to one Central Theme</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" />
                  <span>AI Visibility (appearing in ChatGPT &amp; Google AI answers)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-navy shrink-0 mt-0.5" />
                  <span>AI Agents, Automations &amp; Custom AI Builds</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" />
                  <span>Bespoke AI Training for teams &amp; leaders</span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  size="lg"
                  onClick={() =>
                    openConversation({
                      defaultTab: "book",
                      tidycalKey: "generalInquiry",
                      contextTitle: "Homepage Hero",
                    })
                  }
                >
                  <Calendar className="h-4 w-4" />
                  Book Free 30-Min Discovery Call
                </Button>
                <Button size="lg" variant="gold" asChild>
                  <Link to="/free-tools">Try Free Diagnostic Tools</Link>
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={() =>
                    openConversation({
                      defaultTab: "whatsapp",
                      contextTitle: "Homepage Hero",
                      whatsappPrefill:
                        "Hi Samiir, I'm exploring Marketing & AI Solutions from your homepage.",
                    })
                  }
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </Button>
              </div>
            </div>

            {/* Right: Samiir Halady Speaking Portrait Upfront */}
            <div className="lg:col-span-5">
              <Card className="overflow-hidden border-2 border-navy/20 bg-white shadow-xl">
                {/* Split Logo Blue + Logo Gold top accent */}
                <div className="grid grid-cols-2 h-1.5 w-full">
                  <div className="bg-navy" />
                  <div className="bg-gold" />
                </div>

                <div className="relative bg-white pt-6 px-6 flex justify-center">
                  {/* Subtle Brand Blue & Gold Ring Backdrop behind Portrait */}
                  <div className="relative w-full max-w-[340px] flex justify-center">
                    <div className="absolute inset-x-6 top-3 bottom-0 rounded-t-full border-t-4 border-x-4 border-navy/25 pointer-events-none" />
                    <img
                      src="/images/samiir-portrait.jpg"
                      alt="Samiir Halady | Marketing & AI Solutions"
                      className="relative z-10 w-full h-auto max-h-[370px] object-contain object-bottom"
                    />
                  </div>
                </div>

                {/* Light Brand Blue + Gold Executive Caption Bar */}
                <div className="bg-navy-50 text-navy-900 px-6 py-4 border-t-2 border-t-gold">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-heading text-base font-bold text-navy">
                        {siteSettings.brandName}
                      </div>
                      <div className="text-xs text-gold-700 font-medium mt-0.5">
                        29+ Yrs Marketing · Digital Pioneer Since 2006
                      </div>
                    </div>
                    <Button size="sm" variant="gold" asChild className="shrink-0">
                      <Link to="/products">
                        5 Products
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip in Logo Blue */}
      <section className="border-b-4 border-b-gold bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {siteSettings.metrics.map((metric) => (
              <div key={metric.label} className="text-center sm:text-left">
                <div className="font-heading text-3xl sm:text-4xl font-extrabold text-gold-200 tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm text-white/90 mt-1">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Strategy + AI Together (Compact 2-Pillar Bridge) */}
      <section className="py-10 bg-navy-50/70 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          <Card className="border-l-4 border-l-navy bg-white">
            <CardContent className="p-5 space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-navy">
                1. The Hub: Marketing Strategy
              </div>
              <p className="text-sm text-navy-900">
                Without one clear central message (Central Theme of
                Communication), automating marketing only spreads confusion
                faster.
              </p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-gold bg-white">
            <CardContent className="p-5 space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-gold-700">
                2. The Engine: AI Solutions
              </div>
              <p className="text-sm text-navy-900">
                Once your message is clear, AI Visibility, AI Assistants, Custom
                Software Builds, and Team Training multiply reach and save hours
                weekly.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Interactive Before / After Wheel of Marketing Communication */}
      <section id="philosophy" className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
            <Badge variant="goldSolid">Core Philosophy · Before &amp; After</Badge>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-navy">
              The Wheel of{" "}
              <span className="text-gold">Marketing Communication</span>
            </h2>
            <AscendingRedBrush size="md" align="center" className="pt-1" />
          </div>

          <RotatingWheel />
        </div>
      </section>

      {/* 6 Offerings Grid */}
      <section id="services" className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div className="space-y-2 max-w-2xl">
              <Badge variant="default">Marketing &amp; AI Offerings</Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Choose the Right{" "}
                <span className="text-gold">Entry Point</span> for Your Stage
              </h2>
              <AscendingRedBrush size="sm" />
              <p className="text-slate-600 text-sm sm:text-base">
                Every offering connects back to one unified communication
                strategy, never fragmented tactics.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/solopreneur-website-offer">
                <Sparkles className="h-4 w-4 text-gold-600" />
                Solo Practitioner? See 24x7 Offer
              </Link>
            </Button>
          </div>

          <div className="mb-8 border-l-4 border-l-navy bg-navy-50/70 p-4 rounded-r-lg text-sm text-navy-900 leading-relaxed">
            <strong className="text-navy">
              One Comprehensive Strategy, Never Piecemeal Tactics:
            </strong>{" "}
            I do not recommend or build standalone SEO (Google search work on
            its own), social media posting, or isolated ad campaigns. Marketing
            only compounds when unified across your complete media mix via{" "}
            <strong>Your GPS for Growth</strong>, then put to work through your
            24x7 website, AI systems, custom software builds, and team AI
            training.
          </div>

          <InteractiveOfferingsGrid />
        </div>
      </section>

      {/* Products & AI Labs */}
      <section id="products" className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <Badge variant="goldSolid">Built &amp; Shipped Products</Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                I Don&apos;t Just Advise on AI: I Build{" "}
                <span className="text-gold">Real Products</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Two commercial platforms already in market, plus three active
                products in AI Labs testing.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/products">
                View All 5 Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Live Products */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
              Live in Market
            </h3>
            <div className="grid gap-6 md:grid-cols-2">
              {liveProducts.map((product) => {
                const ProductIcon = product.slug === "reviewmitra" ? Star : Clock;
                const isReviewMitra = product.slug === "reviewmitra";
                const isVedicTiming = product.slug === "vedictiming";
                const cardAccent = isReviewMitra
                  ? "border-t-4 border-t-[#E86A17]"
                  : isVedicTiming
                  ? "border-t-4 border-t-[#D98A16]"
                  : "border-t-4 border-t-navy";
                const badgeAccent = isReviewMitra
                  ? "bg-[#EBF7EE] text-[#1F6E33] border-[#B7E1C2]"
                  : isVedicTiming
                  ? "bg-[#FEF5E7] text-[#9A5B0A] border-[#F4D39B]"
                  : "";
                const checkAccent = isReviewMitra
                  ? "text-[#2F8F46]"
                  : isVedicTiming
                  ? "text-[#C27810]"
                  : "text-navy";
                const primaryBtnAccent = isReviewMitra
                  ? "bg-[#E86A17] hover:bg-[#CF5C12] text-white"
                  : isVedicTiming
                  ? "bg-[#0D2448] hover:bg-[#163464] text-white"
                  : "";
                return (
                <Card
                  key={product.slug}
                  className={`${cardAccent} bg-white shadow-sm hover:-translate-y-1 hover:shadow-md transition-all`}
                >
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        {product.logoUrl ? (
                          <img
                            src={product.logoUrl}
                            alt={`${product.name} logo`}
                            className="h-14 w-auto max-w-[140px] rounded-xl bg-white p-1 border border-slate-200 object-contain shrink-0"
                          />
                        ) : (
                          <div className="h-9 w-9 rounded-lg bg-navy-50 border border-navy-200 text-navy flex items-center justify-center shrink-0">
                            <ProductIcon className="h-4 w-4" />
                          </div>
                        )}
                        <Badge variant="live" className={badgeAccent}>
                          Live in Market
                        </Badge>
                      </div>
                      <span className="text-xs font-medium text-slate-600 text-right">
                        {product.suite === "business"
                          ? "Business & Growth Suite"
                          : "Precision & Clarity Labs"}
                      </span>
                    </div>
                    <CardTitle className="text-2xl pt-2 text-navy-900">
                      {product.name}
                    </CardTitle>
                    <CardDescription className="text-navy-900 font-medium">
                      {product.tagline}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-600">{product.summary}</p>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {product.highlights.slice(0, 3).map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckCircle2
                            className={`h-3.5 w-3.5 ${checkAccent} shrink-0 mt-0.5`}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="flex flex-wrap gap-2.5">
                    {product.directExternalLanding ? (
                      <>
                        <Button asChild className={primaryBtnAccent}>
                          <a
                            href={product.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Visit {product.name}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() =>
                            openConversation({
                              defaultTab: "book",
                              tidycalKey: product.tidycalKey,
                              contextTitle: product.name,
                              whatsappPrefill: product.whatsappPrefill,
                            })
                          }
                        >
                          <Calendar className="h-3.5 w-3.5 text-navy" />
                          {product.slug === "reviewmitra"
                            ? "Book 15-Min Demo"
                            : "Book Quick Call"}
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button asChild>
                          <Link to={`/products/${product.slug}`}>
                            Product Details &amp; Demo
                          </Link>
                        </Button>
                        <Button variant="outline" asChild>
                          <a
                            href={product.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Visit Site
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                      </>
                    )}
                  </CardFooter>
                </Card>
                );
              })}
            </div>
          </div>

          {/* AI Labs / In Testing */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-700">
              AI Labs · Currently in Testing
            </h3>
            <div className="grid gap-6 md:grid-cols-3">
              {labProducts.map((product) => {
                const LabIcon =
                  product.slug === "networkmitra"
                    ? Users
                    : product.slug === "spectacle-select"
                      ? Glasses
                      : Compass;
                return (
                <Card
                  key={product.slug}
                  className="bg-white border-t-4 border-t-gold hover:-translate-y-1 hover:shadow-md transition-all"
                >
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-gold-50 border border-gold-200 text-gold-700 flex items-center justify-center">
                          <LabIcon className="h-4 w-4" />
                        </div>
                        <Badge variant="testing">In Testing</Badge>
                      </div>
                      <span className="text-xs text-slate-500">
                        {product.suite === "business"
                          ? "Business & Growth Suite"
                          : "Precision & Clarity Labs"}
                      </span>
                    </div>
                    <CardTitle className="text-lg pt-2 text-navy-900">
                      {product.name}
                    </CardTitle>
                    <CardDescription>{product.summary}</CardDescription>
                  </CardHeader>
                  <CardFooter className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" asChild>
                      <Link to={`/products/${product.slug}`}>
                        View &amp; Join Beta
                      </Link>
                    </Button>
                    <Button size="sm" variant="ghost" asChild>
                      <a
                        href={product.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Try App
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Free Interactive Diagnostic Tools */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <Badge variant="default">Free Diagnostic Tools</Badge>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
              Diagnose Your{" "}
              <span className="text-gold">Marketing Balance</span> &amp;{" "}
              <span className="text-gold">Automation ROI</span> in Minutes
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-slate-200 border-l-4 border-l-navy bg-navy-50/40">
              <CardHeader>
                <div className="flex items-center gap-2 text-navy">
                  <BarChart3 className="h-5 w-5 text-navy" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Free Tool 1 | 10-Spoke Scorecard
                  </span>
                </div>
                <CardTitle className="text-xl text-navy-900">
                  The Iconic Wheel Diagnostic
                </CardTitle>
                <CardDescription>
                  Spot gaps across your 10-spoke Wheel of Communication and see
                  the ideal mix of marketing channels for your business.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button asChild>
                  <Link to="/tools/media-balance">
                    Launch Iconic Wheel Diagnostic
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-slate-200 border-l-4 border-l-gold bg-gold-50/50">
              <CardHeader>
                <div className="flex items-center gap-2 text-gold-700">
                  <Bot className="h-5 w-5 text-gold-600" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Free Tool 2 | Plain-English Return Check
                  </span>
                </div>
                <CardTitle className="text-xl text-navy-900">
                  The AI Time &amp; Profit Audit
                </CardTitle>
                <CardDescription>
                  See which repetitive daily tasks can be handled automatically
                  with AI helpers, with estimated hours and money saved each year.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="gold" asChild>
                  <Link to="/tools/automation-audit">
                    Launch AI Time &amp; Profit Audit
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Legacy Brands & Awards */}
      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <Badge variant="default">Experience Matters · Since 1997</Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                A <span className="text-gold">29+ Year Legacy</span> Across
                Leading Brands
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Into marketing since 1997 and pioneering digital marketing
                strategy since 2006. Today that foundation powers complete
                Marketing &amp; AI Solutions across B2B and B2C categories.
              </p>
              <div className="space-y-2 pt-2">
                {siteSettings.awards.map((award) => (
                  <div
                    key={award}
                    className="flex items-start gap-2.5 text-sm text-navy-900 font-medium"
                  >
                    <Award className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" />
                    <span>{award}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <Card className="border-t-4 border-t-navy">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-navy-900">
                    Global &amp; Indian Brands Influenced Over 29+ Years
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {siteSettings.legacyBrands.map((brand) => (
                      <Badge key={brand} variant="secondary" className="py-1 px-3">
                        {brand}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-gold">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2 text-navy-900">
                    <Cpu className="h-4 w-4 text-gold-600" />
                    Industries Served
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {siteSettings.industries.map((ind) => (
                      <Badge key={ind} variant="outline">
                        {ind}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Optional Testimonials (auto-hidden until added in CMS) */}
          {testimonials.length > 0 && (
            <div className="pt-6 space-y-6">
              <h3 className="font-heading text-2xl font-bold text-navy text-center">
                What <span className="text-gold">Leaders &amp; Founders</span> Say
              </h3>
              <div className="grid gap-6 md:grid-cols-3">
                {testimonials.map((t, idx) => (
                  <Card key={idx}>
                    <CardContent className="p-6 space-y-4">
                      <p className="text-sm text-slate-700 italic leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div>
                        <div className="font-semibold text-sm text-navy-900">
                          {t.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {t.role} {t.company ? `· ${t.company}` : ""}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Executive FAQs */}
          <div className="pt-4 max-w-3xl mx-auto">
            <h3 className="font-heading text-2xl font-bold text-navy text-center mb-6">
              Frequently Asked <span className="text-gold">Questions</span>
            </h3>
            <Card>
              <CardContent className="px-6 py-2">
                <Accordion type="single" collapsible>
                  {faqs.map((faq, idx) => (
                    <AccordionItem key={idx} value={`faq-${idx}`}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* End-to-End Conversation Band */}
      <EndToEndConversationBand contextTitle="Homepage Bottom CTA" />

      {/* Solopreneur Banner in Logo Gold & Black */}
      <section className="bg-gold-50 border-t-2 border-gold py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-navy-900">
            <Wrench className="h-5 w-5 text-gold-700 shrink-0" />
            <span>
              <strong>Independent Coach, Doctor, CA, or Local Business?</strong>{" "}
              Take the 45-second 24x7 Digital Salesman Finder and spin for up
              to 12% off.
            </span>
          </div>
          <Button variant="default" asChild>
            <Link to="/solopreneur-website-offer">
              Check Solopreneur Offer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

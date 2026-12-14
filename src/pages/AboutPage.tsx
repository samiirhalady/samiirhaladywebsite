import { Link } from "react-router-dom";
import { Award, ArrowRight, CheckCircle2 } from "lucide-react";
import { siteSettings } from "@/lib/content";
import { EndToEndConversationBand } from "@/components/conversion/EndToEndConversationBand";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AboutPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Breadcrumbs
              items={[{ label: "Home", to: "/" }, { label: "About Samiir Halady" }]}
            />
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">About Samiir Halady</Badge>
              <Badge variant="goldSolid">{siteSettings.brandArc}</Badge>
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy leading-tight">
              From Marketing Strategist{" "}
              <span className="text-gold">Since 1997</span> to{" "}
              <span className="text-gold">Marketing &amp; AI Solutions</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              I started in marketing in 1997 and pioneered digital marketing
              strategy in 2006. Over 29+ years, my work with 50+ leading brands
              taught me one timeless truth: marketing fails when channels operate
              without a centre. Today, I pair that Central Theme of Communication
              with practical AI Agents, Automations, Custom AI Builds, and
              Bespoke AI Training.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/gps-for-growth">
                  Explore Your GPS for Growth
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="gold" asChild>
                <Link to="/products">See Built Products</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="overflow-hidden border-2 border-navy/20 bg-white shadow-lg">
              <div className="grid grid-cols-2 h-1.5 w-full">
                <div className="bg-navy" />
                <div className="bg-gold" />
              </div>
              <div className="px-6 pt-6 flex justify-center bg-white">
                <img
                  src="/images/samiir-portrait.jpg"
                  alt="Samiir Halady"
                  className="w-full max-w-[300px] h-auto object-contain"
                />
              </div>
              <div className="bg-navy-50 text-navy-900 px-5 py-3.5 border-t-2 border-t-gold text-center">
                <div className="font-heading font-bold text-sm text-navy">
                  {siteSettings.brandName}
                </div>
                <div className="text-xs text-gold-700 font-medium">
                  {siteSettings.brandSubline}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-14 bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          <Card className="border-t-4 border-t-navy">
            <CardHeader>
              <CardTitle>Timeline &amp; Recognition</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-navy-900">
              {siteSettings.awards.map((award) => (
                <div key={award} className="flex items-start gap-2.5">
                  <Award className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" />
                  <span>{award}</span>
                </div>
              ))}
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-navy shrink-0 mt-0.5" />
                <span>
                  Creator of commercial platforms ReviewMitra &amp; Vedic Timing,
                  plus active AI Labs products
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-t-4 border-t-gold">
            <CardHeader>
              <CardTitle>50+ Top Brands Influenced</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {siteSettings.legacyBrands.map((b) => (
                  <Badge key={b} variant="secondary">
                    {b}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <EndToEndConversationBand contextTitle="About Page" />
    </div>
  );
}

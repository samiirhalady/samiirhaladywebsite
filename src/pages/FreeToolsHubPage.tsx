import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Bot, Sparkles } from "lucide-react";
import { EndToEndConversationBand } from "@/components/conversion/EndToEndConversationBand";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { AscendingRedBrush } from "@/components/ui/AscendingRedBrush";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function FreeToolsHubPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Free Diagnostic Tools" }]}
          />
          <Badge variant="gold">Free Business Diagnostic Tools</Badge>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy">
            Diagnose <span className="text-gold">Before You Spend</span>
          </h1>
          <AscendingRedBrush size="md" className="-mt-1" />
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Run either diagnostic below to uncover gaps across your Wheel of
            Communication or calculate how many weekly hours your team can
            reclaim with AI &amp; automation.
          </p>
        </div>
      </section>

      <section className="py-14 bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          <Card className="bg-white">
            <CardHeader>
              <div className="h-10 w-10 rounded-lg bg-navy-50 text-navy flex items-center justify-center mb-2">
                <BarChart3 className="h-5 w-5" />
              </div>
              <CardTitle>The Iconic Wheel Diagnostic</CardTitle>
              <CardDescription>
                Answer 4 quick questions about your business model and receive
                your 10-Spoke Media &amp; AI Balance Scorecard.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-slate-500">
              Wired directly to your Discovery Call &amp; WhatsApp follow-up so
              you never leave with an unexplained chart.
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild>
                <Link to="/tools/media-balance">
                  Open Iconic Wheel Diagnostic
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <div className="h-10 w-10 rounded-lg bg-gold-50 text-gold-700 flex items-center justify-center mb-2">
                <Bot className="h-5 w-5" />
              </div>
              <CardTitle>The AI Time &amp; Profit Audit</CardTitle>
              <CardDescription>
                Plain-English business check showing repetitive daily tasks you
                can hand off to AI, reclaimed hours, and estimated yearly savings
                in ₹.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-slate-500">
              Includes direct 30-Min Blueprint Walkthrough booking right below
              your audit results.
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild>
                <Link to="/tools/automation-audit">
                  Open AI Time &amp; Profit Audit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-8">
          <Card className="border-gold-200 bg-gold-50">
            <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-gold-700 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <strong className="text-navy block">
                    Looking for the 45-Second Solopreneur Website Finder?
                  </strong>
                  <span className="text-slate-700">
                    Find your ideal 24x7 Digital Salesman setup and spin for up
                    to 12% off.
                  </span>
                </div>
              </div>
              <Button variant="default" asChild className="shrink-0">
                <Link to="/solopreneur-website-offer">Open Website Finder</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <EndToEndConversationBand contextTitle="Free Tools Hub" />
    </div>
  );
}

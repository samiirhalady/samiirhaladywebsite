import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, ExternalLink, Video } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { useConversation } from "@/components/conversion/ConversationContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HighlightedText } from "@/components/ui/HighlightedText";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconicWheelDiagnostic } from "@/components/tools/IconicWheelDiagnostic";

interface ToolWrapperPageProps {
  tool: "media-balance" | "automation-audit";
}

const TOOL_CONFIG = {
  "media-balance": {
    badge: "Free Tool 1 | 10-Spoke Scorecard",
    title: "The Iconic Wheel Diagnostic",
    subtitle:
      "Answer a few quick questions across all 10 spokes of the Wheel of Communication (including AI Visibility and AI Automation & Apps) to get your custom ideal media mix.",
    iframeUrl: "",
    whatsappPrefill:
      "Hi Samiir, I just completed The Iconic Wheel Diagnostic and would like to discuss my media mix.",
    contextTitle: "The Iconic Wheel Diagnostic",
  },
  "automation-audit": {
    badge: "Free Tool 2 | Plain-English Return Check",
    title: "The AI Time & Profit Audit",
    subtitle:
      "See which repetitive daily tasks can be handled automatically with AI helpers, then review your custom plan with Samiir below.",
    iframeUrl:
      "https://samiir-halady-automation-audit-tool-571651883841.asia-south1.run.app",
    whatsappPrefill:
      "Hi Samiir, I just ran The AI Time & Profit Audit and want to discuss automating my top bottlenecks.",
    contextTitle: "The AI Time & Profit Audit",
  },
} as const;

export function ToolWrapperPage({ tool }: ToolWrapperPageProps) {
  const cfg = TOOL_CONFIG[tool];
  const { openConversation } = useConversation();
  const isNativeWheel = tool === "media-balance";

  return (
    <div className="bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <Link
              to="/free-tools"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy"
            >
              <ArrowLeft className="h-4 w-4" />
              All Free Tools
            </Link>
            <div className="flex items-center gap-2">
              <Badge variant="gold">{cfg.badge}</Badge>
            </div>
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-navy">
              <HighlightedText
                text={cfg.title}
                highlights={[
                  "Iconic Wheel",
                  "Time & Profit Audit",
                  "Automation Audit",
                ]}
              />
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
              {cfg.subtitle}
            </p>
          </div>

          {!isNativeWheel && cfg.iframeUrl && (
            <Button variant="outline" size="sm" asChild>
              <a href={cfg.iframeUrl} target="_blank" rel="noopener noreferrer">
                Open Tool in New Tab
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          )}
        </div>

        {isNativeWheel ? (
          <IconicWheelDiagnostic />
        ) : (
          <Card className="overflow-hidden bg-white shadow-md">
            <iframe
              src={cfg.iframeUrl}
              title={cfg.title}
              className="w-full h-[760px] border-0"
            />
          </Card>
        )}

        {/* End-to-End Conversion Bar (native wheel includes its own tailored results bar) */}
        {!isNativeWheel && (
          <Card className="border-navy-200 border-t-4 border-t-gold bg-navy-50 shadow-sm">
            <CardHeader>
              <CardTitle className="text-navy text-xl">
                Finished Your Diagnostic? Let&apos;s Turn Your Results Into an{" "}
                <span className="text-gold">Action Plan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-3">
              <Button
                variant="default"
                size="lg"
                onClick={() =>
                  openConversation({
                    defaultTab: "book",
                    tidycalKey: "generalInquiry",
                    contextTitle: cfg.contextTitle,
                    whatsappPrefill: cfg.whatsappPrefill,
                  })
                }
              >
                <Calendar className="h-4 w-4" />
                Book Free 30-Min Result Walkthrough
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="bg-white text-navy hover:bg-white/80"
                onClick={() =>
                  openConversation({
                    defaultTab: "whatsapp",
                    tidycalKey: "generalInquiry",
                    contextTitle: cfg.contextTitle,
                    whatsappPrefill: cfg.whatsappPrefill,
                  })
                }
              >
                <WhatsAppIcon className="h-4 w-4" />
                Discuss Results on WhatsApp
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-white text-navy hover:bg-white/80"
                onClick={() =>
                  openConversation({
                    defaultTab: "review",
                    tidycalKey: "generalInquiry",
                    contextTitle: cfg.contextTitle,
                    whatsappPrefill: cfg.whatsappPrefill,
                  })
                }
              >
                <Video className="h-4 w-4 text-gold-600" />
                Request 2-Min Voice / Video Review
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

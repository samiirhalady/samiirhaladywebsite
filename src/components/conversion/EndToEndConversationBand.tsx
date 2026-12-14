import { Calendar, Video } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HighlightedText } from "@/components/ui/HighlightedText";
import { AscendingRedBrush } from "@/components/ui/AscendingRedBrush";
import { TidyCalKey } from "@/lib/content";
import { useConversation } from "@/components/conversion/ConversationContext";

interface EndToEndConversationBandProps {
  title?: string;
  subtitle?: string;
  contextTitle?: string;
  tidycalKey?: TidyCalKey;
  whatsappPrefill?: string;
}

export function EndToEndConversationBand({
  title = "Ready to Move From Known to Icon? Start the Conversation.",
  subtitle = "Pick whichever option feels easiest: a live calendar call, a free 2-minute recorded video or voice review of your setup, or an instant WhatsApp chat.",
  contextTitle = "Conversation Band",
  tidycalKey = "generalInquiry",
  whatsappPrefill,
}: EndToEndConversationBandProps) {
  const { openConversation } = useConversation();

  return (
    <section className="py-16 bg-navy-50 text-navy-900 border-t-4 border-t-gold border-b border-navy-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <Badge variant="goldSolid">End-to-End Conversation Ladder</Badge>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
            <HighlightedText
              text={title}
              highlights={[
                "From Known to Icon",
                "Start the Conversation",
                "Custom AI Build",
                "Completing Payment",
              ]}
              highlightClassName="text-gold"
            />
          </h2>
          <AscendingRedBrush size="md" align="center" className="pt-1" />
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Option 1: Live Call */}
          <Card className="border-slate-200 border-t-4 border-t-navy bg-white shadow-sm">
            <CardContent className="p-6 flex flex-col justify-between h-full space-y-5">
              <div className="space-y-2">
                <div className="h-10 w-10 rounded-lg bg-navy-50 text-navy flex items-center justify-center">
                  <Calendar className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-navy-900">
                  Book a Free 30-Min Discovery Call
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Direct 1-on-1 clarity on your Central Theme of Communication,
                  website funnel, or AI automation bottlenecks via TidyCal.
                </p>
              </div>
              <Button
                className="w-full"
                onClick={() =>
                  openConversation({
                    defaultTab: "book",
                    tidycalKey,
                    contextTitle,
                    whatsappPrefill,
                  })
                }
              >
                <Calendar className="h-4 w-4" />
                Pick a TidyCal Slot
              </Button>
            </CardContent>
          </Card>

          {/* Option 2: Async 2-Min Review */}
          <Card className="border-slate-200 border-t-4 border-t-gold bg-white shadow-sm">
            <CardContent className="p-6 flex flex-col justify-between h-full space-y-5">
              <div className="space-y-2">
                <div className="h-10 w-10 rounded-lg bg-gold-50 text-gold-700 flex items-center justify-center">
                  <Video className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-navy-900">
                  Request a 2-Min Recorded Video or Voice Review
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Busy schedule? Share your website link and main goal, and
                  Samiir will send you a short 2-minute recorded video or voice
                  note (no live meeting needed).
                </p>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() =>
                  openConversation({
                    defaultTab: "review",
                    tidycalKey,
                    contextTitle,
                    whatsappPrefill,
                  })
                }
              >
                <Video className="h-4 w-4 text-gold-600" />
                Request Async Review
              </Button>
            </CardContent>
          </Card>

          {/* Option 3: WhatsApp */}
          <Card className="border-slate-200 border-t-4 border-t-navy bg-white shadow-sm">
            <CardContent className="p-6 flex flex-col justify-between h-full space-y-5">
              <div className="space-y-2">
                <div className="h-10 w-10 rounded-lg bg-navy-50 border border-navy-200 text-navy flex items-center justify-center">
                  <WhatsAppIcon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-navy-900">
                  Message on WhatsApp Directly
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Prefer a fast chat before booking? Share 2 quick details so
                  Samiir gets your exact context right away.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() =>
                  openConversation({
                    defaultTab: "whatsapp",
                    tidycalKey,
                    contextTitle,
                    whatsappPrefill,
                  })
                }
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

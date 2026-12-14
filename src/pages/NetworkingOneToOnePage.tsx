import { Link } from "react-router-dom";
import { ArrowRight, Calendar, ExternalLink, Users } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { getTidyCalUrl } from "@/lib/content";
import { useConversation } from "@/components/conversion/ConversationContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function NetworkingOneToOnePage() {
  const { openConversation } = useConversation();
  const tidyCalOneToOne = getTidyCalUrl("networkingOneToOne");

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3">
          <Badge variant="gold">Business Networking Colleagues</Badge>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-navy">
            Book a <span className="text-gold">1-to-1 Networking</span> Meeting
          </h1>
          <p className="text-base text-slate-600 max-w-2xl">
            Let&apos;s connect, understand each other&apos;s ideal client
            referrals, and explore synergies across Marketing Strategy, AI
            Solutions, and ReviewMitra.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                openConversation({
                  defaultTab: "whatsapp",
                  tidycalKey: "networkingOneToOne",
                  contextTitle: "Networking 1-to-1",
                  whatsappPrefill:
                    "Hi Samiir, connecting from our business networking circle to set up a 1-to-1!",
                })
              }
            >
              <WhatsAppIcon className="h-4 w-4" />
              Message on WhatsApp
            </Button>
            <Button variant="ghost" asChild>
              <a
                href={tidyCalOneToOne}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Calendar className="h-4 w-4" />
                Open Calendar in New Tab
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden bg-white shadow-md">
          <iframe
            src={tidyCalOneToOne}
            title="Business Networking 1-to-1 TidyCal"
            className="w-full h-[540px] border-0"
          />
        </Card>

        <Card className="border-gold-200 bg-gold-50">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-gold-700 text-xs font-bold uppercase">
              <Users className="h-4 w-4" />
              Built for Business Chapters &amp; Circles
            </div>
            <CardTitle className="text-lg">
              Also check out NetworkMitra (Beta)
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-700">
              A private branded digital directory (&ldquo;Mitra List&rdquo;) to
              help networking groups generate faster B2B referrals.
            </p>
            <Button size="sm" asChild className="shrink-0">
              <Link to="/products/networkmitra">
                Explore NetworkMitra <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

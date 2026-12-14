import { useState } from "react";
import {
  Calendar,
  Check,
  Copy,
  CreditCard,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { getTidyCalUrl, razorpayLinks, siteSettings } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { EndToEndConversationBand } from "@/components/conversion/EndToEndConversationBand";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function PaymentsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const liveLinks = razorpayLinks.filter((item) =>
    Boolean(item.razorpayUrl && item.razorpayUrl.trim())
  );

  async function handleCopyUrl(id: string, url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      toast.success("Payment link copied!");
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error("Could not copy automatically. Please open the link instead.");
    }
  }

  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">Quick &amp; Secure Payments</Badge>
            <Badge variant="goldSolid">Razorpay Verified</Badge>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy">
            Secure <span className="text-gold">Payment Links</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Pay securely via UPI, card, or netbanking, and book your calendar
            slot right after payment.
          </p>
          <div className="inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-navy-50 px-3.5 py-2 text-xs font-medium text-navy-900">
            <ShieldCheck className="h-4 w-4 text-navy shrink-0" />
            <span>
              Official Razorpay checkout for Samiir Halady engagements.
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {liveLinks.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {liveLinks.map((item, idx) => {
                const liveUrl = (item.razorpayUrl || "").trim();
                const isCopied = copiedId === item.id;
                const tidycalUrl = getTidyCalUrl(item.tidycalKey);
                const whatsappShareMessage = `Hi, here is the Razorpay payment link for ${item.title} (${item.amountLabel}): ${liveUrl}`;

                return (
                  <Card
                    key={item.id}
                    className={`flex flex-col justify-between bg-white border-t-4 hover:shadow-md transition-all ${
                      idx % 2 === 0 ? "border-t-navy" : "border-t-gold"
                    }`}
                  >
                    <CardHeader className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="h-10 w-10 rounded-lg bg-navy-50 border border-navy-200 text-navy flex items-center justify-center">
                          <CreditCard className="h-5 w-5" />
                        </div>
                        <Badge
                          variant="goldSolid"
                          className="tabular-nums text-xs"
                        >
                          {item.amountLabel}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl text-navy-900">
                        {item.title}
                      </CardTitle>
                      <CardDescription className="text-slate-600 leading-relaxed">
                        {item.description}
                      </CardDescription>
                    </CardHeader>

                    <CardFooter className="flex flex-col gap-2.5 pt-2">
                      <Button size="lg" className="w-full" asChild>
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <CreditCard className="h-4 w-4" />
                          Pay Securely via Razorpay
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>

                      <div className="grid w-full grid-cols-2 gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleCopyUrl(item.id, liveUrl)}
                        >
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5 text-navy" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-navy" />
                          )}
                          {isCopied ? "Copied!" : "Copy Link"}
                        </Button>

                        <Button variant="outline" size="sm" asChild>
                          <a
                            href={buildWhatsAppUrl(whatsappShareMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5" />
                            Share on WhatsApp
                          </a>
                        </Button>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full text-navy"
                        asChild
                      >
                        <a
                          href={tidycalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Calendar className="h-3.5 w-3.5" />
                          Already Paid? Book Your Slot
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="max-w-xl mx-auto bg-white border-t-4 border-t-navy shadow-sm text-center">
              <CardHeader className="space-y-3">
                <div className="h-12 w-12 rounded-xl bg-navy-50 border border-navy-200 text-navy flex items-center justify-center mx-auto">
                  <CreditCard className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl text-navy-900">
                  Direct Payment Requests
                </CardTitle>
                <CardDescription className="text-slate-600 leading-relaxed">
                  Message Samiir on WhatsApp to receive your personalized
                  Razorpay payment link.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="lg" className="w-full sm:w-auto px-6" asChild>
                  <a
                    href={buildWhatsAppUrl(
                      "Hi Samiir, please share my personalized Razorpay payment link."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Request Payment Link on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          )}

          <div className="mt-8 text-center text-xs text-slate-500">
            Questions about an invoice or custom proposal? Email{" "}
            <a
              href={`mailto:${siteSettings.email}`}
              className="font-semibold text-navy-900 hover:underline"
            >
              {siteSettings.email}
            </a>
            .
          </div>
        </div>
      </section>

      <EndToEndConversationBand
        title="Need Help Before Completing Payment?"
        contextTitle="Payments Page"
      />
    </div>
  );
}

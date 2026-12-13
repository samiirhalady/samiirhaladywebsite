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
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy-900">
            Razorpay Payment Links
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Pick your session or service below to pay securely via UPI, card, or
            netbanking, copy a shareable payment link, or book your calendar slot
            right after payment.
          </p>
          <div className="inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-navy-50 px-3.5 py-2 text-xs font-medium text-navy-900">
            <ShieldCheck className="h-4 w-4 text-navy shrink-0" />
            <span>
              Managed directly via Pages CMS (`Razorpay Payment Links` panel)
              for instant updates.
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          {razorpayLinks.map((item, idx) => {
            const hasUrl = Boolean(item.razorpayUrl && item.razorpayUrl.trim());
            const isCopied = copiedId === item.id;
            const tidycalUrl = getTidyCalUrl(item.tidycalKey);
            const whatsappShareMessage = hasUrl
              ? `Hi, here is the Razorpay payment link for ${item.title} (${item.amountLabel}): ${item.razorpayUrl}`
              : item.whatsappPrefill;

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
                    <Badge variant="goldSolid" className="tabular-nums text-xs">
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

                <CardContent className="pt-0">
                  {!hasUrl && (
                    <div className="rounded-lg border border-gold-200 bg-gold-50 px-3.5 py-2.5 text-xs text-navy-900">
                      Payment link ready to be added in Pages CMS (
                      <strong>Razorpay Payment Links</strong>).
                    </div>
                  )}
                </CardContent>

                <CardFooter className="flex flex-col gap-2.5 pt-2">
                  {hasUrl ? (
                    <>
                      <Button size="lg" className="w-full" asChild>
                        <a
                          href={item.razorpayUrl}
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
                          onClick={() =>
                            handleCopyUrl(item.id, item.razorpayUrl)
                          }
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
                    </>
                  ) : (
                    <Button variant="outline" size="lg" className="w-full" asChild>
                      <a
                        href={buildWhatsAppUrl(item.whatsappPrefill)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Request Payment Link on WhatsApp
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-8 text-center text-xs text-slate-500">
          Questions about an invoice or custom proposal? Message Samiir directly
          at{" "}
          <span className="font-semibold text-navy-900 tabular-nums">
            {siteSettings.whatsappDisplay}
          </span>
          .
        </div>
      </section>

      <EndToEndConversationBand
        title="Need Help Before Completing Payment?"
        contextTitle="Payments Page"
      />
    </div>
  );
}

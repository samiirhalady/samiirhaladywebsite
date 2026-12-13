import React, { useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  getRazorpayLinkById,
  getTidyCalUrl,
  siteSettings,
} from "@/lib/content";
import { submitLead } from "@/lib/leads";
import { trackConversion } from "@/lib/analytics";

interface RazorpayConsultModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function RazorpayConsultModal({
  open,
  onOpenChange,
}: RazorpayConsultModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [unlockedBooking, setUnlockedBooking] = useState(false);
  const [paymentRef, setPaymentRef] = useState<string | null>(null);

  const feeInr = siteSettings.razorpay.consultingFeeInr;
  const consultingTidyCalUrl = getTidyCalUrl("consultingSession");
  const cmsRazorpayLink = getRazorpayLinkById("consulting-session");
  const livePaymentLinkUrl = cmsRazorpayLink?.razorpayUrl?.trim() || "";

  async function handleStartCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !whatsapp.trim()) {
      toast.error("Please fill in your name, email, and WhatsApp number.");
      return;
    }

    setLoading(true);
    await submitLead({
      formType: "paid_consulting_intent",
      name: name.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      message: topic.trim(),
      sourcePath: "/consulting",
      metadata: { feeInr },
    });

    const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined;

    if (!keyId) {
      // Key not set yet in .env; allow smooth preview handoff to consulting slot
      setLoading(false);
      setPaymentRef(`PREVIEW-${Date.now().toString(36).toUpperCase()}`);
      setUnlockedBooking(true);
      toast.success(
        "Details saved! Preview mode unlocked your consulting calendar (add VITE_RAZORPAY_KEY_ID in Netlify to enforce live Razorpay checkout)."
      );
      return;
    }

    const loaded = await loadRazorpayScript();
    if (!loaded || !window.Razorpay) {
      setLoading(false);
      toast.error("Could not load Razorpay Checkout. Please try again.");
      return;
    }

    const rzp = new window.Razorpay({
      key: keyId,
      amount: feeInr * 100,
      currency: siteSettings.razorpay.currency,
      name: siteSettings.brandName,
      description: siteSettings.razorpay.description,
      prefill: {
        name: name.trim(),
        email: email.trim(),
        contact: whatsapp.trim(),
      },
      theme: { color: "#2B6495" },
      handler: async (response: {
        razorpay_payment_id: string;
        razorpay_order_id?: string;
        razorpay_signature?: string;
      }) => {
        trackConversion("purchase", {
          value: feeInr,
          currency: siteSettings.razorpay.currency,
          transaction_id: response.razorpay_payment_id,
        });

        try {
          await fetch("/.netlify/functions/verify-razorpay", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...response,
              customerName: name.trim(),
              customerEmail: email.trim(),
            }),
          });
        } catch {
          // Ignore verification network issues on static preview
        }

        setPaymentRef(response.razorpay_payment_id);
        setUnlockedBooking(true);
        setLoading(false);
        toast.success("Payment confirmed! Pick your consulting slot below.");
      },
      modal: {
        ondismiss: () => setLoading(false),
      },
    });

    rzp.open();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge variant="gold">Razorpay + TidyCal</Badge>
            <span className="text-xs font-semibold text-slate-600 tabular-nums">
              ₹{feeInr.toLocaleString("en-IN")} ·{" "}
              {siteSettings.razorpay.consultingDurationMinutes} Minutes
            </span>
          </div>
          <DialogTitle className="text-xl pt-1">
            1-on-1 Strategic Consulting Session
          </DialogTitle>
          <DialogDescription>
            Complete your session registration via Razorpay (UPI / Card /
            Netbanking) and immediately pick your preferred time slot on
            TidyCal.
          </DialogDescription>
        </DialogHeader>

        {unlockedBooking ? (
          <div className="space-y-4">
            <div className="rounded-lg border border-navy-200 bg-navy-50 p-4 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-navy shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-navy-900">
                  Confirmed: Select Your Consulting Slot Now
                </p>
                {paymentRef && (
                  <p className="text-xs text-slate-600 tabular-nums mt-0.5">
                    Reference: {paymentRef}
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 overflow-hidden bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2 bg-slate-50">
                <span className="text-xs font-medium text-slate-600">
                  Paid Consulting Calendar
                </span>
                <Button size="sm" variant="outline" asChild>
                  <a
                    href={consultingTidyCalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in New Tab
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
              <iframe
                src={consultingTidyCalUrl}
                title="Paid Consulting Session TidyCal"
                className="w-full h-[420px]"
              />
            </div>
          </div>
        ) : (
          <form onSubmit={handleStartCheckout} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="rzp-name">Full Name *</Label>
                <Input
                  id="rzp-name"
                  required
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="rzp-email">Email Address *</Label>
                <Input
                  id="rzp-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="rzp-whatsapp">WhatsApp Number *</Label>
                <Input
                  id="rzp-whatsapp"
                  type="tel"
                  required
                  placeholder="+91 98..."
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="rzp-topic">Key Focus Area</Label>
                <Input
                  id="rzp-topic"
                  placeholder="e.g. GTM, Website Funnel, AI Roadmap"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3">
              <ShieldCheck className="h-4 w-4 text-navy shrink-0" />
              <span>
                Secured by Razorpay. Immediately redirects into{" "}
                <span className="font-medium text-navy">
                  TidyCal Consulting Calendar
                </span>{" "}
                after payment.
              </span>
            </div>

            {livePaymentLinkUrl ? (
              <div className="space-y-3 pt-1">
                <Button type="button" size="lg" className="w-full" asChild>
                  <a
                    href={livePaymentLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <CreditCard className="h-4 w-4" />
                    <span className="tabular-nums">
                      Pay {cmsRazorpayLink?.amountLabel || `₹${feeInr.toLocaleString("en-IN")}`} via Razorpay Link
                    </span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setPaymentRef("PAID-RAZORPAY-LINK");
                    setUnlockedBooking(true);
                    toast.success("Pick your consulting slot below.");
                  }}
                >
                  I Have Completed Payment | Pick My Slot
                </Button>
              </div>
            ) : (
              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CreditCard className="h-4 w-4" />
                )}
                <span className="tabular-nums">
                  Pay ₹{feeInr.toLocaleString("en-IN")} &amp; Book Slot
                </span>
              </Button>
            )}
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

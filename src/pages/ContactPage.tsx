import React, { useState } from "react";
import { Calendar, CheckCircle2, Loader2 } from "lucide-react";
import { SocialLinks, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { toast } from "sonner";
import { services, siteSettings } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { submitLead } from "@/lib/leads";
import { useConversation } from "@/components/conversion/ConversationContext";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ContactPage() {
  const { openConversation } = useConversation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [interest, setInterest] = useState("gps-for-growth");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formLoadedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [sentRef, setSentRef] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || (!email.trim() && !whatsapp.trim())) {
      toast.error("Please enter your name and email or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    const res = await submitLead({
      formType: "contact_page",
      name: name.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      message: message.trim(),
      sourcePath: "/contact",
      metadata: { interest },
      honeypot,
      formLoadedAt,
    });
    setSubmitting(false);

    if (res.ok) {
      setSentRef(res.leadId);
      toast.success("Inquiry sent! Samiir will respond shortly.");
    }
  }

  return (
    <div className="bg-slate-50 py-14 sm:py-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
          <Badge variant="gold">Get Started</Badge>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-navy">
            Start a <span className="text-gold">Conversation</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Reach out directly for Marketing Strategy (Your GPS for Growth),
            24x7 Websites, AI Agents &amp; Automations, Custom AI Builds,
            Bespoke AI Training, or Product Demos.
          </p>

          <Card>
            <CardContent className="p-6 space-y-4">
              <div>
                <div className="text-xs font-bold uppercase text-slate-400">
                  Email
                </div>
                <div className="text-sm font-medium text-navy">
                  {siteSettings.email}
                </div>
              </div>
              <div className="flex flex-col gap-2.5 pt-2">
                <Button
                  onClick={() =>
                    openConversation({
                      defaultTab: "book",
                      tidycalKey: "generalInquiry",
                      contextTitle: "Contact Page",
                    })
                  }
                >
                  <Calendar className="h-4 w-4" />
                  Book Free 30-Min Discovery Call
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    openConversation({
                      defaultTab: "whatsapp",
                      contextTitle: "Contact Page",
                    })
                  }
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </Button>
              </div>
              <div className="pt-2 border-t border-slate-200 space-y-2">
                <div className="text-xs font-bold uppercase text-slate-400">
                  Social Profiles
                </div>
                <SocialLinks variant="light" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <Card>
            <CardHeader>
              <CardTitle>Send an Inquiry</CardTitle>
            </CardHeader>
            <CardContent>
              {sentRef ? (
                <div className="rounded-lg border border-navy-200 bg-navy-50 p-6 text-center space-y-3">
                  <CheckCircle2 className="h-10 w-10 text-navy mx-auto" />
                  <h3 className="font-heading font-bold text-navy text-lg">
                    Thank You, {name}!
                  </h3>
                  <p className="text-sm text-slate-600">
                    Your inquiry is logged (Ref:{" "}
                    <span className="font-semibold tabular-nums">
                      {sentRef}
                    </span>
                    ). Want an instant reply? Ping on WhatsApp anytime.
                  </p>
                  <Button variant="outline" asChild>
                    <a
                      href={buildWhatsAppUrl(
                        `Hi Samiir, I submitted an inquiry on samiirhalady.com (Ref: ${sentRef}) regarding ${interest}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Continue on WhatsApp
                    </a>
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="c-company-url">Company Website URL</label>
                    <input
                      id="c-company-url"
                      name="company_website_url"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="c-name">Full Name *</Label>
                    <Input
                      id="c-name"
                      required
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="c-email">Email Address *</Label>
                      <Input
                        id="c-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="c-whatsapp">WhatsApp Number</Label>
                      <Input
                        id="c-whatsapp"
                        type="tel"
                        placeholder="+91 98..."
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Primary Area of Interest</Label>
                    <Select value={interest} onValueChange={setInterest}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((s) => (
                          <SelectItem key={s.slug} value={s.slug}>
                            {s.title}
                          </SelectItem>
                        ))}
                        <SelectItem value="products">
                          Product Demo / Beta Testing
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="c-msg">How can Samiir help?</Label>
                    <Textarea
                      id="c-msg"
                      placeholder="Share your business goal, website URL, or AI requirement..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    Send Inquiry
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

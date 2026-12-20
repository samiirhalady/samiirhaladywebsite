import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  Package,
  ShieldAlert,
  Users,
  Video,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { getTidyCalUrl, siteSettings, TidyCalKey } from "@/lib/content";
import { buildWhatsAppUrl, getContextualWhatsAppMessage } from "@/lib/whatsapp";
import { submitLead } from "@/lib/leads";
import {
  ConversationTab,
  useConversation,
} from "@/components/conversion/ConversationContext";

type WhatsAppIntent = "business" | "product" | "networking" | "careers_vendor";

const BOOKING_PRESETS: Array<{ key: TidyCalKey; label: string }> = [
  { key: "generalInquiry", label: "30-Min Discovery Call" },
  { key: "quickCall", label: "15-Min Quick Call" },
  { key: "reviewMitraDemo", label: "15-Min ReviewMitra Demo" },
  { key: "followUpCall", label: "60-Min Follow-Up Call" },
  { key: "networkingOneToOne", label: "Networking 1-to-1" },
];

export function ConversationDialog() {
  const { isOpen, options, closeConversation } = useConversation();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState<ConversationTab>("book");
  const [selectedTidyCal, setSelectedTidyCal] =
    useState<TidyCalKey>("generalInquiry");

  // Async 2-Min Voice / Video Review form state
  const [name, setName] = useState("");
  const [reviewEmail, setReviewEmail] = useState("");
  const [reviewWhatsapp, setReviewWhatsapp] = useState("");
  const [websiteOrTopic, setWebsiteOrTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  // 10-Second WhatsApp Smart Gate state
  const [waIntent, setWaIntent] = useState<WhatsAppIntent | null>(null);
  const [waName, setWaName] = useState("");
  const [waBusiness, setWaBusiness] = useState("");
  const [waProduct, setWaProduct] = useState<
    "ReviewMitra" | "Vedic Timing" | "Other Product"
  >("ReviewMitra");
  const [waGoal, setWaGoal] = useState("");
  const [waUnlockedUrl, setWaUnlockedUrl] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [formLoadedAt, setFormLoadedAt] = useState(() => Date.now());

  useEffect(() => {
    if (isOpen) {
      setActiveTab(options.defaultTab ?? "book");
      setSelectedTidyCal(options.tidycalKey ?? "generalInquiry");
      setSubmittedLeadId(null);
      setWaUnlockedUrl(null);
      setHoneypot("");
      setFormLoadedAt(Date.now());
      setWaGoal(
        options.whatsappPrefill || getContextualWhatsAppMessage(location.pathname)
      );
      if (options.tidycalKey === "networkingOneToOne") {
        setWaIntent("networking");
      } else if (options.tidycalKey === "reviewMitraDemo") {
        setWaIntent("product");
        setWaProduct("ReviewMitra");
      } else {
        setWaIntent(null);
      }
    }
  }, [isOpen, options, location.pathname]);

  const tidycalUrl = getTidyCalUrl(selectedTidyCal);
  const whatsappMessage =
    options.whatsappPrefill || getContextualWhatsAppMessage(location.pathname);

  function handleWhatsAppGateSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!waIntent || waIntent === "careers_vendor") return;

    if (!waName.trim()) {
      toast.error("Please enter your name before opening WhatsApp.");
      return;
    }

    if ((waIntent === "business" || waIntent === "networking") && !waBusiness.trim()) {
      toast.error(
        waIntent === "networking"
          ? "Please mention your networking group or business name."
          : "Please enter your business name or website."
      );
      return;
    }

    const cleanName = waName.trim();
    const cleanBusiness = waBusiness.trim();
    const cleanGoal = waGoal.trim() || whatsappMessage;

    let composedMessage = "";
    if (waIntent === "business") {
      composedMessage = `Hi Samiir, I'm ${cleanName} from ${cleanBusiness}. ${cleanGoal}`;
    } else if (waIntent === "product") {
      composedMessage = `Hi Samiir, I'm ${cleanName}${
        cleanBusiness ? ` from ${cleanBusiness}` : ""
      } inquiring about ${waProduct}. ${cleanGoal}`;
    } else {
      composedMessage = `Hi Samiir, I'm ${cleanName} from ${cleanBusiness} connecting for a networking 1-to-1. ${cleanGoal}`;
    }

    void submitLead({
      formType: "whatsapp_smart_gate",
      name: cleanName,
      website: cleanBusiness,
      message: composedMessage,
      sourcePath: location.pathname,
      metadata: {
        intent: waIntent,
        product: waIntent === "product" ? waProduct : undefined,
        contextTitle: options.contextTitle || "General Site",
      },
      honeypot,
      formLoadedAt,
    });

    const url = buildWhatsAppUrl(composedMessage);
    setWaUnlockedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your context pre-filled.");
  }

  async function handleAsyncReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = reviewEmail.trim();
    if (!cleanName || !cleanEmail || !cleanEmail.includes("@")) {
      toast.error(
        "Please enter your name and a valid email address so Samiir can reply by email."
      );
      return;
    }

    setSubmitting(true);
    const res = await submitLead({
      formType: "async_2min_review",
      name: cleanName,
      email: cleanEmail,
      whatsapp: reviewWhatsapp.trim() || undefined,
      website: websiteOrTopic.trim(),
      message: notes.trim() || `Requested 2-min review from ${location.pathname}`,
      sourcePath: location.pathname,
      metadata: {
        contextTitle: options.contextTitle || "General Site",
      },
      honeypot,
      formLoadedAt,
    });
    setSubmitting(false);

    if (res.ok) {
      setSubmittedLeadId(res.leadId);
      toast.success("Request received! Samiir will email your 2-minute review.");
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeConversation()}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge variant="gold">Start a Conversation</Badge>
            {options.contextTitle && (
              <span className="text-xs font-medium text-slate-500">
                {options.contextTitle}
              </span>
            )}
          </div>
          <DialogTitle className="text-xl pt-1">
            Choose the Easiest Way to Connect With Samiir
          </DialogTitle>
          <DialogDescription>
            Book a live TidyCal slot, request a personalized 2-minute video/voice
            review, or start an instant WhatsApp conversation.
          </DialogDescription>
        </DialogHeader>

        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as ConversationTab)}
        >
          <TabsList className="grid w-full grid-cols-3 h-auto">
            <TabsTrigger value="book" className="gap-1.5 py-2">
              <Calendar className="h-4 w-4" />
              <span className="hidden sm:inline">Book Live Call</span>
              <span className="sm:hidden">Book Call</span>
            </TabsTrigger>
            <TabsTrigger value="review" className="gap-1.5 py-2">
              <Video className="h-4 w-4" />
              <span className="hidden sm:inline">2-Min Video Review</span>
              <span className="sm:hidden">2-Min Review</span>
            </TabsTrigger>
            <TabsTrigger value="whatsapp" className="gap-1.5 py-2">
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="book" className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {BOOKING_PRESETS.map((preset) => (
                <Button
                  key={preset.key}
                  type="button"
                  size="sm"
                  variant={selectedTidyCal === preset.key ? "default" : "outline"}
                  onClick={() => setSelectedTidyCal(preset.key)}
                >
                  {preset.label}
                </Button>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
                <span className="text-xs font-medium text-slate-600 truncate">
                  TidyCal · {tidycalUrl}
                </span>
                <Button size="sm" variant="outline" asChild>
                  <a href={tidycalUrl} target="_blank" rel="noopener noreferrer">
                    Open Full Calendar
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
              <iframe
                key={tidycalUrl}
                src={tidycalUrl}
                title="TidyCal Scheduling"
                className="w-full h-[430px] bg-white"
              />
            </div>
          </TabsContent>

          <TabsContent value="review">
            {submittedLeadId ? (
              <div className="rounded-xl border border-navy-200 bg-navy-50 p-6 text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 text-navy mx-auto" />
                <h4 className="font-heading font-bold text-navy-900 text-lg">
                  Your 2-Minute Review Request is Logged
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Reference ID:{" "}
                  <span className="font-semibold tabular-nums">
                    {submittedLeadId}
                  </span>
                  . Samiir reviews submissions personally and will email your
                  2-minute voice or video review to{" "}
                  <span className="font-semibold text-navy-900">
                    {reviewEmail}
                  </span>
                  .
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <Button
                    type="button"
                    variant="default"
                    onClick={() => setActiveTab("book")}
                  >
                    <Calendar className="h-4 w-4" />
                    Book a Live Call Instead
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSubmittedLeadId(null)}
                  >
                    Submit Another Note
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleAsyncReviewSubmit} className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="async-company-url">Company Website URL</label>
                  <input
                    id="async-company-url"
                    name="company_website_url"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
                <div className="rounded-lg bg-gold-50 border border-gold-200 p-3 text-xs text-slate-700">
                  Not ready for a live meeting yet? Share your email, website,
                  or main bottleneck and Samiir will email you a personal
                  2-minute voice or video review.
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="async-name">Your Name *</Label>
                    <Input
                      id="async-name"
                      required
                      placeholder="e.g. Rajesh Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="async-email">Email Address *</Label>
                    <Input
                      id="async-email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={reviewEmail}
                      onChange={(e) => setReviewEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="async-website">
                      Website URL or Product / Topic
                    </Label>
                    <Input
                      id="async-website"
                      placeholder="https://yourbusiness.com"
                      value={websiteOrTopic}
                      onChange={(e) => setWebsiteOrTopic(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="async-whatsapp">
                      WhatsApp Number (Optional)
                    </Label>
                    <Input
                      id="async-whatsapp"
                      type="tel"
                      placeholder="+91 98..."
                      value={reviewWhatsapp}
                      onChange={(e) => setReviewWhatsapp(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="async-notes">
                    What outcome or bottleneck should Samiir review?
                  </Label>
                  <Textarea
                    id="async-notes"
                    placeholder="e.g. Need better inquiries from our website, or want to automate WhatsApp lead follow-up..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  Send Me a 2-Minute Voice / Video Review
                </Button>
              </form>
            )}
          </TabsContent>

          <TabsContent value="whatsapp" className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-4">
              <div>
                <h4 className="font-heading font-bold text-navy-900 text-base">
                  Quick Check Before Opening WhatsApp
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  WhatsApp is reserved for business inquiries and product demos
                  so Samiir can reply personally.
                </p>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setWaIntent("business");
                    setWaUnlockedUrl(null);
                  }}
                  className={`text-left rounded-lg border p-3 transition-all ${
                    waIntent === "business"
                      ? "border-navy bg-navy-50 ring-1 ring-navy"
                      : "border-slate-200 bg-white hover:border-navy/40"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <Building2 className="h-4 w-4 text-navy shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-navy-900">
                        Grow My Business
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        Strategy, Website, AI Agents, Custom Builds, or Training
                      </div>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setWaIntent("product");
                    setWaUnlockedUrl(null);
                  }}
                  className={`text-left rounded-lg border p-3 transition-all ${
                    waIntent === "product"
                      ? "border-navy bg-navy-50 ring-1 ring-navy"
                      : "border-slate-200 bg-white hover:border-navy/40"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <Package className="h-4 w-4 text-navy shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-navy-900">
                        Product Demo / Support
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        ReviewMitra, Vedic Timing, or AI Labs
                      </div>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setWaIntent("networking");
                    setWaUnlockedUrl(null);
                  }}
                  className={`text-left rounded-lg border p-3 transition-all ${
                    waIntent === "networking"
                      ? "border-navy bg-navy-50 ring-1 ring-navy"
                      : "border-slate-200 bg-white hover:border-navy/40"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <Users className="h-4 w-4 text-navy shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-navy-900">
                        Business Networking (1-to-1)
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        Chapter colleagues &amp; referral partners
                      </div>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setWaIntent("careers_vendor");
                    setWaUnlockedUrl(null);
                  }}
                  className={`text-left rounded-lg border p-3 transition-all ${
                    waIntent === "careers_vendor"
                      ? "border-gold bg-gold-50 ring-1 ring-gold"
                      : "border-slate-200 bg-white hover:border-navy/40"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <Briefcase className="h-4 w-4 text-gold-700 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-navy-900">
                        Jobs, Internships, or Vendor Pitches
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        Hiring, agency services, or collaborations
                      </div>
                    </div>
                  </div>
                </button>
              </div>

              {waIntent === "careers_vendor" && (
                <div className="rounded-xl border border-gold-300 bg-gold-50 p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="h-5 w-5 text-gold-700 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h5 className="font-heading text-sm font-bold text-navy-900">
                        Please Use Email for Careers &amp; Vendor Proposals
                      </h5>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        WhatsApp is strictly reserved for client inquiries and
                        product demos. Job applications, internship requests,
                        and agency or vendor pitches sent on WhatsApp are not
                        reviewed.
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={`mailto:${siteSettings.email}?subject=Career%20or%20Vendor%20Inquiry`}
                    >
                      <Mail className="h-4 w-4 text-navy" />
                      Email {siteSettings.email}
                    </a>
                  </Button>
                </div>
              )}

              {(waIntent === "business" ||
                waIntent === "product" ||
                waIntent === "networking") && (
                <form
                  onSubmit={handleWhatsAppGateSubmit}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-3"
                >
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="wa-company-url">Company Website URL</label>
                    <input
                      id="wa-company-url"
                      name="company_website_url"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  {waIntent === "product" && (
                    <div className="space-y-1.5">
                      <Label>Which Product Are You Asking About?</Label>
                      <div className="flex flex-wrap gap-2">
                        {(
                          ["ReviewMitra", "Vedic Timing", "Other Product"] as const
                        ).map((prod) => (
                          <Button
                            key={prod}
                            type="button"
                            size="sm"
                            variant={waProduct === prod ? "default" : "outline"}
                            onClick={() => setWaProduct(prod)}
                          >
                            {prod}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <Label htmlFor="wa-name">Your Name *</Label>
                      <Input
                        id="wa-name"
                        required
                        placeholder="e.g. Rajesh Sharma"
                        value={waName}
                        onChange={(e) => setWaName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="wa-business">
                        {waIntent === "networking"
                          ? "Networking Group or Chapter *"
                          : waIntent === "product"
                          ? "Business or Website (Optional)"
                          : "Business Name or Website *"}
                      </Label>
                      <Input
                        id="wa-business"
                        required={waIntent !== "product"}
                        placeholder={
                          waIntent === "networking"
                            ? "e.g. BNI Chapter / Your Business"
                            : "e.g. Apex Dental or apexdental.in"
                        }
                        value={waBusiness}
                        onChange={(e) => setWaBusiness(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="wa-goal">Quick Context</Label>
                    <Textarea
                      id="wa-goal"
                      rows={2}
                      value={waGoal}
                      onChange={(e) => setWaGoal(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <Button type="submit" size="lg" className="w-full">
                      <WhatsAppIcon className="h-4 w-4" />
                      Continue to WhatsApp
                    </Button>
                    {waIntent === "networking" && (
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        className="w-full sm:w-auto shrink-0"
                        onClick={() => {
                          setSelectedTidyCal("networkingOneToOne");
                          setActiveTab("book");
                        }}
                      >
                        <Calendar className="h-4 w-4 text-navy" />
                        Book 1-to-1 on TidyCal Instead
                      </Button>
                    )}
                    {waIntent === "product" && (
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        className="w-full sm:w-auto shrink-0"
                        onClick={() => {
                          setSelectedTidyCal(
                            waProduct === "ReviewMitra"
                              ? "reviewMitraDemo"
                              : "quickCall"
                          );
                          setActiveTab("book");
                        }}
                      >
                        <Calendar className="h-4 w-4 text-navy" />
                        Book 15-Min Demo on TidyCal
                      </Button>
                    )}
                  </div>

                  {waUnlockedUrl && (
                    <div className="rounded-lg border border-navy-200 bg-navy-50 px-3 py-2 text-xs text-navy-900 text-center">
                      <a
                        href={waUnlockedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline hover:text-navy"
                      >
                        Didn&apos;t open automatically? Tap here to launch WhatsApp
                      </a>
                    </div>
                  )}
                </form>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

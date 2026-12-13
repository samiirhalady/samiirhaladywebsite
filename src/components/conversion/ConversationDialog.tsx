import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Calendar,
  ExternalLink,
  Loader2,
  Video,
  CheckCircle2,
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
  const [contact, setContact] = useState("");
  const [websiteOrTopic, setWebsiteOrTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(options.defaultTab ?? "book");
      setSelectedTidyCal(options.tidycalKey ?? "generalInquiry");
      setSubmittedLeadId(null);
    }
  }, [isOpen, options]);

  const tidycalUrl = getTidyCalUrl(selectedTidyCal);
  const whatsappMessage =
    options.whatsappPrefill || getContextualWhatsAppMessage(location.pathname);
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  async function handleAsyncReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      toast.error("Please enter your name and WhatsApp or email.");
      return;
    }

    setSubmitting(true);
    const isEmail = contact.includes("@");
    const res = await submitLead({
      formType: "async_2min_review",
      name: name.trim(),
      email: isEmail ? contact.trim() : undefined,
      whatsapp: isEmail ? undefined : contact.trim(),
      website: websiteOrTopic.trim(),
      message: notes.trim() || `Requested 2-min review from ${location.pathname}`,
      sourcePath: location.pathname,
      metadata: {
        contextTitle: options.contextTitle || "General Site",
      },
    });
    setSubmitting(false);

    if (res.ok) {
      setSubmittedLeadId(res.leadId);
      toast.success("Request received! Samiir will send your 2-minute review.");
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
                  . Samiir reviews submissions personally and sends back a
                  focused voice or screen-share review.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <Button variant="default" asChild>
                    <a
                      href={buildWhatsAppUrl(
                        `Hi Samiir, I just requested a 2-minute review (Ref: ${submittedLeadId}) for ${
                          websiteOrTopic || "my business"
                        }.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Ping Samiir on WhatsApp Now
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setSubmittedLeadId(null)}
                  >
                    Submit Another Note
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleAsyncReviewSubmit} className="space-y-4">
                <div className="rounded-lg bg-gold-50 border border-gold-200 p-3 text-xs text-slate-700">
                  Not ready for a live meeting yet? Share your website or main
                  bottleneck and receive a custom 2-minute Loom video or
                  WhatsApp voice note from Samiir.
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
                    <Label htmlFor="async-contact">
                      WhatsApp Number or Email *
                    </Label>
                    <Input
                      id="async-contact"
                      required
                      placeholder="+91 98... or name@company.com"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                    />
                  </div>
                </div>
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
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-heading font-bold text-navy">
                    Direct WhatsApp Conversation
                  </h4>
                  <p className="text-sm text-slate-600 mt-1">
                    Connected directly to{" "}
                    <span className="font-semibold text-navy tabular-nums">
                      {siteSettings.whatsappDisplay}
                    </span>
                    . Your current page context is pre-filled so you don&apos;t
                    have to explain from scratch.
                  </p>
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-sm text-slate-700">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-400 block mb-1">
                  Pre-filled Message Preview
                </span>
                &ldquo;{whatsappMessage}&rdquo;
              </div>
              <Button variant="default" size="lg" className="w-full" asChild>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-4 w-4" />
                  Open WhatsApp Chat Now
                </a>
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

import React, { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Loader2,
  Mail,
  MousePointerClick,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { submitLead } from "@/lib/leads";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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

type LeadMagnetType = "interactive" | "gated_document";

interface PromptBuilderFormProps {
  masterclassSlug: string;
  masterclassTitle: string;
  partnerName?: string;
}

const STYLE_PRESETS: Record<string, string> = {
  "trust-blue-gold":
    "Clean light mode with white cards, pale gray background (#F8FAFC), Trust Blue (#2B6495), and Warm Gold (#B39252) accents",
  "fresh-green-white":
    "Clean light mode with white cards, soft mint-tinted background, Deep Forest Green (#1F6E33), and Warm Amber accents",
  "warm-festive":
    "Clean light mode with crisp white cards, warm cream accents, Saffron/Orange (#E86A17), and Rich Indigo (#0D2448)",
  "calm-minimal":
    "Clean airy light mode with generous whitespace, soft slate background, Deep Teal (#0F766E), and muted neutral accents",
  "bold-modern":
    "Clean crisp light mode with high-contrast Navy (#0F1722), Electric Blue (#2563EB), and crisp Red (#DC2626) underline accents",
};

const STYLE_LABELS: Record<string, string> = {
  "trust-blue-gold": "Trust Blue & Gold (Consulting / B2B)",
  "fresh-green-white": "Fresh Green & White (Health / Growth / NGO)",
  "warm-festive": "Warm Orange & Indigo (Retail / Food / Lifestyle)",
  "calm-minimal": "Calm Teal & Minimal (Wellness / Clinics / Healing)",
  "bold-modern": "Bold Navy & Red Accent (Tech / Training / Media)",
};

const TONE_OPTIONS = [
  "Professional & Trustworthy",
  "Warm & Friendly",
  "Calm & Caring",
  "Bold & Direct",
];

function buildAntigravityPrompt(data: {
  name: string;
  brandName: string;
  lineOfBusiness: string;
  tagline: string;
  logoInput: string;
  styleKey: string;
  customColors: string;
  targetAudience: string;
  locationServed: string;
  topProblem: string;
  tone: string;
  proof: string;
  leadMagnetType: LeadMagnetType;
  leadMagnetTitle: string;
  leadMagnetOutcome: string;
  leadDestination: string;
  topOffers: string;
  commonDoubt: string;
  websiteOrSocial: string;
  masterclassTitle: string;
}): string {
  const colorDirection = data.customColors.trim()
    ? `${STYLE_PRESETS[data.styleKey]} (also use my brand colors: ${data.customColors.trim()})`
    : STYLE_PRESETS[data.styleKey];

  const logoDirection = data.logoInput.trim()
    ? `Use my brand logo from this URL: ${data.logoInput.trim()} (if unavailable locally, look for logo.png in the project folder).`
    : `Look for a logo file named logo.png in this project folder and display it cleanly in the top-left header. If logo.png is missing, render a crisp text-based logo for "${data.brandName}".`;

  const magnetBlock =
    data.leadMagnetType === "interactive"
      ? `Lead Magnet Format: INTERACTIVE TOOL (no backend needed, runs right in the browser).
- Build a simple, friendly interactive self-check, 5-question quiz, or instant calculator titled "${
          data.leadMagnetTitle.trim() || `Quick ${data.lineOfBusiness} Self-Check`
        }".
- What the visitor gets at the end: ${
          data.leadMagnetOutcome.trim() ||
          "A clear personalized score/result with 3 practical next steps."
        }
- After showing the result, ask for their Name and Email/WhatsApp so they can send their result directly to me (${data.leadDestination}).`
      : `Lead Magnet Format: GATED DOCUMENT (lead-capture form + downloadable/emailed checklist or guide).
- Create a clean gated lead magnet section titled "${
          data.leadMagnetTitle.trim() || `Free ${data.lineOfBusiness} Starter Guide & Checklist`
        }".
- Also generate a printable, ready-to-save HTML guide file (lead-magnet.html) containing the full practical checklist/guide so I can email or share it with leads.
- What the visitor learns: ${
          data.leadMagnetOutcome.trim() ||
          "Actionable, jargon-free tips they can apply immediately."
        }
- Gate it with a simple Name, Email, and WhatsApp form that confirms submission and includes a clear button to contact me directly (${data.leadDestination}).`;

  return `You are an expert conversion web designer and marketing copywriter.
Build a complete, mobile-friendly, single-page Landing Page with a working Lead Magnet for my business, created during the "${data.masterclassTitle}" hands-on masterclass.

=== 1. BRAND IDENTITY ===
- Founder / Contact Name: ${data.name}
- Brand / Business Name: ${data.brandName}
- Line of Business: ${data.lineOfBusiness}
- Tagline: ${data.tagline || "Not provided yet, please suggest a short memorable tagline"}
- Logo: ${logoDirection}
- Visual Design Style: ${colorDirection}
- Keep the background light and easy to read (no heavy dark/black sections).
- Also look for hero.jpg in this folder for my portrait or main visual (use a tasteful clean placeholder layout if missing).

=== 2. TARGET AUDIENCE & MESSAGE ===
- Ideal Customer / Audience: ${data.targetAudience}
- Location / Market Served: ${data.locationServed || "India / Online"}
- Biggest Problem They Face: ${data.topProblem}
- Tone of Voice: ${data.tone} (use plain, everyday language; explain any technical terms simply; avoid long dashes)
- Credibility / Proof Line: ${data.proof || "Highlight our practical, customer-first approach"}

=== 3. LEAD MAGNET ===
${magnetBlock}

=== 4. CORE OFFERINGS & CALL TO ACTION ===
- Top Services / Products:
${data.topOffers}
- Common Customer Doubt to Answer in FAQ: ${data.commonDoubt || "Include 3 helpful, plain-English FAQs relevant to my audience."}
- Primary Call to Action Destination (WhatsApp / Email / Booking Link): ${data.leadDestination}
- Existing Website / Social Links: ${data.websiteOrSocial || "None provided"}

=== 5. PAGE STRUCTURE TO BUILD ===
1. Clean sticky top bar with logo, brand name, and one primary button linking to ${data.leadDestination}.
2. Hero section: bold clear headline, short subtitle, key benefits, primary button, and optional hero.jpg photo card.
3. Problem vs. Solution section speaking directly to my ideal audience.
4. Highlighted Lead Magnet section built strictly as specified in Section 3 above.
5. Top 3 Offerings cards with crisp icons and clean spacing.
6. Proof / Trust strip plus 3 helpful FAQs (including my common customer doubt).
7. Clean closing Call-to-Action section and simple footer with my contact details.

=== 6. TECHNICAL REQUIREMENTS ===
- Build with clean HTML, CSS (or Tailwind CDN), and vanilla JavaScript inside index.html so it opens instantly in any browser with zero server setup.
- Make sure there are ZERO overlapping elements or horizontal scrollbars on mobile (375px wide).
- After creating the files, explain in simple non-technical English how I can preview it and share it with customers.`;
}

export function PromptBuilderForm({
  masterclassSlug,
  masterclassTitle,
  partnerName,
}: PromptBuilderFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brandName, setBrandName] = useState("");
  const [lineOfBusiness, setLineOfBusiness] = useState("");
  const [tagline, setTagline] = useState("");
  const [logoInput, setLogoInput] = useState("");
  const [styleKey, setStyleKey] = useState("trust-blue-gold");
  const [customColors, setCustomColors] = useState("");

  const [targetAudience, setTargetAudience] = useState("");
  const [locationServed, setLocationServed] = useState("");
  const [topProblem, setTopProblem] = useState("");
  const [tone, setTone] = useState(TONE_OPTIONS[0]);
  const [proof, setProof] = useState("");

  const [leadMagnetType, setLeadMagnetType] =
    useState<LeadMagnetType>("interactive");
  const [leadMagnetTitle, setLeadMagnetTitle] = useState("");
  const [leadMagnetOutcome, setLeadMagnetOutcome] = useState("");
  const [leadDestination, setLeadDestination] = useState("");

  const [topOffers, setTopOffers] = useState("");
  const [commonDoubt, setCommonDoubt] = useState("");
  const [websiteOrSocial, setWebsiteOrSocial] = useState("");

  // Anti-spam fields
  const [honeypot, setHoneypot] = useState("");
  const [formLoadedAt] = useState(() => Date.now());

  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (
      !name.trim() ||
      !email.trim() ||
      !email.includes("@") ||
      !brandName.trim() ||
      !lineOfBusiness.trim() ||
      !targetAudience.trim() ||
      !topProblem.trim() ||
      !leadDestination.trim() ||
      !topOffers.trim()
    ) {
      toast.error(
        "Please complete all required fields marked with * so your prompt is ready to use."
      );
      return;
    }

    const prompt = buildAntigravityPrompt({
      name: name.trim(),
      brandName: brandName.trim(),
      lineOfBusiness: lineOfBusiness.trim(),
      tagline: tagline.trim(),
      logoInput: logoInput.trim(),
      styleKey,
      customColors: customColors.trim(),
      targetAudience: targetAudience.trim(),
      locationServed: locationServed.trim(),
      topProblem: topProblem.trim(),
      tone,
      proof: proof.trim(),
      leadMagnetType,
      leadMagnetTitle: leadMagnetTitle.trim(),
      leadMagnetOutcome: leadMagnetOutcome.trim(),
      leadDestination: leadDestination.trim(),
      topOffers: topOffers.trim(),
      commonDoubt: commonDoubt.trim(),
      websiteOrSocial: websiteOrSocial.trim(),
      masterclassTitle,
    });

    setSubmitting(true);
    const res = await submitLead({
      formType: "masterclass_prompt_builder",
      name: name.trim(),
      email: email.trim(),
      whatsapp: leadDestination.trim(),
      website: websiteOrSocial.trim() || logoInput.trim(),
      message: `${brandName.trim()} | ${lineOfBusiness.trim()} | Lead Magnet: ${leadMagnetType}`,
      sourcePath: `/masterclasses/${masterclassSlug}`,
      metadata: {
        masterclassSlug,
        masterclassTitle,
        partnerName: partnerName || "",
        brandName: brandName.trim(),
        lineOfBusiness: lineOfBusiness.trim(),
        leadMagnetType,
        leadMagnetTitle: leadMagnetTitle.trim(),
        generatedPrompt: prompt,
      },
      honeypot,
      formLoadedAt,
    });
    setSubmitting(false);

    if (res.ok) {
      setGeneratedPrompt(prompt);
      setSubmittedRef(res.leadId);
      toast.success(
        "Your personalized Google Antigravity prompt is ready and has been emailed to you!"
      );
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      toast.success("Prompt copied! Paste it into Google Antigravity.");
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy automatically. Please select and copy the text.");
    }
  }

  if (submittedRef && generatedPrompt) {
    return (
      <Card className="border-t-4 border-t-navy bg-white shadow-sm">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">Ready for Google Antigravity</Badge>
            <Badge variant="goldSolid" className="tabular-nums">
              Ref: {submittedRef}
            </Badge>
          </div>
          <CardTitle className="text-2xl text-navy flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-navy shrink-0" />
            Your Custom Master Prompt Is Ready!
          </CardTitle>
          <CardDescription className="text-slate-600 leading-relaxed">
            A copy has been emailed to <strong>{email}</strong> from{" "}
            <strong>samiir@samiirhalady.com</strong>. You can also copy it
            directly right here and paste it into Google Antigravity now.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-700 inline-flex items-center gap-1.5">
              <Mail className="h-4 w-4" />
              Paste Into Your Empty MyWebsite Folder in Google Antigravity
            </span>
            <Button size="sm" onClick={handleCopy}>
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copied ? "Copied!" : "Copy Prompt"}
            </Button>
          </div>
          <pre className="max-h-[420px] overflow-y-auto rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-navy-900 whitespace-pre-wrap break-words font-mono">
            {generatedPrompt}
          </pre>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSubmittedRef(null);
                setGeneratedPrompt("");
              }}
            >
              Edit Details &amp; Regenerate
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Hidden Honeypot Anti-Spam Trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="mc-company-url">Company Website URL</label>
        <input
          id="mc-company-url"
          name="company_website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Card 1: About You & Your Brand */}
      <Card className="border-t-4 border-t-navy bg-white">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <Badge variant="default" className="tabular-nums">
              1 of 4
            </Badge>
            <CardTitle className="text-lg text-navy">
              About You &amp; Your Brand
            </CardTitle>
          </div>
          <CardDescription>
            Basic details so your landing page looks and feels uniquely yours.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="mc-name">Your Full Name *</Label>
            <Input
              id="mc-name"
              required
              placeholder="e.g. Rajesh Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mc-email">
              Email Address * (prompt sent here)
            </Label>
            <Input
              id="mc-email"
              type="email"
              required
              placeholder="you@business.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mc-brand">Brand / Business Name *</Label>
            <Input
              id="mc-brand"
              required
              placeholder="e.g. SmileCare Dental Studio"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mc-lob">Line of Business *</Label>
            <Input
              id="mc-lob"
              required
              placeholder="e.g. Dentist, CA, Jeweller, Soft Skills Trainer"
              value={lineOfBusiness}
              onChange={(e) => setLineOfBusiness(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mc-tagline">Tagline (Optional)</Label>
            <Input
              id="mc-tagline"
              placeholder="e.g. Pain-Free, Honest Dental Care"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mc-logo">
              Brand Logo Link (or drop logo.png in folder)
            </Label>
            <Input
              id="mc-logo"
              placeholder="Optional URL (https://...) or leave blank"
              value={logoInput}
              onChange={(e) => setLogoInput(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Preferred Page Look / Vibe</Label>
            <Select value={styleKey} onValueChange={setStyleKey}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(STYLE_LABELS).map(([k, label]) => (
                  <SelectItem key={k} value={k}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mc-colors">Specific Brand Colors (Optional)</Label>
            <Input
              id="mc-colors"
              placeholder="e.g. Maroon and Gold, or #2B6495"
              value={customColors}
              onChange={(e) => setCustomColors(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Card 2: Your Audience & Message */}
      <Card className="border-t-4 border-t-gold bg-white">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <Badge variant="goldSolid" className="tabular-nums">
              2 of 4
            </Badge>
            <CardTitle className="text-lg text-navy">
              Your Audience &amp; Message
            </CardTitle>
          </div>
          <CardDescription>
            Who you want to reach and why they should trust you.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="mc-audience">Target Audience Details *</Label>
            <Input
              id="mc-audience"
              required
              placeholder="e.g. Working parents and seniors in South Mumbai looking for reliable family dental care"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mc-location">City / Market Served</Label>
            <Input
              id="mc-location"
              placeholder="e.g. Mumbai, Pan-India, Global Export"
              value={locationServed}
              onChange={(e) => setLocationServed(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Tone of Voice</Label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TONE_OPTIONS.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="mc-problem">
              Biggest Problem Your Ideal Customer Faces *
            </Label>
            <Input
              id="mc-problem"
              required
              placeholder="e.g. Confused by hidden costs, scared of painful procedures, or wasting time on guesswork"
              value={topProblem}
              onChange={(e) => setTopProblem(e.target.value)}
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="mc-proof">
              1-Line Proof or Experience (Optional)
            </Label>
            <Input
              id="mc-proof"
              placeholder="e.g. 15+ years experience, 1,200+ happy clients, or award winner"
              value={proof}
              onChange={(e) => setProof(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Card 3: Your Lead Magnet */}
      <Card className="border-t-4 border-t-navy bg-white">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <Badge variant="default" className="tabular-nums">
              3 of 4
            </Badge>
            <CardTitle className="text-lg text-navy">
              Your Lead Magnet Choice
            </CardTitle>
          </div>
          <CardDescription>
            Pick whether you want an interactive tool or a downloadable gated
            guide on your landing page.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setLeadMagnetType("interactive")}
              className={`rounded-xl border p-4 text-left transition-all ${
                leadMagnetType === "interactive"
                  ? "border-navy bg-navy-50 ring-2 ring-navy/20"
                  : "border-slate-200 bg-white hover:border-navy/40"
              }`}
            >
              <div className="flex items-center gap-2 font-heading text-sm font-bold text-navy">
                <MousePointerClick className="h-4 w-4 text-navy" />
                Interactive Lead Magnet
              </div>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Quick 5-question quiz, self-check scorecard, or simple instant
                calculator right on the page.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setLeadMagnetType("gated_document")}
              className={`rounded-xl border p-4 text-left transition-all ${
                leadMagnetType === "gated_document"
                  ? "border-gold bg-gold-50 ring-2 ring-gold/30"
                  : "border-slate-200 bg-white hover:border-gold/50"
              }`}
            >
              <div className="flex items-center gap-2 font-heading text-sm font-bold text-navy">
                <FileText className="h-4 w-4 text-gold-700" />
                Gated Document / Checklist
              </div>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                A 1-page checklist, guide, or cheat sheet unlocked after the
                visitor shares their email or WhatsApp.
              </p>
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="mc-lm-title">
                Lead Magnet Title (Optional)
              </Label>
              <Input
                id="mc-lm-title"
                placeholder="Leave blank to let AI suggest a catchy title"
                value={leadMagnetTitle}
                onChange={(e) => setLeadMagnetTitle(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="mc-dest">
                Where Should Leads Go? * (WhatsApp, Email, or Link)
              </Label>
              <Input
                id="mc-dest"
                required
                placeholder="e.g. +91 98200 XXXXX or booking link"
                value={leadDestination}
                onChange={(e) => setLeadDestination(e.target.value)}
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="mc-lm-outcome">
                What Should the Visitor Learn or Receive? (Optional)
              </Label>
              <Input
                id="mc-lm-outcome"
                placeholder="e.g. 5 warning signs before choosing a dental implant or a personalized score"
                value={leadMagnetOutcome}
                onChange={(e) => setLeadMagnetOutcome(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Card 4: Offerings & Trust */}
      <Card className="border-t-4 border-t-gold bg-white">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <Badge variant="goldSolid" className="tabular-nums">
              4 of 4
            </Badge>
            <CardTitle className="text-lg text-navy">
              Offerings &amp; Extra Details
            </CardTitle>
          </div>
          <CardDescription>
            List your main offerings so every card on your page has real text.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="mc-offers">
              Your Top 3 Services or Products * (1 per line)
            </Label>
            <Textarea
              id="mc-offers"
              required
              rows={3}
              placeholder={"1. Preventive Checkups & Cleaning\n2. Pain-Free Root Canal\n3. Smile Design & Implants"}
              value={topOffers}
              onChange={(e) => setTopOffers(e.target.value)}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="mc-doubt">
                1 Common Customer Doubt / FAQ (Optional)
              </Label>
              <Input
                id="mc-doubt"
                placeholder="e.g. Is the consultation free? How long does it take?"
                value={commonDoubt}
                onChange={(e) => setCommonDoubt(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="mc-site">
                Existing Website or Social Link (Optional)
              </Label>
              <Input
                id="mc-site"
                placeholder="e.g. instagram.com/yourbusiness"
                value={websiteOrSocial}
                onChange={(e) => setWebsiteOrSocial(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-navy-200 bg-navy-50/70 p-4 sm:p-5">
        <p className="text-xs sm:text-sm text-navy-900">
          Your custom <strong>Google Antigravity</strong> prompt will appear
          immediately on screen <strong>and</strong> be emailed to you in real
          time from <strong>samiir@samiirhalady.com</strong>.
        </p>
        <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto shrink-0">
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          Generate &amp; Email My Prompt
        </Button>
      </div>
    </form>
  );
}

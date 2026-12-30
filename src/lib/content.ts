import siteSettingsRaw from "@/content/site-settings.json";
import wheelSpokesRaw from "@/content/wheel-spokes.json";
import servicesRaw from "@/content/services.json";
import productsRaw from "@/content/products.json";
import solopreneurOfferRaw from "@/content/solopreneur-offer.json";
import faqsRaw from "@/content/faqs.json";
import serviceFaqsRaw from "@/content/service-faqs.json";
import testimonialsRaw from "@/content/testimonials.json";
import razorpayLinksRaw from "@/content/razorpay-links.json";
import masterclassesRaw from "@/content/masterclasses.json";

export type TidyCalKey =
  | "generalInquiry"
  | "quickCall"
  | "reviewMitraDemo"
  | "consultingSession"
  | "followUpCall"
  | "solopreneurOffer"
  | "networkingOneToOne";

export interface SiteSettings {
  brandName: string;
  brandArc: string;
  brandSubline: string;
  positioning: string;
  heroHeadline: string;
  heroSubheadline: string;
  wheelPhilosophyQuote: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  ga4MeasurementId?: string;
  googleAdsId?: string;
  tidycal: Record<TidyCalKey, string>;
  razorpay: {
    consultingFeeInr: number;
    consultingDurationMinutes: number;
    currency: string;
    description: string;
  };
  social: {
    linkedin: string;
    facebook: string;
    x: string;
    instagram: string;
  };
  metrics: Array<{ value: string; label: string }>;
  awards: string[];
  legacyBrands: string[];
  industries: string[];
}

export interface WheelSpoke {
  id: string;
  name: string;
  shortLabel: string;
  pillar: "marketing" | "ai";
  wobblySymptom: string;
  iconicOutcome: string;
  strategicAdvantages: string[];
  aiSynergy: string;
  ctaLabel: string;
  ctaRoute: string;
  tidycalKey: TidyCalKey;
  whatsappPrefill: string;
}

export interface ServiceOffering {
  slug: string;
  routePath: string;
  title: string;
  eyebrow: string;
  pillar: "strategy" | "websites" | "ai" | "training" | "consulting";
  tagline: string;
  summary: string;
  idealFor: string;
  problemHeadline: string;
  solutionHeadline: string;
  deliverables: string[];
  processSteps: string[];
  tidycalKey: TidyCalKey;
  ctaLabel: string;
  whatsappPrefill: string;
  featured: boolean;
  sortOrder: number;
}

export interface ProductItem {
  slug: string;
  name: string;
  status: "live" | "testing" | "archived";
  suite: "business" | "precision";
  category: string;
  tagline: string;
  summary: string;
  description: string;
  externalUrl: string;
  logoUrl?: string;
  directExternalLanding?: boolean;
  highlights: string[];
  useCases: string[];
  tidycalKey: TidyCalKey;
  primaryCtaLabel: string;
  whatsappPrefill: string;
  featured: boolean;
  sortOrder: number;
}

export interface SolopreneurPackage {
  professionKey: string;
  professionLabel: string;
  packageName: string;
  basePriceInr: number;
  deliverables: string[];
}

export interface SolopreneurOfferData {
  maxDiscountPercent: number;
  wheelSlices: number[];
  reviewMitraBonusValueInr: number;
  deliveryTimeline: string;
  networks: string[];
  packages: SolopreneurPackage[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  quote: string;
  relatedPillar: "consulting" | "training" | "product";
}

export interface RazorpayLinkItem {
  id: string;
  title: string;
  description: string;
  amountInr: number;
  amountLabel: string;
  razorpayUrl?: string;
  tidycalKey: TidyCalKey;
  whatsappPrefill: string;
  active: boolean;
}

export interface MasterclassChecklistItem {
  title: string;
  detail: string;
}

export interface MasterclassAgendaItem {
  time: string;
  title: string;
  detail: string;
}

export interface MasterclassPostEventStats {
  participantsAttended?: string;
  assetsBuiltLive?: string;
  industriesRepresented?: string;
  highlights?: string[];
}

export interface MasterclassItem {
  slug: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  status: "upcoming" | "completed" | "draft";
  partnerName?: string;
  partnerLogo?: string;
  dateLabel: string;
  timeLabel: string;
  format: string;
  registrationUrl?: string;
  registrationLabel?: string;
  enablePromptBuilder?: boolean;
  summary: string;
  whoShouldAttend: string;
  outcomes: string[];
  prepChecklist: MasterclassChecklistItem[];
  agenda: MasterclassAgendaItem[];
  postEventStats?: MasterclassPostEventStats;
  sortOrder: number;
}

const parsedSettings = siteSettingsRaw as Partial<SiteSettings>;
export const siteSettings: SiteSettings = {
  ...(parsedSettings as SiteSettings),
  metrics: parsedSettings.metrics ?? [],
  awards: parsedSettings.awards ?? [],
  legacyBrands: parsedSettings.legacyBrands ?? [],
  industries: parsedSettings.industries ?? [],
};
export const wheelSpokes = (wheelSpokesRaw as { items: WheelSpoke[] }).items;
export const services = [...(servicesRaw as { items: ServiceOffering[] }).items].sort(
  (a, b) => a.sortOrder - b.sortOrder
);
export const products = [...(productsRaw as { items: ProductItem[] }).items]
  .filter((p) => p.status !== "archived")
  .sort((a, b) => a.sortOrder - b.sortOrder);
export const solopreneurOffer = solopreneurOfferRaw as SolopreneurOfferData;
export const faqs = (faqsRaw as { items: FaqItem[] }).items;
export const serviceFaqs = serviceFaqsRaw as Record<
  string,
  Array<{ question: string; answer: string }>
>;

/** Return tailored buyer FAQs for a specific service landing page plus top general FAQs. */
export function getFaqsForService(slug: string): FaqItem[] {
  const tailored = (serviceFaqs[slug] ?? []).map((item) => ({
    ...item,
    category: "strategy" as const,
  }));
  const general = faqs.slice(0, 2);
  return [...tailored, ...general];
}
export const testimonials = (testimonialsRaw as { items: TestimonialItem[] }).items;
export const razorpayLinks = (
  razorpayLinksRaw as { items: RazorpayLinkItem[] }
).items.filter((item) => item.active);

export const masterclasses = [
  ...((masterclassesRaw as { items: MasterclassItem[] }).items ?? []),
]
  .filter((m) => m.status !== "draft")
  .sort((a, b) => a.sortOrder - b.sortOrder);

/** Find a masterclass by slug. */
export function getMasterclassBySlug(
  slug?: string
): MasterclassItem | undefined {
  return masterclasses.find((m) => m.slug === slug);
}

/** Find an active Razorpay payment link item by id. */
export function getRazorpayLinkById(id: string): RazorpayLinkItem | undefined {
  return razorpayLinks.find((item) => item.id === id);
}

/** Resolve a TidyCal key to its live URL, falling back to generalInquiry. */
export function getTidyCalUrl(key?: TidyCalKey | string): string {
  if (key && key in siteSettings.tidycal) {
    return siteSettings.tidycal[key as TidyCalKey];
  }
  return siteSettings.tidycal.generalInquiry;
}

/** Find a service offering by slug. */
export function getServiceBySlug(slug?: string): ServiceOffering | undefined {
  return services.find((s) => s.slug === slug);
}

/** Find a product by slug. */
export function getProductBySlug(slug?: string): ProductItem | undefined {
  return products.find((p) => p.slug === slug);
}

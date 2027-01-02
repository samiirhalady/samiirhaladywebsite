import {
  faqs,
  getFaqsForService,
  getProductBySlug,
  getServiceBySlug,
  siteSettings,
} from "@/lib/content";

export const SITE_URL = "https://samiirhalady.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/samiir-portrait.jpg`;

interface RouteSeoMeta {
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
  serviceSlug?: string;
  productSlug?: string;
  includeFaqs?: boolean;
}

const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  "/": {
    title: "Samiir Halady | Marketing & AI Solutions | From Known to Icon",
    description:
      "Give your marketing one clear centre with 29+ years of strategy, the 10-spoke Wheel of Communication, AI Visibility, AI Agents, Custom Builds, and AI Training.",
    includeFaqs: true,
  },
  "/gps-for-growth": {
    title: "Your GPS for Growth | Complete Marketing & AI Roadmap",
    description:
      "A custom strategy document defining your Central Theme of Communication, ideal customer profile, website feature plan, and 3 months of ready-to-post social copy.",
    serviceSlug: "gps-for-growth",
    includeFaqs: true,
  },
  "/websites": {
    title: "24/7 Conversion Websites | The Digital Salesperson | Samiir Halady",
    description:
      "Fast, conversion-focused websites anchored to your Central Theme of Communication and wired end to end with TidyCal booking, gated WhatsApp, and Razorpay.",
    serviceSlug: "websites",
    includeFaqs: true,
  },
  "/ai-agents-automations": {
    title: "AI Agents & Business Automations | Save Hours Weekly | Samiir Halady",
    description:
      "Practical AI assistants and dependable workflows built around plain-English business bottlenecks across lead replies, Google reviews, and daily coordination.",
    serviceSlug: "ai-agents-automations",
    includeFaqs: true,
  },
  "/custom-ai-builds": {
    title: "Custom AI Software & Web App Builds | Samiir Halady",
    description:
      "Custom interactive calculators, customer portals, and AI-powered web tools launched faster with 29+ years of positioning clarity and 5 shipped products.",
    serviceSlug: "custom-ai-builds",
    includeFaqs: true,
  },
  "/ai-training": {
    title: "Bespoke AI Training for Teams & Leaders | Samiir Halady",
    description:
      "Customized, jargon-free hands-on AI training workshops built around your marketing, sales, and daily workflows so teams save hours from day one.",
    serviceSlug: "ai-training",
    includeFaqs: true,
  },
  "/consulting": {
    title: "Marketing & AI Consulting & Retainership | Samiir Halady",
    description:
      "Direct 1-on-1 access to 29+ years of marketing strategy and practical AI guidance through paid consulting sessions, follow-up support, or monthly retainership.",
    serviceSlug: "consulting",
    includeFaqs: true,
  },
  "/solopreneur-website-offer": {
    title: "24x7 Digital Salesman Offer for Solopreneurs | Samiir Halady",
    description:
      "Take the 45-second check to find your tailored 7 to 10 day lead-generating website plan and unlock up to 12% privilege discount plus ReviewMitra bonus.",
  },
  "/products": {
    title: "Products & AI Labs | ReviewMitra, Vedic Timing & More",
    description:
      "Explore commercial SaaS platforms live in market (ReviewMitra and Vedic Timing) alongside AI Labs builds including NetworkMitra, Spectacle Select, and Answer My Prashna.",
  },
  "/free-tools": {
    title: "Free Marketing & AI Diagnostic Tools | Samiir Halady",
    description:
      "Diagnose your 10-spoke Wheel of Communication media balance or estimate annual time and cost savings with our Business Process Automation Audit before spending.",
  },
  "/tools/media-balance": {
    title: "10-Spoke Iconic Wheel Diagnostic | Free Media Mix Tool",
    description:
      "Rate all 10 marketing and AI spokes in 2 minutes to discover your Wheel Balance score, AI Readiness, and ideal 100% channel allocation for steady leads.",
  },
  "/tools/automation-audit": {
    title: "AI Time & Profit Automation Audit | Free ROI Tool",
    description:
      "Identify which repetitive daily tasks in sales, customer service, and operations can be automated first with AI and estimate annual hours and money saved.",
  },
  "/masterclasses": {
    title: "Live Marketing & AI Masterclasses | Samiir Halady",
    description:
      "Hands-on Marketing & AI masterclasses run jointly with business networks and institutes. Leave every live session with a working digital asset.",
  },
  "/masterclasses/lead-page-masterclass": {
    title: "Build Your Customised Lead Magnet LIVE | Connections by Vyapar Wisdom",
    description:
      "Hands-on 90-minute AI masterclass on Tuesday, January 5, 2027 (4:00 PM to 5:30 PM IST). Build your own customised Lead Magnet & Landing Page live with free Google Antigravity and publish on Netlify.",
    image: `${SITE_URL}/images/masterclass-lead-magnet-og.png`,
  },
  "/masterclasses/lead-page-masterclass/prompt-builder": {
    title: "Live Masterclass Prompt Builder | Samiir Halady",
    description:
      "Private live-session prompt generator for masterclass participants.",
    noindex: true,
  },
  "/masterclasses/lead-page-masterclass/invite": {
    title: "Build Your Customised Lead Magnet LIVE | Connections by Vyapar Wisdom",
    description:
      "Hands-on 90-minute AI masterclass on Tuesday, January 5, 2027 (4:00 PM to 5:30 PM IST). Build your own customised Lead Magnet & Landing Page live with free Google Antigravity and publish on Netlify.",
    image: `${SITE_URL}/images/masterclass-lead-magnet-og.png`,
    noindex: true,
  },
  "/networking-1-to-1": {
    title: "Book a 1-to-1 Business Networking Meeting | Samiir Halady",
    description:
      "Schedule a focused 1-to-1 networking conversation with Samiir Halady to exchange ideal client referrals and explore Marketing Strategy, AI, and ReviewMitra synergies.",
  },
  "/about": {
    title: "About Samiir Halady | 29+ Years in Marketing & AI Solutions",
    description:
      "In marketing since 1997 and digital strategy since 2006. Helping 50+ leading brands align one Central Theme of Communication with practical AI systems.",
  },
  "/contact": {
    title: "Contact Samiir Halady | Book a Discovery Call or Review",
    description:
      "Connect with Samiir Halady for Marketing Strategy, 24/7 Websites, AI Agents & Automations, Custom AI Builds, Bespoke AI Training, or Product Demos.",
  },
  "/booking-confirmed": {
    title: "Booking Confirmed | Samiir Halady",
    description:
      "Thank you for scheduling your meeting with Samiir Halady. Please check your email for the calendar invite.",
    noindex: true,
  },
  "/pay": {
    title: "Secure Razorpay Payment Links | Samiir Halady",
    description:
      "Official Razorpay payment links for Samiir Halady consulting sessions, strategy engagements, and agreed proposals.",
    noindex: true,
  },
};

function upsertMeta(
  attr: "name" | "property",
  key: string,
  content: string
): void {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function upsertJsonLd(graph: Array<Record<string, unknown>>): void {
  const id = "sh-structured-data";
  let script = document.head.querySelector<HTMLScriptElement>(`script#${id}`);
  if (!script) {
    script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
}

function resolveRouteSeo(pathname: string): RouteSeoMeta {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname || "/";

  if (ROUTE_SEO[normalized]) {
    return ROUTE_SEO[normalized];
  }

  if (normalized.startsWith("/services/")) {
    const slug = normalized.replace("/services/", "");
    const service = getServiceBySlug(slug);
    if (service) {
      return {
        title: `${service.title} | Marketing & AI Solutions | Samiir Halady`,
        description: service.summary,
        serviceSlug: service.slug,
        includeFaqs: true,
      };
    }
  }

  if (normalized.startsWith("/products/")) {
    const slug = normalized.replace("/products/", "");
    const product = getProductBySlug(slug);
    if (product) {
      return {
        title: `${product.name} | ${product.category} | Samiir Halady`,
        description: product.summary,
        image: product.logoUrl ? `${SITE_URL}${product.logoUrl}` : DEFAULT_OG_IMAGE,
        productSlug: product.slug,
      };
    }
  }

  return ROUTE_SEO["/"];
}

/**
 * Apply per-route title, meta description, canonical link, Open Graph,
 * Twitter Card tags, and JSON-LD structured data for SEO and AI Visibility.
 */
export function applyRouteSeo(pathname: string): string {
  if (typeof document === "undefined") return "";

  const cleanPath =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname || "/";
  const meta = resolveRouteSeo(cleanPath);
  const canonicalUrl = `${SITE_URL}${cleanPath === "/" ? "/" : cleanPath}`;
  const ogImage = meta.image || DEFAULT_OG_IMAGE;

  document.title = meta.title;

  upsertMeta("name", "description", meta.description);
  upsertMeta(
    "name",
    "robots",
    meta.noindex ? "noindex, nofollow" : "index, follow"
  );
  upsertCanonical(canonicalUrl);

  upsertMeta("property", "og:type", "website");
  upsertMeta("property", "og:site_name", "Samiir Halady");
  upsertMeta("property", "og:title", meta.title);
  upsertMeta("property", "og:description", meta.description);
  upsertMeta("property", "og:url", canonicalUrl);
  upsertMeta("property", "og:image", ogImage);

  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", meta.title);
  upsertMeta("name", "twitter:description", meta.description);
  upsertMeta("name", "twitter:image", ogImage);

  const socialProfiles = Object.values(siteSettings.social).filter(Boolean);
  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: siteSettings.brandName.trim(),
      url: SITE_URL,
      email: siteSettings.email,
      image: DEFAULT_OG_IMAGE,
      jobTitle: "Marketing Strategist & AI Solutions Architect",
      description: siteSettings.heroSubheadline,
      sameAs: socialProfiles,
      knowsAbout: [
        "Marketing Strategy",
        "Wheel of Marketing Communication",
        "AI Visibility",
        "AI Agents and Business Automation",
        "Custom AI Software Development",
        "Bespoke Corporate AI Training",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: `${siteSettings.brandName.trim()} | ${siteSettings.positioning}`,
      url: SITE_URL,
      image: DEFAULT_OG_IMAGE,
      email: siteSettings.email,
      areaServed: "Worldwide",
      founder: { "@id": `${SITE_URL}/#person` },
    },
  ];

  if (meta.serviceSlug) {
    const svc = getServiceBySlug(meta.serviceSlug);
    if (svc) {
      graph.push({
        "@type": "Service",
        name: svc.title,
        serviceType: svc.eyebrow,
        description: svc.summary,
        provider: { "@id": `${SITE_URL}/#person` },
        url: canonicalUrl,
      });
    }
  }

  if (meta.productSlug) {
    const prod = getProductBySlug(meta.productSlug);
    if (prod) {
      graph.push({
        "@type": "SoftwareApplication",
        name: prod.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: prod.description,
        url: prod.externalUrl,
        author: { "@id": `${SITE_URL}/#person` },
      });
    }
  }

  // BreadcrumbList schema for inner pages
  if (cleanPath !== "/") {
    const crumbs: Array<{ name: string; item: string }> = [
      { name: "Home", item: `${SITE_URL}/` },
    ];
    if (meta.serviceSlug) {
      const svc = getServiceBySlug(meta.serviceSlug);
      crumbs.push({ name: "Offerings", item: `${SITE_URL}/#services` });
      crumbs.push({ name: svc?.title || meta.title, item: canonicalUrl });
    } else if (meta.productSlug) {
      const prod = getProductBySlug(meta.productSlug);
      crumbs.push({ name: "Products & AI Labs", item: `${SITE_URL}/products` });
      crumbs.push({ name: prod?.name || meta.title, item: canonicalUrl });
    } else if (cleanPath.startsWith("/tools/")) {
      crumbs.push({
        name: "Free Diagnostic Tools",
        item: `${SITE_URL}/free-tools`,
      });
      crumbs.push({ name: meta.title.split("|")[0].trim(), item: canonicalUrl });
    } else {
      crumbs.push({ name: meta.title.split("|")[0].trim(), item: canonicalUrl });
    }

    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: c.name,
        item: c.item,
      })),
    });
  }

  const pageFaqs = meta.serviceSlug
    ? getFaqsForService(meta.serviceSlug)
    : meta.includeFaqs
    ? faqs
    : [];

  if (pageFaqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: pageFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  upsertJsonLd(graph);
  return meta.title;
}

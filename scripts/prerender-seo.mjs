import fs from "node:fs";
import path from "node:path";

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, "dist");
const BASE_HTML_PATH = path.join(DIST_DIR, "index.html");

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error("Missing dist/index.html. Run vite build first.");
  process.exit(1);
}

const SITE_URL = "https://samiirhalady.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/samiir-portrait.jpg`;

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT_DIR, relPath), "utf8"));
}

const siteSettings = readJson("src/content/site-settings.json");
const servicesData = readJson("src/content/services.json").items || [];
const productsData = (readJson("src/content/products.json").items || []).filter(
  (p) => p.status !== "archived"
);
const faqsData = readJson("src/content/faqs.json").items || [];
const serviceFaqsMap = readJson("src/content/service-faqs.json");

const BASE_TEMPLATE = fs.readFileSync(BASE_HTML_PATH, "utf8");

function escapeAttr(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getServiceBySlug(slug) {
  return servicesData.find((s) => s.slug === slug);
}

function getProductBySlug(slug) {
  return productsData.find((p) => p.slug === slug);
}

function getFaqsForService(slug) {
  const tailored = serviceFaqsMap[slug] || [];
  return [...tailored, ...faqsData.slice(0, 2)];
}

const ROUTES = [
  {
    routePath: "/",
    title: "Samiir Halady | Marketing & AI Solutions | From Known to Icon",
    description:
      "Give your marketing one clear centre with 29+ years of strategy, the 10-spoke Wheel of Communication, AI Visibility, AI Agents, Custom Builds, and AI Training.",
    includeFaqs: true,
    h1: siteSettings.heroHeadline,
    summary: siteSettings.heroSubheadline,
  },
  {
    routePath: "/gps-for-growth",
    title: "Your GPS for Growth | Complete Marketing & AI Roadmap",
    description:
      "A custom strategy document defining your Central Theme of Communication, ideal customer profile, website feature plan, and 3 months of ready-to-post social copy.",
    serviceSlug: "gps-for-growth",
    includeFaqs: true,
  },
  {
    routePath: "/websites",
    title: "24/7 Conversion Websites | The Digital Salesperson | Samiir Halady",
    description:
      "Fast, conversion-focused websites anchored to your Central Theme of Communication and wired end to end with TidyCal booking, gated WhatsApp, and Razorpay.",
    serviceSlug: "websites",
    includeFaqs: true,
  },
  {
    routePath: "/ai-agents-automations",
    title: "AI Agents & Business Automations | Save Hours Weekly | Samiir Halady",
    description:
      "Practical AI assistants and dependable workflows built around plain-English business bottlenecks across lead replies, Google reviews, and daily coordination.",
    serviceSlug: "ai-agents-automations",
    includeFaqs: true,
  },
  {
    routePath: "/custom-ai-builds",
    title: "Custom AI Software & Web App Builds | Samiir Halady",
    description:
      "Custom interactive calculators, customer portals, and AI-powered web tools launched faster with 29+ years of positioning clarity and 5 shipped products.",
    serviceSlug: "custom-ai-builds",
    includeFaqs: true,
  },
  {
    routePath: "/ai-training",
    title: "Bespoke AI Training for Teams & Leaders | Samiir Halady",
    description:
      "Customized, jargon-free hands-on AI training workshops built around your marketing, sales, and daily workflows so teams save hours from day one.",
    serviceSlug: "ai-training",
    includeFaqs: true,
  },
  {
    routePath: "/consulting",
    title: "Marketing & AI Consulting & Retainership | Samiir Halady",
    description:
      "Direct 1-on-1 access to 29+ years of marketing strategy and practical AI guidance through paid consulting sessions, follow-up support, or monthly retainership.",
    serviceSlug: "consulting",
    includeFaqs: true,
  },
  {
    routePath: "/solopreneur-website-offer",
    title: "24x7 Digital Salesman Offer for Solopreneurs | Samiir Halady",
    description:
      "Take the 45-second check to find your tailored 7 to 10 day lead-generating website plan and unlock up to 12% privilege discount plus ReviewMitra bonus.",
    h1: "24x7 Digital Salesman Offer for Solopreneurs",
  },
  {
    routePath: "/products",
    title: "Products & AI Labs | ReviewMitra, Vedic Timing & More",
    description:
      "Explore commercial SaaS platforms live in market (ReviewMitra and Vedic Timing) alongside AI Labs builds including NetworkMitra, Spectacle Select, and Answer My Prashna.",
    h1: "Products & AI Labs Built by Samiir Halady",
  },
  {
    routePath: "/products/networkmitra",
    title: "NetworkMitra | Business Networking | AI Labs | Samiir Halady",
    description:
      "Gives business associations, chapters, and networking groups a private, searchable digital 'Mitra List' so members make faster, warmer referrals.",
    productSlug: "networkmitra",
  },
  {
    routePath: "/products/spectacle-select",
    title: "Spectacle Select | Retail & AI Try-On | AI Labs | Samiir Halady",
    description:
      "Lets optical shops and buyers preview eyeglass frames directly in their web browser, building buyer confidence and making in-store selection faster.",
    productSlug: "spectacle-select",
  },
  {
    routePath: "/products/answermyprashna",
    title: "Answer My Prashna | Vedic & Lifestyle | AI Labs | Samiir Halady",
    description:
      "Uses a 1 to 249 number chosen at the exact moment you ask a question to compute planetary sub-lords and offer structured KP Prashna guidance without needing a birth chart.",
    productSlug: "answermyprashna",
  },
  {
    routePath: "/free-tools",
    title: "Free Marketing & AI Diagnostic Tools | Samiir Halady",
    description:
      "Diagnose your 10-spoke Wheel of Communication media balance or estimate annual time and cost savings with our Business Process Automation Audit before spending.",
    h1: "Free Marketing & AI Diagnostic Tools",
  },
  {
    routePath: "/tools/media-balance",
    title: "10-Spoke Iconic Wheel Diagnostic | Free Media Mix Tool",
    description:
      "Rate all 10 marketing and AI spokes in 2 minutes to discover your Wheel Balance score, AI Readiness, and ideal 100% channel allocation for steady leads.",
    h1: "The 10-Spoke Iconic Wheel Diagnostic",
  },
  {
    routePath: "/tools/automation-audit",
    title: "AI Time & Profit Automation Audit | Free ROI Tool",
    description:
      "Identify which repetitive daily tasks in sales, customer service, and operations can be automated first with AI and estimate annual hours and money saved.",
    h1: "The AI Time & Profit Audit",
  },
  {
    routePath: "/masterclasses",
    title: "Live Marketing & AI Masterclasses | Samiir Halady",
    description:
      "Hands-on Marketing & AI masterclasses run jointly with business networks and institutes. Leave every live session with a working digital asset.",
    h1: "Live Masterclasses & Partner Workshops",
  },
  {
    routePath: "/masterclasses/lead-page-masterclass",
    title: "Build Your Customised Lead Magnet LIVE | Connections by Vyapar Wisdom",
    description:
      "Hands-on 90-minute AI masterclass on Tuesday, January 5, 2027 (4:00 PM to 5:30 PM IST). Build your own customised Lead Magnet & Landing Page live with free Google Antigravity and publish on Netlify.",
    image: `${SITE_URL}/images/masterclass-lead-magnet-og.png`,
    h1: "Build Your Customised Lead Magnet LIVE",
  },
  {
    routePath: "/masterclasses/lead-page-masterclass/invite",
    title: "Build Your Customised Lead Magnet LIVE | Connections by Vyapar Wisdom",
    description:
      "Hands-on 90-minute AI masterclass on Tuesday, January 5, 2027 (4:00 PM to 5:30 PM IST). Build your own customised Lead Magnet & Landing Page live with free Google Antigravity and publish on Netlify.",
    image: `${SITE_URL}/images/masterclass-lead-magnet-og.png`,
    noindex: true,
    h1: "Build Your Customised Lead Magnet LIVE",
  },
  {
    routePath: "/networking-1-to-1",
    title: "Book a 1-to-1 Business Networking Meeting | Samiir Halady",
    description:
      "Schedule a focused 1-to-1 networking conversation with Samiir Halady to exchange ideal client referrals and explore Marketing Strategy, AI, and ReviewMitra synergies.",
    h1: "Book a 1-to-1 Business Networking Meeting",
  },
  {
    routePath: "/about",
    title: "About Samiir Halady | 29+ Years in Marketing & AI Solutions",
    description:
      "In marketing since 1997 and digital strategy since 2006. Helping 50+ leading brands align one Central Theme of Communication with practical AI systems.",
    h1: "From Marketing Strategist Since 1997 to Marketing & AI Solutions",
  },
  {
    routePath: "/booking-confirmed",
    title: "Booking Confirmed | Samiir Halady",
    description:
      "Thank you for scheduling your meeting with Samiir Halady. Please check your email for the calendar invite.",
    noindex: true,
    h1: "You Are Booked In",
  },
  {
    routePath: "/contact",
    title: "Contact Samiir Halady | Book a Discovery Call or Review",
    description:
      "Connect with Samiir Halady for Marketing Strategy, 24/7 Websites, AI Agents & Automations, Custom AI Builds, Bespoke AI Training, or Product Demos.",
    h1: "Start a Conversation With Samiir Halady",
  },
  {
    routePath: "/pay",
    title: "Secure Razorpay Payment Links | Samiir Halady",
    description:
      "Official Razorpay payment links for Samiir Halady consulting sessions, strategy engagements, and agreed proposals.",
    noindex: true,
    h1: "Secure Razorpay Payment Links",
  },
];

function buildJsonLd(routeMeta, canonicalUrl) {
  const socialProfiles = Object.values(siteSettings.social || {}).filter(Boolean);
  const graph = [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: (siteSettings.brandName || "Samiir Halady").trim(),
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
      name: `${(siteSettings.brandName || "Samiir Halady").trim()} | ${siteSettings.positioning}`,
      url: SITE_URL,
      image: DEFAULT_OG_IMAGE,
      email: siteSettings.email,
      areaServed: "Worldwide",
      founder: { "@id": `${SITE_URL}/#person` },
    },
  ];

  const svc = routeMeta.serviceSlug ? getServiceBySlug(routeMeta.serviceSlug) : null;
  const prod = routeMeta.productSlug ? getProductBySlug(routeMeta.productSlug) : null;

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

  if (routeMeta.routePath !== "/") {
    const crumbs = [{ name: "Home", item: `${SITE_URL}/` }];
    if (svc) {
      crumbs.push({ name: "Offerings", item: `${SITE_URL}/#services` });
      crumbs.push({ name: svc.title, item: canonicalUrl });
    } else if (prod) {
      crumbs.push({ name: "Products & AI Labs", item: `${SITE_URL}/products` });
      crumbs.push({ name: prod.name, item: canonicalUrl });
    } else if (routeMeta.routePath.startsWith("/tools/")) {
      crumbs.push({ name: "Free Diagnostic Tools", item: `${SITE_URL}/free-tools` });
      crumbs.push({ name: routeMeta.title.split("|")[0].trim(), item: canonicalUrl });
    } else {
      crumbs.push({ name: routeMeta.title.split("|")[0].trim(), item: canonicalUrl });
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

  const pageFaqs = svc
    ? getFaqsForService(svc.slug)
    : routeMeta.includeFaqs
    ? faqsData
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

  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
}

function renderHtmlForRoute(routeMeta) {
  const canonicalUrl = `${SITE_URL}${routeMeta.routePath}`;
  const svc = routeMeta.serviceSlug ? getServiceBySlug(routeMeta.serviceSlug) : null;
  const prod = routeMeta.productSlug ? getProductBySlug(routeMeta.productSlug) : null;
  const ogImage =
    routeMeta.image ||
    (prod && prod.logoUrl ? `${SITE_URL}${prod.logoUrl}` : DEFAULT_OG_IMAGE);
  const robotsValue = routeMeta.noindex ? "noindex, nofollow" : "index, follow";
  const headingText = svc
    ? svc.tagline
    : prod
    ? prod.name
    : routeMeta.h1 || routeMeta.title;
  const bodySummary = svc
    ? svc.summary
    : prod
    ? prod.description
    : routeMeta.summary || routeMeta.description;

  let html = BASE_TEMPLATE;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(routeMeta.title)}</title>`
  );
  html = html.replace(
    /<meta\s+name="description"[^>]*?\/>/i,
    `<meta name="description" content="${escapeAttr(routeMeta.description)}" />\n    <meta name="robots" content="${robotsValue}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[^>]*?\/>/i,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[^>]*?\/>/i,
    `<meta property="og:title" content="${escapeAttr(routeMeta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[^>]*?\/>/i,
    `<meta property="og:description" content="${escapeAttr(routeMeta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[^>]*?\/>/i,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[^>]*?\/>/i,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[^>]*?\/>/i,
    `<meta name="twitter:title" content="${escapeAttr(routeMeta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[^>]*?\/>/i,
    `<meta name="twitter:description" content="${escapeAttr(routeMeta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[^>]*?\/>/i,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`
  );

  const jsonLdScript = `    <script type="application/ld+json" id="sh-structured-data">${buildJsonLd(
    routeMeta,
    canonicalUrl
  )}</script>`;
  html = html.replace(/<\/head>/i, `${jsonLdScript}\n  </head>`);

  const noscriptBlock = `    <noscript><main style="max-width:820px;margin:40px auto;font-family:sans-serif;padding:0 16px;"><h1>${escapeHtml(
    headingText
  )}</h1><p>${escapeHtml(
    bodySummary
  )}</p><p>Contact: <a href="mailto:${escapeAttr(
    siteSettings.email
  )}">${escapeHtml(siteSettings.email)}</a></p></main></noscript>`;
  html = html.replace(/<\/body>/i, `${noscriptBlock}\n  </body>`);

  return html;
}

let writtenCount = 0;
for (const routeMeta of ROUTES) {
  const html = renderHtmlForRoute(routeMeta);
  const outPath =
    routeMeta.routePath === "/"
      ? BASE_HTML_PATH
      : path.join(DIST_DIR, routeMeta.routePath.replace(/^\//, ""), "index.html");

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, "utf8");
  writtenCount += 1;
}

console.log(`SEO prerender complete: wrote ${writtenCount} static route HTML files.`);

import { siteSettings } from "@/lib/content";

/** Build a pre-filled wa.me link using the configured WhatsApp business number. */
export function buildWhatsAppUrl(prefillMessage?: string): string {
  const digits = siteSettings.whatsappNumber.replace(/\D/g, "");
  const message =
    prefillMessage ||
    "Hi Samiir, I visited samiirhalady.com and would like to discuss Marketing & AI Solutions.";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Return a smart contextual WhatsApp message based on the current route path. */
export function getContextualWhatsAppMessage(pathname: string): string {
  if (pathname.includes("gps-for-growth")) {
    return "Hi Samiir, I'm viewing Your GPS for Growth and would like to discuss a strategy document for my business.";
  }
  if (pathname.includes("solopreneur-website-offer")) {
    return "Hi Samiir, I checked The 24x7 Digital Salesman offer for solo professionals and have a quick question.";
  }
  if (pathname.includes("websites")) {
    return "Hi Samiir, I want to build a conversion-focused 24/7 Digital Salesperson website.";
  }
  if (pathname.includes("ai-agents-automations")) {
    return "Hi Samiir, I'm interested in AI Agents and workflow automations for my business.";
  }
  if (pathname.includes("custom-ai-builds")) {
    return "Hi Samiir, I want to discuss building a custom AI web app or tool.";
  }
  if (pathname.includes("ai-training")) {
    return "Hi Samiir, I'm interested in Bespoke AI Training for my team or organization.";
  }
  if (pathname.includes("consulting")) {
    return "Hi Samiir, I'd like to discuss a 1-on-1 consulting session or monthly retainership.";
  }
  if (pathname.includes("reviewmitra")) {
    return "Hi Samiir, I'd like a demo or pricing details for ReviewMitra.";
  }
  if (pathname.includes("networking-1-to-1")) {
    return "Hi Samiir, connecting from our business networking circle for a 1-to-1!";
  }
  if (pathname.includes("tools") || pathname.includes("free-tools")) {
    return "Hi Samiir, I just checked your free Marketing & Automation diagnostic tools and would like to chat.";
  }
  return "Hi Samiir, I visited samiirhalady.com and would like to start a conversation about Marketing & AI Solutions.";
}

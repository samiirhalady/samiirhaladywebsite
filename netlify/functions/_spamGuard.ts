/**
 * Shared server-side anti-spam shield for all Netlify Functions
 * (submit-lead and send-wheel-report).
 * Blocks direct bot scripts, spoofed origins, honeypot hits, ultra-fast
 * submissions, disposable emails, gibberish names, spam keywords,
 * duplicate floods, and high-frequency IP bursts.
 */

export const ALLOWED_FORM_TYPES = new Set([
  "async_2min_review",
  "contact_page",
  "solopreneur_24x7_offer",
  "solopreneur_wheel_spin_update",
  "paid_consulting_intent",
  "iconic_wheel_10_spoke_diagnostic",
  "whatsapp_smart_gate",
  "masterclass_prompt_builder",
]);

const ALLOWED_ORIGINS = new Set([
  "https://samiirhalady.com",
  "https://www.samiirhalady.com",
  "https://samiirhaladywebsite.netlify.app",
]);

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "temp-mail.org",
  "guerrillamail.com",
  "guerrillamailblock.com",
  "yopmail.com",
  "10minutemail.com",
  "10minutemail.net",
  "trashmail.com",
  "sharklasers.com",
  "getnada.com",
  "fakeinbox.com",
  "discard.email",
  "maildrop.cc",
  "mohmal.com",
  "throwawaymail.com",
  "mintemail.com",
  "mailnesia.com",
  "tempail.com",
  "burnermail.io",
  "emailondeck.com",
  "crazymailing.com",
  "generator.email",
]);

const SPAM_PHRASES = [
  "seo service",
  "seo package",
  "first page of google",
  "rank #1 on google",
  "buy backlinks",
  "quality backlinks",
  "guest post",
  "link building",
  "buy followers",
  "crypto investment",
  "bitcoin mining",
  "forex trading",
  "binary option",
  "online casino",
  "slot gacor",
  "poker bonus",
  "viagra",
  "cialis",
  "adult dating",
  "telegram @",
  "whatsapp blast",
  "bulk sms service",
  "web traffic boost",
  "domain authority",
  "cheap traffic",
  "guaranteed roi",
  "instant loan",
];

// In-memory rate limit & duplicate cache (persists across warm invocations)
const ipBuckets = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_IP = 4;
const DEDUPE_WINDOW_MS = 30 * 60 * 1000; // 30 minutes
const MIN_HUMAN_FILL_MS = 2500; // 2.5 seconds

function cleanupOldEntries(now: number) {
  if (ipBuckets.size > 500) {
    for (const [ip, times] of ipBuckets.entries()) {
      const fresh = times.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) ipBuckets.delete(ip);
      else ipBuckets.set(ip, fresh);
    }
  }
  if (recentFingerprints.size > 500) {
    for (const [fp, ts] of recentFingerprints.entries()) {
      if (now - ts >= DEDUPE_WINDOW_MS) recentFingerprints.delete(fp);
    }
  }
}

export function isAllowedOrigin(originOrReferer: string | undefined): boolean {
  if (!originOrReferer) return false;
  try {
    const parsed = new URL(originOrReferer);
    const origin = parsed.origin.toLowerCase();
    if (ALLOWED_ORIGINS.has(origin)) return true;
    if (
      parsed.hostname.endsWith("--samiirhaladywebsite.netlify.app") &&
      parsed.protocol === "https:"
    ) {
      return true;
    }
    if (
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1"
    ) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export function getCorsOrigin(headers: Record<string, string | undefined>): string {
  const origin = headers.origin || headers.Origin;
  if (origin && isAllowedOrigin(origin)) {
    return origin;
  }
  return "https://samiirhalady.com";
}

export function getClientIp(headers: Record<string, string | undefined>): string {
  const raw =
    headers["x-nf-client-connection-ip"] ||
    headers["x-forwarded-for"] ||
    headers["client-ip"] ||
    "unknown";
  return raw.split(",")[0].trim();
}

export function isValidEmail(email: string): boolean {
  if (!email) return false;
  const trimmed = email.trim().toLowerCase();
  if (trimmed.length > 254) return false;
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(trimmed)) return false;
  const domain = trimmed.split("@")[1];
  if (DISPOSABLE_DOMAINS.has(domain)) return false;
  // Block suspicious repeated local-part spam like aaa@aaa.com
  const [local, host] = trimmed.split("@");
  if (local.length === 1 && host.split(".")[0].length === 1) return false;
  return true;
}

function isLikelyGibberish(text: string): boolean {
  const clean = text.trim();
  if (!clean) return false;
  // Links inside a person's name are always spam
  if (/https?:\/\/|www\./i.test(clean)) return true;
  // Very long single word with no spaces
  if (!clean.includes(" ") && clean.length >= 22) return true;
  // Excessive mixed case switching typical of bot strings like "aBcDeFgHiJ"
  if (!clean.includes(" ") && clean.length >= 8) {
    const transitions = (clean.match(/[a-z][A-Z]|[A-Z][a-z]/g) || []).length;
    if (transitions >= 5) return true;
  }
  // 6+ consecutive consonants inside a single word
  const words = clean.split(/\s+/);
  for (const w of words) {
    const lettersOnly = w.replace(/[^a-z]/gi, "");
    if (lettersOnly.length >= 7 && /[bcdfghjklmnpqrstvwxyz]{6,}/i.test(lettersOnly)) {
      return true;
    }
  }
  return false;
}

function isFakePhone(phone: string): boolean {
  if (!phone) return false;
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 0) return false;
  if (digits.length < 7 || digits.length > 15) return true;
  if (/^(\d)\1+$/.test(digits)) return true;
  if (digits === "1234567890" || digits === "0123456789" || digits === "9876543210") {
    return true;
  }
  return false;
}

function hasSpamContent(message: string): boolean {
  if (!message) return false;
  const lower = message.toLowerCase();
  for (const phrase of SPAM_PHRASES) {
    if (lower.includes(phrase)) return true;
  }
  // More than 2 external URLs in a single inquiry message
  const urlMatches = lower.match(/https?:\/\/|www\./g) || [];
  if (urlMatches.length > 2) return true;
  return false;
}

export interface SpamCheckInput {
  headers: Record<string, string | undefined>;
  formType: string;
  name: string;
  email: string;
  whatsapp: string;
  message: string;
  honeypot?: string;
  formLoadedAt?: number;
  skipTimingCheck?: boolean;
}

export interface SpamCheckResult {
  blocked: boolean;
  reason?: string;
}

export function checkForSpam(input: SpamCheckInput): SpamCheckResult {
  const now = Date.now();
  cleanupOldEntries(now);

  // 1. Origin / Referer check (blocks direct curl / Python bot scripts)
  const originHeader =
    input.headers.origin ||
    input.headers.Origin ||
    input.headers.referer ||
    input.headers.Referer;
  if (!isAllowedOrigin(originHeader)) {
    return { blocked: true, reason: "invalid_origin" };
  }

  // 2. Allowlisted formType
  if (!ALLOWED_FORM_TYPES.has(input.formType)) {
    return { blocked: true, reason: "invalid_form_type" };
  }

  // 3. Invisible honeypot trap
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { blocked: true, reason: "honeypot_filled" };
  }

  // 4. Minimum human fill time
  if (!input.skipTimingCheck && input.formLoadedAt) {
    const elapsed = now - Number(input.formLoadedAt);
    if (!Number.isFinite(elapsed) || elapsed < MIN_HUMAN_FILL_MS || elapsed > 24 * 60 * 60 * 1000) {
      return { blocked: true, reason: "submitted_too_fast" };
    }
  }

  // 5. Name sanity check
  if (input.name.trim().length < 2 || isLikelyGibberish(input.name)) {
    return { blocked: true, reason: "suspicious_name" };
  }

  // 6. Email format & disposable domain check
  if (input.email && !isValidEmail(input.email)) {
    return { blocked: true, reason: "invalid_or_disposable_email" };
  }

  // 7. Phone sanity check
  if (input.whatsapp && isFakePhone(input.whatsapp)) {
    return { blocked: true, reason: "invalid_phone" };
  }

  // 8. Spammy message / excessive URLs check
  if (hasSpamContent(input.message)) {
    return { blocked: true, reason: "spam_content" };
  }

  // 9. Per-IP rate limit (exempt silent wheel spin update which immediately follows offer submit)
  if (!input.skipTimingCheck) {
    const ip = getClientIp(input.headers);
    if (ip !== "unknown") {
      const history = (ipBuckets.get(ip) || []).filter(
        (t) => now - t < RATE_WINDOW_MS
      );
      if (history.length >= MAX_REQUESTS_PER_IP) {
        return { blocked: true, reason: "rate_limited" };
      }
      history.push(now);
      ipBuckets.set(ip, history);
    }

    // 10. Duplicate submission guard
    const fp = `${input.formType}|${input.email.toLowerCase()}|${input.name.toLowerCase()}|${input.message.slice(0, 120).toLowerCase()}`;
    const lastSeen = recentFingerprints.get(fp);
    if (lastSeen && now - lastSeen < DEDUPE_WINDOW_MS) {
      return { blocked: true, reason: "duplicate_submission" };
    }
    recentFingerprints.set(fp, now);
  }

  return { blocked: false };
}

import { siteSettings } from "@/lib/content";

const UTM_STORAGE_KEY = "samiirhalady_utm_v1";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
] as const;

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __shAnalyticsInit?: boolean;
};

/**
 * Initialize Google Analytics 4 and optional Google Ads tag once when a
 * Measurement ID (G-...) or Ads ID (AW-...) is configured in Netlify env
 * variables or Pages CMS site settings.
 */
export function initAnalytics(): void {
  if (typeof window === "undefined") return;

  const ga4Id = (
    (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined) ||
    siteSettings.ga4MeasurementId ||
    ""
  ).trim();
  const adsId = (
    (import.meta.env.VITE_GOOGLE_ADS_ID as string | undefined) ||
    siteSettings.googleAdsId ||
    ""
  ).trim();

  const primaryId = ga4Id || adsId;
  if (!primaryId) return;

  const win = window as GtagWindow;
  if (win.__shAnalyticsInit) return;
  win.__shAnalyticsInit = true;

  const existingScript = document.querySelector(
    'script[src*="googletagmanager.com/gtag/js"]'
  );

  if (existingScript) {
    win.dataLayer = win.dataLayer || [];
    if (typeof win.gtag !== "function") {
      win.gtag = function gtag(...args: unknown[]) {
        win.dataLayer?.push(args);
      };
    }
    if (ga4Id && ga4Id !== "G-KES8M0SSRC") {
      win.gtag("config", ga4Id, { send_page_view: false });
    }
    if (adsId) {
      win.gtag("config", adsId);
    }
    return;
  }

  win.dataLayer = win.dataLayer || [];
  win.gtag = function gtag(...args: unknown[]) {
    win.dataLayer?.push(args);
  };

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
    primaryId
  )}`;
  document.head.appendChild(script);

  win.gtag("js", new Date());
  if (ga4Id) {
    win.gtag("config", ga4Id, { send_page_view: false });
  }
  if (adsId) {
    win.gtag("config", adsId);
  }
}

/** Track SPA route changes cleanly in GA4 without double-counting the initial load. */
export function trackPageView(
  pathname: string,
  search: string,
  title: string
): void {
  if (typeof window === "undefined") return;
  trackConversion("page_view", {
    page_path: `${pathname}${search}`,
    page_location: window.location.href,
    page_title: title,
  });
}

/** Capture Google Ads / campaign UTM parameters into sessionStorage on entry. */
export function captureUtmParams(search: string): Record<string, string> {
  const params = new URLSearchParams(search);
  const captured: Record<string, string> = {};

  for (const key of UTM_KEYS) {
    const val = params.get(key);
    if (val) captured[key] = val;
  }

  if (Object.keys(captured).length > 0) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(captured));
    } catch {
      // Ignore storage errors in private browsing
    }
    return captured;
  }

  return getStoredUtmParams();
}

/** Retrieve stored UTM parameters for attaching to lead submissions. */
export function getStoredUtmParams(): Record<string, string> {
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

/** Fire a safe gtag conversion/event if Google Ads/GA4 script is configured. */
export function trackConversion(
  eventName: string,
  params?: Record<string, unknown>
): void {
  const win = window as GtagWindow;
  if (typeof win.gtag === "function") {
    win.gtag("event", eventName, params || {});
  }
}

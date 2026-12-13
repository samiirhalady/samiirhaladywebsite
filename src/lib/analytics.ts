const UTM_STORAGE_KEY = "samiirhalady_utm_v1";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
] as const;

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
  const win = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };
  if (typeof win.gtag === "function") {
    win.gtag("event", eventName, params || {});
  }
}

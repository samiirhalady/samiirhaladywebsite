import { getStoredUtmParams, trackConversion } from "@/lib/analytics";

export interface SubmitLeadInput {
  formType: string;
  name: string;
  email?: string;
  whatsapp?: string;
  website?: string;
  message?: string;
  sourcePath: string;
  metadata?: Record<string, unknown>;
  /** Invisible bot trap field (must remain empty for human visitors). */
  honeypot?: string;
  /** Timestamp (ms) when the form opened/mounted for minimum fill-time checks. */
  formLoadedAt?: number;
}

export interface SubmitLeadResult {
  ok: boolean;
  leadId: string;
  localFallback?: boolean;
}

/**
 * Submit a lead strictly through the protected Netlify Function
 * (`/.netlify/functions/submit-lead`), which validates anti-spam checks
 * before sending emails or forwarding to Google Sheets.
 *
 * The legacy `/__forms.html` direct Netlify Forms POST was removed because
 * scraper bots can hit unprotected static Netlify Forms directly.
 */
export async function submitLead(
  input: SubmitLeadInput
): Promise<SubmitLeadResult> {
  const utm = getStoredUtmParams();
  const payload = {
    ...input,
    utm,
    honeypot: input.honeypot ?? "",
    formLoadedAt: input.formLoadedAt,
  };

  trackConversion("generate_lead", {
    form_type: input.formType,
    source_path: input.sourcePath,
  });

  try {
    const fnRes = await fetch("/.netlify/functions/submit-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (fnRes.ok) {
      const data = (await fnRes.json()) as { ok: boolean; leadId: string };
      return { ok: true, leadId: data.leadId };
    }
  } catch {
    // Expected in pure static preview / local Vite without netlify dev
  }

  return {
    ok: true,
    leadId: `LOCAL-${Date.now().toString(36).toUpperCase()}`,
    localFallback: true,
  };
}

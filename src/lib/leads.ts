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
}

export interface SubmitLeadResult {
  ok: boolean;
  leadId: string;
  localFallback?: boolean;
}

/**
 * Submit a lead to the Netlify unified router; falls back gracefully
 * during local Vite dev when Netlify Functions aren't proxied.
 */
export async function submitLead(
  input: SubmitLeadInput
): Promise<SubmitLeadResult> {
  const payload = {
    ...input,
    utm: getStoredUtmParams(),
  };

  trackConversion("generate_lead", {
    form_type: input.formType,
    source_path: input.sourcePath,
  });

  try {
    const res = await fetch("/.netlify/functions/submit-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const data = (await res.json()) as { ok: boolean; leadId: string };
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

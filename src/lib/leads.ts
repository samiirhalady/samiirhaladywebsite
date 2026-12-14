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
 * Submit a lead to Netlify Forms (`/__forms.html`) for dashboard storage and
 * email notifications, plus best-effort forwarding to the Netlify Function
 * webhook router for future Google Sheets or CRM integration.
 */
export async function submitLead(
  input: SubmitLeadInput
): Promise<SubmitLeadResult> {
  const utm = getStoredUtmParams();
  const payload = {
    ...input,
    utm,
  };

  trackConversion("generate_lead", {
    form_type: input.formType,
    source_path: input.sourcePath,
  });

  const formBody = new URLSearchParams({
    "form-name": "website-leads",
    "bot-field": "",
    name: input.name.trim(),
    email: (input.email || "").trim(),
    whatsapp: (input.whatsapp || "").trim(),
    formType: input.formType,
    website: (input.website || "").trim(),
    sourcePath: input.sourcePath,
    message: (input.message || "").trim(),
    details: input.metadata ? JSON.stringify(input.metadata) : "",
    utm: JSON.stringify(utm),
  });

  let formsDelivered = false;
  try {
    const formsRes = await fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formBody.toString(),
    });
    if (formsRes.ok) {
      formsDelivered = true;
    }
  } catch {
    // Expected in local Vite preview without Netlify runtime
  }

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

  if (formsDelivered) {
    return {
      ok: true,
      leadId: `SH-${Date.now().toString(36).toUpperCase()}`,
    };
  }

  return {
    ok: true,
    leadId: `LOCAL-${Date.now().toString(36).toUpperCase()}`,
    localFallback: true,
  };
}

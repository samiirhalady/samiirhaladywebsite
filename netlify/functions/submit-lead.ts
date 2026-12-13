/**
 * Unified team-ready lead router for all forms, async 2-min reviews,
 * solopreneur offer submissions, and contact requests.
 */

interface LeadPayload {
  formType?: string;
  name?: string;
  email?: string;
  whatsapp?: string;
  website?: string;
  message?: string;
  sourcePath?: string;
  utm?: Record<string, string>;
  metadata?: Record<string, unknown>;
}

export async function handler(event: {
  httpMethod: string;
  body: string | null;
}) {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
      body: "",
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ ok: false, error: "Method not allowed" }),
    };
  }

  let payload: LeadPayload = {};
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return {
      statusCode: 400,
      body: JSON.stringify({ ok: false, error: "Invalid JSON payload" }),
    };
  }

  const name = (payload.name || "").trim();
  const email = (payload.email || "").trim();
  const whatsapp = (payload.whatsapp || "").trim();

  if (!name || (!email && !whatsapp)) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        ok: false,
        error: "Name and at least one contact method (email or WhatsApp) are required.",
      }),
    };
  }

  const leadId = `SH-${Date.now().toString(36).toUpperCase()}`;
  const enrichedLead = {
    leadId,
    receivedAt: new Date().toISOString(),
    formType: payload.formType || "general_inquiry",
    name,
    email,
    whatsapp,
    website: (payload.website || "").trim(),
    message: (payload.message || "").trim(),
    sourcePath: payload.sourcePath || "/",
    utm: payload.utm || {},
    metadata: payload.metadata || {},
  };

  console.log("NEW_LEAD_CAPTURED", JSON.stringify(enrichedLead));

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  let forwarded = false;

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enrichedLead),
      });
      forwarded = res.ok;
    } catch (err) {
      console.error("LEAD_WEBHOOK_FORWARD_ERROR", err);
    }
  }

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ok: true,
      leadId,
      forwarded,
    }),
  };
}

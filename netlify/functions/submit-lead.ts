import nodemailer from "nodemailer";
import {
  checkForSpam,
  getCorsOrigin,
  isValidEmail,
} from "./_spamGuard";

/**
 * Unified lead router for all forms, async 2-min reviews,
 * solopreneur offer submissions, WhatsApp Smart Gate, and contact requests.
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
  honeypot?: string;
  formLoadedAt?: number;
}

interface EnrichedLead {
  leadId: string;
  receivedAt: string;
  formType: string;
  name: string;
  email: string;
  whatsapp: string;
  website: string;
  message: string;
  sourcePath: string;
  utm: Record<string, string>;
  metadata: Record<string, unknown>;
}

const FORM_LABELS: Record<string, string> = {
  async_2min_review: "2-Minute Voice / Video Review",
  contact_page: "Contact Page Inquiry",
  solopreneur_24x7_offer: "Solopreneur 24x7 Website Offer",
  paid_consulting_intent: "Paid 1-on-1 Consulting",
  iconic_wheel_10_spoke_diagnostic: "10-Spoke Iconic Wheel Diagnostic",
  whatsapp_smart_gate: "WhatsApp Smart Gate",
  masterclass_prompt_builder: "Masterclass Prompt Builder",
};

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatKeyValues(obj: Record<string, unknown>): string {
  const entries = Object.entries(obj || {}).filter(
    ([, v]) => v !== undefined && v !== null && v !== ""
  );
  if (entries.length === 0) return "None";
  return entries
    .map(([k, v]) => {
      const valStr = typeof v === "object" ? JSON.stringify(v) : String(v);
      return `${k}: ${valStr}`;
    })
    .join(" | ");
}

function buildAdminAlertHtml(lead: EnrichedLead, formLabel: string): string {
  const rows: Array<[string, string]> = [
    ["Lead ID", lead.leadId],
    ["Inquiry Type", formLabel],
    ["Name", lead.name],
    ["Email", lead.email || "Not provided"],
    ["WhatsApp", lead.whatsapp || "Not provided"],
    ["Business / Website", lead.website || "Not provided"],
    ["Source Page", lead.sourcePath],
    ["Message / Notes", lead.message || "None"],
    ["UTM / Ad Tags", formatKeyValues(lead.utm)],
    ["Extra Details", formatKeyValues(lead.metadata)],
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td width="160" style="padding:10px 12px;border-bottom:1px solid #E2E8F0;background-color:#F8FAFC;font-size:12px;font-weight:bold;color:#475569;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 12px;border-bottom:1px solid #E2E8F0;font-size:13px;color:#0F1722;vertical-align:top;line-height:1.5;">
            ${escapeHtml(val)}
          </td>
        </tr>`
    )
    .join("");

  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background-color:#F1F5F9;font-family:Arial,Helvetica,sans-serif;color:#0F1722;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F1F5F9;padding:24px 12px;">
      <tr>
        <td align="center">
          <table width="620" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;width:100%;background-color:#FFFFFF;border:1px solid #CBD5E1;border-radius:10px;overflow:hidden;">
            <tr>
              <td>
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td width="50%" style="height:5px;background-color:#2B6495;font-size:0;line-height:0;">&nbsp;</td>
                    <td width="50%" style="height:5px;background-color:#B39252;font-size:0;line-height:0;">&nbsp;</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 24px;background-color:#EEF5FB;border-bottom:1px solid #D7E8F5;">
                <div style="font-size:11px;font-weight:bold;text-transform:uppercase;color:#785F2F;letter-spacing:0.6px;">
                  New Website Lead Alert
                </div>
                <h1 style="margin:4px 0 0 0;font-size:20px;color:#2B6495;">
                  ${escapeHtml(formLabel)}
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 24px;">
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #E2E8F0;border-radius:8px;overflow:hidden;">
                  ${rowsHtml}
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildUserConfirmationHtml(lead: EnrichedLead, formLabel: string): string {
  const safeName = escapeHtml(lead.name);
  const safeRef = escapeHtml(lead.leadId);
  const safeLabel = escapeHtml(formLabel);

  let expectationText =
    "Thank you for reaching out. I have received your inquiry and will personally review your details and get back to you shortly.";

  if (lead.formType === "async_2min_review") {
    expectationText =
      "Thank you for requesting a 2-Minute Voice / Video Review. I review every submission personally and will reply directly to this email address with your tailored 2-minute review shortly.";
  } else if (lead.formType === "solopreneur_24x7_offer") {
    expectationText =
      "Your 24x7 Digital Salesman Solopreneur plan details are locked in. You can proceed with spinning your privilege rate or book your clarity session whenever you are ready.";
  } else if (lead.formType === "paid_consulting_intent") {
    expectationText =
      "Thank you for initiating a 1-on-1 Strategic Consulting session. Once checkout is complete, you can pick your preferred slot directly on the calendar.";
  }

  const generatedPrompt =
    lead.formType === "masterclass_prompt_builder" &&
    typeof lead.metadata?.generatedPrompt === "string"
      ? lead.metadata.generatedPrompt
      : "";

  const promptSectionHtml = generatedPrompt
    ? `
      <div style="margin:20px 0 12px 0;padding:14px 16px;background-color:#EEF5FB;border:1px solid #C6DCEF;border-left:4px solid #2B6495;border-radius:8px;">
        <div style="font-size:12px;font-weight:bold;text-transform:uppercase;color:#2B6495;letter-spacing:0.6px;margin-bottom:6px;">
          Your Ready-to-Paste Google Antigravity Prompt
        </div>
        <p style="margin:0 0 10px 0;font-size:13px;color:#334155;">
          Open your empty <strong>MyWebsite</strong> folder inside Google Antigravity, drop in your logo as <strong>logo.png</strong> (optional), then copy and paste the entire box below and press Enter.
        </p>
        <pre style="margin:0;padding:14px;background-color:#FFFFFF;border:1px solid #CBD5E1;border-radius:6px;font-family:Consolas,Menlo,Monaco,monospace;font-size:12px;line-height:1.55;color:#0F1722;white-space:pre-wrap;word-break:break-word;">${escapeHtml(generatedPrompt)}</pre>
      </div>`
    : "";

  if (lead.formType === "masterclass_prompt_builder") {
    expectationText =
      "Here is your personalized Google Antigravity prompt, ready to copy and paste live during the masterclass.";
  }

  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background-color:#F1F5F9;font-family:Arial,Helvetica,sans-serif;color:#0F1722;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F1F5F9;padding:24px 12px;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #CBD5E1;border-radius:10px;overflow:hidden;">
            <tr>
              <td>
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td width="50%" style="height:5px;background-color:#2B6495;font-size:0;line-height:0;">&nbsp;</td>
                    <td width="50%" style="height:5px;background-color:#B39252;font-size:0;line-height:0;">&nbsp;</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:22px 26px;background-color:#EEF5FB;border-bottom:1px solid #D7E8F5;">
                <div style="font-size:11px;font-weight:bold;text-transform:uppercase;color:#785F2F;letter-spacing:0.8px;">
                  Marketing &amp; AI Solutions | From Known to Icon
                </div>
                <h1 style="margin:6px 0 0 0;font-size:21px;color:#2B6495;">
                  SAMIIR HALADY
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 26px;font-size:14px;color:#334155;line-height:1.6;">
                <p style="margin:0 0 12px 0;">Hi <strong>${safeName}</strong>,</p>
                <p style="margin:0 0 14px 0;">${expectationText}</p>
                ${promptSectionHtml}
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-left:4px solid #B39252;border-radius:6px;margin:16px 0;">
                  <tr>
                    <td style="padding:12px 14px;font-size:13px;">
                      <div><strong>Reference ID:</strong> ${safeRef}</div>
                      <div style="margin-top:4px;"><strong>Inquiry Type:</strong> ${safeLabel}</div>
                    </td>
                  </tr>
                </table>
                ${
                  lead.formType !== "masterclass_prompt_builder"
                    ? `<p style="margin:0 0 18px 0;">
                  Prefer to lock a time on my calendar directly? Book a complimentary 30-minute Discovery Call below:
                </p>
                <div style="text-align:center;margin:18px 0;">
                  <a href="https://tidycal.com/samiir/generalinquiry" style="display:inline-block;padding:12px 22px;background-color:#2B6495;color:#FFFFFF;font-size:14px;font-weight:bold;text-decoration:none;border-radius:8px;">
                    Book Free 30-Min Discovery Call
                  </a>
                </div>`
                    : `<p style="margin:0 0 12px 0;">
                  Keep your free <strong>Google Antigravity</strong> app installed, create an empty <strong>MyWebsite</strong> folder on your Desktop, and check this inbox right as the live masterclass starts.
                </p>`
                }
                <p style="margin:18px 0 0 0;font-size:13px;color:#475569;">
                  Warm regards,<br />
                  <strong style="color:#2B6495;">Samiir Halady</strong><br />
                  Marketing &amp; AI Solutions | samiir@samiirhalady.com
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 26px;background-color:#F8FAFC;border-top:1px solid #E2E8F0;text-align:center;font-size:11px;color:#64748B;">
                <a href="https://samiirhalady.com" style="color:#2B6495;text-decoration:none;">https://samiirhalady.com</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function handler(event: {
  httpMethod: string;
  headers?: Record<string, string | undefined>;
  body: string | null;
}) {
  const reqHeaders = event.headers || {};
  const corsOrigin = getCorsOrigin(reqHeaders);

  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": corsOrigin,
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

  const formType = (payload.formType || "").trim();
  const name = (payload.name || "").trim();
  const email = (payload.email || "").trim();
  const whatsapp = (payload.whatsapp || "").trim();
  const message = (payload.message || "").trim();

  if (!name || (formType !== "whatsapp_smart_gate" && !email && !whatsapp)) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        ok: false,
        error:
          "Name and at least one contact method (email or WhatsApp) are required.",
      }),
    };
  }

  // Run multi-layer anti-spam check BEFORE any email or Google Sheet write
  const spamCheck = checkForSpam({
    headers: reqHeaders,
    formType,
    name,
    email,
    whatsapp,
    message,
    honeypot: payload.honeypot,
    formLoadedAt: payload.formLoadedAt,
    skipTimingCheck: formType === "solopreneur_wheel_spin_update",
  });

  if (spamCheck.blocked) {
    console.warn("SPAM_LEAD_BLOCKED", {
      reason: spamCheck.reason,
      formType,
      sourcePath: payload.sourcePath || "/",
    });
    // Return silent 200 OK so bots do not learn which rule caught them
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": corsOrigin,
      },
      body: JSON.stringify({
        ok: true,
        leadId: `SH-${Date.now().toString(36).toUpperCase()}`,
        filtered: true,
        forwarded: false,
        adminNotified: false,
        userConfirmed: false,
      }),
    };
  }

  const leadId = `SH-${Date.now().toString(36).toUpperCase()}`;
  const enrichedLead: EnrichedLead = {
    leadId,
    receivedAt: new Date().toISOString(),
    formType,
    name,
    email,
    whatsapp,
    website: (payload.website || "").trim(),
    message,
    sourcePath: payload.sourcePath || "/",
    utm: payload.utm || {},
    metadata: payload.metadata || {},
  };

  console.log("NEW_LEAD_CAPTURED", JSON.stringify(enrichedLead));

  const formLabel = FORM_LABELS[formType] || formType;
  let adminNotified = false;
  let userConfirmed = false;

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const fromAddress =
    process.env.SMTP_FROM || "Samiir Halady <samiir@samiirhalady.com>";

  // Send admin alert + user confirmation emails (skip wheel diagnostic & silent spin updates)
  if (
    smtpUser &&
    smtpPass &&
    formType !== "iconic_wheel_10_spoke_diagnostic" &&
    formType !== "solopreneur_wheel_spin_update"
  ) {
    try {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: fromAddress,
        to: "samiir@samiirhalady.com",
        replyTo: email && email.includes("@") ? email : "samiir@samiirhalady.com",
        subject: `[Lead] ${formLabel}: ${name} (${leadId})`,
        html: buildAdminAlertHtml(enrichedLead, formLabel),
      });
      adminNotified = true;

      if (email && isValidEmail(email)) {
        const userSubject =
          formType === "masterclass_prompt_builder"
            ? `Your Google Antigravity Prompt (${leadId}) | Masterclass`
            : `Received: ${formLabel} (${leadId}) | Samiir Halady`;
        await transporter.sendMail({
          from: fromAddress,
          to: email,
          replyTo: "samiir@samiirhalady.com",
          subject: userSubject,
          html: buildUserConfirmationHtml(enrichedLead, formLabel),
        });
        userConfirmed = true;
      }
    } catch (err) {
      console.error("LEAD_SMTP_ERROR", err);
    }
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  let forwarded = false;

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        redirect: "follow",
        body: JSON.stringify(enrichedLead),
      });
      forwarded = res.ok;
    } catch (err) {
      console.error("LEAD_WEBHOOK_FORWARD_ERROR", err);
    }
  }

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": corsOrigin,
    },
    body: JSON.stringify({
      ok: true,
      leadId,
      forwarded,
      adminNotified,
      userConfirmed,
    }),
  };
}

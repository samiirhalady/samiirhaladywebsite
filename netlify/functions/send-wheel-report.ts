import nodemailer from "nodemailer";
import {
  checkForSpam,
  getCorsOrigin,
  isValidEmail,
} from "./_spamGuard";

interface ReportSpoke {
  id: string;
  name: string;
  shortLabel: string;
  pillar: "marketing" | "ai";
  recommendedPercent: number;
  currentRating: number;
  idealLevel: number;
  priority: string;
  nextAction: string;
}

interface ReportPriorityMove {
  title: string;
  description: string;
  ctaLabel: string;
  ctaRoute: string;
  external?: boolean;
}

interface WheelReportPayload {
  recipientName?: string;
  recipientEmail?: string;
  businessName?: string;
  overallScore?: number;
  aiReadinessScore?: number;
  wheelStatus?: string;
  themeStatusLabel?: string;
  spokes?: ReportSpoke[];
  topPriorities?: ReportPriorityMove[];
  honeypot?: string;
  formLoadedAt?: number;
}

const SPOKE_COLORS: Record<string, string> = {
  "website-seo": "#1B4264",
  search: "#22537D",
  "online-ads": "#2B6495",
  "content-marketing": "#3B77AA",
  "pr-influencers": "#4E8CBF",
  "offline-ads": "#6AA2D0",
  "social-media": "#88B8DF",
  events: "#A8CCE9",
  "ai-visibility": "#B39252",
  "ai-automation-apps": "#D98A16",
};

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveLinkUrl(route: string): string {
  if (route.startsWith("http://") || route.startsWith("https://")) {
    return route;
  }
  const clean = route.startsWith("/") ? route : `/${route}`;
  return `https://samiirhalady.com${clean}`;
}

function buildGraphicalEmailHtml(payload: Required<WheelReportPayload>): string {
  const safeName = escapeHtml(payload.recipientName);
  const safeBiz = escapeHtml(payload.businessName || "Your Business");
  const safeStatus = escapeHtml(payload.wheelStatus);
  const safeTheme = escapeHtml(payload.themeStatusLabel);

  const marketingTotal = payload.spokes
    .filter((s) => s.pillar === "marketing")
    .reduce((sum, s) => sum + (Number(s.recommendedPercent) || 0), 0);
  const aiTotal = Math.max(0, 100 - marketingTotal);

  const stackedCells = payload.spokes
    .filter((s) => Number(s.recommendedPercent) > 0)
    .map((s) => {
      const color = SPOKE_COLORS[s.id] || "#2B6495";
      const pct = Math.max(1, Number(s.recommendedPercent) || 0);
      return `<td width="${pct}%" style="width:${pct}%;height:18px;background-color:${color};font-size:0;line-height:0;" title="${escapeHtml(
        s.name
      )}: ${pct}%">&nbsp;</td>`;
    })
    .join("");

  const barRows = payload.spokes
    .map((s) => {
      const color = SPOKE_COLORS[s.id] || "#2B6495";
      const pct = Math.max(0, Math.min(100, Number(s.recommendedPercent) || 0));
      const barWidth = Math.max(4, Math.min(100, pct * 4));
      const priorityBg =
        s.priority === "Fix First"
          ? "#FAF6EE"
          : s.priority === "Strengthen"
          ? "#EEF5FB"
          : "#F1F5F9";
      const priorityText =
        s.priority === "Fix First"
          ? "#785F2F"
          : s.priority === "Strengthen"
          ? "#2B6495"
          : "#475569";

      return `
        <tr>
          <td style="padding:10px 8px;border-bottom:1px solid #E2E8F0;vertical-align:middle;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="16" style="vertical-align:middle;padding-right:8px;">
                  <span style="display:inline-block;width:10px;height:10px;border-radius:999px;background-color:${color};">&nbsp;</span>
                </td>
                <td style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;color:#0F1722;">
                  ${escapeHtml(s.name)}
                </td>
                <td align="right" style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#475569;white-space:nowrap;">
                  Current: <strong>${Number(s.currentRating) || 0}/4</strong> &nbsp;|&nbsp;
                  Ideal: <strong style="color:#2B6495;">${pct}%</strong>
                </td>
                <td width="90" align="right" style="vertical-align:middle;padding-left:8px;">
                  <span style="display:inline-block;padding:2px 8px;border-radius:12px;background-color:${priorityBg};color:${priorityText};font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:bold;white-space:nowrap;">
                    ${escapeHtml(s.priority)}
                  </span>
                </td>
              </tr>
              <tr>
                <td></td>
                <td colspan="3" style="padding-top:6px;">
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F1F5F9;border-radius:6px;overflow:hidden;">
                    <tr>
                      <td width="${barWidth}%" style="width:${barWidth}%;height:10px;background-color:${color};border-radius:6px;font-size:0;line-height:0;">&nbsp;</td>
                      <td style="height:10px;font-size:0;line-height:0;">&nbsp;</td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>`;
    })
    .join("");

  const priorityCards = payload.topPriorities
    .map((move, idx) => {
      const targetUrl = escapeHtml(resolveLinkUrl(move.ctaRoute));
      return `
        <tr>
          <td style="padding-bottom:10px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-left:4px solid ${
              idx === 0 ? "#B39252" : "#2B6495"
            };border-radius:8px;">
              <tr>
                <td style="padding:14px 16px;">
                  <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:bold;text-transform:uppercase;color:#785F2F;letter-spacing:0.5px;">
                    Priority #${idx + 1}
                  </div>
                  <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;color:#0F1722;margin-top:4px;">
                    ${escapeHtml(move.title)}
                  </div>
                  <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#475569;line-height:1.5;margin-top:6px;">
                    ${escapeHtml(move.description)}
                  </div>
                  <div style="margin-top:10px;">
                    <a href="${targetUrl}" style="font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:bold;color:#2B6495;text-decoration:none;">
                      ${escapeHtml(move.ctaLabel)} &rarr;
                    </a>
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>`;
    })
    .join("");

  return `<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Your 10-Spoke Iconic Wheel Plan</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F1F5F9;font-family:Arial,Helvetica,sans-serif;color:#0F1722;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F1F5F9;padding:24px 12px;">
      <tr>
        <td align="center">
          <table width="640" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;width:100%;background-color:#FFFFFF;border:1px solid #CBD5E1;border-radius:12px;overflow:hidden;">
            <!-- Brand Split Top Bar -->
            <tr>
              <td>
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td width="50%" style="height:6px;background-color:#2B6495;font-size:0;line-height:0;">&nbsp;</td>
                    <td width="50%" style="height:6px;background-color:#B39252;font-size:0;line-height:0;">&nbsp;</td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Header -->
            <tr>
              <td style="padding:24px 28px 18px 28px;background-color:#EEF5FB;border-bottom:1px solid #D7E8F5;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;color:#785F2F;">
                  Marketing &amp; AI Solutions | From Known to Icon
                </div>
                <h1 style="margin:6px 0 4px 0;font-family:Arial,Helvetica,sans-serif;font-size:22px;font-weight:bold;color:#2B6495;">
                  SAMIIR HALADY
                </h1>
                <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#334155;line-height:1.5;">
                  Hi ${safeName}, here is your custom <strong>10-Spoke Iconic Wheel Blueprint</strong> for <strong>${safeBiz}</strong>.
                </p>
              </td>
            </tr>

            <!-- 3 KPI Cards -->
            <tr>
              <td style="padding:20px 28px 8px 28px;">
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td width="32%" style="background-color:#EEF5FB;border-top:4px solid #2B6495;border-radius:8px;padding:12px;vertical-align:top;">
                      <div style="font-size:10px;font-weight:bold;text-transform:uppercase;color:#475569;">Wheel Balance</div>
                      <div style="font-size:24px;font-weight:bold;color:#2B6495;margin-top:4px;">${payload.overallScore}/100</div>
                      <div style="font-size:11px;font-weight:bold;color:#0F1722;margin-top:2px;">${safeStatus}</div>
                    </td>
                    <td width="2%">&nbsp;</td>
                    <td width="32%" style="background-color:#FAF6EE;border-top:4px solid #B39252;border-radius:8px;padding:12px;vertical-align:top;">
                      <div style="font-size:10px;font-weight:bold;text-transform:uppercase;color:#475569;">AI Readiness</div>
                      <div style="font-size:24px;font-weight:bold;color:#785F2F;margin-top:4px;">${payload.aiReadinessScore}/100</div>
                      <div style="font-size:11px;color:#475569;margin-top:2px;">Visibility &amp; Automation</div>
                    </td>
                    <td width="2%">&nbsp;</td>
                    <td width="32%" style="background-color:#EEF5FB;border-top:4px solid #2B6495;border-radius:8px;padding:12px;vertical-align:top;">
                      <div style="font-size:10px;font-weight:bold;text-transform:uppercase;color:#475569;">Central Theme Hub</div>
                      <div style="font-size:15px;font-weight:bold;color:#2B6495;margin-top:6px;">${safeTheme}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Graphical 100% Recommended Mix Stacked Bar -->
            <tr>
              <td style="padding:18px 28px 10px 28px;">
                <h2 style="margin:0 0 6px 0;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#2B6495;">
                  Recommended 10-Spoke Media Mix <span style="color:#B39252;">(100% Focus Split)</span>
                </h2>
                <p style="margin:0 0 12px 0;font-size:12px;color:#475569;">
                  8 Core Marketing Arms: <strong style="color:#2B6495;">${marketingTotal}%</strong> &nbsp;|&nbsp;
                  2 AI Growth Arms: <strong style="color:#785F2F;">${aiTotal}%</strong>
                </p>
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-radius:8px;overflow:hidden;border:1px solid #CBD5E1;">
                  <tr>${stackedCells}</tr>
                </table>
              </td>
            </tr>

            <!-- Graphical Horizontal Bar Chart for All 10 Spokes -->
            <tr>
              <td style="padding:8px 28px 18px 28px;">
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  ${barRows}
                </table>
              </td>
            </tr>

            <!-- Top 3 Priority Moves -->
            <tr>
              <td style="padding:6px 28px 18px 28px;">
                <h2 style="margin:0 0 10px 0;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#2B6495;">
                  Your Top 3 <span style="color:#B39252;">Priority Moves</span>
                </h2>
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  ${priorityCards}
                </table>
              </td>
            </tr>

            <!-- Next Step Callout -->
            <tr>
              <td style="padding:20px 28px;background-color:#EEF5FB;border-top:3px solid #B39252;text-align:center;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#2B6495;">
                  Want to Walk Through This Plan Together?
                </div>
                <p style="margin:6px 0 16px 0;font-size:13px;color:#334155;line-height:1.5;">
                  Book a complimentary 30-minute walkthrough on my calendar, or simply hit Reply to this email (samiir@samiirhalady.com) and I will send back a 2-minute personal voice review.
                </p>
                <a href="https://tidycal.com/samiir/generalinquiry" style="display:inline-block;padding:12px 24px;background-color:#2B6495;color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;text-decoration:none;border-radius:8px;">
                  Book Free 30-Min Result Walkthrough
                </a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:14px 28px;background-color:#FFFFFF;border-top:1px solid #E2E8F0;text-align:center;font-size:11px;color:#64748B;">
                Samiir Halady | Marketing &amp; AI Solutions | <a href="https://samiirhalady.com" style="color:#2B6495;text-decoration:none;">samiirhalady.com</a>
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

  let raw: WheelReportPayload = {};
  try {
    raw = JSON.parse(event.body || "{}");
  } catch {
    return {
      statusCode: 400,
      body: JSON.stringify({ ok: false, error: "Invalid JSON payload" }),
    };
  }

  const recipientEmail = (raw.recipientEmail || "").trim();
  const recipientName = (raw.recipientName || "Founder").trim();
  const spokes = Array.isArray(raw.spokes) ? raw.spokes : [];

  if (!isValidEmail(recipientEmail) || spokes.length === 0) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        ok: false,
        error: "Valid non-disposable recipientEmail and 10-spoke results are required.",
      }),
    };
  }

  // Block bots from abusing your Gmail SMTP to send wheel reports
  const spamCheck = checkForSpam({
    headers: reqHeaders,
    formType: "iconic_wheel_10_spoke_diagnostic",
    name: recipientName,
    email: recipientEmail,
    whatsapp: "",
    message: "",
    honeypot: raw.honeypot,
    formLoadedAt: raw.formLoadedAt,
    skipTimingCheck: !raw.formLoadedAt,
  });

  if (spamCheck.blocked) {
    console.warn("SPAM_WHEEL_REPORT_BLOCKED", { reason: spamCheck.reason });
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": corsOrigin,
      },
      body: JSON.stringify({ ok: true, sent: false, filtered: true }),
    };
  }

  const normalizedPayload: Required<WheelReportPayload> = {
    recipientName,
    recipientEmail,
    businessName: (raw.businessName || "Your Business").trim(),
    overallScore: Number(raw.overallScore) || 0,
    aiReadinessScore: Number(raw.aiReadinessScore) || 0,
    wheelStatus: (raw.wheelStatus || "Wobbly Wheel").trim(),
    themeStatusLabel: (raw.themeStatusLabel || "Needs Sharpening").trim(),
    spokes,
    topPriorities: Array.isArray(raw.topPriorities) ? raw.topPriorities : [],
  };

  const subject = `Your 10-Spoke Iconic Wheel Plan (${normalizedPayload.overallScore}/100) | Samiir Halady`;
  const html = buildGraphicalEmailHtml(normalizedPayload);
  const fromAddress =
    process.env.SMTP_FROM || "Samiir Halady <samiir@samiirhalady.com>";

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const resendKey = process.env.RESEND_API_KEY;

  if (smtpUser && smtpPass) {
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
        to: recipientEmail,
        replyTo: "samiir@samiirhalady.com",
        bcc: "samiir@samiirhalady.com",
        subject,
        html,
      });

      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ok: true, sent: true, provider: "smtp" }),
      };
    } catch (err) {
      console.error("WHEEL_REPORT_SMTP_ERROR", err);
      return {
        statusCode: 500,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ok: false,
          sent: false,
          error: "SMTP email delivery failed",
        }),
      };
    }
  }

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipientEmail],
          reply_to: "samiir@samiirhalady.com",
          bcc: ["samiir@samiirhalady.com"],
          subject,
          html,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("WHEEL_REPORT_RESEND_ERROR", text);
        return {
          statusCode: 500,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ok: false,
            sent: false,
            error: "Resend email delivery failed",
          }),
        };
      }

      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ok: true, sent: true, provider: "resend" }),
      };
    } catch (err) {
      console.error("WHEEL_REPORT_RESEND_EXCEPTION", err);
      return {
        statusCode: 500,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ok: false,
          sent: false,
          error: "Resend request failed",
        }),
      };
    }
  }

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ok: true,
      sent: false,
      reason: "email_not_configured",
    }),
  };
}

import crypto from "node:crypto";

interface RazorpayVerifyPayload {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  customerName?: string;
  customerEmail?: string;
}

/**
 * Verifies Razorpay HMAC-SHA256 payment signatures server-side before
 * unlocking the paid consulting TidyCal slot picker.
 */
export async function handler(event: {
  httpMethod: string;
  body: string | null;
}) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ ok: false, error: "Method not allowed" }),
    };
  }

  let body: RazorpayVerifyPayload = {};
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return {
      statusCode: 400,
      body: JSON.stringify({ ok: false, error: "Invalid JSON payload" }),
    };
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ok: true,
        verified: false,
        demoMode: true,
        message:
          "RAZORPAY_KEY_SECRET is not configured yet in Netlify environment variables.",
      }),
    };
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        ok: false,
        verified: false,
        error: "Missing Razorpay payment verification parameters.",
      }),
    };
  }

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  const verified = crypto.timingSafeEqual(
    Buffer.from(expectedSignature),
    Buffer.from(razorpay_signature)
  );

  return {
    statusCode: verified ? 200 : 400,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ok: verified,
      verified,
      paymentId: razorpay_payment_id,
    }),
  };
}

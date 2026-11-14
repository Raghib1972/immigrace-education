// POST /api/verify-payment  { orderId, paymentId, signature, planId }
// Verifies Razorpay's HMAC signature and that the order matches the plan's real price.
import crypto from "node:crypto";
import { PRICES } from "../shared/plans.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { orderId, paymentId, signature, planId } = req.body || {};
  const keyId = process.env.RAZORPAY_KEY_ID, secret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !secret) return res.status(503).json({ error: "Payments not configured" });
  if (!orderId || !paymentId || !signature) return res.status(400).json({ verified: false, error: "Missing fields" });

  const expected = crypto.createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(String(signature));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(400).json({ verified: false, error: "Invalid signature" });

  // Defence in depth: the order must be for this plan at the real price.
  try {
    const r = await fetch(`https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}`, {
      headers: { Authorization: "Basic " + Buffer.from(`${keyId}:${secret}`).toString("base64") },
    });
    const order = await r.json();
    if (!r.ok || order.notes?.planId !== planId || order.amount !== Math.round((PRICES[planId] || 0) * 100)) {
      return res.status(400).json({ verified: false, error: "Order does not match plan" });
    }
  } catch {
    return res.status(502).json({ verified: false, error: "Could not confirm order" });
  }
  return res.status(200).json({ verified: true, paymentId });
}

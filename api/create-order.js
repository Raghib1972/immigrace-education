// POST /api/create-order  { planId, customer: { name, whatsapp, email } }
// Creates a Razorpay order for the SERVER-SIDE price of the plan.
import { PRICES } from "../shared/plans.js";

const clean = (v, n = 120) => String(v ?? "").slice(0, n);

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { planId, customer = {} } = req.body || {};
  const price = PRICES[planId];
  if (!Number.isFinite(price) || price <= 0) return res.status(400).json({ error: "Unknown or unpriced plan" });

  const keyId = process.env.RAZORPAY_KEY_ID, secret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !secret) return res.status(503).json({ error: "Online payment is not configured", code: "not_configured" });

  try {
    const r = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: { Authorization: "Basic " + Buffer.from(`${keyId}:${secret}`).toString("base64"), "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: Math.round(price * 100), currency: "INR", receipt: `imm_${Date.now()}`,
        notes: { planId, name: clean(customer.name), whatsapp: clean(customer.whatsapp, 20), email: clean(customer.email) },
      }),
    });
    const order = await r.json();
    if (!r.ok) return res.status(502).json({ error: "Could not create order", detail: order?.error?.description });
    return res.status(200).json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId });
  } catch {
    return res.status(502).json({ error: "Payment service unreachable" });
  }
}

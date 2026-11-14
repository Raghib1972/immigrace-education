// Razorpay Checkout, backed by /api/create-order and /api/verify-payment (see /api).
// The amount is decided on the SERVER from shared/plans.js, never by the browser.
const SRC = "https://checkout.razorpay.com/v1/checkout.js";
let loading;

function loadScript() {
  if (window.Razorpay) return Promise.resolve(true);
  if (loading) return loading;
  loading = new Promise((res) => {
    const s = document.createElement("script");
    s.src = SRC; s.onload = () => res(true); s.onerror = () => { loading = null; res(false); };
    document.body.appendChild(s);
  });
  return loading;
}

const post = async (url, body) => {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data };
};

/** Resolves { paymentId } once the payment is VERIFIED by the server.
 *  Rejects with { dismissed:true } (user closed it), { notConfigured:true }, or an Error. */
export async function payWithRazorpay({ plan, customer }) {
  const order = await post("/api/create-order", { planId: plan.id, customer });
  if (order.status === 503 || order.status === 404) throw { notConfigured: true };
  if (!order.ok) throw new Error(order.data?.error || "Could not start payment. Please try again.");
  if (!(await loadScript())) throw new Error("Payment window could not load. Please check your connection.");

  const paid = await new Promise((resolve, reject) => {
    const rzp = new window.Razorpay({
      key: order.data.keyId, order_id: order.data.orderId, amount: order.data.amount, currency: order.data.currency,
      name: "Immigrace", description: plan.name,
      prefill: { name: customer.name, email: customer.email, contact: customer.whatsapp },
      theme: { color: "#0F2557" },
      handler: (r) => resolve(r),
      modal: { ondismiss: () => reject({ dismissed: true }) },
    });
    rzp.on("payment.failed", (r) => reject(new Error(r.error?.description || "Payment failed")));
    rzp.open();
  });

  const v = await post("/api/verify-payment", { orderId: paid.razorpay_order_id, paymentId: paid.razorpay_payment_id, signature: paid.razorpay_signature, planId: plan.id });
  if (!v.ok || !v.data.verified) throw new Error("We could not verify your payment. If money was deducted, contact us with payment ID " + paid.razorpay_payment_id);
  return { paymentId: paid.razorpay_payment_id };
}

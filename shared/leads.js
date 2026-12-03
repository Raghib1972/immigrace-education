// Lead validation shared by the browser (quick feedback) and /api/leads (the real check).
export const PHONE_RE = /^\+?[0-9\s-]{10,15}$/;
export const EMAIL_RE = /^\S+@\S+\.\S+$/;

// Only these fields are ever stored. Anything else a client sends is dropped.
const MAX = {
  name: 100, whatsapp: 20, email: 120, message: 2000, interest: 120, course: 80, goal: 80, targetDate: 120, ability: 200,
  source: 120, program: 80, planId: 60, plan: 120, amount: 12, paymentId: 80, status: 40, stage: 80, topAreas: 200, answers: 4000,
  utm_source: 100, utm_medium: 100, utm_campaign: 100, utm_term: 100, utm_content: 100, referrer: 100, landing: 200, page: 200, idempotencyKey: 80,
};
const TYPE_RE = /^[a-z0-9-]{2,40}$/;
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const text = (v, n) => String(v ?? "").replace(CONTROL, "").trim().slice(0, n);

/** Returns { ok, errors, clean }. `clean` is safe to store. */
export function sanitizeLead(input = {}) {
  const errors = {};
  const type = String(input.type ?? "");
  if (!TYPE_RE.test(type)) errors.type = "Unknown form.";

  const clean = { type };
  for (const [k, n] of Object.entries(MAX)) if (input[k] !== undefined && input[k] !== null && input[k] !== "") clean[k] = text(input[k], n);

  if (!clean.name) errors.name = "Please enter your name.";
  if (clean.whatsapp && !PHONE_RE.test(clean.whatsapp)) errors.whatsapp = "Enter a valid WhatsApp number.";
  if (clean.email && !EMAIL_RE.test(clean.email)) errors.email = "Enter a valid email address.";
  if (!clean.whatsapp && !clean.email) errors.contact = "Add a WhatsApp number or an email so we can reach you.";

  if (input.privacyConsent !== true) errors.consent = "Please confirm so we can contact you about your request.";
  clean.privacyConsent = input.privacyConsent === true;
  clean.marketingOptIn = input.marketingOptIn === true; // separate, optional, never assumed

  return { ok: Object.keys(errors).length === 0, errors, clean };
}

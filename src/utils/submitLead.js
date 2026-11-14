import { track } from "./analytics";
// Sends a lead to a Google Apps Script web app (see docs/google-apps-script.js).
// Set VITE_SHEETS_URL in .env. Without it, leads are only logged in dev so the UI still works.
export async function submitLead(type, data) {
  const url = import.meta.env.VITE_SHEETS_URL;
  track("generate_lead", { lead_type: type });
  const payload = { type, submittedAt: new Date().toISOString(), page: window.location.pathname, ...data };
  if (!url) {
    if (import.meta.env.DEV) console.info("[lead - VITE_SHEETS_URL not set]", payload);
    return { ok: true, skipped: true };
  }
  try {
    await fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e };
  }
}

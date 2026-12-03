// POST /api/leads  (JSON). The only way the website stores a lead.
// Validates server-side, then forwards to your Google Apps Script web app using
// LEADS_WEBHOOK_URL (server-only env var, never exposed to the browser).
import crypto from "node:crypto";
import { sanitizeLead } from "../shared/leads.js";

const WINDOW_MS = 10 * 60 * 1000, MAX_PER_WINDOW = 8;
const hits = new Map();   // ip -> timestamps   (per warm serverless instance: a speed bump, not a firewall)
const seen = new Map();   // idempotencyKey -> { leadId, at }

const prune = (now) => {
  for (const [k, v] of seen) if (now - v.at > WINDOW_MS) seen.delete(k);
  for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
};

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method not allowed" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  if (!body || typeof body !== "object" || Array.isArray(body)) return res.status(400).json({ ok: false, error: "Invalid request" });

  const now = Date.now();
  prune(now);
  const ip = String(req.headers?.["x-forwarded-for"] || "").split(",")[0].trim() || req.socket?.remoteAddress || "unknown";
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return res.status(429).json({ ok: false, error: "Too many requests" });
  hits.set(ip, [...recent, now]);

  // Honeypot: people never see this field. Pretend success so bots learn nothing.
  if (body.website) return res.status(200).json({ ok: true, leadId: "L-ignored" });

  const { ok, errors, clean } = sanitizeLead(body);
  if (!ok) return res.status(400).json({ ok: false, error: "validation", errors });

  const key = clean.idempotencyKey;
  if (key && seen.has(key)) return res.status(200).json({ ok: true, leadId: seen.get(key).leadId, duplicate: true });

  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) return res.status(503).json({ ok: false, error: "Lead storage is not configured", code: "not_configured" });

  const leadId = `L-${now.toString(36)}-${crypto.randomBytes(3).toString("hex")}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const r = await fetch(url, {
      method: "POST", redirect: "follow", signal: ctrl.signal,
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // Apps Script reads the raw body
      body: JSON.stringify({ ...clean, leadId, receivedAt: new Date(now).toISOString(), secret: process.env.LEADS_WEBHOOK_SECRET || "" }),
    });
    let j = null;
    try { j = await r.json(); } catch { /* not JSON (e.g. a Google sign-in page) */ }
    if (!r.ok || !j || j.ok !== true) return res.status(502).json({ ok: false, error: "Could not store the lead" });
  } catch {
    return res.status(502).json({ ok: false, error: "Lead storage unreachable" });
  } finally {
    clearTimeout(timer);
  }

  if (key) seen.set(key, { leadId, at: now });
  return res.status(200).json({ ok: true, leadId });
}

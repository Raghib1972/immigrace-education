// First-touch campaign info (UTM + referrer host) kept for this browser session only. No personal data.
const KEY = "immigrace-attribution";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

export function captureAttribution() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(window.location.search);
    const a = {};
    UTM.forEach((k) => { const v = q.get(k); if (v) a[k] = v.slice(0, 100); });
    try { a.referrer = document.referrer ? new URL(document.referrer).hostname : ""; } catch { a.referrer = ""; }
    a.landing = window.location.pathname;
    sessionStorage.setItem(KEY, JSON.stringify(a));
  } catch { /* storage unavailable: leads still work without attribution */ }
}

export function getAttribution() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch { return {}; }
}

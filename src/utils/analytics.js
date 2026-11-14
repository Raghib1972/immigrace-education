// Google Analytics 4. Loads only when VITE_GA_ID is set and the visitor has not enabled Do Not Track.
// Never send personal details (name, phone, email) as event parameters.
const ID = import.meta.env.VITE_GA_ID;
const dnt = () => typeof navigator !== "undefined" && (navigator.doNotTrack === "1" || window.doNotTrack === "1");

export function initAnalytics() {
  if (!ID || dnt() || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  const s = document.createElement("script");
  s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ID)}`;
  document.head.appendChild(s);
  window.gtag("js", new Date());
  window.gtag("config", ID, { send_page_view: false, anonymize_ip: true });
}
export const pageview = (path) => window.gtag?.("event", "page_view", { page_path: path, page_title: document.title });
export const track = (name, params = {}) => window.gtag?.("event", name, params);

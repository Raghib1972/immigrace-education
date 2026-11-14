import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "../../utils/constants";

const setTag = (selector, create, value) => {
  let el = document.head.querySelector(selector);
  if (!el) { el = create(); document.head.appendChild(el); }
  el.setAttribute(el.tagName === "LINK" ? "href" : "content", value);
};
const meta = (attr, key) => () => { const m = document.createElement("meta"); m.setAttribute(attr, key); return m; };

/** Per-page title, description, canonical, social tags, optional JSON-LD and noindex (no extra dependency). */
const Seo = ({ title, description, jsonLd, noindex = false }) => {
  const { pathname } = useLocation();
  useEffect(() => {
    const full = title ? `${title} | ${SITE.name}` : `${SITE.name} | ${SITE.tagline}`;
    const url = SITE.url + (pathname === "/" ? "" : pathname);
    document.title = full;
    if (description) {
      setTag('meta[name="description"]', meta("name", "description"), description);
      setTag('meta[property="og:description"]', meta("property", "og:description"), description);
      setTag('meta[name="twitter:description"]', meta("name", "twitter:description"), description);
    }
    setTag('meta[property="og:title"]', meta("property", "og:title"), full);
    setTag('meta[name="twitter:title"]', meta("name", "twitter:title"), full);
    setTag('meta[property="og:url"]', meta("property", "og:url"), url);
    setTag('link[rel="canonical"]', () => { const l = document.createElement("link"); l.rel = "canonical"; return l; }, url);
    setTag('meta[name="robots"]', meta("name", "robots"), noindex ? "noindex, follow" : "index, follow");
    let s;
    if (jsonLd) { s = document.createElement("script"); s.type = "application/ld+json"; s.text = JSON.stringify(jsonLd); document.head.appendChild(s); }
    return () => { if (s) s.remove(); };
  }, [title, description, jsonLd, noindex, pathname]);
  return null;
};
export default Seo;

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Fades/slides page blocks in as they scroll into view. Skips if the user prefers reduced motion. */
const ScrollReveal = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = [...document.querySelectorAll("main .wrap > *:not(.grid), main .wrap .grid > *")]
      .filter((e) => !e.closest("[role=dialog]") && !e.hasAttribute("data-no-reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target; io.unobserve(el);
        el.classList.add("rv-in");
        setTimeout(() => { el.classList.remove("rv", "rv-in"); el.style.removeProperty("--d"); }, 900);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => {
      const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.setProperty("--d", `${Math.min(sib, 6) * 70}ms`);
      el.classList.add("rv"); io.observe(el);
    });
    return () => { io.disconnect(); els.forEach((el) => el.classList.remove("rv", "rv-in")); };
  }, [pathname]);
  return null;
};
export default ScrollReveal;

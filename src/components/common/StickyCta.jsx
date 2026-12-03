import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/** Mobile-only bottom bar with the page's one primary action. Appears after the first screen, hides near the footer. */
const StickyCta = ({ to, label }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
      setShow(y > 500 && y < h - 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className={`lg:hidden fixed inset-x-0 bottom-0 z-40 p-3 bg-white/95 backdrop-blur border-t border-slate-200 transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!show}>
      <Link to={to} tabIndex={show ? 0 : -1} className="flex items-center justify-center gap-2 rounded-xl bg-brand-orange text-white font-bold py-3.5 shadow-md">{label}<ArrowRight className="w-4 h-4" /></Link>
    </div>
  );
};
export default StickyCta;

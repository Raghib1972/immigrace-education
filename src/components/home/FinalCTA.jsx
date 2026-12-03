import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, MessageCircle } from "lucide-react";
import { waLink } from "../../utils/constants";

const FinalCTA = () => (
  <section className="relative bg-brand-navy text-white mt-6 overflow-hidden" aria-labelledby="final-h">
    <svg className="absolute -top-px inset-x-0 w-full h-8 sm:h-12 text-white" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1440v22C1200 62 960 6 720 26S240 60 0 22z" fill="currentColor" /></svg>
    <div className="relative wrap pt-14 sm:pt-20 pb-10 sm:pb-12 grid lg:grid-cols-[1.2fr_auto] gap-8 items-center">
      <div>
        <p className="text-xs font-bold tracking-[0.18em] text-orange-300">NEED A STARTING POINT?</p>
        <h2 id="final-h" className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">Still Unsure Where to <span className="text-orange-300">Begin?</span></h2>
        <p className="mt-3 text-white/85 max-w-xl">Tell us what you're working towards. We'll help you understand your options and identify a sensible next step.</p>
        <p className="mt-2 text-sm text-white/70">No pressure to enrol.</p>
      </div>
      <div className="flex flex-col items-stretch lg:items-center gap-3">
        <Link to="/free-study-abroad-counselling" className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-orange hover:bg-orange-600 text-white text-lg font-bold px-8 py-4 shadow-lg shadow-orange-900/30 transition-colors"><CalendarDays className="w-5 h-5" />Talk to Us<ArrowRight className="w-5 h-5" /></Link>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white/90 hover:text-white"><MessageCircle className="w-4 h-4" />Chat on WhatsApp</a>
      </div>
    </div>
  </section>
);
export default FinalCTA;

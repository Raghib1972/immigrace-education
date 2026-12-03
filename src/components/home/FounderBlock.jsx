import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const FounderBlock = () => (
  <section className="py-8 sm:py-10" aria-labelledby="why-h">
    <div className="wrap">
      <div className="rounded-3xl bg-brand-sky/70 px-6 py-8 sm:px-10 sm:py-10 grid lg:grid-cols-[1.4fr_auto] gap-6 items-center">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.18em] text-brand-orange">WHY WE BUILT IMMIGRACE</p>
          <h2 id="why-h" className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy leading-tight">Education Decisions Deserve Time, Clarity and Honest Conversations.</h2>
          <p className="mt-3 text-brand-ink leading-relaxed">Immigrace is built around a simple belief: students and parents should understand their options before committing to an important education decision. We want families to feel comfortable asking questions, comparing possibilities and choosing a path that makes sense for them.</p>
        </div>
        <Link to="/about" className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-navy text-brand-navy font-bold px-6 py-3.5 hover:bg-white transition-colors">Learn About Immigrace<ArrowRight className="w-4 h-4" /></Link>
      </div>
    </div>
  </section>
);
export default FounderBlock;

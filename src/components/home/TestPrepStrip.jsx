import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { TESTS } from "../../data/homeData";

const TestPrepStrip = () => (
  <section className="pb-6" aria-labelledby="prep-h">
    <div className="wrap">
      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <h2 id="prep-h" className="t-h2 font-extrabold text-brand-navy tracking-tight">Prepare for Your Goals</h2>
          <p className="text-brand-muted mt-1">Get expert-led training for the world's most accepted tests.</p>
        </div>
        <Link to="/preparation" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-brand-blue hover:underline">View All Test Prep<ArrowRight className="w-4 h-4" /></Link>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {TESTS.map((t) => (
          <Link key={t.name} to={t.to} className="group flex items-center gap-4 rounded-2xl bg-white border border-slate-100 p-4 shadow-sm hover:shadow-md transition-shadow">
            <span className={`shrink-0 w-20 h-14 rounded-lg grid place-items-center text-xl font-black ${t.bg} ${t.color}`}>{t.name}</span>
            <span className="flex-1 min-w-0">
              <span className="block font-extrabold text-brand-navy">{t.name}</span>
              <span className="block text-xs text-brand-muted">{t.detail}</span>
            </span>
            <ChevronRight className="w-5 h-5 text-brand-blue" />
          </Link>
        ))}
      </div>
      <Link to="/preparation" className="sm:hidden mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">View All Test Prep<ArrowRight className="w-4 h-4" /></Link>
    </div>
  </section>
);
export default TestPrepStrip;

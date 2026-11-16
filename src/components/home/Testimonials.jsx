import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import { STORIES } from "../../data/homeData";

const initials = (n) => n.replace(".", "").split(" ").map((w) => w[0]).join("");
const BG = ["bg-brand-blue", "bg-orange-700", "bg-emerald-700"];

const Testimonials = () => (
  <section className="section" aria-labelledby="stories-h">
    <div className="wrap">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2 id="stories-h" className="t-h2 font-extrabold text-brand-navy tracking-tight">Real People. Real Clarity.</h2>
          <p className="text-brand-muted mt-1">Hear from students who found direction and took the next step with Immigrace.</p>
        </div>
        <Link to="/success-stories" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-brand-blue hover:underline whitespace-nowrap">View More Stories<ArrowRight className="w-4 h-4" /></Link>
      </div>
      <div className="relative h-40 sm:h-56 rounded-3xl overflow-hidden mb-6 shadow-md" data-no-reveal>
        <img src="/images/testimonials/testimonials-bg.jpg" alt="A group of happy students with books" width="1536" height="1024" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[50%_30%]" />
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {STORIES.map((s, i) => (
          <figure key={s.name} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 flex flex-col">
            <Quote className="w-6 h-6 text-brand-blue/40" aria-hidden="true" />
            <blockquote className="mt-2 text-sm text-brand-ink flex-1 leading-relaxed">{s.quote}</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className={`w-11 h-11 rounded-full grid place-items-center text-white font-bold text-sm ${BG[i]}`} aria-hidden="true">{initials(s.name)}</span>
              <span>
                <span className="block font-bold text-brand-navy text-sm">{s.name}</span>
                <span className="block text-xs text-brand-muted">{s.detail}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
export default Testimonials;

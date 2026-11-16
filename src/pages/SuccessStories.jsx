import { Quote } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import { STORIES } from "../data/homeData";
import ctaBg from "../assets/success/success-bg.jpg";

const BG = ["bg-brand-blue", "bg-orange-700", "bg-emerald-700"];
const initials = (n) => n.replace(".", "").split(" ").map((w) => w[0]).join("");

const SuccessStories = () => (
  <>
    <Seo title="Student Stories" description="Real students share how Immigrace helped them find direction and take the next step." />
    <section className="hero-wash"><div className="wrap pt-5 pb-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Resources" }, { label: "Student Stories" }]} />
      <div className="mt-8 grid md:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
        <div>
          <h1 className="t-h1 font-extrabold text-brand-navy tracking-tight">Real people. Real clarity.</h1>
          <p className="mt-3 max-w-2xl t-lead text-brand-ink">Hear from students who found direction and took the next step with Immigrace.</p>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white" data-no-reveal>
          <img src="/images/testimonials/testimonials-bg.jpg" alt="A group of smiling students holding books" width="1536" height="1024" className="w-full h-auto" />
        </div>
      </div>
    </div></section>
    <section className="section"><div className="wrap">
      <div className="grid md:grid-cols-3 gap-5">
        {STORIES.map((s, i) => (
          <figure key={s.name} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6 flex flex-col">
            <Quote className="w-7 h-7 text-brand-blue/40" aria-hidden="true" />
            <blockquote className="mt-3 text-brand-ink leading-relaxed flex-1">{s.quote}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3"><span className={`w-12 h-12 rounded-full grid place-items-center text-white font-bold ${BG[i]}`} aria-hidden="true">{initials(s.name)}</span><span><span className="block font-bold text-brand-navy">{s.name}</span><span className="block text-xs text-brand-muted">{s.detail}</span></span></figcaption>
          </figure>
        ))}
      </div>
    </div></section>
    <section className="relative overflow-hidden bg-brand-peach/70">
      <img src={ctaBg} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-25" />
      <div className="relative wrap py-12 flex flex-col md:flex-row items-center justify-between gap-5">
      <div><h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">Your story could be next</h2><p className="mt-2 text-brand-ink">Start with clarity. We'll help with the rest.</p></div>
      <Btn to="/career" variant="navy" size="lg" arrow>Discover My Path</Btn>
    </div></section>
  </>
);
export default SuccessStories;

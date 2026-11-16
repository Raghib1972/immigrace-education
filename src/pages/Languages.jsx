import { Check } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import SectionHeader from "../components/common/SectionHeader";
import PlanCards from "../components/prep/PlanCards";
import Accordion from "../components/common/Accordion";
import { LANGUAGES, LEVELS } from "../data/prepData";
import europeImg from "../assets/countries/europe.jpg";
import germanyFlag from "../assets/countries/germany.svg";

const FAQS = [
  { q: "Do I need a language certificate?", a: "Some programs and visas ask for one (such as A2 or B1), and others don't. Check your target university or visa requirement before you commit to a level." },
  { q: "How long does each level take?", a: "It depends on how often you practise. Most learners need a few months per level with regular classes and daily practice." },
  { q: "Can I start from zero?", a: "Yes. Our A1 to A2 courses assume no prior knowledge." },
];

const Languages = () => (
  <>
    <Seo title="French & German Courses" description="French and German language courses from A1 to B2 for study, work and life abroad." />
    <section className="hero-wash"><div className="wrap pt-5 pb-10">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Prepare", to: "/preparation" }, { label: "Languages" }]} />
      <div className="mt-8 grid md:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
        <div>
          <h1 className="t-h1 font-extrabold text-brand-navy tracking-tight">French & German Courses</h1>
          <p className="mt-3 max-w-2xl t-lead text-brand-ink">Open more doors for study, work and life abroad, from complete beginner to confident speaker.</p>
        </div>
        <div className="hidden md:grid grid-cols-2 gap-3" aria-hidden="true">
          <img src={europeImg} alt="" className="w-full h-32 object-cover rounded-2xl shadow-md border-4 border-white" />
          <img src={germanyFlag} alt="" className="w-full h-32 object-cover rounded-2xl shadow-md border-4 border-white" />
        </div>
      </div>
    </div></section>

    <section className="section"><div className="wrap">
      <SectionHeader title="Learn at every level" subtitle="Both languages follow the standard European CEFR levels." />
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{LEVELS.map(([c, n, d]) => <li key={c} className="rounded-2xl bg-brand-lilac/70 p-5"><p className="t-h2 font-black text-violet-600">{c}</p><p className="font-extrabold text-brand-navy">{n}</p><p className="text-sm text-brand-muted mt-1">{d}</p></li>)}</ol>
    </div></section>

    {Object.entries(LANGUAGES).map(([k, l], idx) => (
      <section key={k} className={idx % 2 ? "section" : "section bg-brand-sky/50"}><div className="wrap">
        <h2 className="t-h2 font-extrabold text-brand-navy flex items-center gap-3"><span className="t-h1" aria-hidden="true">{l.flag}</span>{l.name}</h2>
        <ul className="mt-4 mb-6 space-y-2">{l.why.map((w) => <li key={w} className="flex gap-2 text-brand-ink"><Check className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />{w}</li>)}</ul>
        <PlanCards plans={l.plans} program={l.name} />
      </div></section>
    ))}

    <section className="section"><div className="wrap max-w-3xl"><SectionHeader title="Common questions" /><Accordion items={FAQS} /></div></section>
  </>
);
export default Languages;

import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Compass, FileCheck2, Languages as LangIcon, Mic, Target, Users } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import SectionHeader from "../components/common/SectionHeader";
import Accordion from "../components/common/Accordion";
import { Ring, Meter } from "../components/viz/Charts";
import { TEST_LIST, COMPARE, LAST_CHECKED } from "../data/prepData";
import heroImg from "../assets/test/Test Preparation.jpg";
import whyImg from "../assets/test/Why Choose Our Test Preparation.jpg";
import readyImg from "../assets/test/ready.jpg";

const WHY = [
  { icon: Target, title: "Personalised plan", text: "Built from your starting level and target score." },
  { icon: Users, title: "Expert trainers", text: "Live guidance, not just recorded videos." },
  { icon: FileCheck2, title: "Practice and mocks", text: "Exam-style tests with honest feedback." },
  { icon: Mic, title: "Speaking and writing feedback", text: "The two skills that most need a coach." },
];
const FAQS = [
  { q: "Which test should I take?", a: "It depends on your destination, university and your own strengths. Our quick selector gives a recommendation in under two minutes, and you should always confirm what your university or visa category accepts." },
  { q: "Are IELTS, PTE and TOEFL all accepted in Australia and New Zealand?", a: "Generally yes for university admission, but requirements differ by course and visa type. Check your specific institution." },
  { q: "How early should I start?", a: "Many students start 6 to 8 weeks before the exam, but it depends on your current level. A free mock test shows where you stand." },
];

const Preparation = () => (
  <>
    <Seo title="Test Preparation" description="Expert-led IELTS, PTE and TOEFL preparation with live classes, practice and mock tests. Plus French and German." />
    <section className="hero-wash">
      <div className="wrap pt-5 pb-10 sm:pb-14">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Prepare" }]} />
        <div className="mt-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
        <div className="max-w-2xl">
          <h1 className="t-h1 font-extrabold text-brand-navy tracking-tight">Prepare for Your Goals</h1>
          <p className="mt-3 t-lead-lg text-brand-ink leading-snug">Expert-led training for the world's most accepted English tests.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Btn to="/preparation/test-selector" variant="navy" size="lg" arrow>Which Test Should I Take?</Btn>
            <Btn to="/preparation/mock-test" variant="outline" size="lg">Try a Free Mini Mock Test</Btn>
          </div>
        </div>
        <div className="max-w-sm w-full mx-auto" data-no-reveal>
        <img src={heroImg} alt="A student studying with books at a desk" width="1024" height="768" className="w-full h-44 md:h-40 object-cover rounded-3xl shadow-lg border-4 border-white" />
        <div className="hidden md:block mt-4 rounded-3xl bg-white/85 backdrop-blur border border-white shadow-xl p-5">
          <p className="text-xs font-semibold text-brand-blue">Sample study plan</p>
          <div className="mt-3 flex items-center gap-5">
            <Ring value={0.78} size={96} stroke={9}><span><b className="block text-xl text-brand-navy leading-none">7.0</b><span className="text-[11px] text-brand-muted">target</span></span></Ring>
            <div className="flex-1 space-y-2.5">
              <Meter label="Listening" value={0.8} color="bg-brand-blue" /><Meter label="Reading" value={0.7} color="bg-brand-green" /><Meter label="Writing" value={0.55} color="bg-brand-orange" /><Meter label="Speaking" value={0.65} color="bg-violet-500" />
            </div>
          </div>
          <p className="mt-3 text-[11px] text-brand-muted">Illustrative. Your plan starts from your own level.</p>
        </div>
        </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <div className="grid md:grid-cols-3 gap-4">
          {TEST_LIST.map((t) => (
            <Link key={t.slug} to={`/preparation/${t.slug}`} className="group rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className={`h-24 grid place-items-center bg-gradient-to-br ${t.tint}`}><span className="t-h2 font-black text-white">{t.name}</span></div>
              <div className="p-5"><p className="font-extrabold text-brand-navy">{t.full}</p><p className="mt-1 text-sm text-brand-muted">{t.tagline}</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">View course<ChevronRight className="w-4 h-4" /></span></div>
            </Link>
          ))}
        </div>
        <Link to="/preparation/languages" className="mt-4 flex items-center gap-4 rounded-2xl bg-brand-lilac/70 p-5 hover:shadow-md transition-shadow">
          <LangIcon className="w-9 h-9 text-violet-600 shrink-0" /><div className="flex-1"><p className="font-extrabold text-brand-navy">French & German courses</p><p className="text-sm text-brand-muted">For study, life and work abroad. A1 to B2.</p></div><ArrowRight className="w-5 h-5 text-brand-blue" />
        </Link>
      </div>
    </section>

    <section className="bg-brand-sky/50">
      <div className="wrap section">
        <SectionHeader title="IELTS vs PTE vs TOEFL" subtitle={`A quick comparison. Checked ${LAST_CHECKED}; confirm details on each test's official site.`} />
        <div role="region" aria-label="Comparison table (scrolls sideways on small screens)" tabIndex={0} className="overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="w-full text-sm min-w-[620px]">
            <thead><tr className="bg-brand-navy text-white text-left"><th className="p-4"><span className="sr-only">Feature</span></th>{TEST_LIST.map((t) => <th key={t.slug} className="p-4 font-bold">{t.name}</th>)}</tr></thead>
            <tbody>{COMPARE.map(([k, ...vals]) => <tr key={k} className="border-t border-slate-100"><th scope="row" className="p-4 text-left font-semibold text-brand-ink">{k}</th>{vals.map((x, i) => <td key={i} className="p-4 text-brand-muted">{x}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <div className="mt-6 text-center"><Btn to="/preparation/test-selector" variant="primary" arrow><Compass className="w-4 h-4" />Get my recommendation</Btn></div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <SectionHeader title="How we help you prepare" />
        <div className="grid lg:grid-cols-[0.8fr_1.4fr] gap-8 items-center">
          <img src={whyImg} alt="An illustration of a student preparing at a desk" width="525" height="350" loading="lazy" className="w-full h-auto rounded-3xl bg-brand-lilac/60 p-3" />
          <div className="grid sm:grid-cols-2 gap-4">
            {WHY.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl bg-brand-mint/70 p-5"><Icon className="w-7 h-7 text-brand-green" /><h3 className="mt-3 font-extrabold text-brand-navy">{title}</h3><p className="text-sm text-brand-muted mt-1">{text}</p></div>)}
          </div>
        </div>
      </div>
    </section>

    <section className="pb-12"><div className="wrap max-w-3xl"><SectionHeader title="Common questions" /><Accordion items={FAQS} /></div></section>

    <section className="bg-brand-peach/70">
      <div className="wrap py-10 flex flex-col md:flex-row items-center justify-between gap-5">
        <img src={readyImg} alt="Two students writing notes together" width="1600" height="1066" loading="lazy" className="w-full md:w-56 h-32 object-cover rounded-2xl shadow-md" />
        <div className="flex-1"><h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">Not sure where to start?</h2><p className="mt-2 text-brand-ink">Talk to a counsellor about your test plan and target score.</p></div>
        <Btn to="/career/counselling" variant="navy" size="lg" arrow>Book a Free Consultation</Btn>
      </div>
    </section>
  </>
);
export default Preparation;

import { useParams } from "react-router-dom";
import { ExternalLink, Info } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import Accordion from "../components/common/Accordion";
import PlanCards from "../components/prep/PlanCards";
import NotFound from "./NotFound";
import { TESTS, LAST_CHECKED } from "../data/prepData";
import heroImg from "../assets/hero/testprepation.jpg";

const H2 = ({ children }) => <h2 className="t-h2 font-extrabold text-brand-navy tracking-tight mb-5">{children}</h2>;

const TestPrepDetail = () => {
  const { test } = useParams();
  const t = TESTS[test];
  if (!t) return <NotFound />;
  return (
    <>
      <Seo title={`${t.name} Preparation`} description={`${t.name} preparation: format, scoring, who it suits, and our courses. ${t.tagline}`} />
      <section className={`bg-gradient-to-br ${t.tint} text-white`}>
        <div className="wrap pt-5 pb-10 sm:pb-14">
          <div className="[&_*]:!text-white/80"><Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Prepare", to: "/preparation" }, { label: t.name }]} /></div>
          <div className="mt-8 grid lg:grid-cols-[1.4fr_0.6fr] gap-8 items-center">
          <div>
          <h1 className="t-h1 font-extrabold tracking-tight">{t.name} Preparation</h1>
          <p className="mt-2 text-xl text-white/90 max-w-2xl">{t.tagline}</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Btn href="#courses" variant="outline" size="lg" onClick={(e) => { e.preventDefault(); document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" }); }}>View Courses</Btn>
            <Btn to="/preparation/mock-test" variant="ghost" size="lg" className="!text-white hover:!bg-white/10 border border-white/40">Try a Mini Mock Test</Btn>
          </div>
          </div>
          <img src={heroImg} alt="Students preparing together at a table" width="1600" height="1108" className="hidden lg:block w-full h-52 object-cover rounded-3xl border-4 border-white/30 shadow-xl" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid lg:grid-cols-2 gap-10">
          <div><H2>About {t.name}</H2><p className="text-brand-ink leading-relaxed">{t.about}</p>
            <dl className="mt-6 rounded-2xl border border-slate-200 divide-y divide-slate-100">{t.facts.map((f) => <div key={f.label} className="flex justify-between gap-4 p-4 text-sm"><dt className="text-brand-muted">{f.label}</dt><dd className="font-bold text-brand-navy text-right">{f.value}</dd></div>)}</dl>
          </div>
          <div><H2>Test format</H2>
            <ul className="space-y-3">{t.sections.map((s) => <li key={s.name} className={`rounded-xl p-4 ${t.bg}`}><p className="font-extrabold text-brand-navy">{s.name}</p><p className="text-sm text-brand-muted mt-0.5">{s.detail}</p></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="bg-brand-sky/50">
        <div className="wrap section"><H2>{t.name} may suit you if...</H2>
          <ul className="grid sm:grid-cols-2 gap-3">{t.bestFor.map((b) => <li key={b} className="rounded-xl bg-white p-4 text-brand-ink shadow-sm">{b}</li>)}</ul>
          <p className="mt-4 text-sm text-brand-muted">Not sure? <a className="font-semibold text-brand-blue underline" href="/preparation/test-selector">Use the test selector</a>.</p>
        </div>
      </section>

      <section id="courses" className="section scroll-mt-20"><div className="wrap"><H2>Our {t.name} courses</H2><PlanCards plans={t.plans} program={t.name} /></div></section>

      <section className="pb-12">
        <div className="wrap max-w-3xl"><H2>Frequently asked questions</H2><Accordion items={t.faqs} />
          <div className="mt-6 flex gap-3 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900"><Info className="w-5 h-5 shrink-0 mt-0.5" /><p>Test details checked {LAST_CHECKED}. Formats, fees and score requirements change, so confirm on the <a href={t.official.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold underline">{t.official.label}<ExternalLink className="w-3.5 h-3.5" /></a> and with your university.</p></div>
        </div>
      </section>
    </>
  );
};
export default TestPrepDetail;

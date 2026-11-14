import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, Compass, MessageCircle, Search, GraduationCap } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import SectionHeader from "../components/common/SectionHeader";
import { GlobeViz } from "../components/viz/Charts";
import { COUNTRY_LIST, COUNTRIES, LAST_CHECKED } from "../data/countries";
import australia from "../assets/countries/australia.jpg";

const TOOLS = [
  { icon: ClipboardCheck, title: "Eligibility Checker", text: "See how realistic your profile is for Australia and New Zealand.", to: "/study-abroad/eligibility", tint: "bg-brand-sky" },
  { icon: Compass, title: "Which Country Quiz", text: "6 questions to rank countries by your budget, goals and lifestyle.", to: "/study-abroad/country-quiz", tint: "bg-brand-mint" },
  { icon: Search, title: "Course Finder", text: "Know your career? Find the degrees and courses that lead there.", to: "/education", tint: "bg-brand-lilac" },
];
const COMPARE = [
  ["Main intakes", "Feb/Mar, Jul", "Feb, Jul"],
  ["Living-cost funds (visa)", "About AUD 29,710 / yr", "About NZD 20,000 / yr"],
  ["Work in term", "48 hrs / fortnight", "25 hrs / week"],
  ["Post-study work", "Temporary Graduate (485)", "Post Study Work Visa"],
  ["Feel", "Big cities, large intake", "Smaller, calmer, close support"],
];

const StudyAbroad = () => {
  const au = COUNTRIES.australia, nz = COUNTRIES["new-zealand"];
  const soon = COUNTRY_LIST.filter((c) => c.status === "soon");
  return (
    <>
      <Seo title="Study Abroad" description="Compare countries, costs and requirements. Start with Australia and New Zealand, with Canada, USA, UK and Germany coming soon." />
      <section className="hero-wash">
        <div className="wrap pt-5 pb-10 sm:pb-14">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Study Abroad" }]} />
          <div className="mt-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
          <div className="max-w-2xl">
            <h1 className="t-h1 font-extrabold text-brand-navy tracking-tight">Study Abroad</h1>
            <p className="mt-3 t-lead-lg text-brand-ink leading-snug">Compare countries, understand costs and requirements, and choose with clarity.</p>
            <p className="mt-4 text-brand-muted">We start with Australia and New Zealand, with detailed guidance and expert support. More countries are on the way.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Btn to="/study-abroad/country-quiz" variant="navy" size="lg" arrow>Find My Best Country</Btn>
              <Btn to="/study-abroad/eligibility" variant="outline" size="lg">Check Eligibility</Btn>
            </div>
          </div>
          <div className="hidden md:block max-w-[340px] w-full mx-auto" data-no-reveal><GlobeViz /></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeader title="Choose a destination" subtitle="Full guides for Australia and New Zealand. Others coming soon." />
          <div className="grid md:grid-cols-2 gap-5">
            {[au, nz].map((c, i) => (
              <article key={c.slug} className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                <div className={`relative h-44 ${i === 1 ? "bg-gradient-to-br from-teal-500 via-sky-600 to-brand-navy" : ""}`}>
                  {i === 0 && <img src={australia} alt="" loading="lazy" className="w-full h-full object-cover" />}
                  <span className="absolute left-4 -bottom-5 w-11 h-11 rounded-full bg-white shadow grid place-items-center text-xl" aria-hidden="true">{c.flag}</span>
                </div>
                <div className="p-5 pt-8 flex flex-col flex-1">
                  <h3 className="text-xl font-extrabold text-brand-navy">Study in {c.name}</h3>
                  <p className="text-sm text-brand-muted mt-1">{c.tagline}</p>
                  <ul className="mt-3 text-sm text-brand-ink space-y-1 flex-1">{c.why.slice(0, 3).map((w) => <li key={w}>• {w}</li>)}</ul>
                  <Link to={`/study-abroad/${c.slug}`} className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-navy text-white px-4 py-3 text-sm font-semibold hover:bg-brand-ink">Explore {c.name}<ArrowRight className="w-4 h-4" /></Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {soon.map((c) => (
              <Link key={c.slug} to={`/study-abroad/${c.slug}`} className="rounded-xl border border-slate-200 bg-white p-4 text-center hover:shadow-md transition-shadow">
                <span className="t-h2" aria-hidden="true">{c.flag}</span>
                <span className="block font-bold text-brand-navy mt-1">{c.name}</span>
                <span className="mt-1 inline-block rounded bg-slate-100 text-[11px] text-brand-muted px-2 py-0.5">Coming Soon</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="wrap">
          <SectionHeader title="Not sure where to begin?" subtitle="Use our free tools. No sign-up needed to try them." />
          <div className="grid md:grid-cols-3 gap-4">
            {TOOLS.map(({ icon: Icon, title, text, to, tint }) => (
              <Link key={to} to={to} className={`rounded-2xl p-6 ${tint} hover:shadow-md transition-shadow`}>
                <Icon className="w-8 h-8 text-brand-blue" /><h3 className="mt-3 text-lg font-extrabold text-brand-navy">{title}</h3><p className="mt-1 text-sm text-brand-muted">{text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">Try it<ArrowRight className="w-4 h-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-sky/50">
        <div className="wrap section">
          <SectionHeader title="Australia vs New Zealand at a glance" subtitle={`Indicative, checked ${LAST_CHECKED}. Confirm current rules on official sites.`} />
          <div role="region" aria-label="Comparison table (scrolls sideways on small screens)" tabIndex={0} className="overflow-x-auto rounded-2xl bg-white shadow-sm">
            <table className="w-full text-sm min-w-[520px]">
              <thead><tr className="text-left bg-brand-navy text-white"><th className="p-4 font-semibold"><span className="sr-only">Feature</span></th><th className="p-4 font-semibold">🇦🇺 Australia</th><th className="p-4 font-semibold">🇳🇿 New Zealand</th></tr></thead>
              <tbody>{COMPARE.map(([a, b, c]) => <tr key={a} className="border-t border-slate-100"><th scope="row" className="p-4 text-left font-semibold text-brand-ink">{a}</th><td className="p-4 text-brand-muted">{b}</td><td className="p-4 text-brand-muted">{c}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-brand-peach/70">
        <div className="wrap py-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <div><h2 className="t-h2 font-extrabold text-brand-navy tracking-tight flex items-center gap-2"><GraduationCap className="w-8 h-8" />Talk it through with us</h2><p className="mt-2 text-brand-ink">Free 1:1 guidance. Honest advice, including when abroad isn't the best answer.</p></div>
          <Btn to="/career/counselling" variant="navy" size="lg" arrow><MessageCircle className="w-4 h-4" />Book a Free Consultation</Btn>
        </div>
      </section>
    </>
  );
};
export default StudyAbroad;

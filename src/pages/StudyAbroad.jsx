import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, Compass, MessageCircle, Search, GraduationCap } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import SectionHeader from "../components/common/SectionHeader";
import CountryCard from "../components/study/CountryCard";
import { COUNTRY_LIST, LAST_CHECKED } from "../data/countries";

const TOOLS = [
  { icon: ClipboardCheck, title: "Eligibility Checker", text: "See how realistic your profile is for Australia and New Zealand.", to: "/study-abroad/eligibility", tint: "bg-brand-sky" },
  { icon: Compass, title: "Which Country Quiz", text: "6 questions to rank countries by your budget, goals and lifestyle.", to: "/study-abroad/country-quiz", tint: "bg-brand-mint" },
  { icon: Search, title: "Course Finder", text: "Know your career? Find the degrees and courses that lead there.", to: "/education", tint: "bg-brand-lilac" },
];

// Columns follow COUNTRY_LIST order: Australia, New Zealand, Canada, USA, UK, Germany.
const COMPARE = [
  ["Main intakes", "Feb/Mar, Jul", "Feb, Jul", "Sep, Jan, May", "Aug/Sep, Jan", "Sep, Jan", "Oct, Apr"],
  ["Living-cost funds (visa)", "About AUD 29,710 / yr", "About NZD 20,000 / yr", "CAD 23,448 / yr", "Shown on I-20 (varies)", "GBP 1,171 to 1,529 / month (9 months)", "EUR 11,904 / yr (blocked account)"],
  ["Typical tuition / yr", "AUD 20,000 to 50,000", "NZD 22,000 to 45,000", "CAD 15,000 to 45,000", "USD 20,000 to 60,000", "GBP 15,000 to 35,000", "Mostly free at public universities"],
  ["Work in term", "48 hrs / fortnight", "25 hrs / week", "Up to 24 hrs / week", "On campus, 20 hrs / week", "20 hrs / week", "140 full or 280 half days / yr"],
  ["Post-study work", "Temporary Graduate (485)", "Post Study Work Visa", "PGWP, up to 3 years", "OPT 12 months (+24 STEM)", "Graduate Route (18 months from Jan 2027)", "Up to 18 months to find a job"],
  ["Feel", "Big cities, large intake", "Smaller, calmer, close support", "Work-linked, competitive entry", "Huge choice, highest cost", "Short degrees, global names", "Low cost, engineering strength"],
];

const StudyAbroad = () => (
  <>
    <Seo title="Study Abroad" description="Compare Australia, New Zealand, Canada, the USA, the UK and Germany: costs, requirements, visas and post-study work for Indian students." />
    <section className="hero-wash">
      <div className="wrap pt-5 pb-10 sm:pb-14">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Study Abroad" }]} />
        <div className="mt-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
          <div className="max-w-2xl">
            <h1 className="t-h1 font-extrabold text-brand-navy tracking-tight">Study Abroad</h1>
            <p className="mt-3 t-lead-lg text-brand-ink leading-snug">Compare countries, understand costs and requirements, and choose with clarity.</p>
            <p className="mt-4 text-brand-muted">Detailed guides for Australia, New Zealand, Canada, the USA, the UK and Germany, with expert support at every step.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Btn to="/study-abroad/country-quiz" variant="navy" size="lg" arrow>Find My Best Country</Btn>
              <Btn to="/study-abroad/eligibility" variant="outline" size="lg">Check Eligibility</Btn>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white" data-no-reveal>
            <img src="/images/study-abroad/study-abroad-hero.jpg" alt="Famous landmarks from different study destinations" width="1500" height="850" className="w-full h-auto" />
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <SectionHeader title="Choose a destination" subtitle="Full guides for six popular study destinations." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COUNTRY_LIST.map((c) => (
            <CountryCard key={c.slug} id={c.slug} name={c.name} flag={c.flag} blurb={c.tagline} to={`/study-abroad/${c.slug}`} />
          ))}
        </div>
      </div>
    </section>

    <section className="pb-12">
      <div className="wrap">
        <div className="relative h-40 sm:h-56 rounded-3xl overflow-hidden mb-8 shadow-md" data-no-reveal>
          <img src="/images/study-abroad/why-study-abroad.jpg" alt="A student wondering where to study" width="1920" height="660" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        </div>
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

    <section className="relative overflow-hidden bg-brand-sky/50">
      <img src="/images/Destinations/study-abroad-bg.jpg" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      <div className="relative wrap section">
        <SectionHeader title="Countries at a glance" subtitle={`Indicative, checked ${LAST_CHECKED}. Confirm current rules on official sites.`} />
        <div role="region" aria-label="Comparison table (scrolls sideways on small screens)" tabIndex={0} className="overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="w-full text-sm min-w-[980px]">
            <thead>
              <tr className="text-left bg-brand-navy text-white">
                <th className="p-4 font-semibold"><span className="sr-only">Feature</span></th>
                {COUNTRY_LIST.map((c) => <th key={c.slug} className="p-4 font-semibold whitespace-nowrap">{c.flag} {c.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([label, ...vals]) => (
                <tr key={label} className="border-t border-slate-100 align-top">
                  <th scope="row" className="p-4 text-left font-semibold text-brand-ink">{label}</th>
                  {vals.map((v, i) => <td key={i} className="p-4 text-brand-muted">{v}</td>)}
                </tr>
              ))}
            </tbody>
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
export default StudyAbroad;

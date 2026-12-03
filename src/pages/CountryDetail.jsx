import { Link, useParams } from "react-router-dom";
import { Check, ExternalLink, Info } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Btn from "../components/common/Button";
import Accordion from "../components/common/Accordion";
import BookingForm from "../components/common/BookingForm";
import { RangeBar } from "../components/viz/Charts";
import NotFound from "./NotFound";
import { COUNTRIES, COUNTRY_LIST, LAST_CHECKED } from "../data/countries";
import { CountryHero } from "../components/study/CountryCard";
import CountryGuide from "../components/study/CountryGuide";
import { GUIDES } from "../data/guides";

const H2 = ({ children }) => <h2 className="t-h2 font-extrabold text-brand-navy tracking-tight mb-5">{children}</h2>;

const ComingSoon = ({ c }) => (
  <>
    <Seo title={`Study in ${c.name}`} description={`${c.name} study guide coming soon. Talk to Immigrace about your options.`} />
    <section className="hero-wash">
      <div className="wrap py-8 sm:py-14 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-start">
        <div>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Study Abroad", to: "/study-abroad" }, { label: c.name }]} />
          <span className="mt-6 inline-block t-h1" aria-hidden="true">{c.flag}</span>
          <h1 className="mt-2 t-h1 font-extrabold text-brand-navy tracking-tight">Study in {c.name}</h1>
          <p className="mt-2 inline-block rounded-full bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1">Detailed guide coming soon</p>
          <p className="mt-4 t-lead text-brand-ink max-w-xl">We're building our full {c.name} guide. Meanwhile, our counsellors can talk you through your options today.</p>
          <ul className="mt-5 space-y-2">{c.highlights.map((h) => <li key={h} className="flex gap-2 text-brand-ink"><Check className="w-5 h-5 text-brand-green shrink-0" />{h}</li>)}</ul>
          <p className="mt-6 text-sm text-brand-muted">Ready now? Explore <Link to="/study-abroad" className="text-brand-blue font-semibold">all study destinations</Link>.</p>
        </div>
        <BookingForm type="country-interest" source={c.slug} title={`Get notified or talk to us about ${c.name}`} button="Notify Me / Call Me" defaultMessage={`I'm interested in studying in ${c.name}.`} />
      </div>
    </section>
  </>
);

const CountryDetail = () => {
  const { slug } = useParams();
  const c = COUNTRIES[slug];
  if (!c) return <NotFound />;
  if (GUIDES[slug]) return <CountryGuide g={GUIDES[slug]} />;
  if (c.status === "soon") return <ComingSoon c={c} />;

  return (
    <>
      <Seo title={`Study in ${c.name}`} description={`${c.name} study guide: costs, intakes, requirements, visa steps and post-study work for Indian students.`} />
      <section className="hero-wash">
        <div className="wrap pt-5 pb-10 sm:pb-14">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Study Abroad", to: "/study-abroad" }, { label: c.name }]} />
          <div className="mt-8 grid lg:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
          <div className="max-w-3xl">
            <span className="t-h1" aria-hidden="true">{c.flag}</span>
            <h1 className="mt-2 t-h1 font-extrabold text-brand-navy tracking-tight">Study in {c.name}</h1>
            <p className="mt-2 text-xl text-brand-ink">{c.tagline}</p>
            <p className="mt-4 text-brand-muted">{c.intro}</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Btn to="/study-abroad/eligibility" variant="navy" size="lg" arrow>Check My Eligibility</Btn>
              <Btn href="#talk" variant="outline" size="lg">Talk to an Expert</Btn>
            </div>
          </div>
          <div className="relative h-44 sm:h-56 lg:h-64 rounded-3xl overflow-hidden shadow-xl border-4 border-white" data-no-reveal>
            <CountryHero id={c.slug} />
            <span className="absolute left-4 bottom-4 w-12 h-12 rounded-full bg-white shadow-lg grid place-items-center text-2xl" aria-hidden="true">{c.flag}</span>
          </div>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="-mt-1 bg-brand-sky/60">
        <div className="wrap py-6 grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
          {c.facts.map((f) => (
            <div key={f.label}><p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">{f.label}</p><p className="mt-0.5 text-sm font-bold text-brand-navy">{f.value}</p></div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap grid lg:grid-cols-2 gap-10">
          <div>
            <H2>Why study in {c.name}?</H2>
            <ul className="space-y-3">{c.why.map((w) => <li key={w} className="flex gap-3 text-brand-ink"><Check className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />{w}</li>)}</ul>
          </div>
          <div>
            <H2>Popular fields</H2>
            <ul className="flex flex-wrap gap-2">{c.fields.map((f) => <li key={f} className="rounded-full bg-brand-lilac px-4 py-2 text-sm font-semibold text-brand-navy">{f}</li>)}</ul>
            <div className="mt-6 rounded-2xl bg-brand-peach/70 p-5"><p className="font-bold text-brand-navy">Not sure which field fits you?</p><p className="text-sm text-brand-muted mt-1">Our free career assessment shows courses matched to your profile.</p><Btn to="/career#assessment" variant="outline" size="sm" className="mt-3" arrow>Take Assessment</Btn></div>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="wrap">
          <H2>Universities to explore</H2>
          <div className="grid md:grid-cols-2 gap-5">
            {c.universities.map((g) => (
              <div key={g.group} className={`rounded-2xl border border-slate-200 p-5 ${c.universities.length === 1 ? "md:col-span-2" : ""}`}>
                <h3 className="font-extrabold text-brand-navy">{g.group}</h3>
                <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-brand-ink">{g.list.map((u) => <li key={u}>{u}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-brand-muted">This is a starting list, not a recommendation. The right university depends on your course, grades and budget.</p>
        </div>
      </section>

      <section className="bg-brand-mint/70">
        <div className="wrap section grid lg:grid-cols-2 gap-10">
          <div>
            <H2>What it costs</H2>
            <div className="rounded-2xl bg-white p-5 shadow-sm mb-4 space-y-4" data-no-reveal>
              <p className="text-xs font-semibold text-brand-blue">Per year, in {c.viz.cur} (indicative)</p>
              {c.viz.bars.map(([l, a, b], i) => <RangeBar key={l} label={l} min={a === b ? 0 : a} max={b} solid={a === b} scale={c.viz.scale} fmt={(n) => n.toLocaleString("en-IN")} color={i === 2 ? "bg-brand-orange" : i === 1 ? "bg-violet-500" : "bg-brand-blue"} />)}
            </div>
            <dl className="rounded-2xl bg-white divide-y divide-slate-100 shadow-sm">
              {c.costs.map((x) => <div key={x.label} className="flex justify-between gap-4 p-4 text-sm"><dt className="text-brand-muted">{x.label}</dt><dd className="font-bold text-brand-navy text-right">{x.value}</dd></div>)}
            </dl>
            <p className="mt-3 text-xs text-brand-muted">{c.costNote}</p>
          </div>
          <div>
            <H2>Entry requirements</H2>
            <div className="space-y-3">{c.requirements.map((r) => <div key={r.title} className="rounded-xl bg-white p-4 shadow-sm"><h3 className="font-bold text-brand-navy">{r.title}</h3><p className="mt-1 text-sm text-brand-muted">{r.text}</p></div>)}</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid lg:grid-cols-2 gap-10">
          <div>
            <H2>Your path to {c.name}</H2>
            <ol className="space-y-4">{c.steps.map((s, i) => <li key={s} className="flex gap-4 items-start"><span className="w-8 h-8 shrink-0 rounded-full bg-brand-navy text-white text-sm font-bold grid place-items-center">{i + 1}</span><span className="pt-1 text-brand-ink">{s}</span></li>)}</ol>
          </div>
          <div>
            <H2>After you graduate</H2>
            <p className="text-brand-ink leading-relaxed">{c.post}</p>
            <div className="mt-6 rounded-2xl bg-brand-sky/70 p-5">
              <p className="font-bold text-brand-navy">Prepare your English test</p>
              <p className="text-sm text-brand-muted mt-1">Most courses need IELTS, PTE or TOEFL.</p>
              <Btn to="/preparation" variant="outline" size="sm" className="mt-3" arrow>Explore Test Prep</Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="wrap max-w-3xl">
          <H2>Frequently asked questions</H2>
          <Accordion items={c.faqs} />
          <div className="mt-6 flex gap-3 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">
            <Info className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p>Information last checked {LAST_CHECKED}. Visa rules, fees and requirements change often, so always confirm on the official sources before applying:</p>
              <ul className="mt-2 space-y-1">{c.official.map((o) => <li key={o.href}><a href={o.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold underline">{o.label}<ExternalLink className="w-3.5 h-3.5" /></a></li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section id="talk" className="bg-brand-peach/70 scroll-mt-20">
        <div className="wrap py-12 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="t-h2 font-extrabold text-brand-navy tracking-tight">Thinking about {c.name}?</h2>
            <p className="mt-3 text-brand-ink">Get a free 1:1 session. We'll check your profile honestly and tell you if {c.name} is a good fit, or if another option suits you better.</p>
            <p className="mt-4 text-sm text-brand-muted">Compare with: {COUNTRY_LIST.filter((x) => x.status === "active" && x.slug !== c.slug).map((x, i) => <span key={x.slug}>{i > 0 && " · "}<Link to={`/study-abroad/${x.slug}`} className="font-semibold text-brand-blue">{x.name}</Link></span>)}</p>
          </div>
          <BookingForm type="country-interest" source={c.slug} title={`Talk to us about ${c.name}`} defaultMessage={`I'm interested in studying in ${c.name}.`} />
        </div>
      </section>
    </>
  );
};
export default CountryDetail;

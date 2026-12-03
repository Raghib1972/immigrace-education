import { Link } from "react-router-dom";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Accordion from "../components/common/Accordion";
import StickyCta from "../components/common/StickyCta";
import { FundingGap } from "../components/test/Calculators";
import { COUNTRY_LIST } from "../data/countries";
import heroImg from "../assets/hero/Global.jpg";

const REVIEW = "/free-study-abroad-counselling?intent=scholarships";
const COVER = [["Tuition reduction", "Lowers the tuition fee, fully or in part."], ["Living allowance", "A stipend towards accommodation and daily costs."], ["Research / assistantship funding", "Funding linked to a supervisor, department or project."], ["Travel or one-time grant", "A smaller, one-off contribution."], ["Comprehensive funding", "Covers most costs. Less common and highly competitive, and only where expressly offered."]];
const TYPES = [["Merit awards", "May consider academic performance."], ["Need-based support", "May require financial evidence."], ["Government scholarships", "May have nationality and programme rules."], ["University funding", "Set by each institution and often linked to admission."], ["Research and assistantships", "Often depend on supervisors, departments or funded projects."], ["External foundations", "Set their own criteria and deadlines."]];
const START = {
  australia: ["University and research funding", "https://www.studyaustralia.gov.au"],
  "new-zealand": ["Institutional and research awards", "https://www.studywithnewzealand.govt.nz"],
  canada: ["Institutional and research awards", "https://www.educanada.ca"],
  "united-states": ["Institutional aid and graduate assistantships", "https://educationusa.state.gov"],
  "united-kingdom": ["University and external scholarships", "https://study-uk.britishcouncil.org"],
  germany: ["DAAD, institution and foundation funding", "https://www.daad.de/en/"],
};
const STEPS = ["Choose your programme and country.", "Confirm award eligibility on the official website.", "Gather evidence and references.", "Prepare tailored essays or research materials.", "Submit before the deadline.", "Track the result and understand conditions."];
const FAQ = [
  { q: "Can I get a full scholarship?", a: "Full funding exists but is less common and highly competitive. Compare the value, duration, conditions and renewal requirements of each opportunity." },
  { q: "Does Immigrace guarantee a scholarship?", a: "No. Scholarships are awarded by universities, governments and foundations. We help you understand options and prepare, and we never promise an award." },
  { q: "Do I need to give my phone number to browse?", a: "No. You can explore this page and official links without sharing any details." },
  { q: "Are scholarships enough to cover everything?", a: "Often not. Many students combine savings, scholarships, education loans, assistantships and permitted work income. Do not rely on future part-time earnings to prove funds." },
];

const Scholarships = () => (
  <>
    <Seo title="Study Abroad Scholarships & Funding" description="Explore scholarships, compare funding options and plan study abroad costs across six destinations with Immigrace Education." />
    <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white"><div className="wrap pt-5 pb-10 sm:pb-14">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Scholarships & Funding" }]} />
      <div className="mt-7 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
        <div><p className="text-xs font-bold tracking-[0.16em] text-brand-orange">SCHOLARSHIPS & STUDY FUNDING</p>
          <h1 className="mt-2 text-3xl sm:text-[2.5rem] font-extrabold tracking-tight text-brand-navy leading-[1.15]">Don't Rule Out Your Dream University Before Exploring Your Funding Options.</h1>
          <p className="mt-4 text-brand-ink leading-relaxed max-w-xl">Discover scholarships, grants and university funding across six popular study destinations. Learn what they cover, what they require and how to plan the rest of your budget, before making a decision.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3"><a href="#destinations" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 shadow-md shadow-orange-500/25">Explore Scholarships<ArrowRight className="w-4 h-4" /></a><Link to={REVIEW} className="inline-flex items-center justify-center rounded-xl border-2 border-brand-navy text-brand-navy font-bold px-6 py-3.5 hover:bg-brand-sky">Get a Personalised Funding Review</Link></div>
          <p className="mt-3 text-sm text-brand-muted">Explore freely. No phone number needed to browse opportunities.</p></div>
        <img src={heroImg} alt="A university campus building" width="1600" height="1000" className="w-full h-60 sm:h-72 lg:h-80 object-cover rounded-3xl shadow-xl border-4 border-white" />
      </div></div></section>

    <section className="py-10" aria-labelledby="cov-h"><div className="wrap">
      <h2 id="cov-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">A Scholarship Can Help, But It May Not Cover Everything.</h2>
      <p className="mt-3 text-brand-ink max-w-3xl">Some awards reduce tuition fees. Others contribute to living expenses, research costs or travel. Full funding is less common and often highly competitive. Compare the value, duration, conditions and renewal requirements of each opportunity.</p>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">{COVER.map(([t, d]) => <div key={t} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5"><h3 className="font-extrabold text-brand-navy text-[15px]">{t}</h3><p className="mt-1.5 text-sm text-brand-muted">{d}</p></div>)}</div>
    </div></section>

    <section className="py-10 bg-brand-sky/40" aria-labelledby="ty-h"><div className="wrap">
      <h2 id="ty-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Know Which Funding Route Fits Your Situation.</h2>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{TYPES.map(([t, d]) => <div key={t} className="rounded-2xl bg-white shadow-sm p-5"><h3 className="font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-muted">{d}</p></div>)}</div>
      <p className="mt-4 text-sm text-brand-muted">Each award has its own official terms.</p>
    </div></section>

    <section id="destinations" className="py-10 scroll-mt-24" aria-labelledby="de-h"><div className="wrap">
      <h2 id="de-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Explore Funding by Destination.</h2>
      <p className="mt-3 text-brand-ink max-w-3xl">Scholarship rules differ by country, institution and degree level. Use these official starting points, then confirm every detail on the award's own page.</p>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{COUNTRY_LIST.map((c) => (
        <article key={c.slug} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 flex flex-col"><h3 className="font-extrabold text-brand-navy">{c.flag} {c.name}</h3><p className="mt-1 text-sm text-brand-muted flex-1">{START[c.slug][0]}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold"><a href={START[c.slug][1]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-brand-blue hover:underline">Official site<ExternalLink className="w-3.5 h-3.5" /></a><Link to={`/study-abroad/${c.slug}`} className="text-brand-blue hover:underline">Country guide</Link></div></article>))}</div>
      <div className="mt-6 rounded-2xl bg-white border border-dashed border-slate-300 p-5"><h3 className="font-extrabold text-brand-navy">Scholarship Finder: coming soon</h3><p className="mt-1 text-sm text-brand-muted">We only list awards we have verified against the official source, with deadlines and dates. Until the verified catalogue is ready, we won't show unverified results. Request a funding review and we'll discuss what to check for your profile.</p></div>
    </div></section>

    <section className="py-10 bg-brand-sky/40" aria-labelledby="rd-h"><div className="wrap grid lg:grid-cols-2 gap-8">
      <div><h2 id="rd-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">What Makes a Scholarship Application Stronger?</h2>
        <p className="mt-3 text-brand-ink leading-relaxed">Start with accurate academic records, relevant achievements, a clear study objective and evidence that directly addresses the award's selection criteria. Some awards may request essays, references, portfolios, research proposals or financial documents.</p>
        <ul className="mt-4 grid grid-cols-2 gap-2">{["Eligibility", "Evidence", "Personal statement", "References", "Deadline", "Submission rules"].map((c) => <li key={c} className="flex gap-2 text-sm font-semibold text-brand-navy"><Check className="w-4 h-4 text-brand-green mt-0.5" />{c}</li>)}</ul>
        <Link to={REVIEW} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:underline">Get help reviewing my scholarship profile<ArrowRight className="w-4 h-4" /></Link></div>
      <div><h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">From Discovery to a Stronger Application.</h2>
        <ol className="mt-4 space-y-2.5">{STEPS.map((s, i) => <li key={s} className="flex gap-3 text-brand-ink"><span className="w-7 h-7 rounded-full bg-brand-orange text-white text-sm font-extrabold grid place-items-center shrink-0">{i + 1}</span>{s}</li>)}</ol>
        <p className="mt-3 text-sm text-brand-muted">Some awards require a separate application; others are considered automatically with admission. Always check the actual rules.</p></div>
    </div></section>

    <section id="gap" className="py-10 scroll-mt-24" aria-labelledby="gap-h"><div className="wrap">
      <h2 id="gap-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Know the Difference Between Your Study Budget and Your Funding.</h2>
      <p className="mt-3 mb-6 text-brand-ink max-w-3xl">Estimate first-year costs and compare them with funds you can realistically access. This is a planning tool, not a visa financial-capacity assessment or a loan offer.</p>
      <FundingGap />
      <p className="mt-5 text-brand-ink max-w-3xl"><strong>Scholarships are one part of the plan.</strong> A realistic strategy may combine savings, scholarships, education loans, assistantships and permitted work income. <Link to="/education-loans" className="font-bold text-brand-blue hover:underline">Read about education loans →</Link></p>
    </div></section>

    <section className="py-10 bg-brand-sky/40" aria-labelledby="lang-h"><div className="wrap max-w-3xl">
      <h2 id="lang-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Don't Overlook the Language Requirements.</h2>
      <p className="mt-3 text-brand-ink leading-relaxed">Universities and scholarship providers may set separate language rules. Check which test, score or exemption is accepted by your chosen programme and award. IELTS and PTE are not interchangeable everywhere, and German-taught programmes may require German proficiency.</p>
      <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold"><Link to="/test-preparation/ielts" className="text-brand-blue hover:underline">IELTS preparation →</Link><Link to="/test-preparation/pte" className="text-brand-blue hover:underline">PTE preparation →</Link><Link to="/study-abroad/germany" className="text-brand-blue hover:underline">Study in Germany →</Link></div>
    </div></section>

    <section className="py-10" aria-labelledby="faq-h"><div className="wrap max-w-3xl"><h2 id="faq-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy mb-5">Scholarship FAQs</h2><Accordion items={FAQ} /></div></section>
    <section className="bg-brand-navy text-white py-12"><div className="wrap grid lg:grid-cols-[1.3fr_auto] gap-8 items-center"><div><h2 className="text-3xl font-extrabold tracking-tight">Request Your Funding Review.</h2><p className="mt-3 text-white/85 max-w-2xl">Share your academic goals and the opportunities you're considering. We'll review your information and discuss practical next steps, including what still needs verification. No guarantee of scholarship, admission or funding.</p></div>
      <Link to={REVIEW} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-7 py-4 shadow-lg">Request My Funding Review<ArrowRight className="w-4 h-4" /></Link></div></section>
    <StickyCta to={REVIEW} label="Request My Funding Review" />
  </>
);
export default Scholarships;

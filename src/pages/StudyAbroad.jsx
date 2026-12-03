import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, ClipboardCheck, Compass, GraduationCap, MessageCircle } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import StickyCta from "../components/common/StickyCta";
import { CountryHero } from "../components/study/CountryCard";
import { COUNTRY_LIST } from "../data/countries";
import { submitLead } from "../utils/submitLead";

const go = (e, id) => { const el = document.querySelector(id); if (!el) return; e.preventDefault(); el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); history.replaceState(null, "", id); };
const A = ({ href, children, v = "p" }) => <a href={href} onClick={(e) => go(e, href)} className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold px-6 py-3.5 transition-colors ${v === "p" ? "bg-brand-orange hover:bg-orange-600 text-white shadow-md shadow-orange-500/25" : v === "w" ? "bg-white text-brand-navy hover:bg-brand-sky" : "border-2 border-brand-navy text-brand-navy hover:bg-brand-sky"}`}>{children}<ArrowRight className="w-4 h-4" /></a>;
const L = ({ to, children, v = "p" }) => <Link to={to} className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold px-6 py-3.5 transition-colors ${v === "p" ? "bg-brand-orange hover:bg-orange-600 text-white shadow-md shadow-orange-500/25" : "border-2 border-brand-navy text-brand-navy hover:bg-brand-sky"}`}>{children}<ArrowRight className="w-4 h-4" /></Link>;
const Sec = ({ id, bg = "", label, children }) => <section id={id} className={`${bg} py-10 sm:py-14 scroll-mt-24`} aria-labelledby={label}><div className="wrap">{children}</div></section>;
const H2 = ({ id, children }) => <h2 id={id} className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy max-w-3xl leading-tight">{children}</h2>;

const ORDER = ["australia", "new-zealand", "united-states", "canada", "united-kingdom", "germany"];
const COPY = {
  australia: ["Explore universities, vocational pathways, city and regional study options, costs and student life.", "Explore Australia"],
  "new-zealand": ["Discover university and vocational qualifications, learning environments, costs and locations.", "Explore New Zealand"],
  "united-states": ["Compare universities, academic pathways, specialisations, admissions and funding options.", "Explore USA"],
  canada: ["Explore universities and colleges, programme choices, costs and current study-permit considerations.", "Explore Canada"],
  "united-kingdom": ["Discover undergraduate and postgraduate programmes, study durations and entry requirements.", "Explore UK"],
  germany: ["Explore public and private institutions, language requirements and English- or German-taught courses.", "Explore Germany"],
};
const COMPARE = [["Course fit", "Accreditation, curriculum, prerequisites, professional recognition"], ["Total cost", "Tuition, living expenses, insurance, travel, visa fees and contingencies"], ["Admissions", "Grades, prerequisite subjects, language tests and deadlines"], ["Experience", "Campus location, accommodation, student support and lifestyle"], ["Future options", "Further study and any current, conditional work rights, never assumed"]];
const JOURNEY = [["Explore your interests", "Use Career Discovery if you are undecided about your direction.", "/career#assessment"], ["Find a course", "Use Course Finder to compare subjects, qualifications and possible career pathways.", "/career#course-finder"], ["Compare countries", "Read destination guides and take the Which Country Quiz.", "/study-abroad/country-quiz"], ["Review readiness", "Use the Australia/New Zealand profile checker where relevant.", "/study-abroad/eligibility"], ["Shortlist programmes", "Verify course-specific entry requirements, fees and application timelines.", "#counselling"], ["Discuss next steps", "Request counselling for a tailored review of your shortlist.", "#counselling"]];
const DESTS = ["Not decided yet", "Australia", "New Zealand", "USA", "Canada", "United Kingdom", "Germany", "Multiple destinations"];
const BUDGETS = ["Not decided", "Under ₹15 lakh", "₹15 to 25 lakh", "₹25 to 40 lakh", "₹40 lakh or more"];
const QUALS = ["Not specified", "Class 12 (completed or appearing)", "Bachelor's (completed or pursuing)", "Master's", "Other"];
const field = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

const Enquiry = () => {
  const [params] = useSearchParams();
  const [v, setV] = useState({ name: "", whatsapp: "", email: "", qual: QUALS[0], course: "", dest: DESTS.includes(params.get("dest")) ? params.get("dest") : DESTS[0], intake: "", budget: BUDGETS[0], question: "", optin: false, website: "" });
  const [err, setErr] = useState({}); const [state, setState] = useState("idle");
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const submit = async (e) => {
    e.preventDefault(); if (v.website) return;
    const er = {};
    if (!v.name.trim()) er.name = "Please enter your full name.";
    if (!/^\+?[0-9\s-]{10,15}$/.test(v.whatsapp.trim())) er.whatsapp = "Enter a valid WhatsApp number with country code.";
    if (v.email.trim() && !/^\S+@\S+\.\S+$/.test(v.email.trim())) er.email = "Enter a valid email address.";
    setErr(er); if (Object.keys(er).length) return;
    setState("sending");
    const utm = Object.fromEntries([...params.entries()].filter(([k]) => k.startsWith("utm_")));
    const res = await submitLead("study-abroad-enquiry", { name: v.name.trim(), whatsapp: v.whatsapp.trim(), email: v.email.trim(), qualification: v.qual, course: v.course.trim(), destination: v.dest, intake: v.intake.trim(), budget: v.budget, question: v.question.trim().slice(0, 500), marketingOptIn: v.optin, source: "study_abroad", tool: "landing_page", ...utm });
    setState(res.ok ? "done" : "error");
  };
  const Sel = ({ id, label, k, opts }) => <div><label htmlFor={id} className="block text-sm font-semibold mb-1">{label}</label><select id={id} className={field} value={v[k]} onChange={set(k)}>{opts.map((o) => <option key={o}>{o}</option>)}</select></div>;
  if (state === "done") return <div className="rounded-2xl bg-white p-7 text-center max-w-2xl" role="status"><CheckCircle2 className="w-11 h-11 text-brand-green mx-auto" /><p className="mt-3 font-bold text-brand-navy">Thank you. We've received your enquiry and your selected preferences. Our team will contact you about the next steps. This is not an admission or visa decision.</p></div>;
  return (
    <form onSubmit={submit} noValidate className="grid md:grid-cols-2 gap-4 max-w-3xl">
      <div><label htmlFor="e-n" className="block text-sm font-semibold mb-1">Full name</label><input id="e-n" className={field} value={v.name} onChange={set("name")} autoComplete="name" maxLength={80} />{err.name && <p className="text-xs text-red-600 mt-1">{err.name}</p>}</div>
      <div><label htmlFor="e-w" className="block text-sm font-semibold mb-1">WhatsApp number</label><input id="e-w" className={field} value={v.whatsapp} onChange={set("whatsapp")} inputMode="tel" placeholder="+91 98765 43210" />{err.whatsapp && <p className="text-xs text-red-600 mt-1">{err.whatsapp}</p>}</div>
      <div><label htmlFor="e-e" className="block text-sm font-semibold mb-1">Email (optional)</label><input id="e-e" type="email" className={field} value={v.email} onChange={set("email")} autoComplete="email" />{err.email && <p className="text-xs text-red-600 mt-1">{err.email}</p>}</div>
      <Sel id="e-q" label="Current qualification (optional)" k="qual" opts={QUALS} />
      <div><label htmlFor="e-c" className="block text-sm font-semibold mb-1">Preferred course or field (optional)</label><input id="e-c" className={field} value={v.course} onChange={set("course")} maxLength={80} /></div>
      <Sel id="e-d" label="Destination" k="dest" opts={DESTS} />
      <div><label htmlFor="e-i" className="block text-sm font-semibold mb-1">Intended intake (optional)</label><input id="e-i" className={field} value={v.intake} onChange={set("intake")} placeholder="e.g. September 2027" maxLength={40} /></div>
      <Sel id="e-b" label="Annual budget, tuition + living (optional)" k="budget" opts={BUDGETS} />
      <div className="md:col-span-2"><label htmlFor="e-x" className="block text-sm font-semibold mb-1">Your question (optional)</label><textarea id="e-x" rows={3} className={field} value={v.question} onChange={set("question")} maxLength={500} /></div>
      <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></label></div>
      <label className="md:col-span-2 flex gap-2.5 text-sm text-brand-ink"><input type="checkbox" checked={v.optin} onChange={set("optin")} className="mt-1" />I'd like to receive study abroad updates and offers from Immigrace (optional).</label>
      <p className="md:col-span-2 text-xs text-brand-muted">We use your details to respond to this enquiry. Read our <Link to="/privacy" className="underline font-semibold">privacy notice</Link>.</p>
      {state === "error" && <p className="md:col-span-2 text-sm text-red-600" role="alert">We couldn't send your enquiry. Please try again or contact our team.</p>}
      <div className="md:col-span-2"><button type="submit" disabled={state === "sending"} className="rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-7 py-3.5 disabled:opacity-60">{state === "sending" ? "Sending..." : "Request My Free Initial Consultation"}</button></div>
    </form>
  );
};

const StudyAbroad = () => (
  <>
    <Seo title="Study Abroad: Compare Destinations & Plan Your Next Step" description="Compare Australia, New Zealand, the USA, Canada, the UK and Germany. Explore destination guides, free discovery tools and guidance built around your goals." />
    <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white"><div className="wrap pt-5 pb-10 sm:pb-14">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Study Abroad" }]} />
      <div className="mt-7 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
        <div><p className="text-xs font-bold tracking-[0.18em] text-brand-orange">IMMIGRACE EDUCATION • STUDY ABROAD</p>
          <h1 className="mt-2 text-3xl sm:text-[2.6rem] font-extrabold tracking-tight text-brand-navy leading-[1.15]">Your Study Abroad Journey Begins With the Right Decision.</h1>
          <p className="mt-4 text-brand-ink leading-relaxed max-w-xl">Australia, New Zealand, the USA, Canada, the UK or Germany? Every destination offers different courses, costs, entry requirements and experiences. Explore your options, understand what matters to you and plan your next step with greater clarity.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3"><A href="#destinations">Explore Study Destinations</A><A href="#counselling" v="o">Get Study Abroad Guidance</A></div>
          <p className="mt-3 text-sm text-brand-muted">Explore six destinations • Free discovery tools • Guidance built around your goals</p></div>
        <img src="/images/study-abroad/study-abroad-hero.jpg" alt="Famous landmarks from different study destinations" width="1500" height="850" className="w-full h-auto rounded-3xl shadow-xl border-4 border-white" />
      </div></div></section>

    <Sec id="destinations" label="dest"><H2 id="dest">Six Destinations. Different Possibilities. Which One Fits Your Plans?</H2>
      <p className="mt-3 max-w-3xl text-brand-ink leading-relaxed">There is no single best country for every student. Your academic background, preferred subject, budget and long-term priorities all matter. Start with a destination guide, then compare specific programmes before deciding.</p>
      <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{ORDER.map((s) => COUNTRY_LIST.find((c) => c.slug === s)).map((c) => (
        <Link key={c.slug} to={`/study-abroad/${c.slug}`} className="group rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg overflow-hidden flex flex-col transition-shadow">
          <div className="relative h-36"><CountryHero id={c.slug} /><span className="absolute left-3 -bottom-3.5 w-9 h-9 rounded-full bg-white shadow grid place-items-center text-xl" aria-hidden="true">{c.flag}</span></div>
          <div className="p-4 pt-6 flex flex-col flex-1"><h3 className="font-extrabold text-brand-navy">{c.name === "USA" ? "USA" : c.name}</h3><p className="mt-1 text-sm text-brand-ink flex-1">{COPY[c.slug][0]}</p><span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-blue">{COPY[c.slug][1]}<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span></div>
        </Link>))}</div></Sec>

    <Sec bg="bg-brand-sky/40" label="tools"><H2 id="tools">Not Sure Where to Begin? Let Your Goals Guide You.</H2>
      <p className="mt-3 max-w-3xl text-brand-ink leading-relaxed">Choosing where to study and understanding your application readiness are two different questions. Start with the tool that best matches your situation.</p>
      <div className="mt-6 grid md:grid-cols-2 gap-5">
        <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-7"><Compass className="w-9 h-9 text-brand-orange" /><h3 className="mt-3 text-xl font-extrabold text-brand-navy">Which Country Should I Study In?</h3><p className="mt-2 text-brand-ink">Answer six quick questions about your budget, study interests and priorities. Discover destinations worth exploring and see why they appeared in your results.</p><div className="mt-5"><L to="/study-abroad/country-quiz">Take the Country Quiz</L></div></div>
        <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-7"><ClipboardCheck className="w-9 h-9 text-brand-blue" /><h3 className="mt-3 text-xl font-extrabold text-brand-navy">Am I Ready to Study in Australia or New Zealand?</h3><p className="mt-2 text-brand-ink">Review your academic background, study gap, English-test status and annual budget. Get an initial picture of what looks encouraging and what needs closer review.</p><div className="mt-5"><L to="/study-abroad/eligibility" v="o">Review My Profile</L></div></div>
      </div>
      <p className="mt-4 text-xs text-brand-muted">These tools offer general exploration guidance, not university admission decisions or visa assessments.</p></Sec>

    <Sec id="compare" label="cmp"><H2 id="cmp">Look Beyond Rankings. Compare What Matters.</H2>
      <p className="mt-3 max-w-3xl text-brand-ink leading-relaxed">A destination can be academically attractive yet unsuitable for your chosen course, budget or personal circumstances. Compare programme content, entry requirements, total cost, location, student support and current official rules.</p>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white border border-slate-100 shadow-sm" role="region" aria-label="What to compare" tabIndex={0}><table className="w-full text-sm min-w-[520px]"><thead><tr className="bg-brand-navy text-white text-left"><th className="p-4">Compare</th><th className="p-4">What to check</th></tr></thead><tbody>{COMPARE.map(([a, b]) => <tr key={a} className="border-t border-slate-100"><th scope="row" className="p-4 text-left font-bold text-brand-navy">{a}</th><td className="p-4 text-brand-ink">{b}</td></tr>)}</tbody></table></div></Sec>

    <Sec id="costs" bg="bg-brand-sky/40" label="cost"><div className="grid md:grid-cols-2 gap-5">
      <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-7"><H2 id="cost">What Will Studying Abroad Really Cost?</H2><p className="mt-3 text-brand-ink leading-relaxed">Tuition is only one part of the budget. Consider accommodation, food, transport, insurance, application and visa fees, travel and emergency savings. Costs vary by institution, city and year.</p><div className="mt-5 flex flex-wrap gap-3"><A href="#counselling">Discuss My Study Budget</A><L to="/education-loans" v="o">Education Loans</L></div></div>
      <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-7"><h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy leading-tight">Scholarships Are Worth Exploring, But Eligibility Matters.</h2><p className="mt-3 text-brand-ink leading-relaxed">Funding opportunities may depend on academic achievement, research potential, programme, institution and application deadlines. Compare verified scholarships and their conditions before relying on them in your financial plan.</p><div className="mt-5 flex flex-wrap gap-3"><A href="#counselling">Ask About Scholarship Options</A><L to="/scholarships" v="o">Scholarships Hub</L></div></div></div></Sec>

    <Sec label="journey"><H2 id="journey">From Career Questions to a Confident Study Plan.</H2>
      <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{JOURNEY.map(([t, d, to], i) => { const inner = <><span className="w-8 h-8 rounded-full bg-brand-orange text-white text-sm font-extrabold grid place-items-center">{i + 1}</span><h3 className="mt-2 font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-ink">{d}</p></>; const cls = "block rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md p-5 transition-shadow"; return <li key={t}>{to.startsWith("#") ? <a href={to} onClick={(e) => go(e, to)} className={cls}>{inner}</a> : <Link to={to} className={cls}>{inner}</Link>}</li>; })}</ol></Sec>

    <Sec bg="bg-brand-sky/40" label="par"><div className="rounded-3xl bg-gradient-to-br from-[#FFF1E8] to-[#FFF8F3] border border-orange-100 p-6 sm:p-9 grid md:grid-cols-[1.4fr_auto] gap-6 items-center">
      <div><h2 id="par" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy leading-tight">Parents, Make the Decision With the Full Picture.</h2><p className="mt-3 text-brand-ink leading-relaxed max-w-2xl">Studying abroad is a major academic and financial commitment. Beyond rankings, understand course quality, entry requirements, total costs, accommodation, student support and realistic pathways. Immigrace helps families ask better questions before making commitments.</p></div>
      <A href="#counselling">Discuss My Child's Study Options</A></div></Sec>

    <Sec id="counselling" label="cn"><div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
      <div><H2 id="cn">Let's Explore Your Study Abroad Plans.</H2><p className="mt-3 text-brand-ink leading-relaxed">Tell us what you hope to study and where. We can help you identify suitable next steps and the programme information that needs verification.</p></div>
      <Enquiry /></div></Sec>

    <section className="bg-brand-navy text-white" aria-labelledby="fin"><div className="wrap py-14 text-center">
      <h2 id="fin" className="text-2xl sm:text-3xl font-extrabold tracking-tight max-w-3xl mx-auto">Don't Just Choose a Country. Choose an Education Path That Makes Sense for You.</h2>
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center"><A href="#destinations">Explore Destinations</A><A href="#counselling" v="w"><MessageCircle className="w-4 h-4" />Speak With a Counsellor</A></div></div></section>
    <StickyCta to="/study-abroad#counselling" label="Speak With a Counsellor" />
  </>
);
export default StudyAbroad;

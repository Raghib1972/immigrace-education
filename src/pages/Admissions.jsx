import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarClock, ClipboardCheck, FileText, ChevronDown } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Accordion from "../components/common/Accordion";
import StickyCta from "../components/common/StickyCta";
import { CountryHero } from "../components/study/CountryCard";
import { COUNTRY_LIST } from "../data/countries";
import { ReadinessChecker, ChecklistTool, TimelinePlanner } from "../components/test/AdmissionTools";
import heroImg from "../assets/career/Career Counselling.jpg";

const REVIEW = "/free-study-abroad-counselling?intent=admissions";
const Btn = ({ to, children, v = "p" }) => {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl font-bold px-6 py-3.5 transition-colors ${v === "p" ? "bg-brand-orange hover:bg-orange-600 text-white shadow-md shadow-orange-500/25" : "border-2 border-brand-navy text-brand-navy hover:bg-brand-sky"}`;
  return to.startsWith("#") ? <a href={to} className={cls}>{children}<ArrowRight className="w-4 h-4" /></a> : <Link to={to} className={cls}>{children}<ArrowRight className="w-4 h-4" /></Link>;
};
const H = ({ eyebrow, h, id, children }) => (<div className="max-w-3xl">{eyebrow && <p className="text-xs font-bold tracking-[0.18em] text-brand-orange">{eyebrow}</p>}<h2 id={id} className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy leading-tight">{h}</h2>{children && <p className="mt-3 text-brand-ink leading-relaxed">{children}</p>}</div>);
const Sec = ({ id, bg = "", children, label }) => <section id={id} className={`${bg} py-10 sm:py-12 scroll-mt-24`} aria-labelledby={label}><div className="wrap">{children}</div></section>;

const STAGES = ["Explore careers and courses", "Shortlist universities", "Verify entry criteria", "Prepare English tests and documents", "Submit applications", "Track offers and conditions", "Plan funding and next steps"];
const MISTAKES = [["Choosing solely by ranking", "Compare course content, entry rules, total cost and outcomes you can verify."], ["Overlooking prerequisites", "Read the subject and grade rules on the official programme page before you shortlist."], ["Reusing generic essays", "Adapt every statement to the university's own instructions."], ["Waiting too long for referees", "Ask early and give referees specific examples and a clear deadline."], ["Confusing admission and visa requirements", "They are separate decisions made by different authorities."], ["Missing official updates", "Check the university portal and your email regularly."], ["Relying on unverified deadlines", "Confirm every date on the official university page."]];
const PATHS = { australia: "Apply through university or provider processes; verify course prerequisites.", "new-zealand": "Check provider-specific criteria and dates.", canada: "Institution and programme requirements, plus separate study-permit considerations.", "united-states": "University-specific applications, essays and references.", "united-kingdom": "UCAS for many undergraduate applications; postgraduate routes vary.", germany: "Qualification recognition, language, and APS / uni-assist / Studienkolleg where applicable." };
const ORDER = ["australia", "new-zealand", "canada", "united-states", "united-kingdom", "germany"];
const FAQ = [
  { q: "When should I start?", a: "Early enough to research programmes, meet tests and obtain documents before each institution's deadline." },
  { q: "Can one SOP work everywhere?", a: "No. Adapt your statement to each university's instructions and prompts." },
  { q: "Do all universities need IELTS?", a: "No universal rule. Check the accepted evidence and scores for each programme." },
  { q: "Can I apply before I have test results?", a: "Some programmes allow conditional or pending evidence; others do not. Check the programme page." },
  { q: "Does an offer guarantee a visa?", a: "No. Admission and visa are separate decisions." },
  { q: "Does Immigrace guarantee admission?", a: "No. Institutions decide admissions. We help you understand options and prepare a stronger plan." },
];
const SUPPORT = [["Statement of Purpose and personal statements", "Your Statement Should Tell Your Story, Not Someone Else's.", "A strong statement explains your motivation, preparation, relevant experience, goals and reasons for choosing a particular programme. A UK personal statement is not interchangeable with every US graduate statement or university-specific essay.", ["Why this subject?", "What evidence supports your interest?", "Why this programme?", "What will you contribute?"], "Request Document Guidance", "sop"],
  ["Letters of recommendation", "Choose Referees Who Know Your Work.", "The strongest recommendation often comes from someone who can give specific examples of your academic, professional or project work. Confirm whether the institution wants academic or professional referees, how many, and whether references must be submitted directly.", ["Teacher or supervisor", "Project mentor", "Employer, if professional"], "Ask a Counsellor", "lor"],
  ["Academic CV or résumé", "Present the Experience That Matters.", "Organise education, projects, research, employment, achievements and relevant skills clearly. The right format depends on degree level and university instructions; a research CV may differ from a professional résumé.", ["Education", "Projects and research", "Employment", "Achievements and skills"], "Get CV Guidance", "cv"]];

const Mistake = ({ t, d }) => { const [o, setO] = useState(false); return <div className="rounded-2xl bg-white border border-slate-100 shadow-sm"><button onClick={() => setO(!o)} aria-expanded={o} className="w-full flex items-center justify-between gap-3 p-4 text-left font-bold text-brand-navy">{t}<ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${o ? "rotate-180" : ""}`} /></button>{o && <p className="px-4 pb-4 text-sm text-brand-ink">Prevention tip: {d}</p>}</div>; };

const Admissions = () => (
  <>
    <Seo title="Study Abroad Admissions & Application Guidance" description="Plan your university applications: SOPs, documents, deadlines and free planning tools for Australia, New Zealand, Canada, the USA, the UK and Germany." />
    <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white"><div className="wrap pt-5 pb-10 sm:pb-14">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Study Abroad", to: "/study-abroad" }, { label: "Admissions" }]} />
      <div className="mt-7 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
        <div><p className="text-xs font-bold tracking-[0.18em] text-brand-orange">UNIVERSITY ADMISSIONS MADE CLEAR.</p>
          <h1 className="mt-2 text-3xl sm:text-[2.6rem] font-extrabold tracking-tight text-brand-navy leading-[1.15]">A Great University Application Begins Long Before You Click Submit.</h1>
          <p className="mt-4 text-brand-ink leading-relaxed max-w-xl">From finding the right course to preparing your documents and meeting deadlines, understand each step of applying to universities abroad. Build an application plan around your goals, qualifications and budget, not guesswork.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3"><Btn to="#readiness">Plan My Application</Btn><Btn to="#requirements" v="o">Explore Admission Requirements</Btn></div>
          <p className="mt-3 text-sm text-brand-muted">Free tools. No phone number needed to use them.</p></div>
        <img src={heroImg} alt="A counsellor and students reviewing university application options" className="w-full h-60 sm:h-80 object-cover rounded-3xl shadow-xl border-4 border-white" />
      </div></div></section>

    <Sec label="hard"><H h="The Hardest Part Is Often Knowing What Comes Next." id="hard">Different universities can ask for different grades, prerequisites, English tests, essays, references and deadlines. Missing a requirement can cost time or limit options. A clear plan helps you compare opportunities and prepare earlier.</H>
      <div className="mt-6 grid md:grid-cols-3 gap-4">{[[ClipboardCheck, "Am I eligible?", "#readiness", "Check My Readiness"], [FileText, "What documents do I need?", "#checklist", "Create My Checklist"], [CalendarClock, "When should I apply?", "#timeline", "Build My Timeline"]].map(([Icon, t, to, cta]) => <a key={t} href={to} className="rounded-2xl bg-brand-sky/70 p-5 hover:shadow-md transition-shadow"><Icon className="w-8 h-8 text-brand-blue" /><p className="mt-3 text-lg font-extrabold text-brand-navy">{t}</p><span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-brand-blue">{cta}<ArrowRight className="w-4 h-4" /></span></a>)}</div></Sec>

    <Sec bg="bg-brand-sky/40" label="journey"><H h="From First Shortlist to Final Decision." id="journey">Your exact sequence depends on destination, university and programme. Offers and visas are never guaranteed outcomes.</H>
      <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{STAGES.map((s, i) => <li key={s} className="flex gap-3 items-center rounded-xl bg-white border border-slate-100 p-3.5"><span className="w-8 h-8 shrink-0 rounded-full bg-brand-orange text-white font-extrabold text-sm grid place-items-center">{i + 1}</span><span className="text-sm font-semibold text-brand-navy">{s}</span></li>)}</ol>
      <div className="mt-6 flex flex-col sm:flex-row gap-3"><Btn to="/education">Explore Courses</Btn><Btn to="#timeline" v="o">Build My Timeline</Btn></div></Sec>

    <Sec label="uni"><H h="The Right University Is More Than a Ranking." id="uni">Compare programme content, entry requirements, total cost, location, teaching approach, accreditation where relevant, and outcomes you can independently verify. A famous name is not automatically the best fit for every student.</H>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white border border-slate-100 shadow-sm" tabIndex={0} role="region" aria-label="Comparison grid"><table className="w-full text-sm min-w-[560px]"><thead><tr className="bg-brand-navy text-white text-left"><th className="p-3">Compare</th><th className="p-3">University A</th><th className="p-3">University B</th><th className="p-3">University C</th></tr></thead><tbody>{["Programme content", "Entry requirements", "Total cost", "Location and teaching approach", "Outcomes you can verify"].map((r) => <tr key={r} className="border-t border-slate-100"><th scope="row" className="p-3 text-left font-semibold text-brand-navy">{r}</th><td className="p-3 text-brand-muted">Your notes</td><td className="p-3 text-brand-muted">Your notes</td><td className="p-3 text-brand-muted">Your notes</td></tr>)}</tbody></table></div>
      <div className="mt-6 flex flex-col sm:flex-row gap-3"><Btn to="/education">Find Courses That Fit</Btn><Btn to="/career-discovery" v="o">Undecided? Try Career Discovery</Btn></div></Sec>

    <Sec id="requirements" bg="bg-brand-sky/40" label="req"><H h="Know the Requirements Before You Apply." id="req">Check academic qualifications, subject prerequisites, English-language evidence, portfolio or work experience where applicable, and programme-specific documents. Admission requirements and visa requirements are separate decisions. Use official university programme pages as the primary source.</H>
      <div className="mt-6 grid md:grid-cols-2 gap-4"><div className="rounded-2xl bg-white p-5 border border-slate-100"><h3 className="font-extrabold text-brand-navy">Academic readiness</h3><p className="mt-2 text-sm text-brand-ink">Qualification level, subject prerequisites and grades, as stated on the programme page.</p></div><div className="rounded-2xl bg-white p-5 border border-slate-100"><h3 className="font-extrabold text-brand-navy">English and additional requirements</h3><p className="mt-2 text-sm text-brand-ink">English-language evidence, portfolio or work experience where applicable, and programme-specific documents.</p></div></div>
      <p className="mt-3 text-xs text-brand-muted">There is no universal IELTS score, GPA threshold or test requirement for a whole country. Each university decides.</p></Sec>

    {SUPPORT.map(([eyebrow, h, body, pts, cta, topic], i) => (
      <Sec key={eyebrow} bg={i % 2 ? "bg-brand-sky/40" : ""} label={`s${i}`}><H eyebrow={eyebrow.toUpperCase()} h={h} id={`s${i}`}>{body}</H>
        <ul className="mt-5 flex flex-wrap gap-2">{pts.map((p) => <li key={p} className="rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-sm font-semibold text-brand-navy">{p}</li>)}</ul>
        <div className="mt-5"><Btn to={`${REVIEW}&topic=${topic}`} v="o">{cta}</Btn></div></Sec>))}

    <Sec id="checklist" label="chk"><H h="A Missing Document Shouldn't Mean a Missed Opportunity." id="chk">Build a checklist based on your destination and study level. Tick items, print it, and confirm exact requirements with each institution.</H><div className="mt-6"><ChecklistTool /></div></Sec>

    <Sec bg="bg-brand-sky/40" label="paths"><H h="Different Destinations. Different Application Processes." id="paths" />
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{ORDER.map((slug) => COUNTRY_LIST.find((c) => c.slug === slug)).map((c) => <Link key={c.slug} to={`/study-abroad/${c.slug}`} className="rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md overflow-hidden transition-shadow"><div className="h-28"><CountryHero id={c.slug} /></div><div className="p-4"><h3 className="font-extrabold text-brand-navy">{c.flag} {c.name}</h3><p className="mt-1 text-sm text-brand-ink">{PATHS[c.slug]}</p><span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-brand-blue">Read the guide<ArrowRight className="w-4 h-4" /></span></div></Link>)}</div>
      <p className="mt-3 text-xs text-brand-muted">Verify route details against official sources. No blanket deadlines or acceptance thresholds apply to a whole country.</p></Sec>

    <Sec id="timeline" label="tl"><H h="Give Yourself Time to Prepare Well." id="tl">Pick your destination, intake and study level to see a suggested preparation plan for researching programmes, tests, references, documents and submission.</H><div className="mt-6"><TimelinePlanner /></div></Sec>

    <Sec id="readiness" bg="bg-brand-sky/40" label="rd"><H h="Check Your Application Readiness." id="rd">Answer a few questions to see what to do next. This is a planning aid, not an eligibility or admission check.</H><div className="mt-6"><ReadinessChecker /></div></Sec>

    <Sec label="fund"><H h="Your Admission Plan Needs a Funding Plan." id="fund">Consider tuition, living expenses, scholarships, family contribution and potential education financing early. A scholarship you hope to receive is not the same as confirmed funding.</H>
      <div className="mt-6 flex flex-col sm:flex-row gap-3"><Btn to="/scholarships">Explore Scholarships</Btn><Btn to="/education-loans" v="o">Plan Financing</Btn></div></Sec>

    <Sec bg="bg-brand-sky/40" label="eng"><H h="Prepare for the Test Your University Actually Accepts." id="eng">IELTS and PTE may be accepted for different programmes and purposes, but acceptance, test type and minimum scores depend on the institution and application route. Confirm requirements before booking a test.</H>
      <div className="mt-6 flex flex-col sm:flex-row gap-3"><Btn to="/test-preparation/ielts">Explore IELTS Preparation</Btn><Btn to="/test-preparation/pte" v="o">Explore PTE Preparation</Btn></div></Sec>

    <Sec label="after"><H h="Submission Is a Milestone, Not the Finish Line." id="after">Monitor application portals and email, respond to requests, review conditional and unconditional offers, understand deposits and deadlines, and compare options carefully before accepting. Admission, visa and financing are distinct decisions.</H>
      <ol className="mt-6 flex flex-wrap items-center gap-2 text-sm font-bold text-brand-navy">{["Submitted", "Under review", "Additional information or decision", "Offer review", "Next steps"].map((s, i, a) => <li key={s} className="flex items-center gap-2"><span className="rounded-full bg-brand-sky px-3.5 py-1.5">{s}</span>{i < a.length - 1 && <ArrowRight className="w-4 h-4 text-brand-muted" aria-hidden="true" />}</li>)}</ol>
      <div className="mt-6"><Btn to={`${REVIEW}&topic=offer_review`} v="o">Need Help Understanding an Offer?</Btn></div></Sec>

    <Sec bg="bg-brand-sky/40" label="mist"><H h="Small Oversights Can Create Big Delays." id="mist" /><div className="mt-6 grid md:grid-cols-2 gap-3">{MISTAKES.map(([t, d]) => <Mistake key={t} t={t} d={d} />)}</div><div className="mt-6"><Btn to="#readiness">Check My Application Plan</Btn></div></Sec>

    <Sec label="par"><div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6 items-center"><img src="/images/testimonials/testimonials-bg.jpg" alt="Students and families discussing options" loading="lazy" className="w-full h-56 object-cover rounded-3xl shadow-md" /><div><H eyebrow="A NOTE FOR PARENTS" h="Support Their Ambition With Clear Questions." id="par">Parents can help compare costs, programme suitability, safety, accommodation and the financial commitment. Encourage students to own their academic decisions while planning together.</H><div className="mt-5"><Btn to="/free-study-abroad-counselling?intent=parent">Plan as a Family</Btn></div></div></div></Sec>

    <Sec bg="bg-brand-sky/40" label="faq"><H h="Admissions FAQs" id="faq" /><div className="mt-5 max-w-3xl"><Accordion items={FAQ} /></div></Sec>

    <section className="bg-brand-navy text-white"><div className="wrap py-12 grid md:grid-cols-[1.3fr_auto] gap-6 items-center"><div><h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Your Application Deserves a Plan That Fits You.</h2><p className="mt-2 text-white/85 max-w-2xl">Tell us what you want to study, where you hope to go and which stage you are at. We'll help identify the next questions to resolve and suitable guidance options. No guaranteed offers or outcomes.</p></div><Link to={REVIEW} className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-7 py-4 shadow-lg">Get My Personalised Application Review<ArrowRight className="w-4 h-4" /></Link></div></section>
    <StickyCta to={REVIEW} label="Get My Application Review" />
  </>
);
export default Admissions;

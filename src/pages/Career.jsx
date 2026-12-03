import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, Globe2, Headphones, Layers, Users, BookOpen } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Accordion from "../components/common/Accordion";
import StickyCta from "../components/common/StickyCta";
import Assessment from "../components/career/Assessment";
import CourseFinderTool from "../components/career/CourseFinderTool";
import { ICONS } from "../components/career/CareerSections";
import { AREA_LIST } from "../data/careerData";
import { CountryHero } from "../components/study/CountryCard";
import { COUNTRY_LIST } from "../data/countries";

const TALK = "/free-study-abroad-counselling?source=career";
const go = (e, id) => { const el = document.querySelector(id); if (!el) return; e.preventDefault(); el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); history.replaceState(null, "", id); };
const A = ({ href, children, v = "p" }) => <a href={href} onClick={(e) => go(e, href)} className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold px-6 py-3.5 transition-colors ${v === "p" ? "bg-brand-orange hover:bg-orange-600 text-white shadow-md shadow-orange-500/25" : "border-2 border-brand-navy text-brand-navy hover:bg-brand-sky"}`}>{children}<ArrowRight className="w-4 h-4" /></a>;
const Sec = ({ id, bg = "", label, children }) => <section id={id} className={`${bg} py-10 sm:py-14 scroll-mt-24`} aria-labelledby={label}><div className="wrap">{children}</div></section>;

const VALUE = [["Discover your direction", "Explore interests, preferences and possible career paths."], ["Understand your options", "Compare courses, qualifications and areas of study."], ["Think beyond borders", "Explore education pathways and international study options."], ["Get human guidance", "Discuss your findings with an Immigrace counsellor."]];
const FAQ = [
  { q: "Is the Career Discovery assessment free?", a: "The initial Career Discovery assessment is free. Any additional paid report or counselling service should be clearly identified before purchase." },
  { q: "Can it tell me exactly which career is right for me?", a: "No assessment can guarantee an ideal career. Your results provide a starting point for exploring interests, options and questions worth investigating." },
  { q: "Can I use Course Finder without the assessment?", a: "Yes. You can explore courses directly if you already have a career direction in mind." },
  { q: "Can I move from assessment results to Course Finder?", a: "Yes. Suggested career areas can be carried into Course Finder, where you can change the selection." },
  { q: "Does Course Finder guarantee university admission?", a: "No. Admission depends on each institution's academic, English-language and other requirements." },
  { q: "Can Immigrace help compare universities abroad?", a: "You can request a course shortlist and discuss available counselling support for programme comparisons and entry requirements." },
  { q: "Can parents participate?", a: "Parents can take part in counselling conversations where appropriate, especially for younger students." },
  { q: "What if my interests change?", a: "You can revisit your interests and explore new pathways as you gain experience." },
];
const DEST = ["australia", "new-zealand", "canada", "united-states", "united-kingdom", "germany"];

const Career = () => {
  const [fieldKey, setFieldKey] = useState(() => { try { const f = new URLSearchParams(window.location.search).get("field"); return AREA_LIST.some((a) => a.key === f) ? f : AREA_LIST[0].key; } catch { return AREA_LIST[0].key; } });
  const chooseField = (k, e) => { setFieldKey(k); go(e, "#course-finder"); };
  return (
    <>
      <Seo title="Career Discovery & Course Finder" description="Explore your interests, discover possible career pathways and find courses that connect your ambitions with your education goals, in India and abroad." />
      <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white"><div className="wrap pt-5 pb-10 sm:pb-14">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Career Discovery" }]} />
        <div className="mt-7 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
          <div><p className="text-xs font-bold tracking-[0.18em] text-brand-orange">IMMIGRACE EDUCATION • CAREER & COURSE DISCOVERY</p>
            <h1 className="mt-2 text-3xl sm:text-[2.6rem] font-extrabold tracking-tight text-brand-navy leading-[1.15]">Your Future Is Full of Possibilities. Let's Discover Yours.</h1>
            <p className="mt-4 text-brand-ink leading-relaxed max-w-xl">Not sure which career to pursue? Or already have a career in mind but don't know what to study? Explore your interests, discover possible career pathways and find courses that connect your ambitions with your education goals.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3"><A href="#assessment">Discover My Career</A><A href="#course-finder" v="o">Find My Course</A></div>
            <p className="mt-3 text-sm text-brand-muted">Free to explore • Guidance for students and parents • Study pathways in India and abroad</p></div>
          <img src="/images/about/cta-career-guidance.jpg" alt="A person standing at a fork, choosing between two paths" width="960" height="560" className="w-full h-60 sm:h-72 object-cover rounded-3xl shadow-xl border-4 border-white" />
        </div></div></section>

      <Sec label="why"><h2 id="why" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy max-w-3xl leading-tight">Everyone Asks, "What Do You Want to Become?" But Where Do You Begin?</h2>
        <p className="mt-3 max-w-3xl text-brand-ink leading-relaxed">Some students know exactly what they want to do. Others have several interests but struggle to choose. Choosing a career and choosing a course are two different decisions. At Immigrace, we believe career decisions should begin with understanding, not pressure, popularity or guesswork.</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{VALUE.map(([t, d], i) => { const Icon = [Compass, Layers, Globe2, Users][i]; return <div key={t} className={`rounded-2xl p-5 ${["bg-[#FFF1E8]", "bg-[#E8F0FF]", "bg-[#E6F7EE]", "bg-[#EEEAFF]"][i]}`}><Icon className="w-8 h-8 text-brand-blue" /><h3 className="mt-3 font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-ink">{d}</p></div>; })}</div></Sec>

      <Sec bg="bg-brand-sky/40" label="start"><h2 id="start" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Where Are You in Your Career Journey?</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-5">
          <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-7"><h3 className="text-xl font-extrabold text-brand-navy">I'm Still Exploring</h3><p className="mt-2 text-brand-ink">I have interests and ideas, but I'm not sure which career direction fits me.</p><div className="mt-5"><A href="#assessment">Take the Career Discovery Assessment</A></div></div>
          <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-7"><h3 className="text-xl font-extrabold text-brand-navy">I Know My Direction</h3><p className="mt-2 text-brand-ink">I have a career field in mind and want to understand the courses and qualifications available.</p><div className="mt-5"><A href="#course-finder" v="o">Explore the Course Finder</A></div></div>
        </div></Sec>

      <Assessment />

      <Sec id="course-finder" bg="bg-brand-sky/40" label="cf"><h2 id="cf" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy max-w-3xl leading-tight">Know Your Career Direction. Discover What You Could Study.</h2>
        <p className="mt-3 max-w-3xl text-brand-ink leading-relaxed">A career goal can have more than one educational pathway. Someone interested in technology, for example, might explore Computer Science, Software Engineering, Information Systems or Data Science. Use Course Finder to understand these differences and identify programmes worth comparing.</p>
        <ol className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-brand-navy">{["Choose a career field", "Select Bachelor's or Master's", "Optionally refine your details", "Explore courses and request a shortlist"].map((s, i) => <li key={s} className="rounded-full bg-white border border-slate-200 px-3.5 py-1.5"><span className="text-brand-orange">{i + 1}.</span> {s}</li>)}</ol>
        <div className="mt-6"><CourseFinderTool fieldKey={fieldKey} setFieldKey={setFieldKey} /></div></Sec>

      <Sec label="areas"><h2 id="areas" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy max-w-3xl leading-tight">Six Fields. Hundreds of Possibilities. Where Will You Begin?</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{AREA_LIST.map((a) => { const Icon = ICONS[a.icon]; return (
          <div key={a.key} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 flex flex-col"><div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${a.tint} grid place-items-center text-white`}>{Icon && <Icon className="w-6 h-6" />}</div><h3 className="mt-3 font-extrabold text-brand-navy">{a.name}</h3><p className="mt-1 text-sm text-brand-ink flex-1">{a.summary}</p><p className="mt-2 text-xs text-brand-muted">{a.sub.slice(0, 3).join(" • ")}</p>
            <a href="#course-finder" onClick={(e) => chooseField(a.key, e)} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-blue hover:underline">Explore Courses<ArrowRight className="w-4 h-4" /></a></div>); })}</div></Sec>

      <Sec bg="bg-brand-sky/40" label="dest"><h2 id="dest" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy max-w-3xl leading-tight">Your Course. Your Goals. Your Global Opportunities.</h2>
        <p className="mt-3 max-w-3xl text-brand-ink leading-relaxed">Once you have identified a course, the next step is understanding where you can study it. Compare curriculum, academic requirements, tuition, living expenses and how well each programme supports your goals.</p>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">{DEST.map((s) => COUNTRY_LIST.find((c) => c.slug === s)).map((c) => <Link key={c.slug} to={`/study-abroad/${c.slug}`} className="rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md overflow-hidden transition-shadow"><div className="h-20"><CountryHero id={c.slug} /></div><p className="p-3 text-center font-extrabold text-brand-navy text-sm">{c.flag} {c.name}</p></Link>)}</div></Sec>

      <Sec label="parents"><div className="rounded-3xl bg-gradient-to-br from-[#FFF1E8] to-[#FFF8F3] border border-orange-100 p-6 sm:p-9 grid md:grid-cols-[1.4fr_auto] gap-6 items-center">
        <div><h2 id="parents" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy leading-tight">Parents, Help Your Child Explore Possibilities, Not Just Popular Careers.</h2><p className="mt-3 text-brand-ink leading-relaxed max-w-2xl">Every parent wants their child to have a secure and fulfilling future. But choosing a career based only on marks, trends or other people's expectations can overlook a student's interests and potential. Immigrace helps families explore career directions, understand educational pathways and have more informed conversations about the future.</p></div>
        <Link to="/free-study-abroad-counselling?intent=parent&source=career" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 shadow-md">Discuss My Child's Career Options<ArrowRight className="w-4 h-4" /></Link></div></Sec>

      <Sec bg="bg-brand-sky/40" label="faq"><h2 id="faq" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Frequently asked questions</h2><div className="mt-5 max-w-3xl"><Accordion items={FAQ} /></div></Sec>

      <section className="bg-brand-navy text-white" aria-labelledby="fin"><div className="wrap py-14 text-center">
        <h2 id="fin" className="text-2xl sm:text-3xl font-extrabold tracking-tight">You Don't Have to Have Your Entire Future Figured Out.</h2>
        <p className="mt-2 text-xl font-bold text-orange-300">You Just Need a Good Place to Begin.</p>
        <p className="mt-3 text-white/85 max-w-2xl mx-auto">Discover your interests, explore courses and make your next education decision with greater clarity.</p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center"><A href="#assessment">Start My Career Discovery</A><a href="#course-finder" onClick={(e) => go(e, "#course-finder")} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-brand-navy font-bold px-6 py-3.5 hover:bg-brand-sky"><BookOpen className="w-4 h-4" />Explore Courses</a></div>
        <Link to={TALK} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-white underline"><Headphones className="w-4 h-4" />Speak with an Immigrace Education Counsellor</Link></div></section>
      <StickyCta to={TALK} label="Talk to a Counsellor" />
    </>
  );
};
export default Career;

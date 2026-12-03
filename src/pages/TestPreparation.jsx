import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, Clock, Mic, Search, Target, Check } from "lucide-react";
import Seo from "../components/common/Seo";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Accordion from "../components/common/Accordion";
import StickyCta from "../components/common/StickyCta";
import heroImg from "../assets/test/Test Preparation.jpg";

const PAIN = [
  { icon: Search, t: "Which test should I take?", d: "IELTS, PTE, TOEFL or another option?" },
  { icon: Target, t: "Why isn't my score improving?", d: "You're practising, but your weak areas aren't clear." },
  { icon: Mic, t: "What if speaking is my weakness?", d: "You know the answer, but struggle to respond confidently." },
  { icon: Clock, t: "Will I be ready on time?", d: "Your admission deadline is approaching." },
];
const COURSES = [
  { badge: "IELTS", name: "IELTS Preparation", sub: "Academic & General Training", d: "Build confidence across Listening, Reading, Writing and Speaking with guided preparation, mock tests and feedback.", f: "Live classes • Practice resources • Mock tests", cta: "Explore IELTS Courses", to: "/test-preparation/ielts" },
  { badge: "PTE", name: "PTE Preparation", sub: "PTE Academic & PTE Core", d: "Get familiar with computer-based test formats, practise exam-style questions and work on your speaking, writing, reading and listening performance.", f: "Structured practice • Test simulation • Feedback", cta: "Explore PTE Courses", to: "/test-preparation/pte" },
  { badge: "SE", name: "Spoken English", sub: "Fluency • Confidence • Communication", d: "Understand English but struggle to speak naturally? Develop sentence formation, fluency, vocabulary and everyday communication through guided speaking practice.", f: "Speaking activities • Guided correction • Confidence building", cta: "Explore Spoken English", to: "/test-preparation/spoken-english" },
];
const WHY = [
  ["Guided Online Learning", "Learn through live instruction and structured resources, according to your chosen course."],
  ["Exam-Style Practice", "Become familiar with relevant question types and practise under realistic conditions."],
  ["Performance Feedback", "Understand common mistakes and areas that need attention, where evaluation is included."],
  ["Track Your Progress", "Use available practice results and learning resources to focus your preparation."],
];
const STEPS = [
  ["Understand your requirement", "Identify your destination, purpose, target test and admission or application deadline."],
  ["Explore your preparation options", "Compare the available courses and find the learning format that matches your needs."],
  ["Practise with direction", "Use guided lessons, relevant practice activities and feedback available in your programme."],
  ["Prepare for your next milestone", "Review your progress and work towards being ready for your chosen examination."],
];
const FAQ = [
  { q: "Which is easier: IELTS, PTE, TOEFL or Duolingo?", a: "There is no universally easiest test. The best fit depends on the tests your institution accepts, your English ability, preferred speaking format, question types and preparation time. Our Test Selector helps you compare these factors." },
  { q: "Can I prepare for IELTS or PTE online?", a: "Yes. Immigrace offers online preparation options including guided programmes and self-preparation resources. Course features vary by package." },
  { q: "Does the five-day free trial include live classes?", a: "The advertised five-day trial includes portal access and live-class participation for eligible programmes, subject to the available class schedule and trial terms." },
  { q: "Can I take PTE instead of IELTS for admission?", a: "Possibly. Many institutions accept multiple English tests, but acceptance and minimum scores vary by programme. Check the official requirements before booking." },
  { q: "What if I don't know my target score?", a: "Start by identifying your institution, course and intake. Your English-language requirements should be confirmed before setting a preparation target." },
  { q: "Do you guarantee a particular score?", a: "No examination result can be guaranteed. Preparation aims to improve familiarity, skills and readiness. Your actual score depends on your performance." },
];

const Btn = ({ to, children, outline }) => (
  <Link to={to} className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold px-6 py-3.5 transition-colors ${outline ? "border-2 border-brand-navy text-brand-navy hover:bg-brand-sky" : "bg-brand-orange hover:bg-orange-600 text-white shadow-md shadow-orange-500/25"}`}>{children}<ArrowRight className="w-4 h-4" /></Link>
);

const TestPreparation = () => (
  <>
    <Seo title="IELTS & PTE Online Coaching, English Test Preparation" description="Prepare for IELTS Academic, IELTS General, PTE Academic and PTE Core with Immigrace. Explore online coaching, practice tests and a 5-day free trial. Compare other English tests." />
    <section className="bg-gradient-to-b from-[#E6EDFF] via-[#F3F6FF] to-white">
      <div className="wrap pt-5 pb-10 sm:pb-14">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Test Preparation" }]} />
        <div className="mt-7 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-brand-orange">IELTS • PTE • ENGLISH TEST GUIDANCE</p>
            <h1 className="mt-2 text-3xl sm:text-[2.6rem] font-extrabold tracking-tight text-brand-navy leading-[1.15]">Your Study Abroad Dream Deserves More Than Guesswork.</h1>
            <p className="mt-4 text-lg text-brand-ink">Not sure which English test to take? Or preparing for IELTS or PTE but struggling to improve your score?</p>
            <p className="mt-2 text-brand-ink leading-relaxed max-w-xl">At Immigrace, we help you understand your options, identify where you need to improve, and prepare with guided learning, realistic practice and personalised feedback.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3"><Btn to="/free-trial?source=test-prep-hero">Start Your 5-Day Free Trial</Btn><Btn to="/preparation/test-selector" outline>Find My Right English Test</Btn></div>
            <p className="mt-3 text-sm text-brand-muted">Explore live classes and our online learning portal before choosing a course. Trial availability and features depend on the programme.</p>
          </div>
          <img src={heroImg} alt="" width="1024" height="768" className="w-full h-60 sm:h-72 lg:h-80 object-cover rounded-3xl shadow-xl border-4 border-white" />
        </div>
      </div>
    </section>

    <section className="py-10" aria-labelledby="pain-h"><div className="wrap">
      <h2 id="pain-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy max-w-3xl">Preparing for an English Test Shouldn't Feel Like Trial and Error.</h2>
      <p className="mt-3 text-brand-ink">You might be practising every day, but still wondering:</p>
      <div className="mt-6 grid sm:grid-cols-2 gap-4">{PAIN.map(({ icon: Icon, t, d }) => (
        <div key={t} className="flex gap-4 rounded-2xl bg-white border border-slate-100 shadow-sm p-5"><span className="w-11 h-11 rounded-xl bg-[#FFF1E8] text-brand-orange grid place-items-center shrink-0"><Icon className="w-5 h-5" /></span><div><h3 className="font-extrabold text-brand-navy">{t}</h3><p className="text-sm text-brand-muted mt-0.5">{d}</p></div></div>))}</div>
      <p className="mt-5 font-bold text-brand-navy">You don't need more random practice. You need a clearer preparation plan.</p>
    </div></section>

    <section className="py-10 bg-brand-sky/40" aria-labelledby="courses-h"><div className="wrap">
      <h2 id="courses-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Choose Your Test. We'll Help You Prepare.</h2>
      <p className="mt-3 text-brand-ink max-w-3xl">Whether you're preparing for university admission, migration or professional opportunities, explore the preparation options available at Immigrace.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-4">{COURSES.map((c) => (
        <article key={c.name} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6 flex flex-col"><span className="w-14 h-14 rounded-2xl bg-brand-sky text-brand-blue grid place-items-center font-extrabold">{c.badge}</span>
          <h3 className="mt-4 text-xl font-extrabold text-brand-navy">{c.name}</h3><p className="text-sm font-semibold text-brand-orange">{c.sub}</p><p className="mt-2 text-sm text-brand-muted flex-1">{c.d}</p><p className="mt-3 text-xs font-semibold text-brand-ink">{c.f}</p>
          <Link to={c.to} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:underline">{c.cta}<ArrowRight className="w-4 h-4" /></Link></article>))}</div>
      <div className="mt-5 rounded-2xl bg-white border border-slate-100 p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between"><p className="text-sm text-brand-ink max-w-3xl"><strong>Looking for TOEFL, Duolingo, CELPIP or LanguageCert?</strong> Not every English test is accepted for every course or immigration pathway. Use our Test Selector and find out what your university or programme may require.</p><Link to="/preparation/test-selector" className="shrink-0 text-sm font-bold text-brand-blue hover:underline">Explore Other English Tests →</Link></div>
    </div></section>

    <section className="py-10" aria-labelledby="sel-h"><div className="wrap rounded-3xl bg-gradient-to-br from-[#EEEAFF] to-[#F7F5FF] p-6 sm:p-9 grid lg:grid-cols-[1.3fr_auto] gap-6 items-center">
      <div><p className="text-xs font-bold tracking-[0.18em] text-violet-700">FREE TEST-FIT ASSESSMENT</p>
        <h2 id="sel-h" className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">IELTS, PTE, TOEFL or Duolingo? Find Out Which Test Fits You.</h2>
        <p className="mt-3 text-brand-ink max-w-2xl">Different English tests have different question types, speaking formats and acceptance requirements. The right choice depends on more than which test people say is easier.</p>
        <p className="mt-3 text-sm font-semibold text-brand-navy">Your study goal • Speaking preference • Question formats • Your timeline</p>
        <p className="mt-1 text-sm text-brand-muted">Personalised guidance. No pressure to enrol. Recommendations are subject to official university, professional or immigration requirements.</p></div>
      <Btn to="/preparation/test-selector">Find My Right English Test</Btn></div></section>

    <section className="py-10" aria-labelledby="why-h"><div className="wrap">
      <h2 id="why-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy max-w-3xl">Practice Is Important. Knowing What to Improve Is Even More Important.</h2>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{WHY.map(([t, d]) => <div key={t} className="rounded-2xl bg-brand-mint/60 border border-emerald-100 p-5"><Check className="w-6 h-6 text-brand-green" /><h3 className="mt-2 font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-muted">{d}</p></div>)}</div>
      <p className="mt-4 text-sm text-brand-muted">Features and evaluation levels vary between live coaching, self-preparation and practice packages. Each course page specifies what is included.</p>
    </div></section>

    <section className="py-10" aria-labelledby="trial-h"><div className="wrap rounded-3xl bg-gradient-to-br from-[#E4ECFF] to-[#F3F6FF] border border-white shadow-md p-6 sm:p-9">
      <p className="text-xs font-bold tracking-[0.18em] text-brand-orange">EXPERIENCE IMMIGRACE BEFORE YOU ENROL</p>
      <h2 id="trial-h" className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">Don't Just Take Our Word for It. Try Learning With Us.</h2>
      <p className="mt-3 text-brand-ink max-w-3xl">Get five days to explore our learning experience through access to the online practice portal and live classes for eligible programmes.</p>
      <ol className="mt-6 grid md:grid-cols-3 gap-4">{[["Choose your preparation goal", "Tell us which test or English skill you're preparing for."], ["Join your trial learning experience", "Receive portal access and live-class details."], ["Decide whether Immigrace suits you", "Experience the learning format before committing to a paid programme."]].map(([t, d], i) => (
        <li key={t} className="rounded-2xl bg-white p-5 shadow-sm"><span className="w-8 h-8 rounded-full bg-brand-orange text-white font-extrabold grid place-items-center">{i + 1}</span><h3 className="mt-3 font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-muted">{d}</p></li>))}</ol>
      <div className="mt-6"><Btn to="/free-trial?source=test-prep-trial">Claim My 5-Day Free Trial</Btn></div>
      <p className="mt-3 text-xs text-brand-muted">Trial schedules, access and included activities are explained clearly during registration.</p>
    </div></section>

    <section className="py-10" aria-labelledby="how-h"><div className="wrap">
      <h2 id="how-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy">From Confusion to a Clear Preparation Plan.</h2>
      <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{STEPS.map(([t, d], i) => <li key={t} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5"><span className="text-3xl font-extrabold text-brand-orange/80">0{i + 1}</span><h3 className="mt-2 font-extrabold text-brand-navy">{t}</h3><p className="mt-1 text-sm text-brand-muted">{d}</p></li>)}</ol>
    </div></section>

    <section className="py-10 bg-brand-sky/40" aria-labelledby="faq-h"><div className="wrap max-w-3xl">
      <h2 id="faq-h" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-navy mb-5">Test preparation FAQs</h2><Accordion items={FAQ} /></div></section>

    <section className="bg-brand-navy text-white py-12"><div className="wrap grid lg:grid-cols-[1.3fr_auto] gap-8 items-center">
      <div><h2 className="text-3xl font-extrabold tracking-tight">Not Sure Where to Start?</h2><p className="mt-3 text-white/85 max-w-2xl">Tell us your goal and we'll help you choose the test and the preparation that fit. No pressure to enrol.</p></div>
      <div className="flex flex-col sm:flex-row gap-3"><Btn to="/free-trial?source=test-prep-final">Start Your 5-Day Free Trial</Btn><Link to="/free-study-abroad-counselling" className="inline-flex items-center justify-center rounded-xl bg-white text-brand-navy font-bold px-6 py-3.5 hover:bg-orange-50">Talk to an Advisor</Link></div></div></section>
    <StickyCta to="/free-trial?source=test-prep-sticky" label="Start Free Trial" />
  </>
);
export default TestPreparation;

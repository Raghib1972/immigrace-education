import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Mic } from "lucide-react";

const COURSES = [
  { badge: "IELTS", name: "IELTS | Academic & General Training", text: "Practise listening, reading, writing and speaking. Get familiar with the test format and explore the preparation approach that suits you.", cta: "Explore IELTS", to: "/test-preparation/ielts", tile: "bg-red-50 text-red-600", ring: "hover:border-red-300" },
  { badge: "PTE", name: "PTE | Academic & Core", text: "Build familiarity with computer-based tasks through exam-style practice and available feedback options.", cta: "Explore PTE", to: "/test-preparation/pte", tile: "bg-brand-sky text-brand-blue", ring: "hover:border-brand-blue/40" },
  { icon: Mic, name: "Spoken English | Everyday & Professional", text: "Understand English but struggle to speak smoothly? Work on sentence formation, fluency and real conversations.", cta: "Explore Spoken English", to: "/test-preparation/spoken-english", tile: "bg-emerald-50 text-emerald-600", ring: "hover:border-emerald-300" },
];

const TestPrepStrip = () => (
  <section id="test-preparation" className="py-10 sm:py-12 scroll-mt-24" aria-labelledby="tp-h">
    <div className="wrap">
      <div className="max-w-3xl">
        <p className="text-xs font-bold tracking-[0.18em] text-brand-orange">IMMIGRACE ENGLISH ACADEMY</p>
        <h2 id="tp-h" className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-navy">Practising Hard, but Not Sure What to Improve Next?</h2>
        <p className="mt-3 text-brand-ink">Prepare with structured online learning, exam-style practice and feedback options designed to help you identify your next steps.</p>
      </div>
      <div className="mt-8 grid md:grid-cols-3 gap-4 lg:gap-5">
        {COURSES.map(({ badge, icon: Icon, name, text, cta, to, tile, ring }) => (
          <article key={name} className={`flex flex-col rounded-2xl bg-white border border-slate-100 shadow-sm p-5 sm:p-6 ${ring}`}>
            <span className={`w-14 h-14 rounded-2xl grid place-items-center font-extrabold text-lg ${tile}`} aria-hidden="true">{Icon ? <Icon className="w-7 h-7" /> : badge}</span>
            <h3 className="mt-4 text-lg font-extrabold text-brand-navy leading-snug">{name}</h3>
            <p className="mt-2 text-sm text-brand-muted leading-relaxed flex-1">{text}</p>
            <Link to={to} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:underline">{cta}<ArrowRight className="w-4 h-4" /></Link>
          </article>
        ))}
      </div>

      {/* 5-day trial offer */}
      <div className="mt-6 rounded-3xl bg-gradient-to-r from-brand-navy to-[#1B3C86] text-white p-6 sm:p-8 grid lg:grid-cols-[1.4fr_auto] gap-6 items-center shadow-lg">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-orange-300"><CalendarCheck className="w-4 h-4" />5-DAY FREE TRIAL</p>
          <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">Try the Learning Experience Before You Enrol.</h3>
          <p className="mt-2 text-white/85 max-w-2xl">Get five days of access to the learning portal and live classes. Explore the resources, experience the teaching approach and decide whether the course suits your goals.</p>
          <p className="mt-3 text-sm text-white/75">Not sure which test you need? Tell us your goal and we'll explain the options. <Link to="/preparation/test-selector" className="font-bold text-orange-300 hover:underline">Help Me Choose →</Link></p>
        </div>
        <Link to="/free-trial" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold px-7 py-4 shadow-lg shadow-orange-900/30 transition-colors">Start Your 5-Day Free Trial<ArrowRight className="w-4 h-4" /></Link>
      </div>
    </div>
  </section>
);
export default TestPrepStrip;

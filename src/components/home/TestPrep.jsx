import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Btn from "../common/Button";
import { COURSES, SPOKEN_ENGLISH } from "../../data/homeContent";
import { track } from "../../utils/analytics";

const TestPrep = ({ onTrial }) => (
  <section id="test-preparation" className="scroll-mt-24 pb-10 sm:pb-14" aria-labelledby="prep-h">
    <div className="wrap">
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <p className="text-xs font-bold tracking-widest text-brand-orange-text">IMMIGRACE ENGLISH ACADEMY</p>
        <h2 id="prep-h" className="mt-2 t-h1 font-extrabold text-brand-navy tracking-tight">Practising Hard, but Not Sure What to Improve Next?</h2>
        <p className="mt-3 text-brand-muted">Prepare with structured online learning, exam-style practice and feedback options designed to help you identify your next steps.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 lg:gap-5">
        {COURSES.map((c) => {
          const enquiryOnly = c.id === "spoken" && !SPOKEN_ENGLISH.live;
          return (
            <article key={c.id} className="flex flex-col rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm p-5 sm:p-6">
              <div className={`rounded-xl px-4 py-5 ${c.badge}`}>
                <p className="text-2xl font-black tracking-tight">{c.name}</p>
                <p className="text-sm font-semibold opacity-90">{c.sub}</p>
              </div>
              <p className="mt-4 text-sm text-brand-ink/80 flex-1">{c.text}</p>
              {enquiryOnly ? (
                <button type="button" onClick={() => { track("course_card_click", { course: c.id }); onTrial("course-section", "Spoken English"); }}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-orange-text hover:underline self-start">
                  Ask About Spoken English<ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <Link to={c.to} onClick={() => track("course_card_click", { course: c.id })} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-orange-text hover:underline self-start">
                  {c.cta}<ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </article>
          );
        })}
      </div>

      {/* 5-day trial offer */}
      <div className="mt-6 rounded-3xl bg-brand-navy text-white p-6 sm:p-8 lg:p-10 grid lg:grid-cols-[1.4fr_auto] items-center gap-6">
        <div>
          <h3 className="t-h2 font-extrabold tracking-tight">Try the Learning Experience Before You Enrol.</h3>
          <p className="mt-3 text-white/85 max-w-2xl">Get five days of access to the learning portal and live classes. Explore the resources, experience the teaching approach and decide whether the course suits your goals.</p>
          <p className="mt-4 text-sm text-white/80">Not sure which test you need? Tell us your goal and we’ll explain the options.{" "}
            <Link to="/preparation/test-selector" className="font-semibold text-white underline underline-offset-2">Help Me Choose</Link></p>
        </div>
        <div className="lg:text-right">
          <Btn variant="cta" size="lg" arrow onClick={() => onTrial("course-section", "Not sure yet")}>Start Your 5-Day Free Trial</Btn>
        </div>
      </div>
    </div>
  </section>
);
export default TestPrep;
